'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { AdminInvitePanel } from '@/components/portal/AdminInvitePanel';
import { AdminRequestsPanel } from '@/components/portal/AdminRequestsPanel';
import { AdminServicesPanel } from '@/components/portal/AdminServicesPanel';
import type { InviteLink, Service, ServiceRequest } from '@/lib/portal/types';

const tabs = [
  { id: 'invites', label: 'Invites' },
  { id: 'services', label: 'Services' },
  { id: 'requests', label: 'Requests' },
] as const;

type TabId = (typeof tabs)[number]['id'];

function isTab(value: string | null): value is TabId {
  return value === 'invites' || value === 'services' || value === 'requests';
}

export function AdminPortal({
  invites,
  services,
  requests,
  invitesError,
  servicesError,
  requestsError,
}: {
  invites: InviteLink[];
  services: Service[];
  requests: ServiceRequest[];
  invitesError?: string;
  servicesError?: string;
  requestsError?: string;
}) {
  const searchParams = useSearchParams();
  const tab = isTab(searchParams.get('tab')) ? searchParams.get('tab')! : 'invites';

  return (
    <div>
      <div className="portal__actions" style={{ marginBottom: '1.25rem', gap: '0.5rem' }}>
        {tabs.map((t) => (
          <Link
            key={t.id}
            href={t.id === 'invites' ? '/admin' : `/admin?tab=${t.id}`}
            className={`btn ${tab === t.id ? 'btn--teal' : 'btn--outline'}`}
            style={{ minHeight: 40, padding: '0.45rem 0.9rem' }}
          >
            {t.label}
          </Link>
        ))}
      </div>

      {tab === 'invites' ? (
        <>
          {invitesError ? <p className="portal__error">{invitesError}</p> : null}
          <AdminInvitePanel initialInvites={invites} />
        </>
      ) : null}

      {tab === 'services' ? (
        <>
          {servicesError ? <p className="portal__error">{servicesError}</p> : null}
          <AdminServicesPanel initialServices={services} />
        </>
      ) : null}

      {tab === 'requests' ? (
        <>
          {requestsError ? <p className="portal__error">{requestsError}</p> : null}
          <AdminRequestsPanel initialRequests={requests} />
        </>
      ) : null}
    </div>
  );
}
