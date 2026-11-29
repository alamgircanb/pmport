// Deletes job postings that are no longer valid from public/data/jobs.json.
// Runs every day from .github/workflows/prune-jobs.yml (and can be run by hand: node scripts/prune-jobs.mjs).
// A job is removed when:
//   1. its closing date ("closes") has passed, or
//   2. it has no closing date and was posted more than MAX_AGE_DAYS ago, or
//   3. its apply link is gone (HTTP 404/410) or the page says the job has expired or been filled.
// The site also hides closed jobs on its own (src/app/pages/jobs/jobs.ts), so a job never shows after it closes,
// even before this clean-up runs. Keep MAX_AGE_DAYS the same in both files.
import {readFileSync,writeFileSync} from 'node:fs';
import {join,dirname} from 'node:path';
import {fileURLToPath} from 'node:url';

const MAX_AGE_DAYS=45;
const file=join(dirname(fileURLToPath(import.meta.url)),'..','public/data/jobs.json');
const data=JSON.parse(readFileSync(file,'utf8'));
const today=new Intl.DateTimeFormat('en-CA',{timeZone:'America/Regina',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
const addDays=(iso,n)=>{const d=new Date(iso+'T12:00:00Z');d.setUTCDate(d.getUTCDate()+n);return d.toISOString().slice(0,10);};
const lastDay=j=>j.closes??addDays(j.posted,MAX_AGE_DAYS);
const EXPIRED=/job has expired|no longer (?:available|accepting applications)|position has been filled|this job is closed|job (?:posting )?(?:is )?no longer active/i;

// Only clear signals remove a job. Blocked requests (403), timeouts and server errors keep it,
// because job sites often block automated checks.
async function linkGone(url){
  try{
    const res=await fetch(url,{redirect:'follow',signal:AbortSignal.timeout(20000),headers:{'user-agent':'Mozilla/5.0 (compatible; PMPORT job link check; +https://pmport.ca/jobs)'}});
    if(res.status===404||res.status===410)return `apply link returned ${res.status}`;
    if(res.ok&&EXPIRED.test((await res.text()).slice(0,300000)))return 'posting says the job has expired';
  }catch{/* network problem: keep the job */}
  return '';
}

const kept=[],removed=[];
for(const job of data.jobs){
  let reason=lastDay(job)<today?(job.closes?`closed on ${job.closes}`:`older than ${MAX_AGE_DAYS} days`):'';
  if(!reason&&job.applyUrl)reason=await linkGone(job.applyUrl);
  (reason?removed:kept).push(reason?{job,reason}:job);
}
for(const {job,reason} of removed)console.log(`Removed: ${job.title} – ${job.company} (${reason})`);
console.log(`${kept.length} job(s) kept, ${removed.length} removed.`);
if(removed.length){data.jobs=kept;writeFileSync(file,JSON.stringify(data,null,2)+'\n');}
