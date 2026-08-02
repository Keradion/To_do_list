import { Suspense } from 'react';
import { redirect } from 'next/navigation';
import { AdminPortal } from '@/components/portal/AdminPortal';
import { PortalHeader } from '@/components/portal/PortalHeader';
import { getSessionProfile, listInvites } from '@/lib/portal/actions';
import { listAllServiceRequests, listServices } from '@/lib/portal/service-actions';

export const dynamic = 'force-dynamic';

export default async function AdminPage() {
  const profile = await getSessionProfile();
  if (!profile) redirect('/login');
  if (profile.role !== 'admin') redirect('/dashboard');

  const [invitesRes, servicesRes, requestsRes] = await Promise.all([
    listInvites(),
    listServices(),
    listAllServiceRequests(),
  ]);

  return (
    <div className="portal">
      <PortalHeader email={profile.email} links={[{ href: '/admin', label: 'Admin' }]} />
      <main className="portal__main">
        <Suspense fallback={<p className="portal__muted">Loading admin…</p>}>
          <AdminPortal
            invites={invitesRes.invites}
            services={servicesRes.services}
            requests={requestsRes.requests}
            invitesError={invitesRes.error}
            servicesError={servicesRes.error}
            requestsError={requestsRes.error}
          />
        </Suspense>
      </main>
    </div>
  );
}
