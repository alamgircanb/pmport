import {Component} from '@angular/core';
import {RouterLink} from '@angular/router';
import {trackEvent} from '../../core/analytics';
import {PageFaqComponent} from '../../core/seo/page-faq.component';
import {CareerNavComponent} from './career-nav.component';
import {Job,PATHS,annual,formatDate,money,openJobs,salaryRole} from './career-data';

/** Landing page for the Career section: jobs, salaries, career paths and interview prep. */
@Component({standalone:true,selector:'app-career-hub',imports:[RouterLink,PageFaqComponent,CareerNavComponent],template:`
<section class="page">
  <header class="page-header"><p class="eyebrow">Career</p><h1>Grow your project management and business analysis career</h1>
    <p class="lead">Current PM and BA jobs in Canada with direct employer links, real salary data by province, step-by-step career paths and interview practice. All free.</p>
    <app-page-faq path="career" part="summary"></app-page-faq>
  </header>
  <app-career-nav></app-career-nav>

  <div class="tiles">
    @for(t of tiles;track t.path){
      <a class="tile card" [routerLink]="t.path"><span class="big">{{t.big}}</span><h2>{{t.title}}</h2><p class="muted">{{t.text}}</p><span class="go">{{t.cta}} →</span></a>
    }
  </div>

  <section class="section-block">
    <div class="row-head"><h2>Latest jobs</h2><a routerLink="/career/pm-ba-jobs">See all {{jobs.length}} jobs →</a></div>
    @if(latest.length){
      <ul class="latest">
        @for(j of latest;track j.id){
          <li class="card"><div><strong>{{j.title}}</strong><span class="muted">{{j.company}} · {{j.location}} · {{j.mode}}</span></div>
            <a class="button small secondary" [href]="j.apply" target="_blank" rel="noopener" (click)="apply(j)">Apply ↗</a></li>
        }
      </ul>
    }@else{<p class="muted">New jobs are being checked. See the <a routerLink="/career/pm-ba-jobs">job board</a> soon.</p>}
  </section>

  <section class="section-block">
    <div class="row-head"><h2>Career paths</h2><a routerLink="/career/paths">Open the roadmaps →</a></div>
    <div class="paths">
      @for(p of paths;track p.id){
        <a class="path card" [routerLink]="'/career/paths'" [fragment]="p.id" [style.--pc]="p.color"><h3>{{p.label}}</h3>
          <ol>@for(s of p.steps;track s.role){<li>{{s.role}}</li>}</ol></a>
      }
    </div>
  </section>
  <app-page-faq path="career"></app-page-faq>
</section>`,styles:[`
.tiles{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:1rem}
.tile{display:flex;flex-direction:column;gap:.4rem;padding:1.3rem;text-decoration:none;color:inherit;border-top:4px solid var(--accent);transition:transform .15s}
.tile:hover,.tile:focus-visible{transform:translateY(-2px)}
.big{font-size:1.9rem;font-weight:800;color:var(--accent);line-height:1.1}
.tile h2{margin:0!important;font-size:1.2rem!important}.tile p{margin:0;flex:1}
.go{color:var(--accent);font-weight:700;margin-top:.4rem}
.row-head{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:baseline;gap:.5rem;margin-bottom:1rem}
.row-head h2{margin:0}.row-head a{color:var(--accent);font-weight:700;text-decoration:none}
.latest{list-style:none;margin:0;padding:0;display:grid;gap:.6rem}
.latest li{display:flex;justify-content:space-between;align-items:center;gap:1rem;padding:.9rem 1.1rem}
.latest strong{display:block;color:#fff}.latest span{font-size:.88rem}
.paths{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:1rem}
.path{padding:1.2rem;text-decoration:none;color:inherit;border-top:4px solid var(--pc)}
.path h3{margin:0 0 .5rem!important;color:#fff}.path ol{margin:0;padding-left:1.2rem;color:#c5d4e5;line-height:1.8;font-size:.92rem}
.muted a{color:var(--accent)}
@media(max-width:600px){.latest li{flex-direction:column;align-items:flex-start}}
`]})
export class CareerHubComponent{
  readonly jobs=openJobs();
  readonly latest=this.jobs.slice(0,4);
  readonly paths=PATHS;
  private readonly itPm=salaryRole('it-pm')!.wages['Canada'][1];
  readonly tiles=[
    {path:'/career/pm-ba-jobs',big:String(this.jobs.length),title:'PM & BA jobs',text:'Hand-picked openings in Canada. Apply directly on the employer\'s own careers site.',cta:'Browse jobs'},
    {path:'/career/salary-guide',big:money(annual(this.itPm)),title:'Salary guide',text:'Median yearly pay for an IT project manager in Canada. See 7 roles in every province.',cta:'Compare salaries'},
    {path:'/career/paths',big:String(PATHS.length),title:'Career paths',text:'Roadmaps for PM, BA and agile roles, from coordinator to PMO lead, with the certification and free practice for each step.',cta:'Plan your path'},
    {path:'/pm-jobs-prep',big:'51',title:'Interview prep',text:'Behavioural interview questions with sample STAR answers for PMs.',cta:'Practise answers'}];
  apply(j:Job){trackEvent('job_apply_click',{job:j.id,company:j.company,from:'career_hub'});}
  date=formatDate;
}
