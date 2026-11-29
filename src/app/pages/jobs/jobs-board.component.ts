import {Component,inject} from '@angular/core';
import {toSignal} from '@angular/core/rxjs-interop';
import {FormsModule} from '@angular/forms';
import {RouterLink} from '@angular/router';
import {map} from 'rxjs';
import {ContentService} from '../../core/services/content.service';
import {trackEvent} from '../../core/analytics';
import {isOpen,lastDay,formatDate,postedAgo,type Job,type JobsFile} from './jobs';

/** Career › Job board: open project management, business analysis, data and IT jobs, newest first. */
@Component({
  standalone:true,selector:'app-jobs-board',imports:[FormsModule,RouterLink],
  template:`
  <section class="page jobs">
    <header class="page-header"><p class="eyebrow">Career · Job board</p><h1>Jobs for project, BA, data and IT professionals</h1>
      <p class="lead">Selected openings in project management, business analysis, data analytics and IT, with a focus on Saskatchewan and remote roles in Canada. Read the full job details here, then apply on the employer's own page. Closed jobs are removed automatically.</p></header>

    <div class="who grid two">
      <div class="card"><p class="eyebrow">For job seekers</p><h3>Job seeker profiles</h3><p class="muted">Profiles, saved jobs and job alerts are coming soon. For now, browse the openings below and use <a routerLink="/pm-jobs-prep">Job prep</a> to get ready for the interview.</p><span class="soon">Coming soon</span></div>
      <div class="card"><p class="eyebrow">For employers</p><h3>Employer profiles &amp; job posts</h3><p class="muted">Employer accounts for posting jobs directly are coming soon. Hiring for a project, BA, data or IT role? <a routerLink="/about-pmport">Contact PMPORT</a> to have it listed.</p><span class="soon">Coming soon</span></div>
    </div>

    <div class="tools">
      <label class="sr-only" for="job-q">Search jobs</label>
      <input id="job-q" type="search" [(ngModel)]="q" placeholder="Search title, company, skill or city…" autocomplete="off">
      <select [(ngModel)]="cat" aria-label="Filter by profession"><option value="">All professions</option>@for(c of categories();track c){<option [value]="c">{{c}}</option>}</select>
      <select [(ngModel)]="mode" aria-label="Filter by work arrangement"><option value="">Onsite, hybrid or remote</option><option>Remote</option><option>Hybrid</option><option>Onsite</option></select>
    </div>

    @if(jobs();as all){
      <p class="count" aria-live="polite">{{filtered(all).length}} open job{{filtered(all).length===1?'':'s'}}</p>
      <div class="list">
        @for(j of filtered(all);track j.slug){
          <article class="job card">
            <p class="cat">{{j.category}}</p>
            <h2><a [routerLink]="'/jobs/'+j.slug">{{j.title}}</a></h2>
            <p class="company">{{j.company}}</p>
            <ul class="meta"><li>📍 {{j.location}}</li><li>🏢 {{j.workMode}}</li><li>🗂 {{j.type}}</li>@if(j.salary){<li>💲 {{j.salary}}</li>}</ul>
            <p class="summary">{{j.summary}}</p>
            <p class="dates">{{ago(j)}} · @if(j.closes){Closes {{fmt(j.closes)}}}@else{Listed until {{fmt(last(j))}}}</p>
            <div class="row"><a class="button secondary small" [routerLink]="'/jobs/'+j.slug">View full job</a><a class="button primary small" [href]="j.applyUrl" target="_blank" rel="noopener noreferrer" (click)="apply(j)">Apply ↗</a></div>
          </article>
        }
      </div>
      @if(!filtered(all).length){<p class="empty">No open jobs match. Try another word or clear the filters.</p>}
    }@else{<p class="muted">Loading jobs…</p>}

    <p class="note muted">PMPORT lists jobs to help the community and does not take applications or fees. Job details are summarised from the original posting; always check the employer's page before you apply.</p>
  </section>`,
  styles:[`
    .who{margin-bottom:2rem}.who .card{position:relative}.who h3{font-size:1.2rem}.who a{color:var(--accent)}
    .soon{display:inline-block;margin-top:.3rem;padding:.3rem .65rem;border-radius:99px;background:#102f50;color:var(--accent);font-size:.75rem;font-weight:800;letter-spacing:.05em;text-transform:uppercase}
    .tools{display:flex;gap:.6rem;flex-wrap:wrap;margin-bottom:1rem}
    .tools input{flex:1;min-width:220px}.tools input,.tools select{border:1px solid #315370;background:#071a30;color:#fff;border-radius:10px;padding:.8rem;font-size:1rem}
    .count{color:var(--muted);font-size:.9rem}
    .list{display:grid;gap:1rem}
    .job h2{font-size:1.35rem!important;letter-spacing:0!important;line-height:1.3!important;margin:.2rem 0 .2rem!important}
    .job h2 a{text-decoration:none}.job h2 a:hover,.job h2 a:focus-visible{color:var(--accent)}
    .cat{margin:0;font-size:.72rem;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:var(--accent)}
    .company{margin:0 0 .6rem;color:#d9eef7;font-weight:700}
    .meta{display:flex;flex-wrap:wrap;gap:.4rem .9rem;padding:0;margin:0 0 .7rem;list-style:none;color:#b1c3d7;font-size:.9rem}
    .summary{color:#d0e0ee;line-height:1.65;margin:0 0 .6rem}
    .dates{color:var(--muted);font-size:.85rem;margin:0 0 .9rem}
    .row{display:flex;gap:.6rem;flex-wrap:wrap}
    .note{margin-top:2rem;font-size:.9rem}
    @media(max-width:520px){.row .button{width:auto;flex:1}}
  `]
})
export class JobsBoardComponent{
  readonly jobs=toSignal(inject(ContentService).load<JobsFile>('jobs.json').pipe(
    map(f=>f.jobs.filter(j=>isOpen(j)).sort((a,b)=>b.posted.localeCompare(a.posted)))
  ));
  q='';cat='';mode='';
  categories(){return [...new Set((this.jobs()??[]).map(j=>j.category))].sort();}
  filtered(all:Job[]){
    const q=this.q.trim().toLowerCase();
    return all.filter(j=>(!this.cat||j.category===this.cat)
      &&(!this.mode||j.workMode.toLowerCase().startsWith(this.mode.toLowerCase()))
      &&(!q||[j.title,j.company,j.location,j.summary,...(j.tags??[])].join(' ').toLowerCase().includes(q)));
  }
  fmt=formatDate;last=lastDay;ago=(j:Job)=>postedAgo(j.posted);
  apply(j:Job){trackEvent('job_apply_click',{job:j.slug,company:j.company.slice(0,80),from:'board'});}
}
