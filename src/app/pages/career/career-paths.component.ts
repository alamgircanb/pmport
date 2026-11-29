import {Component} from '@angular/core';
import {RouterLink} from '@angular/router';
import {PageFaqComponent} from '../../core/seo/page-faq.component';
import {CareerNavComponent} from './career-nav.component';
import {PATHS,annual,money,salaryRole} from './career-data';

/** Step-by-step career roadmaps for project management, business analysis and agile delivery (data in career-paths.json). */
@Component({standalone:true,selector:'app-career-paths',imports:[RouterLink,PageFaqComponent,CareerNavComponent],template:`
<section class="page">
  <header class="page-header"><p class="eyebrow">Career · Career paths</p><h1>Project management and business analysis career paths</h1>
    <p class="lead">Where each role leads, what you do at each step, which certification fits, and how to practise for it on PMPORT for free.</p>
    <app-page-faq path="career/paths" part="summary"></app-page-faq>
  </header>
  <app-career-nav></app-career-nav>

  <div class="filter" role="group" aria-label="Show career path">
    @for(p of paths;track p.id){<a [href]="'#'+p.id" (click)="go($event,p.id)">{{p.label}}</a>}
  </div>

  @for(p of paths;track p.id){
    <section class="path" [id]="p.id" [style.--pc]="p.color" [attr.aria-labelledby]="p.id+'-title'">
      <h2 [id]="p.id+'-title'">{{p.label}}</h2><p class="muted intro">{{p.intro}}</p>
      <ol class="steps">
        @for(s of p.steps;track s.role;let i=$index){
          <li class="step card">
            <div class="meta"><span class="num">{{i+1}}</span><span class="stage">{{s.stage}}</span><span class="muted">{{s.years}}</span></div>
            <h3>{{s.role}}</h3><p>{{s.does}}</p>
            <ul class="skills">@for(k of s.skills;track k){<li>{{k}}</li>}</ul>
            <dl>
              <dt>Certification to aim for</dt><dd><a [routerLink]="s.cert.path">{{s.cert.code}}</a>. {{s.cert.note}}</dd>
              <dt>Practise on PMPORT</dt><dd>@for(x of s.practice;track x.path;let last=$last){<a [routerLink]="x.path">{{x.label}}</a>@if(!last){ · }}</dd>
              @if(pay(s.salary);as m){<dt>Typical pay in Canada</dt><dd>Median {{m.text}} for "{{m.label}}". <a routerLink="/career/salary-guide">By province</a></dd>}
            </dl>
          </li>
        }
      </ol>
    </section>
  }

  <section class="section-block card how">
    <p class="eyebrow">Moving up</p><h2>Five habits that move a PM or BA career forward</h2>
    <ol>
      <li><strong>Keep a results log.</strong> Write down each project's numbers (budget saved, time cut, adoption rate). They become your resume bullets and <a routerLink="/pm-jobs-prep">STAR interview answers</a>.</li>
      <li><strong>Learn one data skill.</strong> SQL, Excel and Power BI show up in many PM and BA postings. Practise them in <a routerLink="/pm-datalab">DataLab</a>.</li>
      <li><strong>Certify when the experience is there.</strong> CAPM and ECBA need no experience. PMP and CBAP need years of it, so log your hours as you go.</li>
      <li><strong>Ask for the next-level work.</strong> Volunteer to run the risk workshop, the vendor meeting or the status report before you have the title.</li>
      <li><strong>Network locally.</strong> PMI and IIBA chapters run events across Canada. See <a routerLink="/events">events</a>, then browse <a routerLink="/career/pm-ba-jobs">current jobs</a>.</li>
    </ol>
  </section>
  <app-page-faq path="career/paths"></app-page-faq>
</section>`,styles:[`
.filter{display:flex;flex-wrap:wrap;gap:.45rem;margin-bottom:2rem}
.filter a{border:1px solid #3b5874;color:#c9d9e7;border-radius:8px;padding:.5rem .85rem;text-decoration:none;font-weight:600}
.filter a:hover{border-color:var(--accent);color:#fff}
.path{margin-bottom:3rem;scroll-margin-top:80px}
.path>h2{font-size:clamp(1.6rem,3vw,2.2rem)!important;margin-bottom:.3rem;border-left:5px solid var(--pc);padding-left:.7rem}
.intro{max-width:760px}
.steps{list-style:none;margin:1rem 0 0;padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:1rem;counter-reset:none}
.step{display:flex;flex-direction:column;gap:.45rem;padding:1.15rem;border-top:4px solid var(--pc)}
.meta{display:flex;gap:.5rem;align-items:center;font-size:.8rem}
.num{display:inline-grid;place-items:center;width:24px;height:24px;border-radius:50%;background:var(--pc);color:#041223;font-weight:800}
.stage{color:var(--pc);font-weight:800;text-transform:uppercase;letter-spacing:.06em}
.step h3{margin:0!important;font-size:1.12rem;line-height:1.3}.step p{margin:0;color:#c5d4e5;font-size:.93rem;line-height:1.6}
.skills{list-style:none;padding:0;margin:.2rem 0;display:flex;flex-wrap:wrap;gap:.3rem}
.skills li{background:#0b2340;border:1px solid #1b4267;border-radius:6px;padding:.1rem .45rem;font-size:.78rem;color:#c5d4e5}
dl{margin:.3rem 0 0;font-size:.88rem}dt{color:var(--muted);font-size:.75rem;text-transform:uppercase;letter-spacing:.06em;margin-top:.6rem}
dd{margin:.15rem 0 0;color:#c5d4e5;line-height:1.55}dd a,.how a{color:var(--accent)}
.how ol{margin:1rem 0 0;padding-left:1.2rem;line-height:1.75;color:#c5d4e5}
.how h2{font-size:clamp(1.6rem,3vw,2.2rem)!important}
`]})
export class CareerPathsComponent{
  readonly paths=PATHS;
  pay(id:string){const r=salaryRole(id);const w=r?.wages['Canada'];return r&&w?{label:r.jobBankTitle,text:`$${w[1].toFixed(2)}/h (≈ ${money(annual(w[1]))} a year)`}:null;}
  go(e:Event,id:string){e.preventDefault();document.getElementById(id)?.scrollIntoView({behavior:'smooth',block:'start'});history.replaceState(null,'','#'+id);}
}
