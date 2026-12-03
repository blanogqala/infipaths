import {useLocalStorage} from '../../hooks/useLocalStorage';
export type Subject={id:string;name:string;score:string};
export const defaultSubjects:Subject[]=[{id:'1',name:'Mathematics',score:''},{id:'2',name:'English',score:''},{id:'3',name:'Life Sciences',score:''}];
export function validMarks(subjects:Subject[]){return subjects.filter(s=>s.name.trim()&&s.score.trim()!==''&&Number(s.score)>=0&&Number(s.score)<=100&&Number.isFinite(Number(s.score)));}
export function useEvidence(){const [subjects,setSubjects]=useLocalStorage('infi:subjects',defaultSubjects);const [term,setTerm]=useLocalStorage('infi:term',1);const marks=validMarks(subjects);return {subjects,setSubjects,term,setTerm,marks,average:marks.length?Math.round(marks.reduce((a,s)=>a+Number(s.score),0)/marks.length):null};}
