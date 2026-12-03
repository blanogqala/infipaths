

import {AuthPage} from '../pages/public/AuthPage';
import { ForgotPasswordPage } from '../pages/public/ForgotPasswordPage';
import {PartnerPage} from '../pages/public/PartnerPage';
import {AdminPage} from '../pages/admin/AdminPage';
import {NotificationsPage} from '../pages/learner/NotificationsPage';
import {useDemo} from './DemoProvider';
import type {Portal} from '../features/auth/session';
function Gate({role}:{role:Portal}){const {session,profile}=useDemo();if(session?.role!==role)return <Navigate to="/login" replace/>;if(role==='learner'&&!profile)return <Navigate to="/discover" replace/>;return <AppShell mode={role}/>}
function DiscoveryGate(){const {session}=useDemo();return session?.role==='learner'?<DiscoveryPage/>:<Navigate to="/login" replace/>}
import { Navigate, Route, Routes } from 'react-router-dom';
import { AppShell } from '../components/layout/AppShell';
import { LandingPage } from '../pages/public/LandingPage';
import { DiscoveryPage } from '../pages/public/DiscoveryPage';
import { DashboardPage } from '../pages/learner/DashboardPage';
import { ExplorePage } from '../pages/learner/ExplorePage';
import { CareerPage } from '../pages/learner/CareerPage';
import { RoadmapPage } from '../pages/learner/RoadmapPage';
import { LabsPage } from '../pages/learner/LabsPage';
import { MentorPage } from '../pages/learner/MentorPage';
import { TutorPage } from '../pages/learner/TutorPage';
import { AcademicsPage } from '../pages/learner/AcademicsPage';
import { PassportPage } from '../pages/learner/PassportPage';
import { OpportunitiesPage } from '../pages/learner/OpportunitiesPage';
import { ProfilePage } from '../pages/learner/ProfilePage';
import { SchoolDashboardPage } from '../pages/school/SchoolDashboardPage';
import { LearnersPage } from '../pages/school/LearnersPage';
import { InsightsPage } from '../pages/school/InsightsPage';
import { BillingPage } from '../pages/school/BillingPage';
import { ManagePage } from '../pages/school/ManagePage';
export function App(){return <Routes>
 <Route path="/" element={<LandingPage/>}/><Route path="/login" element={<AuthPage key="login"/>}/><Route path="/register" element={<AuthPage key="register" register/>}/><Route path="/forgot-password" element={<ForgotPasswordPage/>}/><Route path="/partner" element={<PartnerPage/>}/><Route path="/admin" element={<Gate role="admin"/>}><Route index element={<AdminPage/>}/><Route path="partners" element={<AdminPage/>}/><Route path="analytics" element={<AdminPage/>}/><Route path="billing" element={<AdminPage/>}/></Route><Route path="/discover" element={<DiscoveryGate/>}/>
 <Route path="/app" element={<Gate role="learner"/>}><Route index element={<DashboardPage/>}/><Route path="explore" element={<ExplorePage/>}/><Route path="future-me" element={<Navigate to="/app/explore" replace/>}/><Route path="subjects" element={<Navigate to="/app/academics" replace/>}/><Route path="career/:id" element={<CareerPage/>}/><Route path="roadmap" element={<RoadmapPage/>}/><Route path="labs" element={<LabsPage/>}/>
 <Route path="missions" element={<LabsPage section="missions"/>}/>
 <Route path="innovation" element={<LabsPage section="innovation"/>}/><Route path="mentor" element={<MentorPage/>}/><Route path="tutor" element={<TutorPage/>}/><Route path="academics" element={<AcademicsPage/>}/><Route path="passport" element={<PassportPage/>}/><Route path="opportunities" element={<OpportunitiesPage/>}/><Route path="profile" element={<ProfilePage/>}/><Route path="notifications" element={<NotificationsPage/>}/></Route>
 <Route path="/school" element={<Gate role="school"/>}><Route index element={<SchoolDashboardPage/>}/><Route path="learners" element={<LearnersPage/>}/><Route path="insights" element={<InsightsPage/>}/><Route path="billing" element={<BillingPage/>}/><Route path="manage" element={<ManagePage/>}/></Route>
 <Route path="*" element={<Navigate to="/" replace/>}/>
 </Routes>}
