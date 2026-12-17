import {AsyncPipe} from '@angular/common';
import {Component,inject} from '@angular/core';
import {ActivatedRoute,RouterLink} from '@angular/router';
import {combineLatest,map} from 'rxjs';
import {PortfolioArea,featuredWork} from '../../core/models/portfolio.models';
import {ContentService} from '../../core/services/content.service';

/** One case study page. The content comes from the matching "slug" in public/data/portfolio.json. */
@Component({
  standalone:true,
  selector:'app-case-study',
  imports:[AsyncPipe,RouterLink],
  template:`
    @if(view$|async;as v){
      <section class="page">
        @if(v.item;as f){
          @if(f.work.caseStudy;as c){
            <header class="page-header">
              <p class="eyebrow">Case study · {{f.area.category}}</p>
              <h1>{{f.work.title}}</h1>
              <p class="lead">{{f.work.description}}</p>
              <p class="facts">{{f.work.type}} · {{f.work.course}} · {{f.work.term}}</p>
              <div class="actions">
                @for(l of c.links;track l.url){<a class="button" [class.primary]="$first" [class.secondary]="!$first" [href]="l.url" target="_blank" rel="noreferrer">{{l.label}} ↗</a>}
              </div>
            </header>
            <img class="hero" [src]="f.work.image" [alt]="f.work.imageAlt" width="1200" height="675">
            <div class="body">
              <div>
                <h2>The problem</h2><p>{{c.problem}}</p>
                <h2>What {{team(c.role)?'we':'I'}} did</h2><ul>@for(t of c.did;track t){<li>{{t}}</li>}</ul>
                <h2>Result</h2><ul>@for(t of c.result;track t){<li>{{t}}</li>}</ul>
                @if(c.note){<p class="note">{{c.note}}</p>}
              </div>
              <aside class="card">
                <h3>My role</h3><p>{{c.role}}</p>
                <h3>Skills and tools</h3><ul class="tag-list">@for(t of f.work.tags ?? [];track t){<li class="tag">{{t}}</li>}</ul>
              </aside>
            </div>
            @if(c.gallery?.length){
              <section class="gallery" aria-labelledby="deliverables">
                <h2 id="deliverables">Deliverables I produced</h2>
                <p>Select a diagram to open it full size.</p>
                <div class="grid">
                  @for(g of c.gallery;track g.image){
                    <figure>
                      <a [href]="g.image" target="_blank" rel="noopener" [attr.aria-label]="'Open full size: '+g.title"><img [src]="g.image" [alt]="g.imageAlt" [attr.width]="g.width" [attr.height]="g.height" loading="lazy"></a>
                      <figcaption><h3>{{g.title}}</h3><p>{{g.text}}</p></figcaption>
                    </figure>
                  }
                </div>
              </section>
            }
            <nav class="pager" aria-label="More case studies">
              <a routerLink="/portfolio">← All work</a>
              @if(v.next;as n){<a [routerLink]="['/portfolio',n.work.slug]">Next: {{n.work.title}} →</a>}
            </nav>
          }
        }@else{
          <header class="page-header"><p class="eyebrow">Portfolio</p><h1>Project not found</h1><p class="lead">This case study may have moved.</p><a class="button primary" routerLink="/portfolio">See all work</a></header>
        }
      </section>
    }
  `,
  styles:[`
    .page h1{font-size:clamp(2.2rem,4.6vw,4rem)}
    .facts{color:#8fa8c0;font-size:.9rem;margin:0 0 1.2rem}
    .hero{display:block;width:100%;height:auto;border-radius:18px;border:1px solid var(--line);background:#fff}
    .body{display:grid;grid-template-columns:minmax(0,1.9fr) minmax(0,1fr);gap:2.5rem;align-items:start;margin-top:2.5rem}
    .body h2{font-size:clamp(1.4rem,2.4vw,1.9rem);margin:0 0 .8rem}
    .body p,.body li{color:#c3d3e3;line-height:1.7}
    .body p,.body ul{margin:0 0 2rem}
    .body div>ul{padding-left:1.2rem}.body div>ul li{margin-bottom:.5rem}
    .body .note{color:var(--muted);font-size:.9rem}
    aside h3{margin:0 0 .5rem;font-size:1.05rem}aside .tag-list{margin:0}
    .gallery{margin-top:1rem;padding-top:2rem;border-top:1px solid var(--line)}
    .gallery h2{font-size:clamp(1.4rem,2.4vw,1.9rem);margin:0 0 .4rem}.gallery p{color:#c3d3e3;line-height:1.6;margin:0}
    .grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:2rem 1.5rem;margin:1.5rem 0 2.5rem}
    .grid figure{margin:0}.grid figure:first-child{grid-column:1/-1}
    .grid a{display:block;background:#fff;border:1px solid var(--line);border-radius:14px;overflow:hidden}.grid a:hover,.grid a:focus-visible{border-color:var(--accent)}
    .grid img{display:block;width:100%;height:340px;object-fit:contain}.grid figure:first-child img{height:auto}
    .grid h3{font-size:1.1rem;margin:.9rem 0 .3rem}
    .pager{display:flex;flex-wrap:wrap;justify-content:space-between;gap:1rem;margin-top:1.5rem;padding-top:1.5rem;border-top:1px solid var(--line)}
    .pager a{color:var(--accent);font-weight:700;text-decoration:none;min-height:44px;display:inline-flex;align-items:center}.pager a:hover{text-decoration:underline}
    @media(max-width:820px){.body{grid-template-columns:1fr;gap:1rem}aside{order:-1}.grid{grid-template-columns:1fr}.grid img{height:auto}}
  `]
})
export class CaseStudyComponent{
  readonly view$=combineLatest([inject(ContentService).load<PortfolioArea[]>('portfolio.json'),inject(ActivatedRoute).paramMap]).pipe(map(([areas,params])=>{
    const list=featuredWork(areas).filter(f=>f.work.slug&&f.work.caseStudy);
    const i=list.findIndex(f=>f.work.slug===params.get('slug'));
    return {item:i<0?undefined:list[i],next:i<0?undefined:list[(i+1)%list.length]};
  }));
  /** Team projects say "we", individual ones say "I". */
  team(role:string){return !role.startsWith('Individual')}
}
