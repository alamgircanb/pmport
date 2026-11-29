import {Component} from '@angular/core';
import {RouterLink,RouterLinkActive} from '@angular/router';

/** Tabs that link the Career pages together. */
@Component({standalone:true,selector:'app-career-nav',imports:[RouterLink,RouterLinkActive],template:`
<nav class="career-nav" aria-label="Career pages">
  @for(l of links;track l.path){<a [routerLink]="l.path" routerLinkActive="active" [routerLinkActiveOptions]="{exact:true}" ariaCurrentWhenActive="page">{{l.label}}</a>}
</nav>`,styles:[`
.career-nav{display:flex;flex-wrap:wrap;gap:.45rem;margin:0 0 1.75rem}
.career-nav a{border:1px solid #3b5874;color:#c9d9e7;border-radius:8px;padding:.45rem .85rem;text-decoration:none;font-weight:600;font-size:.92rem}
.career-nav a:hover{border-color:var(--accent);color:#fff}
.career-nav a.active{background:var(--accent);border-color:var(--accent);color:#041223;font-weight:700}
`]})
export class CareerNavComponent{
  readonly links=[
    {label:'Career hub',path:'/career'},
    {label:'PM & BA jobs',path:'/career/pm-ba-jobs'},
    {label:'Salary guide',path:'/career/salary-guide'},
    {label:'Career paths',path:'/career/paths'},
    {label:'Interview prep',path:'/pm-jobs-prep'}];
}
