import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Brand } from '../branding/Brand';

export function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <main className="auth-cloud-page">
      <Link to="/" className="auth-back"><ArrowLeft size={17} /> Back to website</Link>
      <div className="auth-cloud-art" aria-hidden="true" />
      <section className="surface-card auth-panel auth-cloud-panel">
        <Brand />
        {children}
      </section>
    </main>
  );
}
