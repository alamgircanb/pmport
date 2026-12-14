import type {ExamQuestion,ItemType} from '../exam-types';
export {qs,caseQs,type Q,type M} from '../banks/authoring';

/** Approach tags. */
export const A='Agile',P='Predictive',H='Hybrid';

/** Reference to a PMBOK® Guide 8 performance domain and, optionally, a focus area. */
export const pd=(domain:string,focus?:string)=>`Performance domain: ${domain}${focus?` · Focus area: ${focus}`:''}`;
/** Reference to a principle and, optionally, a performance domain. */
export const pr=(principle:string,domain?:string)=>`Principle: ${principle}${domain?` · Performance domain: ${domain}`:''}`;

/**
 * Adds exhibits and special item types to questions written in the compact format.
 * Keys are the two-digit number at the end of the question id (1-based position in its list).
 */
export function extras(list:ExamQuestion[],add:Record<number,{graphic?:string;type?:ItemType}>):ExamQuestion[]{
  return list.map((q,i)=>add[i+1]?{...q,...add[i+1]}:q);
}
