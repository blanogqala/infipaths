import {useLocalStorage} from '../../hooks/useLocalStorage';
export type Portal='learner'|'school'|'admin';
export type Session={role:Portal;email:string};
export const portalHome:Record<Portal,string>={learner:'/app',school:'/school',admin:'/admin'};
export function useSession(){return useLocalStorage<Session|null>('infi:v2:session',null)}
