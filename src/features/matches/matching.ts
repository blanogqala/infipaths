import {validMarks,type Subject} from '../learning/evidence';
import {labs} from '../../data/labs';
import { careers } from '../../data/careers';
import type { Career, LearnerProfile } from '../../types/domain';
/** Exploratory, transparent sorting, NOT an aptitude/psychometric assessment. */
export function careerMatches(profile: LearnerProfile | null, subjects:Subject[]=[], doneLabs:string[]=[]): (Career & { matchScore: number; reason: string })[] {
  return careers.map(career => {
    if (!profile) return { ...career, matchScore: 0, reason: 'Explore this field' };
    const interests = career.interests.filter(i => profile.interests.includes(i));
    const strengths = career.strengths.filter(s => profile.strengths.includes(s));
    const related:Record<string,string[]>={Technology:['mathematics','computer','information technology'],Engineering:['mathematics','physical sciences'],Health:['life sciences','physical sciences'],Business:['accounting','business'],Design:['art','design'],Environment:['geography','life sciences']};
    const strongMarks=validMarks(subjects).filter(s=>Number(s.score)>=70&&(related[career.field]||[]).some(n=>s.name.toLowerCase().includes(n)));
    const practice=labs.filter(l=>doneLabs.includes(l.id)&&l.tag===career.field);
    const score = interests.length * 3 + strengths.length * 2 + strongMarks.length + practice.length;
    const reason = interests.length ? `Connects with ${interests.slice(0, 2).join(' & ')}` : strengths.length ? `Builds on ${strengths[0]}` : 'A new direction to explore';
    return { ...career, matchScore: score, reason: [reason,...strongMarks.map(s=>`Strong ${s.name} mark`),...(practice.length?[`${practice.length} related lab tried`]:[])].join(" · ") };
  }).sort((a, b) => b.matchScore - a.matchScore);
}
