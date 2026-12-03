import type { EducationStage } from '../types/domain';
export const roadmapByStage: Record<EducationStage, { title: string; detail: string }[]> = {
 highschool: [
  {title:'Discover your direction',detail:'Review your interests, strengths and potential careers.'},
  {title:'Check subject requirements',detail:'Compare the subject and marks requirements from official providers.'},
  {title:'Build evidence of your skills',detail:'Complete labs and save work in your Talent Passport.'},
  {title:'Plan your next application',detail:'Compare university, TVET, learnership and other routes.'}
 ],
 tertiary: [
  {title:'Map your existing qualifications',detail:'Record your field of study, strengths and completed projects.'},
  {title:'Choose a specialisation',detail:'Explore related roles and what they actually involve.'},
  {title:'Build real-world proof',detail:'Complete a project and document your practical skills.'},
  {title:'Find relevant experience',detail:'Investigate internships, workplace exposure and professional networks.'}
 ],
 graduate: [
  {title:'Show what you can do',detail:'Organise your portfolio, achievements and qualifications.'},
  {title:'Identify your next role',detail:'Compare entry-level roles and alternative career directions.'},
  {title:'Close a skills gap',detail:'Complete a practical project or relevant short course.'},
  {title:'Start your next chapter',detail:'Prepare applications, practice interviews and track opportunities.'}
 ]
};

export function roadmapFor(stage:EducationStage,grade:string,goal:string){
 const base=roadmapByStage[stage];
 if(stage!=='highschool')return base;
 const g=Number(grade.match(/\d+/)?.[0]);
 const focus=goal.trim()||'your possible careers';
 if(g===9)return [{title:'Compare career directions',detail:`Explore ${focus} and compare alternative routes.`},{title:'Choose Grade 10 subjects',detail:'Compare Mathematics and Mathematical Literacy, elective subjects, school offerings and verified programme requirements with your teacher.'},{title:'Review your Grade 9 results',detail:'Identify subjects to strengthen before the transition. Ask your tutor for practice.'},{title:'Confirm your subject plan',detail:'Discuss your choices with a teacher and trusted adult before the school deadline.'}];
 if(g===12)return [{title:'Confirm your next qualification',detail:`Compare official admission requirements for ${focus}.`},{title:'Prepare applications',detail:'Check university, TVET and occupational routes, funding and deadlines.'}, {title:'Prepare for final exams',detail:'Prioritise subjects that need improvement.'},{title:'Transition to your next chapter',detail:'Keep your portfolio and personal account when leaving school.'}];
 if(g===8)return [{title:'Discover your interests',detail:'Try activities across several career fields.'},...base.slice(1)];
 return base;
}
