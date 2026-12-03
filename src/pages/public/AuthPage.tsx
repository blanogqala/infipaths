import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { GraduationCap, School, ShieldCheck, ArrowRight, Eye, EyeOff } from 'lucide-react';
import { AuthLayout } from '../../components/layout/AuthLayout';
import { useDemo } from '../../app/DemoProvider';
import { portalHome, type Portal } from '../../features/auth/session';

const portals = [
  { id: 'learner', label: 'Learner', Icon: GraduationCap },
  { id: 'school', label: 'School', Icon: School },
  { id: 'admin', label: 'Admin', Icon: ShieldCheck },
] as const;

export function AuthPage({ register = false }: { register?: boolean }) {
  const { session, setSession, profile, preview, setProfile } = useDemo();
  const navigate = useNavigate();
  const [role, setRole] = useState<Portal>('learner');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [notice, setNotice] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  function enter(demo = false) {
    const chosen = register ? 'learner' : role;
    if (register) {
      if (profile) {
        setNotice('This browser already has a learner profile. Sign in to resume it; this prototype supports one local learner.');
        return;
      }
      setProfile(null);
      setSession({ role: 'learner', email });
      navigate('/discover', { state: { name } });
      return;
    }
    if (!demo && chosen !== 'learner') {
      setNotice('School and admin credentials require a backend. Use the clearly labelled portal preview below.');
      return;
    }
    if (!demo && !profile) {
      setNotice('No learner profile exists in this browser. Register or use the demo.');
      return;
    }
    if (demo && chosen === 'learner' && !profile) preview();
    setSession({ role: chosen, email: demo ? `demo-${chosen}@example.test` : email });
    navigate(chosen === 'learner' && !profile && !demo ? '/discover' : portalHome[chosen]);
  }

  return (
    <AuthLayout>
      <div className="auth-intro">
        <h1>{register ? 'Create your learner account' : 'Welcome back.'}</h1>
        <p>{register ? 'Discover. Build. Become. Your journey starts here.' : 'Choose the portal that belongs to you.'}</p>
      </div>
      {session && !register && (
        <Link className="button button--red auth-submit" to={portalHome[session.role]}>
          Continue to your portal <ArrowRight size={16} />
        </Link>
      )}
      {!register && (
        <div className="portal-options" role="group" aria-label="Choose your portal">
          {portals.map(({ id, label, Icon }) => (
            <button
              key={id}
              type="button"
              aria-pressed={role === id}
              className={role === id ? 'selected' : ''}
              onClick={() => { setRole(id); setNotice(''); }}
            >
              <Icon size={23} />{label}
            </button>
          ))}
        </div>
      )}
      <form onSubmit={(event) => { event.preventDefault(); enter(); }}>
        {register && (
          <>
            <label className="field-label" htmlFor="account-name">Name</label>
            <input id="account-name" className="form-input" value={name} onChange={(event) => setName(event.target.value)} required />
          </>
        )}
        <label className="field-label" htmlFor="account-email">Email</label>
        <input id="account-email" className="form-input" type="email" placeholder="learner@example.test" value={email} onChange={(event) => setEmail(event.target.value)} required />
        <div className="auth-password-label">
          <label className="field-label" htmlFor="account-password">Password (demo only)</label>
          {!register && <Link to="/forgot-password">Forgot password?</Link>}
        </div>
        <div className="auth-password-field">
          <input id="account-password" type={showPassword ? 'text' : 'password'} className="form-input" minLength={8} value={password} onChange={(event) => setPassword(event.target.value)} required />
          <button type="button" aria-label={showPassword ? 'Hide password' : 'Show password'} aria-pressed={showPassword} onClick={() => setShowPassword(!showPassword)}>
            {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
          </button>
        </div>
        <button className="button button--red auth-submit" type="submit">
          {register ? 'Continue to discovery' : 'Sign in (demo)'} <ArrowRight size={17} />
        </button>
      </form>
      {notice && <p className="auth-status" role="status">{notice}</p>}
      {!register && <button className="button button--ghost auth-submit" onClick={() => enter(true)}>Preview {role} portal · no credentials</button>}
      <div className="auth-links">
        {role === 'learner' && !register && <p>New here? <Link to="/register">Create a learner account</Link></p>}
        {register && <p>Already registered? <Link to="/login">Sign in</Link></p>}
        <p>Represent a school? <Link to="/partner">Partner with us</Link></p>
      </div>
      <small>Local demonstration only. Do not enter real passwords or personal information. Passwords are not verified or stored.</small>
    </AuthLayout>
  );
}
