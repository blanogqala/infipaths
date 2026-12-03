import type { ReactNode } from 'react';
import { ArrowUpRight, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
export function Eyebrow({children,className=''}:{children:ReactNode;className?:string}){return <span className={`eyebrow ${className}`}>{children}</span>;}
export function SectionHeading({eyebrow,title,description,action}:{eyebrow?:string;title:string;description?:string;action?:{label:string;to:string}}){return <div className="section-heading"><div>{eyebrow&&<Eyebrow>{eyebrow}</Eyebrow>}<h2>{title}</h2>{description&&<p>{description}</p>}</div>{action&&<Link to={action.to} className="subtle-link">{action.label} <ArrowUpRight size={17}/></Link>}</div>}
export function Tag({children,variant='light'}:{children:ReactNode;variant?:'light'|'red'|'gold'|'dark'|'green'}){return <span className={`tag tag--${variant}`}>{children}</span>}
export function PageHeader({eyebrow,title,description,side}:{eyebrow:string;title:string;description?:string;side?:ReactNode}){return <div className="page-header"><div><Eyebrow>{eyebrow}</Eyebrow><h1>{title}</h1>{description&&<p>{description}</p>}</div>{side}</div>}
export function FeatureLink({to,icon,title,description,accent='pink'}:{to:string;icon:ReactNode;title:string;description:string;accent?:string}){return <Link to={to} className="feature-link"><div className={`feature-icon accent-${accent}`}>{icon}</div><div className="feature-content"><h3>{title}</h3><p>{description}</p></div><ChevronRight size={20} className="feature-arrow"/></Link>}
