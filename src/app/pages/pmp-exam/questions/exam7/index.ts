import type {ExamSet} from '../../exam-types';
import {CASE_QUESTIONS,CASE_STUDIES} from './cases';
import {PEOPLE_QUESTIONS} from './people';
import {PROCESS_QUESTIONS} from './process';
import {BUSINESS_ENVIRONMENT_QUESTIONS} from './business-environment';

export const EXAM7:ExamSet={id:7,title:'Exam Simulator 7',subtitle:'Case studies: Wind farm grid connection · telehealth platform · regional library transformation',cases:CASE_STUDIES,caseQuestions:CASE_QUESTIONS,questions:[...PEOPLE_QUESTIONS,...PROCESS_QUESTIONS,...BUSINESS_ENVIRONMENT_QUESTIONS]};
