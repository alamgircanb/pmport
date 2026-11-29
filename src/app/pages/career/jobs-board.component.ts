import {Component} from '@angular/core';
import {RouterLink} from '@angular/router';
import {trackEvent} from '../../core/analytics';
import {PageFaqComponent} from '../../core/seo/page-faq.component';
import {CareerNavComponent} from './career-nav.component';
import {FRESH_DAYS,JOB_TRACKS,Job,formatDate,openJobs} from './career-data';

type TrackFilter='all'|Job['track'];

/**
 * Hand-picked project, program, PMO and business analysis jobs in Canada.
 * Every Apply link goes to the employer's own careers site, never a job board. Edit jobs.json to add or refresh jobs.
 */
@Component({standalone:true,selector:'app-jobs-board',imports:[RouterLink,PageFaqComponent,CareerNavComponent],template:`
<section class="page">
  <header class="page-header"><p class="eyebrow">Career · Jobs</p><h1>Project manager and business analyst jobs in Canada</h1>
    <p class="lead">Hand-picked project, program, PMO and business analysis openings. Every <strong>Apply</strong> button opens the employer's own careers page, so you apply directly with the company.</p>
    <app-page-faq path="career/pm-ba-jobs" part="summary"></app-page-faq>
  </header>
  <app-career-nav></app-career-nav>

  <div class="tools">
    <div class="filter" role="group" aria-label="Show jobs for">
      @for(f of filters;track f.id){<button type="button" [class.active]="track===f.id" [attr.aria-pressed]="track===f.id" (click)="track=f.id">{{f.label}} <small>{{f.count}}</small></button>}
    </div>
    <label class="mode"><span>Work type</span>
      <select [value]="mode" (change)="mode=$any($event.target).value"><option value="all">Any</option><option>Remote</option><option>Hybrid</option><option>On-site</option></select></label>
  </div>
  <p class="muted count" aria-live="polite">{{shown.length}} open {{shown.length===1?'job':'jobs'}}</p>

  @if(shown.length){
    <ul class="jobs">
      @for(j of shown;track j.id){
        <li class="job card" [attr.data-track]="j.track">
          <div class="head"><span class="tag">{{trackLabel(j.track)}}</span><span class="muted">Posted {{date(j.posted)}}</span></div>
          <h2>{{j.title}}</h2>
          <p class="company">{{j.company}}</p>
          <ul class="facts">
            <li>{{j.location}}</li><li>{{j.mode}}</li><li>{{j.type}}</li>
            @if(j.experience){<li>{{j.experience}}</li>}
            @if(j.pay){<li class="pay">{{j.pay}} <span class="muted">(as posted)</span></li>}
          </ul>
          <a class="button primary small" [href]="j.apply" target="_blank" rel="noopener" (click)="apply(j)">Apply on {{j.company}}'s site ↗</a>
          <p class="checked muted">Checked open on {{date(j.checked)}}</p>
        </li>
      }
    </ul>
  }@else{
    <div class="card empty"><h2>No open jobs match right now</h2><p class="muted">Try another filter, or come back soon. The list is refreshed regularly.</p></div>
  }

  <section class="section-block card how">
    <p class="eyebrow">How this board works</p><h2>Direct links, kept fresh</h2>
    <ul>
      <li><strong>Apply with the employer.</strong> Links go to the company's own careers site (often Workday, Greenhouse or Lever), not to a job board or recruiter.</li>
      <li><strong>Fresh only.</strong> Each job shows the date we last checked it was open. Jobs not re-checked within {{freshDays}} days drop off the list.</li>
      <li><strong>Pay as posted.</strong> Ranges are copied from the posting, in the currency the employer used. Compare them with the <a routerLink="/career/salary-guide">salary guide</a>.</li>
      <li><strong>Get ready first.</strong> Practise with <a routerLink="/pm-jobs-prep">51 interview questions with STAR answers</a> and see where each role fits in the <a routerLink="/career/paths">career paths</a>.</li>
    </ul>
    <p class="muted small">PMPORT is not the employer or a recruiter and is not paid for these listings. Always confirm details on the employer's page before applying.</p>
  </section>
  <app-page-faq path="career/pm-ba-jobs"></app-page-faq>
</section>`,styles:[`
.tools{display:flex;flex-wrap:wrap;gap:1rem;align-items:flex-end;justify-content:space-between;margin-bottom:.5rem}
.filter{display:flex;flex-wrap:wrap;gap:.45rem}
.filter button{border:1px solid #3b5874;background:transparent;color:#c9d9e7;border-radius:8px;padding:.5rem .85rem;cursor:pointer;font-weight:600}
.filter button small{color:var(--muted);margin-left:.2rem;font-weight:500}
.filter button.active{background:var(--accent);border-color:var(--accent);color:#041223;font-weight:700}.filter button.active small{color:#041223}
.mode{display:flex;flex-direction:column;gap:.3rem;font-size:.85rem;color:var(--muted)}
.mode select{background:#0b2340;color:#eaf3fc;border:1px solid #3b5874;border-radius:8px;padding:.45rem .6rem;font:inherit}
.count{margin:.25rem 0 1rem}
.jobs{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:1rem}
.job{display:flex;flex-direction:column;gap:.5rem;padding:1.2rem;border-top:4px solid var(--tc,#49cce1)}
.job[data-track=pm]{--tc:#2bb3b5}.job[data-track=program]{--tc:#49cce1}.job[data-track=pmo]{--tc:#f0913f}.job[data-track=ba]{--tc:#9a82e0}
.head{display:flex;justify-content:space-between;gap:.5rem;font-size:.8rem}
.tag{color:var(--tc);font-weight:800;text-transform:uppercase;letter-spacing:.06em}
.job h2{margin:0!important;font-size:1.15rem!important;line-height:1.35}
.company{margin:0;color:#fff;font-weight:700}
.facts{list-style:none;padding:0;margin:0 0 .4rem;display:flex;flex-wrap:wrap;gap:.35rem}
.facts li{background:#0b2340;border:1px solid #1b4267;border-radius:6px;padding:.15rem .5rem;font-size:.82rem;color:#c5d4e5}
.facts .pay{color:#fff;font-weight:700}.facts .pay .muted{font-weight:400}
.job .button{margin-top:auto;align-self:flex-start}
.checked{margin:0;font-size:.78rem}
.empty{padding:1.5rem}
.how ul{margin:1rem 0;padding-left:1.2rem;line-height:1.75;color:#c5d4e5}.how a{color:var(--accent)}
.how h2{font-size:clamp(1.6rem,3vw,2.2rem)!important}.small{font-size:.85rem}
`]})
export class JobsBoardComponent{
  readonly jobs=openJobs();
  readonly freshDays=FRESH_DAYS;
  track:TrackFilter='all';
  mode='all';
  readonly filters:{id:TrackFilter;label:string;count:number}[]=[
    {id:'all',label:'All',count:this.jobs.length},
    ...JOB_TRACKS.map(t=>({id:t.id as TrackFilter,label:t.label,count:this.jobs.filter(j=>j.track===t.id).length})).filter(f=>f.count)];
  get shown(){return this.jobs.filter(j=>(this.track==='all'||j.track===this.track)&&(this.mode==='all'||j.mode===this.mode));}
  trackLabel(id:string){return JOB_TRACKS.find(t=>t.id===id)?.label??id;}
  date=formatDate;
  apply(j:Job){trackEvent('job_apply_click',{job:j.id,company:j.company});}
}
