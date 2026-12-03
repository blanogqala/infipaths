import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { AuthLayout } from '../../components/layout/AuthLayout';

export function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  return (
    <AuthLayout>
      <div className="auth-intro">
        <h1>Forgot your password?</h1>
        <p>Find your way back to your learning journey.</p>
      </div>
      <form onSubmit={(event) => { event.preventDefault(); setSubmitted(true); }}>
        <label className="field-label" htmlFor="recovery-email">Account email</label>
        <input id="recovery-email" className="form-input" type="email" placeholder="learner@example.test" value={email} onChange={(event) => { setEmail(event.target.value); setSubmitted(false); }} required />
        <button className="button button--red auth-submit" type="submit">Request reset (demo) <ArrowRight size={17} /></button>
      </form>
      {submitted && <p className="auth-status" role="status">This preview demonstrates the recovery flow. No email was sent and no password was changed. A secure authentication service is required to reset an account.</p>}
      <div className="auth-links"><p><Link to="/login">Return to sign in</Link></p></div>
      <small>Demo only. Please use an example email, not personal information.</small>
    </AuthLayout>
  );
}
