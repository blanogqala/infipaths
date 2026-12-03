import {useLocalStorage} from '../../hooks/useLocalStorage';
export type Project={id:string;title:string;problem:string;solution:string;submitted:boolean};
export const useProjects=()=>useLocalStorage<Project[]>('infi:v3:projects',[]);
