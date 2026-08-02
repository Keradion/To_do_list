'use client';

import { useEffect, useMemo, useState, useTransition } from 'react';
import { createInvite, deleteInvite, listInvites, resendInviteEmail, revokeInvite } from '@/lib/portal/actions';
import {
  formatInviteStatus,
  inviteRegisterPath,
  type InviteLink,
  type InviteStatus,
} from '@/lib/portal/types';
import { createClient } from '@/lib/supabase/client';
import { siteConfig } from '@/lib/site';

function statusClass(status: InviteStatus) {
  return `portal__badge portal__badge--${status}`;
}

function absoluteInviteUrl(code: string) {
  const path = inviteRegisterPath(code);
  if (typeof window !== 'undefined' && window.location.origin.includes('localhost')) {
    return `${window.location.origin}${path}`;
  }
  return `${siteConfig.url.replace(/\/$/, '')}${path}`;
}

export function AdminInvitePanel({ initialInvites }: { initialInvites: InviteLink[] }) {
  const [invites, setInvites] = useState(initialInvites);
  const [studentEmail, setStudentEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();
  const [copied, setCopied] = useState<string | null>(null);

  useEffect(() => {
    const supabase = createClient();
    const channel = supabase
      .channel('invite-status')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'invite_links' },
        (payload) => {
          if (payload.eventType === 'INSERT') {
            const row = payload.new as InviteLink;
            setInvites((prev) => (prev.some((i) => i.id === row.id) ? prev : [row, ...prev]));
            return;
          }
          if (payload.eventType === 'UPDATE') {
            const row = payload.new as InviteLink;
            setInvites((prev) => prev.map((i) => (i.id === row.id ? row : i)));
            if (row.status === 'activated') {
              setMessage(`Student activated: ${row.student_email || row.code}`);
            }
            if (row.status === 'profile_complete') {
              setMessage(
                `Profile complete: ${row.student_name || row.student_email || row.code}`
              );
            }
            return;
          }
          if (payload.eventType === 'DELETE') {
            const row = payload.old as InviteLink;
            setInvites((prev) => prev.filter((i) => i.id !== row.id));
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  const stats = useMemo(() => {
    return {
      unused: invites.filter((i) => i.status === 'unused').length,
      activated: invites.filter((i) => i.status === 'activated').length,
      complete: invites.filter((i) => i.status === 'profile_complete').length,
    };
  }, [invites]);

  function refreshFromServer() {
    startTransition(async () => {
      const res = await listInvites();
      if (res.error) {
        setError(res.error);
        return;
      }
      setInvites(res.invites);
      setError(null);
    });
  }

  function onSendInvite(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setMessage(null);
    startTransition(async () => {
      const res = await createInvite(studentEmail);
      if (res.error || !res.invite) {
        setError(res.error ?? 'Could not create invite');
        return;
      }
      setInvites((prev) =>
        prev.some((i) => i.id === res.invite!.id) ? prev : [res.invite!, ...prev]
      );
      setStudentEmail('');
      if (res.resent && res.emailSent) {
        setMessage(
          res.warning ||
            `Invite already pending — link resent to ${res.invite.student_email}`
        );
      } else if (res.resent && !res.emailSent) {
        setMessage(
          `Invite already pending for ${res.invite.student_email}. ${res.warning || ''} Link: ${res.inviteUrl}`
        );
      } else if (res.emailSent) {
        setMessage(`Invite emailed to ${res.invite.student_email}`);
      } else {
        setMessage(
          `Invite created for ${res.invite.student_email}. ${res.warning || ''} Link: ${res.inviteUrl}`
        );
      }
    });
  }

  function onResend(id: string) {
    setError(null);
    setMessage(null);
    startTransition(async () => {
      const res = await resendInviteEmail(id);
      if (res.error) {
        setError(res.error);
        return;
      }
      if (res.emailSent) {
        setMessage('Invite email resent.');
      } else {
        setMessage(res.warning || `Email not sent. Link: ${res.inviteUrl}`);
      }
    });
  }

  function onRevoke(id: string) {
    setError(null);
    startTransition(async () => {
      const res = await revokeInvite(id);
      if (res.error) {
        setError(res.error);
        return;
      }
      setInvites((prev) =>
        prev.map((i) => (i.id === id ? { ...i, status: 'revoked' as const } : i))
      );
    });
  }

  function onDelete(id: string) {
    if (!window.confirm('Delete this invite permanently?')) return;
    setError(null);
    setMessage(null);
    startTransition(async () => {
      const res = await deleteInvite(id);
      if (res.error) {
        setError(res.error);
        return;
      }
      setInvites((prev) => prev.filter((i) => i.id !== id));
      setMessage('Invite deleted.');
    });
  }

  async function copyLink(code: string) {
    const url = absoluteInviteUrl(code);
    try {
      await navigator.clipboard.writeText(url);
      setCopied(code);
      setTimeout(() => setCopied(null), 2000);
    } catch {
      setError('Could not copy link');
    }
  }

  return (
    <div>
      <div className="portal__toolbar">
        <div>
          <p className="portal__eyebrow">Admin</p>
          <h1 className="portal__title">Invite students</h1>
          <p className="portal__lede" style={{ marginBottom: 0 }}>
            Enter a student email — we send them a one-time registration link. Status updates when
            they activate.
          </p>
        </div>
        <button type="button" className="btn btn--ghost" onClick={refreshFromServer} disabled={pending}>
          Refresh
        </button>
      </div>

      <form className="portal__card portal__form" onSubmit={onSendInvite} style={{ marginBottom: '1.25rem' }}>
        <div className="portal__field">
          <label htmlFor="invite-email">Student email</label>
          <input
            id="invite-email"
            type="email"
            required
            placeholder="student@email.com"
            value={studentEmail}
            onChange={(e) => setStudentEmail(e.target.value)}
          />
        </div>
        <button type="submit" className="btn btn--teal" disabled={pending || !studentEmail.trim()}>
          {pending ? 'Sending…' : 'Send invite email'}
        </button>
      </form>

      <div className="portal__stats">
        <div className="portal__stat">
          <div className="portal__stat-value">{stats.unused}</div>
          <div className="portal__stat-label">Unused</div>
        </div>
        <div className="portal__stat">
          <div className="portal__stat-value">{stats.activated}</div>
          <div className="portal__stat-label">Activated</div>
        </div>
        <div className="portal__stat">
          <div className="portal__stat-value">{stats.complete}</div>
          <div className="portal__stat-label">Profile complete</div>
        </div>
      </div>

      {error ? <p className="portal__error" style={{ marginBottom: '1rem' }}>{error}</p> : null}
      {message ? <p className="portal__success" style={{ marginBottom: '1rem' }}>{message}</p> : null}

      <div className="portal__table-wrap">
        <table className="portal__table">
          <thead>
            <tr>
              <th>Code</th>
              <th>Status</th>
              <th>Student</th>
              <th>Created</th>
              <th>Activated</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {invites.length === 0 ? (
              <tr>
                <td colSpan={6} className="portal__muted">
                  No invites yet. Enter a student email above to send one.
                </td>
              </tr>
            ) : (
              invites.map((invite) => (
                <tr key={invite.id}>
                  <td>
                    <span className="portal__code">{invite.code}</span>
                  </td>
                  <td>
                    <span className={statusClass(invite.status)}>
                      {invite.status === 'activated' ? '● ' : ''}
                      {formatInviteStatus(invite.status)}
                    </span>
                  </td>
                  <td>
                    {invite.student_name || invite.student_email || (
                      <span className="portal__muted">—</span>
                    )}
                    {invite.student_name && invite.student_email ? (
                      <div className="portal__muted">{invite.student_email}</div>
                    ) : null}
                  </td>
                  <td>{new Date(invite.created_at).toLocaleString()}</td>
                  <td>
                    {invite.activated_at
                      ? new Date(invite.activated_at).toLocaleString()
                      : '—'}
                  </td>
                  <td>
                    <div className="portal__actions">
                      {invite.status === 'unused' ? (
                        <>
                          <button
                            type="button"
                            className="portal__copy"
                            onClick={() => copyLink(invite.code)}
                          >
                            {copied === invite.code ? 'Copied' : 'Copy link'}
                          </button>
                          {invite.student_email ? (
                            <button
                              type="button"
                              className="portal__copy"
                              onClick={() => onResend(invite.id)}
                            >
                              Resend email
                            </button>
                          ) : null}
                          <button
                            type="button"
                            className="portal__copy"
                            onClick={() => onRevoke(invite.id)}
                          >
                            Revoke
                          </button>
                        </>
                      ) : null}
                      <button
                        type="button"
                        className="portal__copy"
                        onClick={() => onDelete(invite.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
