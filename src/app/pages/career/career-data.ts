import jobsData from './jobs.json';
import salaryData from './salaries.json';
import pathsData from './career-paths.json';

export interface Job{id:string;title:string;company:string;location:string;mode:string;type:string;track:'pm'|'program'|'pmo'|'ba';pay:string;experience:string;posted:string;checked:string;apply:string}
export interface SalaryRole{id:string;label:string;jobBankTitle:string;noc:string;source:string;period:string;wages:Record<string,number[]>}
export interface PathStep{role:string;stage:string;years:string;does:string;skills:string[];cert:{code:string;path:string;note:string};practice:{label:string;path:string}[];salary:string}
export interface CareerPath{id:string;label:string;color:string;intro:string;steps:PathStep[]}

/**
 * A job stays on the board for this many days after its "checked" date (the day someone confirmed
 * the employer's posting was still open). Re-check a job and update "checked" to keep it listed.
 */
export const FRESH_DAYS=30;
export const JOB_TRACKS:{id:Job['track'];label:string}[]=[
  {id:'pm',label:'Project manager'},{id:'program',label:'Program manager'},{id:'pmo',label:'PMO'},{id:'ba',label:'Business analysis'}];

const day=(iso:string)=>new Date(iso+'T12:00:00Z').getTime();
export function isFresh(job:Job,now=Date.now()){return now-day(job.checked)<=FRESH_DAYS*864e5;}
/** Open jobs, newest posting first. */
export function openJobs(now=Date.now()){return (jobsData as Job[]).filter(j=>isFresh(j,now)).sort((a,b)=>b.posted.localeCompare(a.posted));}
export function formatDate(iso:string){return new Date(iso+'T12:00:00Z').toLocaleDateString('en-CA',{month:'short',day:'numeric',year:'numeric',timeZone:'UTC'});}

export const SALARY=salaryData as {retrieved:string;provinces:string[];roles:SalaryRole[]};
/** Job Bank wages are hourly; a full-time year is taken as 37.5 hours × 52 weeks = 1,950 hours. */
export const HOURS_PER_YEAR=1950;
export const annual=(hourly:number)=>Math.round(hourly*HOURS_PER_YEAR/1000)*1000;
export const money=(n:number)=>'$'+n.toLocaleString('en-CA',{maximumFractionDigits:0});
export const hourly=(n:number)=>'$'+n.toFixed(2);
export function salaryRole(id:string){return SALARY.roles.find(r=>r.id===id);}

export const PATHS=pathsData as CareerPath[];
