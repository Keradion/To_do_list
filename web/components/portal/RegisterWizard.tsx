'use client';

import { useRouter } from 'next/navigation';
import { useMemo, useState, useTransition } from 'react';
import {
  completeStudentProfile,
  registerWithInvite,
  resendVerificationCode,
  validateInviteCode,
  verifyEmailCode,
} from '@/lib/portal/actions';

type Step = 'password' | 'verify' | 'profile';

function monthOptions() {
  const now = new Date();
  const options: { value: string; label: string }[] = [];
  for (let i = 0; i < 18; i++) {
    const d = new Date(now.getFullYear(), now.getMonth() + i, 1);
    const value = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
    const label = d.toLocaleString('en', { month: 'long', year: 'numeric' });
    options.push({ value, label });
  }
  return options;
}

export function RegisterWizard({
  inviteCode,
  initialStep = 'password',
  emailHint = '',
  emailLocked = false,
}: {
  inviteCode: string;
  initialStep?: Step;
  emailHint?: string;
  emailLocked?: boolean;
}) {
  const router = useRouter();
  const months = useMemo(() => monthOptions(), []);
  const [step, setStep] = useState<Step>(initialStep);
  const [email, setEmail] = useState(emailHint);
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [code, setCode] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [phone, setPhone] = useState('');
  const [targetScore, setTargetScore] = useState(120);
  const [expectedTestMonth, setExpectedTestMonth] = useState(months[0]?.value ?? '');
  const [expectedTestWeek, setExpectedTestWeek] = useState(1);
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  const stepIndex = step === 'password' ? 0 : step === 'verify' ? 1 : 2;

  function onCreateAccount(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setInfo(null);

    if (password !== confirm) {
      setError('Passwords do not match.');
      return;
    }

    startTransition(async () => {
      const valid = await validateInviteCode(inviteCode);
      if (!valid.ok) {
        setError(valid.error ?? 'Invalid invite');
        return;
      }

      const res = await registerWithInvite({
        inviteCode,
        email,
        password,
      });
      if (res.error) {
        setError(res.error);
        return;
      }
      setInfo(
        res.warning ||
          'Account created. Enter the 6-digit verification code sent to your email.'
      );
      setStep('verify');
    });
  }

  function onVerify(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    startTransition(async () => {
      const res = await verifyEmailCode({ email, code });
      if (res.error) {
        setError(res.error);
        return;
      }
      setInfo(null);
      setStep('profile');
    });
  }

  function onResend() {
    setError(null);
    startTransition(async () => {
      const res = await resendVerificationCode(email);
      if (res.error) {
        setError(res.error);
        return;
      }
      setInfo('A new code was sent to your email.');
    });
  }

  function onProfile(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    startTransition(async () => {
      const res = await completeStudentProfile({
        firstName,
        lastName,
        phone,
        targetScore,
        expectedTestMonth,
        expectedTestWeek,
      });
      if (res.error) {
        setError(res.error);
        return;
      }
      router.push('/dashboard');
      router.refresh();
    });
  }

  return (
    <div>
      <div className="portal__steps" aria-hidden>
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className={`portal__step-dot${i < stepIndex ? ' is-done' : ''}${i === stepIndex ? ' is-active' : ''}`}
          />
        ))}
      </div>

      {error ? <p className="portal__error" style={{ marginBottom: '1rem' }}>{error}</p> : null}
      {info ? <p className="portal__success" style={{ marginBottom: '1rem' }}>{info}</p> : null}

      {step === 'password' ? (
        <form className="portal__form portal__card" onSubmit={onCreateAccount}>
          <div>
            <p className="portal__eyebrow">Step 1 of 3</p>
            <h2 className="entry__form-heading">Create your password</h2>
            <p className="entry__form-lede">
              Invite <span className="portal__code">{inviteCode}</span>
            </p>
          </div>
          <div className="portal__field">
            <label htmlFor="reg-email">Email</label>
            <input
              id="reg-email"
              type="email"
              required
              autoComplete="email"
              value={email}
              readOnly={emailLocked}
              onChange={(e) => setEmail(e.target.value)}
            />
            {emailLocked ? (
              <span className="portal__muted">This invite is locked to this email.</span>
            ) : null}
          </div>
          <div className="portal__field">
            <label htmlFor="reg-password">Password</label>
            <input
              id="reg-password"
              type="password"
              required
              minLength={8}
              autoComplete="new-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          <div className="portal__field">
            <label htmlFor="reg-confirm">Confirm password</label>
            <input
              id="reg-confirm"
              type="password"
              required
              minLength={8}
              autoComplete="new-password"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
            />
          </div>
          <button type="submit" className="btn btn--teal" disabled={pending}>
            {pending ? 'Creating…' : 'Continue'}
          </button>
        </form>
      ) : null}

      {step === 'verify' ? (
        <form className="portal__form portal__card" onSubmit={onVerify}>
          <div>
            <p className="portal__eyebrow">Step 2 of 3</p>
            <h2 className="entry__form-heading">Verify your email</h2>
            <p className="entry__form-lede">
              Enter the code sent to <strong>{email}</strong>
            </p>
          </div>
          <div className="portal__field">
            <label htmlFor="reg-code">Verification code</label>
            <input
              id="reg-code"
              inputMode="numeric"
              required
              autoComplete="one-time-code"
              value={code}
              onChange={(e) => setCode(e.target.value)}
            />
          </div>
          <div className="portal__actions">
            <button type="submit" className="btn btn--teal" disabled={pending}>
              {pending ? 'Verifying…' : 'Verify email'}
            </button>
            <button type="button" className="btn btn--ghost" onClick={onResend} disabled={pending}>
              Resend code
            </button>
          </div>
        </form>
      ) : null}

      {step === 'profile' ? (
        <form className="portal__form portal__card" onSubmit={onProfile}>
          <div>
            <p className="portal__eyebrow">Step 3 of 3</p>
            <h2 className="entry__form-heading">Your profile</h2>
            <p className="entry__form-lede">Tell us your DET goal and expected test window.</p>
          </div>
          <div className="portal__row">
            <div className="portal__field">
              <label htmlFor="reg-first">First name</label>
              <input
                id="reg-first"
                required
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
              />
            </div>
            <div className="portal__field">
              <label htmlFor="reg-last">Last name</label>
              <input
                id="reg-last"
                required
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
              />
            </div>
          </div>
          <div className="portal__field">
            <label htmlFor="reg-phone">Phone</label>
            <input
              id="reg-phone"
              type="tel"
              required
              placeholder="09xxxxxxxx"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
          </div>
          <div className="portal__field">
            <label htmlFor="reg-score">Target DET score (10–160)</label>
            <input
              id="reg-score"
              type="number"
              min={10}
              max={160}
              required
              value={targetScore}
              onChange={(e) => setTargetScore(Number(e.target.value))}
            />
          </div>
          <div className="portal__row">
            <div className="portal__field">
              <label htmlFor="reg-month">Expected test month</label>
              <select
                id="reg-month"
                required
                value={expectedTestMonth}
                onChange={(e) => setExpectedTestMonth(e.target.value)}
              >
                {months.map((m) => (
                  <option key={m.value} value={m.value}>
                    {m.label}
                  </option>
                ))}
              </select>
            </div>
            <div className="portal__field">
              <label htmlFor="reg-week">Week of month</label>
              <select
                id="reg-week"
                required
                value={expectedTestWeek}
                onChange={(e) => setExpectedTestWeek(Number(e.target.value))}
              >
                <option value={1}>Week 1</option>
                <option value={2}>Week 2</option>
                <option value={3}>Week 3</option>
                <option value={4}>Week 4</option>
              </select>
            </div>
          </div>
          <button type="submit" className="btn btn--teal" disabled={pending}>
            {pending ? 'Saving…' : 'Go to dashboard'}
          </button>
        </form>
      ) : null}
    </div>
  );
}
