'use client';

import { useState, useTransition } from 'react';
import { updateServiceRequestStatus } from '@/lib/portal/service-actions';
import {
  formatEtb,
  formatRequestStatus,
  type ServiceRequest,
  type ServiceRequestStatus,
} from '@/lib/portal/types';

export function AdminRequestsPanel({ initialRequests }: { initialRequests: ServiceRequest[] }) {
  const [requests, setRequests] = useState(initialRequests);
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  function studentLabel(req: ServiceRequest) {
    const name = [req.student?.first_name, req.student?.last_name].filter(Boolean).join(' ');
    return name || req.student?.email || 'Student';
  }

  function onStatus(id: string, status: ServiceRequestStatus) {
    setError(null);
    setMessage(null);
    startTransition(async () => {
      const res = await updateServiceRequestStatus({ id, status });
      if (res.error) {
        setError(res.error);
        return;
      }
      setRequests((prev) => prev.map((r) => (r.id === id ? { ...r, status } : r)));
      setMessage(`Request marked ${formatRequestStatus(status).toLowerCase()}.`);
    });
  }

  return (
    <div>
      <div className="portal__toolbar">
        <div>
          <p className="portal__eyebrow">Admin</p>
          <h1 className="portal__title">Service requests</h1>
          <p className="portal__lede" style={{ marginBottom: 0 }}>
            Review what students asked for, with line prices and totals.
          </p>
        </div>
      </div>

      {error ? <p className="portal__error" style={{ marginBottom: '1rem' }}>{error}</p> : null}
      {message ? <p className="portal__success" style={{ marginBottom: '1rem' }}>{message}</p> : null}

      <div className="portal__table-wrap">
        <table className="portal__table">
          <thead>
            <tr>
              <th>Student</th>
              <th>Services</th>
              <th>Total</th>
              <th>Status</th>
              <th>Submitted</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {requests.length === 0 ? (
              <tr>
                <td colSpan={6} className="portal__muted">
                  No service requests yet.
                </td>
              </tr>
            ) : (
              requests.map((req) => (
                <tr key={req.id}>
                  <td>
                    <strong>{studentLabel(req)}</strong>
                    <div className="portal__muted">{req.student?.email}</div>
                    {req.student_note ? (
                      <div className="portal__muted">Note: {req.student_note}</div>
                    ) : null}
                  </td>
                  <td>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem' }}>
                      {(req.items ?? []).map((item) => (
                        <li key={item.id}>
                          {item.service_name} — {formatEtb(item.unit_price_etb)}
                        </li>
                      ))}
                    </ul>
                  </td>
                  <td>
                    <strong>{formatEtb(req.total_etb)}</strong>
                  </td>
                  <td>
                    <span className={`portal__badge portal__badge--${req.status === 'pending' ? 'activated' : req.status === 'rejected' ? 'revoked' : 'profile_complete'}`}>
                      {formatRequestStatus(req.status)}
                    </span>
                  </td>
                  <td>{new Date(req.created_at).toLocaleString()}</td>
                  <td>
                    <div className="portal__actions">
                      {req.status !== 'approved' ? (
                        <button
                          type="button"
                          className="portal__copy"
                          disabled={pending}
                          onClick={() => onStatus(req.id, 'approved')}
                        >
                          Approve
                        </button>
                      ) : null}
                      {req.status !== 'completed' ? (
                        <button
                          type="button"
                          className="portal__copy"
                          disabled={pending}
                          onClick={() => onStatus(req.id, 'completed')}
                        >
                          Complete
                        </button>
                      ) : null}
                      {req.status !== 'rejected' ? (
                        <button
                          type="button"
                          className="portal__copy"
                          disabled={pending}
                          onClick={() => onStatus(req.id, 'rejected')}
                        >
                          Reject
                        </button>
                      ) : null}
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
