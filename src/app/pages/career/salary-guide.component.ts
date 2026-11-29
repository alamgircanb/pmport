import {Component} from '@angular/core';
import {RouterLink} from '@angular/router';
import {PageFaqComponent} from '../../core/seo/page-faq.component';
import {CareerNavComponent} from './career-nav.component';
import {HOURS_PER_YEAR,SALARY,SalaryRole,annual,formatDate,hourly,money} from './career-data';

/** Canadian wages for PM, BA and agile roles from Government of Canada Job Bank (data in salaries.json). */
@Component({standalone:true,selector:'app-salary-guide',imports:[RouterLink,PageFaqComponent,CareerNavComponent],template:`
<section class="page">
  <header class="page-header"><p class="eyebrow">Career · Salary guide</p><h1>Project manager and business analyst salaries in Canada</h1>
    <p class="lead">Low, median and high wages for project managers, business analysts and scrum masters in every province, from Government of Canada Job Bank data.</p>
    <app-page-faq path="career/salary-guide" part="summary"></app-page-faq>
  </header>
  <app-career-nav></app-career-nav>

  <label class="pick"><span>Province or territory</span>
    <select [value]="province" (change)="province=$any($event.target).value">@for(p of provinces;track p){<option [value]="p">{{p}}</option>}</select></label>

  <div class="table-wrap card">
    <table>
      <caption>Wages in {{province}}. Annual is the hourly wage × {{hoursPerYear.toLocaleString('en-CA')}} hours (37.5 hours a week).</caption>
      <thead><tr><th scope="col">Role</th><th scope="col">Low</th><th scope="col">Median</th><th scope="col">High</th><th scope="col">Median per year</th></tr></thead>
      <tbody>
        @for(r of rows;track r.id){
          @let w=r.wages[province];
          <tr>
            <th scope="row">{{r.label}}<small>NOC {{r.noc}} · data {{r.period}}</small></th>
            @if(w){<td>{{hr(w[0])}}</td><td class="median">{{hr(w[1])}}</td><td>{{hr(w[2])}}</td><td class="median">≈ {{yr(w[1])}}</td>}
            @else{<td colspan="4" class="muted">Not published for this area (too few survey responses)</td>}
          </tr>
        }
      </tbody>
    </table>
  </div>
  <p class="muted note">Hourly wages, Canadian dollars. Low and high show the lower and upper end of the range Job Bank reports. Source: <a href="https://www.jobbank.gc.ca" target="_blank" rel="noopener">Job Bank, Government of Canada</a>, retrieved {{retrieved}}. Each role links to its Job Bank page below.</p>

  <section class="section-block">
    <h2>Compare roles across Canada</h2>
    <div class="bars card">
      @for(r of byMedian;track r.id){
        <div class="bar-row"><span class="name">{{r.label}}</span>
          <span class="track"><span class="range" [style.left.%]="pct(r.wages['Canada'][0])" [style.width.%]="pct(r.wages['Canada'][2])-pct(r.wages['Canada'][0])"></span><span class="dot" [style.left.%]="pct(r.wages['Canada'][1])" [attr.title]="'Median '+hr(r.wages['Canada'][1])"></span></span>
          <span class="val">{{hr(r.wages['Canada'][1])}}/h</span></div>
      }
      <p class="muted legend">Bar: low to high for Canada. Dot: median.</p>
    </div>
  </section>

  <section class="section-block card how">
    <p class="eyebrow">Reading the numbers</p><h2>What changes your salary</h2>
    <ul>
      <li><strong>Industry and role type.</strong> IT and construction project managers earn far more than administrative "project manager" roles that are closer to coordination.</li>
      <li><strong>Experience and certification.</strong> Senior roles sit near the high end. PMP and CBAP are often listed as required or preferred for those roles. See the <a routerLink="/career/paths">career paths</a>.</li>
      <li><strong>Province and city.</strong> Large cities and the territories usually pay more. Compare with the cost of living where you plan to work.</li>
      <li><strong>Contract work.</strong> Contract day rates are higher but include no benefits or paid leave. These figures are for employees.</li>
    </ul>
    <h3>Sources by role</h3>
    <ul class="sources">@for(r of roles;track r.id){<li><a [href]="r.source" target="_blank" rel="noopener">{{r.jobBankTitle}}</a> (NOC {{r.noc}}, {{r.period}})</li>}</ul>
  </section>
  <app-page-faq path="career/salary-guide"></app-page-faq>
</section>`,styles:[`
.pick{display:inline-flex;flex-direction:column;gap:.35rem;font-size:.9rem;color:var(--muted);margin-bottom:1rem}
.pick select{background:#0b2340;color:#eaf3fc;border:1px solid #3b5874;border-radius:8px;padding:.55rem .7rem;font:inherit;min-width:240px}
.table-wrap{padding:0;overflow-x:auto}
table{width:100%;border-collapse:collapse;min-width:620px}
caption{text-align:left;padding:1rem 1.2rem .5rem;color:var(--muted);font-size:.85rem}
th,td{padding:.75rem 1.2rem;text-align:right;border-top:1px solid #1b4267;white-space:nowrap}
thead th{color:var(--muted);font-size:.8rem;text-transform:uppercase;letter-spacing:.06em;border-top:none}
th[scope=row],thead th:first-child{text-align:left;white-space:normal}
th[scope=row]{color:#fff;font-weight:700}th small{display:block;color:var(--muted);font-weight:400;font-size:.75rem;margin-top:.15rem}
td.median{color:#fff;font-weight:700}td[colspan]{text-align:left;white-space:normal}
.note{font-size:.85rem;margin-top:.75rem}.note a,.how a{color:var(--accent)}
.bars{padding:1.2rem}
.bar-row{display:grid;grid-template-columns:minmax(140px,240px) 1fr 70px;gap:.8rem;align-items:center;padding:.45rem 0}
.name{font-size:.9rem;color:#c5d4e5}.val{text-align:right;font-weight:700;color:#fff;font-size:.9rem}
.track{position:relative;height:10px;background:#0b2340;border-radius:5px}
.range{position:absolute;top:0;bottom:0;background:#2b6f8f;border-radius:5px}
.dot{position:absolute;top:50%;width:14px;height:14px;margin:-7px 0 0 -7px;border-radius:50%;background:var(--accent);border:2px solid #041223}
.legend{font-size:.8rem;margin:.6rem 0 0}
.how ul{margin:1rem 0;padding-left:1.2rem;line-height:1.75;color:#c5d4e5}
.how h2{font-size:clamp(1.6rem,3vw,2.2rem)!important}.how h3{margin-top:1.5rem}
.sources{font-size:.9rem}
@media(max-width:600px){.bar-row{grid-template-columns:1fr 64px}.bar-row .track{grid-column:1/-1;grid-row:2}}
`]})
export class SalaryGuideComponent{
  readonly roles=SALARY.roles;
  readonly provinces=SALARY.provinces;
  readonly retrieved=formatDate(SALARY.retrieved);
  readonly hoursPerYear=HOURS_PER_YEAR;
  province='Canada';
  readonly byMedian=[...this.roles].sort((a,b)=>b.wages['Canada'][1]-a.wages['Canada'][1]);
  private readonly max=Math.max(...this.roles.map(r=>r.wages['Canada'][2]));
  get rows():SalaryRole[]{return this.roles;}
  pct(v:number){return v/this.max*100;}
  hr=hourly;
  yr(v:number){return money(annual(v));}
}
