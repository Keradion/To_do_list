'use client';

import { useMemo, useState, useTransition } from 'react';
import { createServiceRequest } from '@/lib/portal/service-actions';
import {
  formatEtb,
  formatRequestStatus,
  type Service,
  type ServiceRequest,
} from '@/lib/portal/types';

export function StudentServicesPanel({
  services,
  initialRequests,
}: {
  services: Service[];
  initialRequests: ServiceRequest[];
}) {
  const [selected, setSelected] = useState<string[]>([]);
  const [note, setNote] = useState('');
  const [requests, setRequests] = useState(initialRequests);
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  const selectedServices = useMemo(
    () => services.filter((s) => selected.includes(s.id)),
    [services, selected]
  );

  const total = useMemo(
    () => selectedServices.reduce((sum, s) => sum + Number(s.price_etb), 0),
    [selectedServices]
  );

  function toggle(id: string) {
    setSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setMessage(null);
    startTransition(async () => {
      const res = await createServiceRequest({
        serviceIds: selected,
        studentNote: note,
      });
      if (res.error || !res.request) {
        setError(res.error ?? 'Could not submit request');
        return;
      }
      setRequests((prev) => [res.request!, ...prev]);
      setSelected([]);
      setNote('');
      setMessage(
        res.warning
          ? `Request submitted. ${res.warning}`
          : 'Request submitted. Confirmation email sent to you — Lingua admins have been notified.'
      );
    });
  }

  return (
    <div>
      <p className="portal__eyebrow">Services</p>
      <h1 className="portal__title">Request services</h1>
      <p className="portal__lede">
        Select one or more services. Prices and the total update as you choose.
      </p>

      {error ? <p className="portal__error" style={{ marginBottom: '1rem' }}>{error}</p> : null}
      {message ? <p className="portal__success" style={{ marginBottom: '1rem' }}>{message}</p> : null}

      <form className="portal__form" onSubmit={onSubmit}>
        <div className="portal__dash-grid" style={{ marginBottom: '1rem' }}>
          {services.length === 0 ? (
            <p className="portal__muted">No services are available yet. Check back soon.</p>
          ) : (
            services.map((service) => {
              const checked = selected.includes(service.id);
              return (
                <label
                  key={service.id}
                  className="portal__card"
                  style={{
                    cursor: 'pointer',
                    borderColor: checked ? 'var(--color-teal)' : undefined,
                    display: 'block',
                  }}
                >
                  <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggle(service.id)}
                      style={{ marginTop: '0.35rem' }}
                    />
                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.75rem' }}>
                        <strong>{service.name}</strong>
                        <span>{formatEtb(service.price_etb)}</span>
                      </div>
                      {service.description ? (
                        <p className="portal__muted" style={{ marginTop: '0.35rem' }}>
                          {service.description}
                        </p>
                      ) : null}
                    </div>
                  </div>
                </label>
              );
            })
          )}
        </div>

        <div className="portal__card" style={{ marginBottom: '1rem' }}>
          <p className="portal__eyebrow">Selected</p>
          {selectedServices.length === 0 ? (
            <p className="portal__muted">No services selected yet.</p>
          ) : (
            <ul style={{ margin: '0 0 0.75rem', paddingLeft: '1.1rem' }}>
              {selectedServices.map((s) => (
                <li key={s.id}>
                  {s.name} — {formatEtb(s.price_etb)}
                </li>
              ))}
            </ul>
          )}
          <div className="portal__stat-value" style={{ fontSize: '1.35rem' }}>
            Total: {formatEtb(total)}
          </div>
        </div>

        <div className="portal__field">
          <label htmlFor="svc-note">Note for Lingua (optional)</label>
          <input
            id="svc-note"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Preferred schedule, questions, etc."
          />
        </div>

        <button
          type="submit"
          className="btn btn--teal"
          disabled={pending || selected.length === 0}
        >
          {pending ? 'Submitting…' : 'Submit request'}
        </button>
      </form>

      <div style={{ marginTop: '2rem' }}>
        <h2 className="entry__form-heading">Your requests</h2>
        <div className="portal__table-wrap" style={{ marginTop: '0.75rem' }}>
          <table className="portal__table">
            <thead>
              <tr>
                <th>Services</th>
                <th>Total</th>
                <th>Status</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {requests.length === 0 ? (
                <tr>
                  <td colSpan={4} className="portal__muted">
                    You haven’t submitted a request yet.
                  </td>
                </tr>
              ) : (
                requests.map((req) => (
                  <tr key={req.id}>
                    <td>
                      {(req.items ?? []).map((item) => item.service_name).join(', ') || '—'}
                    </td>
                    <td>{formatEtb(req.total_etb)}</td>
                    <td>{formatRequestStatus(req.status)}</td>
                    <td>{new Date(req.created_at).toLocaleString()}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
