import Link from 'next/link';
import { redirect } from 'next/navigation';
import { PortalHeader, studentNav } from '@/components/portal/PortalHeader';
import { getSessionProfile } from '@/lib/portal/actions';
import { listMyServiceRequests } from '@/lib/portal/service-actions';
import { formatEtb, formatRequestStatus } from '@/lib/portal/types';
import { siteConfig } from '@/lib/site';

export const dynamic = 'force-dynamic';

function formatMonth(value: string | null) {
  if (!value || !/^\d{4}-\d{2}$/.test(value)) return 'Not set';
  const [y, m] = value.split('-').map(Number);
  return new Date(y, m - 1, 1).toLocaleString('en', { month: 'long', year: 'numeric' });
}

function greeting() {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
}

export default async function DashboardPage() {
  const profile = await getSessionProfile();
  if (!profile) redirect('/login');
  if (profile.role === 'admin') redirect('/admin');
  if (!profile.profile_completed_at) redirect('/register?step=profile');

  const { requests } = await listMyServiceRequests();
  const firstName = profile.first_name?.trim() || 'there';
  const fullName =
    [profile.first_name, profile.last_name].filter(Boolean).join(' ') || 'Student';
  const pendingCount = requests.filter((r) => r.status === 'pending').length;
  const latest = requests.slice(0, 3);

  return (
    <div className="portal portal--dash">
      <PortalHeader email={profile.email} links={studentNav} />
      <main className="portal__main dash">
        <section className="dash__hero">
          <div className="dash__hero-copy">
            <p className="dash__kicker">{greeting()}</p>
            <h1 className="dash__title">
              {firstName}, your DET path is ready
            </h1>
            <p className="dash__lede">
              Track your target score, test window, and Lingua services — all in one place.
            </p>
            <div className="dash__hero-actions">
              <Link href="/services" className="btn btn--teal">
                Request services
              </Link>
              <a
                href={siteConfig.telegram}
                className="btn btn--outline"
                target="_blank"
                rel="noopener noreferrer"
              >
                Message support
              </a>
            </div>
          </div>
          <div className="dash__score" aria-label={`Target DET score ${profile.target_score ?? 'not set'}`}>
            <p className="dash__score-label">Target DET score</p>
            <p className="dash__score-value">{profile.target_score ?? '—'}</p>
            <p className="dash__score-hint">Goal range 10–160</p>
          </div>
        </section>

        <section className="dash__strip" aria-label="Your plan">
          <div className="dash__strip-item">
            <span className="dash__strip-label">Test window</span>
            <span className="dash__strip-value">
              {formatMonth(profile.expected_test_month)}
              {profile.expected_test_week ? ` · Week ${profile.expected_test_week}` : ''}
            </span>
          </div>
          <div className="dash__strip-item">
            <span className="dash__strip-label">Phone</span>
            <span className="dash__strip-value">{profile.phone || '—'}</span>
          </div>
          <div className="dash__strip-item">
            <span className="dash__strip-label">Open requests</span>
            <span className="dash__strip-value">
              {pendingCount > 0 ? `${pendingCount} pending` : 'None pending'}
            </span>
          </div>
        </section>

        <section className="dash__panels">
          <article className="dash__panel dash__panel--cta">
            <p className="dash__panel-kicker">Next step</p>
            <h2 className="dash__panel-title">Book prep, room, or the Lingua package</h2>
            <p className="dash__panel-text">
              Choose the services you need, see prices and your total, then submit — we’ll confirm by email.
            </p>
            <Link href="/services" className="btn btn--teal">
              Browse services
            </Link>
          </article>

          <article className="dash__panel">
            <p className="dash__panel-kicker">Profile</p>
            <h2 className="dash__panel-title">{fullName}</h2>
            <dl className="dash__meta">
              <div>
                <dt>Email</dt>
                <dd>{profile.email}</dd>
              </div>
              <div>
                <dt>Support</dt>
                <dd>{siteConfig.telegramHandle}</dd>
              </div>
            </dl>
          </article>
        </section>

        <section className="dash__requests">
          <div className="dash__requests-head">
            <h2 className="dash__section-title">Recent requests</h2>
            <Link href="/services" className="portal__link">
              View all / new request
            </Link>
          </div>
          {latest.length === 0 ? (
            <div className="dash__empty">
              <p>No service requests yet.</p>
              <p className="portal__muted">When you submit one, status updates will show here.</p>
            </div>
          ) : (
            <ul className="dash__request-list">
              {latest.map((req) => (
                <li key={req.id} className="dash__request-row">
                  <div>
                    <p className="dash__request-services">
                      {(req.items ?? []).map((i) => i.service_name).join(' · ') || 'Services'}
                    </p>
                    <p className="portal__muted">
                      {new Date(req.created_at).toLocaleDateString('en', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                      })}
                    </p>
                  </div>
                  <div className="dash__request-side">
                    <span className="dash__request-total">{formatEtb(req.total_etb)}</span>
                    <span
                      className={`portal__badge ${
                        req.status === 'pending'
                          ? 'portal__badge--activated'
                          : req.status === 'rejected'
                            ? 'portal__badge--revoked'
                            : 'portal__badge--profile_complete'
                      }`}
                    >
                      {formatRequestStatus(req.status)}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </main>
    </div>
  );
}
