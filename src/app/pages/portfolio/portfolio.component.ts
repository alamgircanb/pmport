import {AsyncPipe} from '@angular/common';
import {Component,inject} from '@angular/core';
import {map,combineLatest} from 'rxjs';
import {ActivatedRoute} from '@angular/router';
import {PortfolioArea,WorkItem} from '../../core/models/portfolio.models';
import {ContentService} from '../../core/services/content.service';

// A featured work item together with the portfolio area it belongs to.
interface FeaturedWork{work:WorkItem;area:PortfolioArea}

@Component({
  standalone:true,
  selector:'app-portfolio',
  imports:[AsyncPipe],
  template:`
    <section class="page">
      <header class="page-header">
        <p class="eyebrow">Portfolio</p>
        <h1>{{heading}}</h1>
        <p class="lead">Explore projects spanning business analysis, technology, project leadership and applied learning.</p>
        <div class="actions">
          <a class="button secondary" href="https://github.com/hossain8078" target="_blank" rel="noreferrer">hossain8078 GitHub ↗</a>
          <a class="button secondary" href="https://github.com/alamgircanb" target="_blank" rel="noreferrer">alamgircanb GitHub ↗</a>
        </div>
      </header>

      @if(areas$|async;as areas){
        @let featured=featuredOf(areas);

        <!-- Quick-jump chips so visitors can go straight to the area they care about. -->
        <nav class="jump" aria-label="Jump to a portfolio area">
          @if(featured.length){<button type="button" class="chip hot" (click)="jump('recent-work')">★ Recent final projects</button>}
          @for(area of areas;track area.id){
            <button type="button" class="chip" (click)="jump(area.id)">{{area.number}} · {{area.category}}</button>
          }
        </nav>

        <!-- Recent final projects: every work item with "featured": true in portfolio.json. -->
        @if(featured.length){
          <section id="recent-work" class="recent" aria-labelledby="recent-title">
            <p class="eyebrow">Latest work</p>
            <h2 id="recent-title">Recent final projects</h2>
            <p class="muted">My newest capstone and final projects, each with full source code and a README explaining how it works.</p>
            <div class="feature-grid">
              @for(f of featured;track f.work.title){
                <article class="feature card">
                  <div class="meta">
                    @if(f.work.type){<span class="badge">{{f.work.type}}</span>}
                    @if(f.work.term){<span class="term">{{f.work.term}}</span>}
                  </div>
                  <h3>{{f.work.title}}</h3>
                  @if(f.work.course){<p class="course">{{f.work.course}}</p>}
                  <p class="desc">{{f.work.description}}</p>
                  @if(f.work.highlight){<p class="highlight">✓ {{f.work.highlight}}</p>}
                  @if(f.work.tags?.length){<ul class="tag-list">@for(t of f.work.tags ?? [];track t){<li class="tag">{{t}}</li>}</ul>}
                  <div class="feature-foot">
                    <span class="area-name">{{f.area.category}}</span>
                    @if(f.work.repositoryUrl){
                      <a class="button small primary" [href]="f.work.repositoryUrl" target="_blank" rel="noreferrer" [attr.aria-label]="'View ' + f.work.title + ' on GitHub'">{{linkLabel(f.work)}}</a>
                    }
                  </div>
                </article>
              }
            </div>
          </section>
        }

        <div class="areas">
          @for(area of areas;track area.id){
            <article class="work card" [id]="area.id">
              <img [src]="area.image" [alt]="area.imageAlt" loading="lazy">
              <div>
                <span class="eyebrow">{{area.number}} / {{area.category}}</span>
                <h2>{{area.category}}</h2>
                <p class="muted">{{area.description}}</p>
                <ul class="tag-list">@for(tool of area.tools;track tool){<li class="tag">{{tool}}</li>}</ul>

                <!-- This list becomes scrollable as more projects are added. -->
                <div class="items scroll-list" tabindex="0">
                  @for(work of sorted(area.workItems);track work.title){
                    <div class="item">
                      <div>
                        @if(work.type||work.term){
                          <div class="meta">
                            @if(work.type){<span class="badge" [class.featured]="work.featured">{{work.type}}</span>}
                            @if(work.course){<span class="term">{{work.course}}</span>}
                            @if(work.term){<span class="term">· {{work.term}}</span>}
                          </div>
                        }
                        <strong>{{work.title}}</strong>
                        <p>{{work.description}}</p>
                        @if(work.tags?.length){<ul class="mini-tags">@for(t of work.tags ?? [];track t){<li>{{t}}</li>}</ul>}
                      </div>
                      @if(work.repositoryUrl){
                        <a class="button small secondary" [href]="work.repositoryUrl" target="_blank" rel="noreferrer">{{linkLabel(work)}}</a>
                      }@else{
                        <span class="placeholder">Add repository URL</span>
                      }
                    </div>
                  }
                </div>
              </div>
            </article>
          }
        </div>
      }
    </section>
  `,
  styles:[`
    .jump{display:flex;flex-wrap:wrap;gap:.55rem;margin:0 0 2.5rem}
    .chip{background:#0b2340;border:1px solid var(--line);color:#d4e3f1;border-radius:99px;padding:.5rem .9rem;font-size:.82rem;font-weight:700;cursor:pointer}
    .chip:hover{border-color:var(--accent);color:#fff}
    .chip.hot{background:rgba(73,204,225,.14);border-color:var(--accent);color:var(--accent)}
    .recent{margin-bottom:3rem;scroll-margin-top:5rem}
    .recent h2{font-size:clamp(1.8rem,3.5vw,2.8rem)}
    .feature-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:1rem;margin-top:1.4rem}
    .feature{display:flex;flex-direction:column;gap:.15rem;padding:1.3rem;transition:transform .2s,border-color .2s}
    .feature:hover{transform:translateY(-3px);border-color:var(--accent)}
    .feature h3{font-size:1.15rem;margin:.55rem 0 .25rem}
    .course{margin:0;color:var(--accent);font-size:.82rem;font-weight:700}
    .desc{color:var(--muted);font-size:.88rem;line-height:1.6;margin:.6rem 0}
    .highlight{margin:0 0 .4rem;color:#bff0c8;font-size:.82rem;font-weight:700}
    .feature .tag-list{margin:.4rem 0 .8rem}
    .feature-foot{margin-top:auto;display:flex;justify-content:space-between;align-items:center;gap:.6rem;border-top:1px solid var(--line);padding-top:.85rem}
    .area-name{color:#7f9ab4;font-size:.74rem;line-height:1.35}
    .meta{display:flex;flex-wrap:wrap;align-items:center;gap:.45rem;margin-bottom:.35rem}
    .badge{background:#16385d;color:#d4e3f1;border-radius:6px;padding:.18rem .5rem;font-size:.7rem;font-weight:800;text-transform:uppercase;letter-spacing:.06em}
    .feature .badge,.badge.featured{background:var(--accent);color:#031220}
    .term{color:#8fa8c0;font-size:.76rem}
    .mini-tags{display:flex;flex-wrap:wrap;gap:.35rem;list-style:none;padding:0;margin:.3rem 0 0}
    .mini-tags li{font-size:.7rem;color:#a9c0d6;border:1px solid #23496f;border-radius:99px;padding:.12rem .5rem}
    .areas{display:grid;gap:1.5rem}
    .work{display:grid;grid-template-columns:minmax(230px,.75fr) 1.25fr;gap:2rem;scroll-margin-top:5rem}
    .work>img{width:100%;height:100%;max-height:420px;object-fit:contain;object-position:center;border-radius:13px;background:#06182c}
    .work h2{font-size:clamp(1.8rem,4vw,3.2rem)}
    code{color:var(--accent)}
    .items{max-height:420px;margin-top:1.2rem}
    .item{border-top:1px solid var(--line);padding:1rem 0;display:flex;justify-content:space-between;gap:1rem;align-items:center}
    .item p{margin:.35rem 0;color:var(--muted);font-size:.87rem}
    .item .button{flex-shrink:0;white-space:nowrap}
    .placeholder{color:#7590aa;font-size:.76rem}
    @media(max-width:760px){.work{grid-template-columns:1fr}.work>img{max-height:300px}.item{flex-direction:column;align-items:flex-start}}
  `]
})
export class PortfolioComponent{
  private readonly content=inject(ContentService);
  private readonly route=inject(ActivatedRoute);
  get heading(){return this.route.snapshot.data['area']==='course'?'Course Work':this.route.snapshot.data['area']==='professional'?'Professional Work':'Selected work'}

  // Portfolio content lives in public/data/portfolio.json so new work can be
  // added without changing this component. Lower priority numbers appear first.
  readonly areas$=combineLatest([this.content.load<PortfolioArea[]>('portfolio.json'),inject(ActivatedRoute).data]).pipe(map(([areas,data])=>areas.filter(a=>data['area']==='course'?a.id!=='project-program-change-leadership':data['area']==='professional'?a.id==='project-program-change-leadership':true).sort((a,b)=>a.priority-b.priority)));

  sorted<T extends {priority:number}>(items:T[]):T[]{
    return [...items].sort((a,b)=>a.priority-b.priority);
  }

  // Collects featured items from the visible areas, in area order then item priority.
  featuredOf(areas:PortfolioArea[]):FeaturedWork[]{
    return areas.flatMap(area=>this.sorted(area.workItems).filter(w=>w.featured).map(work=>({work,area})));
  }

  // GitHub links say so; any other link gets a neutral label.
  linkLabel(work:WorkItem):string{
    return work.repositoryUrl?.includes('github.com')?'View on GitHub ↗':'Open ↗';
  }

  // Smooth-scrolls to a section without changing the route.
  jump(id:string){
    document.getElementById(id)?.scrollIntoView({behavior:'smooth',block:'start'});
  }
}
