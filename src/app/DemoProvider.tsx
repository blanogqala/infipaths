import { createContext, useContext, useMemo } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import type { Announcement, LearnerProfile, SchoolLearner } from '../types/domain';
import { useSession, type Session } from '../features/auth/session';
import { seedLearners } from '../data/school';
const demoProfile: LearnerProfile = {
  name:'Alex',stage:'highschool',grade:'Grade 9',school:'Independent learner',
  interests:['Technology','Creativity','Building & making'],strengths:['Problem-solving','Creative thinking','Practical work'],
  goal:'Explore careers that combine creativity and technology.',completedAt:'demo'
};
type Store = {
 session:Session|null; setSession:(s:Session|null)=>void;
  profile: LearnerProfile | null; setProfile: (p:LearnerProfile|null)=>void;
  preview: ()=>void;
  doneSteps: string[]; toggleStep: (s:string)=>void;
  doneLabs: string[]; toggleLab:(id:string)=>void;
  schoolLearners: SchoolLearner[]; setSchoolLearners: (v:SchoolLearner[])=>void;
  announcements: Announcement[]; setAnnouncements:(v:Announcement[])=>void;
};
const Context = createContext<Store|null>(null);
export function DemoProvider({children}:{children:React.ReactNode}) {
 const [session,setSession]=useSession();
 const [profile,setProfile] = useLocalStorage<LearnerProfile|null>('infi:profile',null);
 const [doneSteps,setDoneSteps] = useLocalStorage<string[]>('infi:steps',[]);
 const [doneLabs,setDoneLabs] = useLocalStorage<string[]>('infi:labs',[]);
 const [schoolLearners,setSchoolLearners] = useLocalStorage<SchoolLearner[]>('infi:school-learners',seedLearners);
 const [announcements,setAnnouncements] = useLocalStorage<Announcement[]>('infi:announcements',[{id:'hello',title:'Welcome to InfiPaths!',body:'Try a discovery activity and begin imagining what comes next.'}]);
 const store = useMemo(()=>({session,setSession,profile:profile&&({...profile,stage:(['grade7-9','grade10-12'].includes(profile.stage)?'highschool':profile.stage) as LearnerProfile['stage']}),setProfile,preview:()=>setProfile(demoProfile),doneSteps,toggleStep:(s:string)=>setDoneSteps(prev=>prev.includes(s)?prev.filter(v=>v!==s):[...prev,s]),doneLabs,toggleLab:(s:string)=>setDoneLabs(prev=>prev.includes(s)?prev.filter(v=>v!==s):[...prev,s]),schoolLearners,setSchoolLearners,announcements,setAnnouncements}),[session,setSession,profile,setProfile,doneSteps,setDoneSteps,doneLabs,setDoneLabs,schoolLearners,setSchoolLearners,announcements,setAnnouncements]);
 return <Context.Provider value={store}>{children}</Context.Provider>;
}
export function useDemo(){const value=useContext(Context); if(!value) throw new Error('DemoProvider missing');return value;}
