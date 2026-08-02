import { redirect } from 'next/navigation';
import { PortalHeader, studentNav } from '@/components/portal/PortalHeader';
import { StudentServicesPanel } from '@/components/portal/StudentServicesPanel';
import { getSessionProfile } from '@/lib/portal/actions';
import { listMyServiceRequests, listServices } from '@/lib/portal/service-actions';

export const dynamic = 'force-dynamic';

export default async function StudentServicesPage() {
  const profile = await getSessionProfile();
  if (!profile) redirect('/login');
  if (profile.role === 'admin') redirect('/admin?tab=requests');
  if (!profile.profile_completed_at) redirect('/register?step=profile');

  const [{ services, error: servicesError }, { requests, error: requestsError }] =
    await Promise.all([listServices({ activeOnly: true }), listMyServiceRequests()]);

  return (
    <div className="portal">
      <PortalHeader email={profile.email} links={studentNav} />
      <main className="portal__main">
        {servicesError || requestsError ? (
          <p className="portal__error">{servicesError || requestsError}</p>
        ) : null}
        <StudentServicesPanel services={services} initialRequests={requests} />
      </main>
    </div>
  );
}
