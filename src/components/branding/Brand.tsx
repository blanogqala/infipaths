import { Link } from 'react-router-dom';
export function Brand({to='/',compact=false}:{to?:string;compact?:boolean}) {
 return <Link to={to} className={`brand ${compact?'brand--compact':''}`} aria-label="InfiPaths home">
   <img src="/infipaths-logo.png" alt="InfiPaths" />
 </Link>;
}
