import {AsyncPipe} from '@angular/common';
import {HttpClient} from '@angular/common/http';
import {Component,inject} from '@angular/core';
import {DomSanitizer} from '@angular/platform-browser';
import {RouterLink} from '@angular/router';
import {map} from 'rxjs';

interface AboutVideo {title:string;description:string;youtubeVideoId:string}

@Component({
  standalone:true,
  selector:'app-about',
  imports:[AsyncPipe,RouterLink],
  template:`
    <section class="page about-page">
      <header class="page-header"><p class="eyebrow">Portfolio · PM Profile</p><h1>Md Alamgir Hossain</h1><img src="my_profile_pic.webp" alt="Md Alamgir Hossain" style="width:160px;height:180px;object-fit:cover;border-radius:18px;margin-top:24px"><p class="lead">I am a PMP-certified project coordinator and business analyst in Regina, Saskatchewan, with 12+ years of experience coordinating information systems and development programs. My work sits where project delivery, business analysis and data-informed decision making meet.</p><div class="actions"><a class="button primary" routerLink="/portfolio">View my work</a><a class="button secondary" routerLink="/credentials">View credentials</a></div></header>

      <div class="grid two">
        <article class="card"><h2>How I work</h2><p class="muted">I translate complex requirements into practical plans, make progress visible, and help multidisciplinary teams stay aligned around value. At Palli Karma-Sahayak Foundation (PKSF), a national non-profit in Bangladesh, I wrote business and functional requirements, built reporting in Excel, SQL and Power BI, and worked with software vendors from RFP to rollout across about 200 partner organizations. In Canada, I serve and train customers at The Home Depot, lead volunteer engagement as Director of Volunteers for PMI Regina South Saskatchewan Chapter, and study Business Information Systems at Saskatchewan Polytechnic.</p></article>
        <article class="card"><h2>What I bring</h2><ul class="values"><li>Project coordination and scheduling</li><li>Business analysis (BRD/FRD, UAT)</li><li>Stakeholder facilitation</li><li>Data analysis and dashboards (SQL, Python, Power BI)</li><li>Vendor coordination and user training</li></ul></article>
      </div>
<section class="section-block"><div class="grid three"><article class="card"><h3>12+ years</h3><p class="muted">Program and project experience</p></article><article class="card"><h3>3 programs</h3><p class="muted">BBA · MBA · BIS</p></article><article class="card"><h3>PMP® · CSM® · ITIL® v5</h3><p class="muted">Professional certifications</p></article></div></section>
      <div class="actions"><a class="button primary" routerLink="/portfolio">View my work</a><a class="button secondary" routerLink="/education">View education</a><a class="button secondary" routerLink="/credentials">View credentials</a></div>

      <!-- Change the live or recorded YouTube video in public/data/about-video.json. -->
      <section class="about-video section-block">
        <p class="eyebrow">Live & featured</p>
        @if(video$|async;as video){
          <article class="card video-card">
            @if(video.youtubeVideoId){<iframe [src]="embed(video.youtubeVideoId)" [title]="video.title" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>}
            @else{<div class="video-placeholder">Featured video coming soon</div>}
            <h2>{{video.title}}</h2><p class="muted">{{video.description}}</p>
          </article>
        }
      </section>

    </section>
  `,
  styles:[`
    .values{padding-left:1.2rem;line-height:2;color:#c8d8e8}.video-card{padding:clamp(1rem,3vw,1.7rem)}
    .video-card iframe,.video-placeholder{width:100%;aspect-ratio:16/9;border:0;border-radius:14px;background:#03101f}
    .video-placeholder{display:grid;place-items:center;color:var(--muted)}.video-card h2{font-size:clamp(1.5rem,3vw,2.5rem);margin-top:1.3rem}
    .contact-section{scroll-margin-top:90px}.contact-grid{display:grid;grid-template-columns:1.3fr .7fr;gap:1rem}.contact-grid aside{display:grid;align-content:start;gap:1rem}
    .email{font-size:clamp(1rem,2vw,1.35rem);color:var(--accent)}.availability{display:flex;align-items:center;gap:1rem}.dot{width:12px;height:12px;border-radius:50%;background:#61e298;box-shadow:0 0 0 6px rgba(97,226,152,.12)}
    .availability p{margin:.3rem 0}.honey{position:absolute;left:-10000px}@media(max-width:800px){.contact-grid{grid-template-columns:1fr}}
  `]
})
export class AboutComponent {
  private http=inject(HttpClient);
  private sanitizer=inject(DomSanitizer);
  video$=this.http.get<AboutVideo>('data/about-video.json').pipe(map(video=>video));
  private embedUrls=new Map<string,ReturnType<DomSanitizer['bypassSecurityTrustResourceUrl']>>();
  embed(id:string){
    if(!this.embedUrls.has(id))this.embedUrls.set(id,this.sanitizer.bypassSecurityTrustResourceUrl(`https://www.youtube-nocookie.com/embed/${id}`));
    return this.embedUrls.get(id)!;
  }
}
