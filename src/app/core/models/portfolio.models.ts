// type/course/term/highlight/tags are optional so older entries still work.
// views on an area lists the filtered Portfolio pages it appears on (Course work, Professional work); /portfolio shows every area.
// featured:true also shows the item in "Recent final projects" at the top of the Portfolio page.
export interface WorkItem{title:string;description?:string;repositoryUrl?:string;priority:number;type?:string;course?:string;term?:string;highlight?:string;tags?:string[];featured?:boolean}
export interface PortfolioArea{id:string;number:string;category:string;description:string;tools:string[];workItems:WorkItem[];image:string;imageAlt:string;priority:number;views?:('course'|'professional')[]}
export interface MediaVideo{id:string;title:string;description:string;youtubeVideoId:string;priority:number;published:boolean}
export interface EventItem{title:string;date:string;description:string;image:string;imageAlt:string;repositoryUrl?:string;priority:number}
export interface SocialPost{id:string;platform:'linkedin'|'facebook';title:string;description?:string;date?:string;url:string;embedUrl?:string;height?:number;priority:number;published?:boolean}
export interface ResourceItem{type:'Book'|'Article';title:string;description:string;repositoryUrl?:string;priority:number}
export interface Course{courseCode:string|null;courseName:string;academicStage?:string;term?:string;creditHours:number;grade:string|number|null;status:string;importantCoursework:string[]}
export interface Degree{id:string;shortName:string;degree:string;major:string;institution:string;studyPeriod:string;status:string;cgpa:number;cgpaScale:number|string;totalCredits?:number;completedCredits?:number;canadianEquivalency?:string;courses:Course[]}
export interface EducationData{profile:{name:string;lastUpdated:string;privacyNote:string};degrees:Degree[];sourceNotes:string[]}
export interface TrainingVideo{title:string;youtubeVideoId:string;duration?:string;priority:number}
export interface TrainingModule{id:string;title:string;summary:string;level:string;priority:number;videos:TrainingVideo[];quiz:{question:string;options:string[];answer:number};calculation:{question:string;answer:number;unit:string};steps:string[]}
