import Link from 'next/link';
import { redirect } from 'next/navigation';
import { PortalHeader } from '@/components/portal/PortalHeader';
import { RegisterWizard } from '@/components/portal/RegisterWizard';
import { getSessionProfile, validateInviteCode } from '@/lib/portal/actions';

export default async function RegisterPage({
  searchParams,
}: {
  searchParams: Promise<{ invite?: string; step?: string }>;
}) {
  const params = await searchParams;
  const profile = await getSessionProfile();

  if (profile?.role === 'admin') redirect('/admin');
  if (profile?.profile_completed_at) redirect('/dashboard');

  // Continuing profile after login / mid-registration
  if (profile && (params.step === 'profile' || !params.invite)) {
    return (
      <div className="portal">
        <PortalHeader email={profile.email} />
        <main className="portal__main portal__main--narrow">
          <p className="portal__eyebrow">Registration</p>
          <h1 className="portal__title">Finish your profile</h1>
          <p className="portal__lede">Complete your DET goals to open your dashboard.</p>
          <RegisterWizard
            inviteCode=""
            initialStep={profile.email_verified_at ? 'profile' : 'verify'}
            emailHint={profile.email}
          />
        </main>
      </div>
    );
  }

  const invite = (params.invite || '').trim();
  if (!invite) {
    return (
      <div className="portal">
        <PortalHeader showLogout={false} />
        <main className="portal__main portal__main--narrow">
          <p className="portal__eyebrow">Registration</p>
          <h1 className="portal__title">Invite required</h1>
          <p className="portal__lede">
            Open the one-time link Lingua sent you, or{' '}
            <Link href="/login" className="portal__link">
              log in
            </Link>{' '}
            if you already have an account.
          </p>
        </main>
      </div>
    );
  }

  if (profile) {
    // Logged-in student shouldn't reuse another invite
    redirect('/register?step=profile');
  }

  const check = await validateInviteCode(invite);
  if (!check.ok) {
    return (
      <div className="portal">
        <PortalHeader showLogout={false} />
        <main className="portal__main portal__main--narrow">
          <p className="portal__eyebrow">Registration</p>
          <h1 className="portal__title">Invite unavailable</h1>
          <p className="portal__lede">{check.error}</p>
          <Link href="/login" className="portal__link">
            Go to login
          </Link>
        </main>
      </div>
    );
  }

  return (
    <div className="portal">
      <PortalHeader showLogout={false} />
      <main className="portal__main portal__main--narrow">
        <p className="portal__eyebrow">Student registration</p>
        <h1 className="portal__title">Join Lingua DET</h1>
        <p className="portal__lede">
          Set your password, verify your email, then add your target score.
        </p>
        <RegisterWizard
          inviteCode={invite}
          emailHint={check.studentEmail || ''}
          emailLocked={Boolean(check.studentEmail)}
        />
      </main>
    </div>
  );
}
