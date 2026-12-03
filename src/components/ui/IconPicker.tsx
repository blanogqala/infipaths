import { BriefcaseBusiness, Code2, HeartPulse, Leaf, Palette, Wrench, Lightbulb, Droplets, Compass, GraduationCap, Rocket, Star, type LucideIcon } from 'lucide-react';
const icons:Record<string,LucideIcon>={briefcase:BriefcaseBusiness,code:Code2,heart:HeartPulse,leaf:Leaf,palette:Palette,wrench:Wrench,lightbulb:Lightbulb,droplet:Droplets,compass:Compass,graduation:GraduationCap,rocket:Rocket,star:Star};
export function IconPicker({name,size=22}:{name:string;size?:number}){const Icon=icons[name]||Star;return <Icon size={size} strokeWidth={1.9}/>}
