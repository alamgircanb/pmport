import {AsyncPipe} from '@angular/common';
import {Component,HostListener,inject} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {map,combineLatest,tap} from 'rxjs';
import {ActivatedRoute,RouterLink,RouterLinkActive} from '@angular/router';
import {FeaturedWork,PortfolioArea,WorkItem,featuredWork} from '../../core/models/portfolio.models';
import {ContentService} from '../../core/services/content.service';

@Component({
  standalone:true,
  selector:'app-portfolio',
  imports:[AsyncPipe,FormsModule,RouterLink,RouterLinkActive],
  template:`
    <section class="page">
      <header class="page-header">
        <p class="eyebrow">Portfolio</p>
        <h1>{{heading}}</h1>
        <p class="lead">{{lead}}</p>
        <div class="actions">
          <a class="button primary" routerLink="/about">About me</a>
          <a class="button secondary" href="https://github.com/alamgircanb" target="_blank" rel="noreferrer">GitHub: professional ↗</a>
          <a class="button secondary" href="https://github.com/hossain8078" target="_blank" rel="noreferrer">GitHub: academic ↗</a>
        </div>
      </header>

      <!-- View tabs: switch between all work, course work and professional work without the sidebar. -->
      <nav class="views" aria-label="Portfolio views">
        <a routerLink="/portfolio" routerLinkActive="on" [routerLinkActiveOptions]="{exact:true}">All work</a>
        <a routerLink="/portfolio/professional-work" routerLinkActive="on">Professional work</a>
        <a routerLink="/portfolio/course-work" routerLinkActive="on">Course work</a>
      </nav>

      @if(areas$|async;as areas){
        @let featured=featuredOf(areas);

        <p class="stats">{{totalOf(areas)}} projects · {{areas.length}} area{{areas.length===1?'':'s'}} · {{withCodeOf(areas)}} with files on GitHub</p>

        <!-- Sticky finder: stays visible while scrolling so visitors can search, filter or jump at any time. -->
        <div class="finder">
          <div class="finder-row">
            <input type="search" [(ngModel)]="query" placeholder="Search projects, tools or courses…" aria-label="Search projects">
            <select [(ngModel)]="typeFilter" aria-label="Filter by project type">
              <option value="">All types</option>
              @for(t of typesOf(areas);track t){<option [value]="t">{{t}}</option>}
            </select>
            @if(filtering){<button type="button" class="clear" (click)="clear()">Clear</button>}
          </div>
          <nav class="jump" aria-label="Jump to a portfolio area">
            @if(featured.length&&!filtering){<button type="button" class="chip hot" [class.on]="active==='case-studies'" (click)="jump('case-studies')">★ Case studies ({{featured.length}})</button>}
            @for(area of visibleAreas(areas);track area.id){
              <button type="button" class="chip" [class.on]="active===area.id" (click)="jump(area.id)">{{area.number}} · {{area.category}} <span class="count">{{matches(area).length}}</span></button>
            }
          </nav>
          @if(filtering){<p class="result" aria-live="polite">{{resultCount(areas)}} matching project{{resultCount(areas)===1?'':'s'}}</p>}
        </div>

        <!-- Case studies: every work item with "featured": true in portfolio.json, in featuredOrder. -->
        @if(featured.length&&!filtering){
          <section id="case-studies" class="recent" aria-labelledby="case-title">
            <p class="eyebrow">Start here</p>
            <h2 id="case-title">Case studies</h2>
            <p class="muted">The problem, my role, what I did and the result, with links to the files.</p>
            <div class="feature-grid">
              @for(f of featured;track f.work.title){
                <article class="feature card">
                  @if(f.work.image){<img class="shot" [src]="f.work.image" [alt]="f.work.imageAlt" width="1200" height="675" loading="lazy" decoding="async">}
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
                    @if(f.work.slug){<a class="button small primary" [routerLink]="['/portfolio',f.work.slug]" [attr.aria-label]="'Read the case study: ' + f.work.title">Read case study</a>}
                    @if(f.work.repositoryUrl){
                      <a class="button small secondary" [href]="f.work.repositoryUrl" target="_blank" rel="noreferrer" [attr.aria-label]="'View ' + f.work.title + ' on GitHub'">GitHub ↗</a>
                    }
                  </div>
                </article>
              }
            </div>
          </section>
        }

        <div class="areas">
          @for(area of visibleAreas(areas);track area.id){
            <article class="work card" [id]="area.id">
              <img [src]="area.image" [alt]="area.imageAlt" loading="lazy">
              <div>
                <span class="eyebrow">{{area.number}} / {{area.category}}</span>
                <h2>{{area.category}}</h2>
                <p class="muted">{{area.description}}</p>
                <ul class="tag-list">@for(tool of area.tools;track tool){<li class="tag">{{tool}}</li>}</ul>

                <!-- Every project in this area, in priority order. -->
                <div class="items">
                  @for(work of matches(area);track work.title){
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
                        @if(work.highlight){<p class="hl">✓ {{work.highlight}}</p>}
                        @if(work.tags?.length){<ul class="mini-tags">@for(t of work.tags ?? [];track t){<li>{{t}}</li>}</ul>}
                      </div>
                      @if(work.slug){
                        <a class="button small primary" [routerLink]="['/portfolio',work.slug]" [attr.aria-label]="'Read the case study: ' + work.title">Read case study</a>
                      }@else if(work.repositoryUrl){
                        <a class="button small secondary" [href]="work.repositoryUrl" target="_blank" rel="noreferrer">{{linkLabel(work)}}</a>
                      }
                    </div>
                  }
                </div>
              </div>
              <a class="top-link" href="#" (click)="toTop($event)">↑ Back to top</a>
            </article>
          }@empty{
            <p class="empty">No projects match your search. <button type="button" class="clear" (click)="clear()">Clear filters</button></p>
          }
        </div>
      }
      @if(showTop){<button type="button" class="to-top" (click)="toTop()" aria-label="Back to top">↑</button>}
    </section>
  `,
  styles:[`
    .views{display:flex;gap:.2rem;overflow-x:auto;scrollbar-width:none;margin:-.5rem 0 1.2rem;border-bottom:1px solid var(--line)}
    .views a{white-space:nowrap;padding:.7rem .9rem;color:var(--muted);text-decoration:none;font-weight:700;border-bottom:2px solid transparent;margin-bottom:-1px}
    .views a:hover{color:#fff}
    .views a.on{color:#fff;border-bottom-color:var(--accent)}
    .stats{color:#8fa8c0;font-size:.85rem;margin:0 0 1rem}
    .finder{position:sticky;top:64px;z-index:5;margin:0 0 2.5rem;padding:.9rem 0 .6rem;background:rgba(4,18,35,.94);backdrop-filter:blur(12px);border-bottom:1px solid var(--line)}
    .finder-row{display:flex;gap:.6rem;margin-bottom:.7rem}
    .finder-row input,.finder-row select{border:1px solid #315370;background:#071a30;color:#fff;border-radius:10px;padding:.65rem .8rem;min-height:44px}
    .finder-row input{flex:1;min-width:0}
    .clear{background:transparent;border:1px solid #3b5874;color:#fff;border-radius:10px;padding:.5rem .9rem;cursor:pointer;font-weight:700}
    .clear:hover{border-color:var(--accent)}
    .result{margin:.5rem 0 0;color:var(--accent);font-size:.82rem;font-weight:700}
    .jump{display:flex;gap:.5rem;overflow-x:auto;scrollbar-width:thin;padding-bottom:.25rem}
    @media(min-width:761px){.jump{flex-wrap:wrap;overflow:visible}}
    .chip{flex-shrink:0;background:#0b2340;border:1px solid var(--line);color:#d4e3f1;border-radius:99px;padding:.45rem .85rem;font-size:.8rem;font-weight:700;cursor:pointer;white-space:nowrap}
    .chip:hover{border-color:var(--accent);color:#fff}
    .chip.on{background:var(--accent);border-color:var(--accent);color:#031220}
    .count{display:inline-block;margin-left:.3rem;padding:0 .4rem;border-radius:99px;background:rgba(255,255,255,.12);font-size:.72rem}
    .chip.on .count{background:rgba(3,18,32,.2)}
    .hl{color:#bff0c8 !important;font-weight:700;font-size:.8rem !important}
    .top-link{display:inline-block;margin-top:.8rem;color:#8fa8c0;font-size:.8rem;text-decoration:none}
    .top-link:hover{color:var(--accent)}
    .to-top{position:fixed;right:1.2rem;bottom:1.2rem;z-index:30;width:46px;height:46px;border-radius:50%;border:0;background:var(--accent);color:#031220;font-size:1.2rem;font-weight:800;cursor:pointer;box-shadow:0 8px 24px rgba(0,0,0,.35)}
    .chip.hot{background:rgba(73,204,225,.14);border-color:var(--accent);color:var(--accent)}
    .recent{margin-bottom:3rem;scroll-margin-top:12rem}
    .recent h2{font-size:clamp(1.8rem,3.5vw,2.8rem)}
    .feature-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(290px,1fr));gap:1rem;margin-top:1.4rem}
    .feature{display:flex;flex-direction:column;gap:.15rem;padding:1.3rem;transition:transform .2s,border-color .2s}
    .feature:hover{transform:translateY(-3px);border-color:var(--accent)}
    .feature h3{font-size:1.15rem;margin:.55rem 0 .25rem}
    .course{margin:0;color:var(--accent);font-size:.82rem;font-weight:700}
    .desc{color:var(--muted);font-size:.88rem;line-height:1.6;margin:.6rem 0}
    .highlight{margin:0 0 .4rem;color:#bff0c8;font-size:.82rem;font-weight:700}
    .feature .tag-list{margin:.4rem 0 .8rem}
    .feature-foot{margin-top:auto;display:flex;justify-content:space-between;align-items:center;gap:.6rem;border-top:1px solid var(--line);padding-top:.85rem}
    .feature{overflow:hidden}.shot{display:block;width:calc(100% + 2.6rem);max-width:none;height:auto;aspect-ratio:16/9;object-fit:cover;margin:-1.3rem -1.3rem 1rem;background:#fff}
    .meta{display:flex;flex-wrap:wrap;align-items:center;gap:.45rem;margin-bottom:.35rem}
    .badge{background:#16385d;color:#d4e3f1;border-radius:6px;padding:.18rem .5rem;font-size:.7rem;font-weight:800;text-transform:uppercase;letter-spacing:.06em}
    .feature .badge,.badge.featured{background:var(--accent);color:#031220}
    .term{color:#8fa8c0;font-size:.76rem}
    .mini-tags{display:flex;flex-wrap:wrap;gap:.35rem;list-style:none;padding:0;margin:.3rem 0 0}
    .mini-tags li{font-size:.7rem;color:#a9c0d6;border:1px solid #23496f;border-radius:99px;padding:.12rem .5rem}
    .areas{display:grid;gap:1.5rem}
    .work{display:grid;grid-template-columns:minmax(230px,.75fr) 1.25fr;gap:2rem;scroll-margin-top:12rem}
    .work>img{width:100%;height:auto;align-self:start;max-height:420px;object-fit:contain;object-position:center;border-radius:13px;background:#06182c}
    .work h2{font-size:clamp(1.8rem,4vw,3.2rem)}
    code{color:var(--accent)}
    .items{margin-top:1.2rem}
    .item{border-top:1px solid var(--line);padding:1rem 0;display:flex;justify-content:space-between;gap:1rem;align-items:center}
    .item p{margin:.35rem 0;color:var(--muted);font-size:.87rem}
    .item .button{flex-shrink:0;white-space:nowrap}
    @media(max-width:760px){.finder-row{flex-wrap:wrap}.finder-row input{flex-basis:100%}.work{grid-template-columns:1fr}.work>img{max-height:300px}.item{flex-direction:column;align-items:flex-start}}
  `]
})
export class PortfolioComponent{
  private readonly content=inject(ContentService);
  private readonly route=inject(ActivatedRoute);
  get lead(){return this.route.snapshot.data['area']==='professional'?'Program delivery, reporting, vendor coordination and volunteer leadership by Md Alamgir Hossain, PMP.':'Project leadership, business analysis, data and systems work by Md Alamgir Hossain, PMP. Start with a case study, or search everything below.'}
  get heading(){return this.route.snapshot.data['area']==='course'?'Course Work':this.route.snapshot.data['area']==='professional'?'Professional Work':'Selected work'}

  // Portfolio content lives in public/data/portfolio.json so new work can be
  // added without changing this component. Course work leaves out personal projects and templates. Lower priority numbers appear first.
  readonly areas$=combineLatest([this.content.load<PortfolioArea[]>('portfolio.json'),inject(ActivatedRoute).data]).pipe(map(([areas,data])=>(data['area']==='course'?areas.map(a=>({...a,workItems:a.workItems.filter(w=>w.type!=='Personal project'&&w.type!=='Templates')})):areas).filter(a=>data['area']==='course'?a.id!=='project-program-change-leadership':data['area']==='professional'?a.id==='project-program-change-leadership':true).sort((a,b)=>a.priority-b.priority)),tap(()=>this.openFromHash()));

  // Finder state: free-text search and project type filter.
  query='';
  typeFilter='';
  active='';
  showTop=false;
  get filtering(){return !!this.query.trim()||!!this.typeFilter}

  // Work items in an area that match the search and type filter, in priority order.
  matches(area:PortfolioArea):WorkItem[]{
    const q=this.query.trim().toLowerCase();
    return this.sorted(area.workItems).filter(w=>
      (!this.typeFilter||w.type===this.typeFilter)&&
      (!q||[w.title,w.description,w.type,w.course,w.term,w.highlight,...(w.tags??[])].some(v=>String(v||'').toLowerCase().includes(q))));
  }
  visibleAreas(areas:PortfolioArea[]){return this.filtering?areas.filter(a=>this.matches(a).length):areas}
  resultCount(areas:PortfolioArea[]){return areas.reduce((n,a)=>n+this.matches(a).length,0)}
  totalOf(areas:PortfolioArea[]){return areas.reduce((n,a)=>n+a.workItems.length,0)}
  withCodeOf(areas:PortfolioArea[]){return areas.reduce((n,a)=>n+a.workItems.filter(w=>w.repositoryUrl).length,0)}
  typesOf(areas:PortfolioArea[]){return [...new Set(areas.flatMap(a=>a.workItems.map(w=>w.type).filter((t):t is string=>!!t)))].sort()}
  clear(){this.query='';this.typeFilter=''}

  // Highlights the area chip for the section currently on screen and shows the back-to-top button.
  @HostListener('window:scroll')
  onScroll(){
    this.showTop=window.scrollY>600;
    const ids=['case-studies',...Array.from(document.querySelectorAll('.areas > .work')).map(e=>e.id)];
    let current='';
    for(const id of ids){const el=document.getElementById(id);if(el&&el.getBoundingClientRect().top<220)current=id}
    this.active=current;
  }

  toTop(e?:Event){e?.preventDefault();window.scrollTo({top:0,behavior:'smooth'})}

  // Opens the page at a shared link such as /portfolio#it-systems-development.
  private openFromHash(){
    const id=location.hash.slice(1);
    if(id)setTimeout(()=>document.getElementById(id)?.scrollIntoView({block:'start'}),50);
  }

  sorted<T extends {priority:number}>(items:T[]):T[]{
    return [...items].sort((a,b)=>a.priority-b.priority);
  }

  // Case studies from the visible areas.
  featuredOf(areas:PortfolioArea[]):FeaturedWork[]{return featuredWork(areas)}

  // GitHub links say so; any other link gets a neutral label.
  linkLabel(work:WorkItem):string{
    return work.repositoryUrl?.includes('github.com')?'View on GitHub ↗':'Open ↗';
  }

  // Smooth-scrolls to a section and puts it in the address bar so the link can be shared.
  jump(id:string){
    document.getElementById(id)?.scrollIntoView({behavior:'smooth',block:'start'});
    history.replaceState(history.state,'',location.pathname+'#'+id);
  }
}
