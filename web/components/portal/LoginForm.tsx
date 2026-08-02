'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState, useTransition } from 'react';
import { loginStudent } from '@/lib/portal/actions';

export function LoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    startTransition(async () => {
      const res = await loginStudent({ email, password });
      if (res.error) {
        setError(res.error);
        return;
      }
      router.push(res.redirectTo || '/dashboard');
      router.refresh();
    });
  }

  return (
    <form className="portal__form portal__card" onSubmit={onSubmit}>
      {error ? <p className="portal__error">{error}</p> : null}
      <div className="portal__field">
        <label htmlFor="login-email">Email</label>
        <input
          id="login-email"
          type="email"
          required
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>
      <div className="portal__field">
        <label htmlFor="login-password">Password</label>
        <input
          id="login-password"
          type="password"
          required
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>
      <button type="submit" className="btn btn--teal" disabled={pending}>
        {pending ? 'Signing in…' : 'Log in'}
      </button>
      <p className="portal__muted">
        Need an account? Ask Lingua for an invite link.{' '}
        <Link href="/" className="portal__link">
          Back to site
        </Link>
      </p>
    </form>
  );
}
