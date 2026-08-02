import { redirect } from 'next/navigation';
import { LoginForm } from '@/components/portal/LoginForm';
import { PortalHeader } from '@/components/portal/PortalHeader';
import { getSessionProfile } from '@/lib/portal/actions';

export default async function LoginPage() {
  const profile = await getSessionProfile();
  if (profile?.role === 'admin') redirect('/admin');
  if (profile?.profile_completed_at) redirect('/dashboard');
  if (profile) redirect('/register?step=profile');

  return (
    <div className="portal">
      <PortalHeader showLogout={false} />
      <main className="portal__main portal__main--narrow">
        <p className="portal__eyebrow">Student portal</p>
        <h1 className="portal__title">Log in</h1>
        <p className="portal__lede">Access your Lingua DET dashboard.</p>
        <LoginForm />
      </main>
    </div>
  );
}
