// type/course/term/highlight/tags are optional so older entries still work.
// featured:true shows the item as a case study card at the top of the Portfolio page, in featuredOrder.
// An item with a slug and a caseStudy gets its own page at /portfolio/<slug>.
// gallery is optional: diagrams or other deliverables shown under the case study text.
export interface Deliverable{title:string;text:string;image:string;imageAlt:string;width:number;height:number}
export interface CaseStudy{role:string;problem:string;did:string[];result:string[];links:{label:string;url:string}[];note?:string;gallery?:Deliverable[]}
export interface WorkItem{title:string;description?:string;repositoryUrl?:string;priority:number;type?:string;course?:string;term?:string;highlight?:string;tags?:string[];featured?:boolean;featuredOrder?:number;slug?:string;image?:string;imageAlt?:string;caseStudy?:CaseStudy}
export interface PortfolioArea{id:string;number:string;category:string;description:string;tools:string[];workItems:WorkItem[];image:string;imageAlt:string;priority:number}
export interface MediaVideo{id:string;title:string;description:string;youtubeVideoId:string;priority:number;published:boolean}
export interface EventItem{title:string;date:string;description:string;image:string;imageAlt:string;repositoryUrl?:string;priority:number}
export interface SocialPost{id:string;platform:'linkedin'|'facebook';title:string;description?:string;date?:string;url:string;embedUrl?:string;height?:number;priority:number;published?:boolean}
export interface ResourceItem{type:'Book'|'Article';title:string;description:string;repositoryUrl?:string;priority:number}
export interface Course{courseCode:string|null;courseName:string;academicStage?:string;term?:string;creditHours:number;grade:string|number|null;wesGrade?:string|number|null;wesCourseName?:string;status:string;importantCoursework:string[]}
export interface Degree{id:string;shortName:string;degree:string;major:string;institution:string;studyPeriod:string;status:string;cgpa:number;cgpaScale:number|string;wesCgpa?:number;totalCredits?:number;completedCredits?:number;canadianEquivalency?:string;courses:Course[]}
export interface EducationData{profile:{name:string;lastUpdated:string;privacyNote:string};degrees:Degree[];sourceNotes:string[]}
export interface TrainingVideo{title:string;youtubeVideoId:string;duration?:string;priority:number}
export interface TrainingModule{id:string;title:string;summary:string;level:string;priority:number;videos:TrainingVideo[];quiz:{question:string;options:string[];answer:number};calculation:{question:string;answer:number;unit:string};steps:string[]}

// A featured work item together with the portfolio area it belongs to.
export interface FeaturedWork{work:WorkItem;area:PortfolioArea}
/** Featured case studies from the given areas, lowest featuredOrder first. */
export const featuredWork=(areas:PortfolioArea[]):FeaturedWork[]=>areas
  .flatMap(area=>area.workItems.filter(w=>w.featured).map(work=>({work,area})))
  .sort((a,b)=>(a.work.featuredOrder??99)-(b.work.featuredOrder??99));
