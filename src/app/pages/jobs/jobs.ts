/**
 * Job board data (public/data/jobs.json) and the rules for which jobs are still open.
 * The same rules run every day in scripts/prune-jobs.mjs, which deletes closed jobs from the JSON file.
 */
export interface Job{
  slug:string;title:string;company:string;location:string;workMode:string;type:string;
  category:'Project management'|'Business analysis'|'Data & analytics'|'IT'|string;
  salary?:string;posted:string;closes?:string;source?:string;applyUrl:string;
  summary:string;responsibilities:string[];requirements:string[];niceToHave?:string[];offers?:string[];
  tags?:string[];published?:boolean;
}
export interface JobsFile{jobs:Job[]}

/** A job with no closing date is treated as closed this many days after it was posted. */
export const MAX_AGE_DAYS=45;

/** Today's date (YYYY-MM-DD) in Saskatchewan time. */
export function today():string{
  return new Intl.DateTimeFormat('en-CA',{timeZone:'America/Regina',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
}
const addDays=(iso:string,days:number)=>{const d=new Date(iso+'T12:00:00Z');d.setUTCDate(d.getUTCDate()+days);return d.toISOString().slice(0,10);};

/** Last day the job is shown: its closing date, or MAX_AGE_DAYS after posting. */
export const lastDay=(j:Job)=>j.closes??addDays(j.posted,MAX_AGE_DAYS);
export const isOpen=(j:Job,on=today())=>j.published!==false&&lastDay(j)>=on;

export function formatDate(iso?:string){
  if(!iso)return '';
  return new Date(iso+'T12:00:00Z').toLocaleDateString('en-CA',{year:'numeric',month:'short',day:'numeric',timeZone:'UTC'});
}
export function postedAgo(iso:string,on=today()){
  const days=Math.round((Date.parse(on)-Date.parse(iso))/86400000);
  return days<=0?'Posted today':days===1?'Posted yesterday':`Posted ${days} days ago`;
}
