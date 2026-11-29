import {Component,inject} from '@angular/core';
import {toSignal} from '@angular/core/rxjs-interop';
import {ActivatedRoute,RouterLink,TitleStrategy} from '@angular/router';
import {combineLatest,map,tap} from 'rxjs';
import {ContentService} from '../../core/services/content.service';
import type {SeoTitleStrategy} from '../../core/seo/seo-title.strategy';
import {trackEvent} from '../../core/analytics';
import {isOpen,lastDay,formatDate,postedAgo,type Job,type JobsFile} from './jobs';

/** One job on its own page: the full job details, with the Apply button at the bottom. */
@Component({
  standalone:true,selector:'app-job-detail',imports:[RouterLink],
  template:`
  <article class="page job-page">
    <a routerLink="/jobs" class="back">← All jobs</a>
    @if(state();as s){
      @if(s.open&&s.job;as j){
        <p class="eyebrow">{{j.category}}</p>
        <h1>{{j.title}}</h1>
        <p class="company">{{j.company}}</p>
        <dl class="facts card">
          <div><dt>Location</dt><dd>{{j.location}}</dd></div>
          <div><dt>Work arrangement</dt><dd>{{j.workMode}}</dd></div>
          <div><dt>Job type</dt><dd>{{j.type}}</dd></div>
          @if(j.salary){<div><dt>Pay</dt><dd>{{j.salary}}</dd></div>}
          <div><dt>Posted</dt><dd>{{fmt(j.posted)}} ({{ago(j)}})</dd></div>
          <div><dt>@if(j.closes){Apply by}@else{Listed until}</dt><dd>{{fmt(last(j))}}</dd></div>
        </dl>

        <section><h2>About the role</h2><p>{{j.summary}}</p></section>
        @if(j.responsibilities.length){<section><h2>What you will do</h2><ul>@for(r of j.responsibilities;track r){<li>{{r}}</li>}</ul></section>}
        @if(j.requirements.length){<section><h2>What they are looking for</h2><ul>@for(r of j.requirements;track r){<li>{{r}}</li>}</ul></section>}
        @if(j.niceToHave?.length){<section><h2>Nice to have</h2><ul>@for(r of j.niceToHave??[];track r){<li>{{r}}</li>}</ul></section>}
        @if(j.offers?.length){<section><h2>What the employer offers</h2><ul>@for(r of j.offers??[];track r){<li>{{r}}</li>}</ul></section>}
        @if(j.tags?.length){<ul class="tag-list">@for(t of j.tags??[];track t){<li class="tag">{{t}}</li>}</ul>}

        <div class="apply card">
          <h2>Ready to apply?</h2>
          <p>You will apply on the original job posting@if(j.source){ ({{j.source}})}. Check the full details there before you submit.</p>
          <a class="button primary big" [href]="j.applyUrl" target="_blank" rel="noopener noreferrer" (click)="apply(j)">Apply for this job ↗</a>
          <p class="small muted">Getting ready? Practise with <a routerLink="/pm-jobs-prep">interview questions and STAR answers</a>.</p>
        </div>
      }@else{
        <h1>This job is no longer open</h1>
        <p class="muted">The posting has closed or been removed. <a routerLink="/jobs">See current openings</a>.</p>
      }
    }@else{<p class="muted">Loading job…</p>}
  </article>`,
  styles:[`
    .job-page{max-width:880px}.back{display:inline-block;margin-bottom:1.5rem;color:var(--accent);font-weight:700}
    h1{font-size:clamp(2rem,4.6vw,3.2rem)!important;line-height:1.1!important;letter-spacing:-.03em!important;margin-bottom:.5rem!important}
    .company{font-size:1.15rem;font-weight:700;color:#d9eef7;margin:0 0 1.5rem}
    .facts{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:1rem;margin:0 0 1rem}
    .facts dt{font-size:.75rem;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:var(--accent)}
    .facts dd{margin:.25rem 0 0;color:#eaf3fc;line-height:1.5}
    section h2,.apply h2{font-size:1.4rem!important;letter-spacing:0!important;line-height:1.25!important;margin:2rem 0 .7rem!important}
    section p,section li{line-height:1.75;color:#d0e0ee}section ul{padding-left:1.2rem;display:grid;gap:.4rem}
    .tag-list{margin-top:1.5rem}
    .apply{margin-top:2.5rem;border-color:#2c6b7d;text-align:center}.apply h2{margin-top:0!important}
    .apply p{color:#d0e0ee;line-height:1.6}.big{font-size:1.05rem;padding:1rem 1.6rem;margin:.5rem 0 1rem}
    .small{font-size:.9rem}.apply a:not(.button),.muted a{color:var(--accent)}
  `]
})
export class JobDetailComponent{
  private seo=inject(TitleStrategy) as SeoTitleStrategy;
  readonly state=toSignal(combineLatest([inject(ActivatedRoute).paramMap,inject(ContentService).load<JobsFile>('jobs.json')]).pipe(
    map(([p,f])=>{const job=f.jobs.find(j=>j.slug===p.get('slug'));return {job,open:!!job&&isOpen(job)};}),
    tap(s=>this.setSeo(s.job,s.open))
  ));
  fmt=formatDate;last=lastDay;ago=(j:Job)=>postedAgo(j.posted);
  apply(j:Job){trackEvent('job_apply_click',{job:j.slug,company:j.company.slice(0,80),from:'detail'});}
  private setSeo(j:Job|undefined,open:boolean){
    if(typeof this.seo.apply!=='function')return;
    const path=j?`jobs/${j.slug}`:'jobs';
    if(!j||!open){this.seo.apply(path,{title:'Job no longer open | PMPORT',description:'This job posting has closed. See current project management, business analysis, data and IT jobs on PMPORT.',noindex:true});return;}
    const d=`${j.title} at ${j.company}, ${j.location} (${j.workMode}). ${j.summary}`;
    this.seo.apply(path,{title:`${j.title} – ${j.company} | PMPORT Jobs`,description:d.length>158?d.slice(0,155)+'…':d,image:'og/jobs.jpg'});
  }
}
