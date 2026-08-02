'use client';

import { useMemo, useState, useTransition } from 'react';
import {
  deleteService,
  ensureDefaultServices,
  moveService,
  upsertService,
} from '@/lib/portal/service-actions';
import { formatEtb, type Service } from '@/lib/portal/types';

const emptyForm = {
  id: '' as string,
  name: '',
  description: '',
  priceEtb: 0,
  active: true,
};

export function AdminServicesPanel({ initialServices }: { initialServices: Service[] }) {
  const [services, setServices] = useState(initialServices);
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  const editing = Boolean(form.id);

  const sorted = useMemo(
    () => [...services].sort((a, b) => a.sort_order - b.sort_order || a.name.localeCompare(b.name)),
    [services]
  );

  function nextSortOrder() {
    if (sorted.length === 0) return 10;
    return Math.max(...sorted.map((s) => s.sort_order)) + 10;
  }

  function startEdit(service: Service) {
    setForm({
      id: service.id,
      name: service.name,
      description: service.description,
      priceEtb: service.price_etb,
      active: service.active,
    });
    setError(null);
    setMessage(null);
  }

  function resetForm() {
    setForm(emptyForm);
  }

  function onSave(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setMessage(null);
    startTransition(async () => {
      const existing = services.find((s) => s.id === form.id);
      const res = await upsertService({
        id: form.id || undefined,
        name: form.name,
        description: form.description,
        priceEtb: form.priceEtb,
        active: form.active,
        sortOrder: existing?.sort_order ?? nextSortOrder(),
      });
      if (res.error || !res.service) {
        setError(res.error ?? 'Could not save service');
        return;
      }
      setServices((prev) => {
        const others = prev.filter((s) => s.id !== res.service!.id);
        return [...others, res.service!];
      });
      setMessage(editing ? 'Service updated.' : 'Service created.');
      resetForm();
    });
  }

  function onDelete(id: string) {
    if (!window.confirm('Delete this service?')) return;
    startTransition(async () => {
      const res = await deleteService(id);
      if (res.error) {
        setError(res.error);
        return;
      }
      setServices((prev) => prev.filter((s) => s.id !== id));
      if (form.id === id) resetForm();
      setMessage('Service deleted.');
    });
  }

  function onMove(id: string, direction: 'up' | 'down') {
    setError(null);
    setMessage(null);
    startTransition(async () => {
      const res = await moveService({ id, direction });
      if (res.error) {
        setError(res.error);
        return;
      }
      if (res.services) setServices(res.services);
      setMessage('Order updated.');
    });
  }

  function onSeed() {
    startTransition(async () => {
      const res = await ensureDefaultServices();
      if (res.error) {
        setError(res.error);
        return;
      }
      const { listServices } = await import('@/lib/portal/service-actions');
      const listed = await listServices();
      if (listed.error) {
        setError(listed.error);
        return;
      }
      setServices(listed.services);
      setMessage('Default services ready.');
    });
  }

  return (
    <div>
      <div className="portal__toolbar">
        <div>
          <p className="portal__eyebrow">Admin</p>
          <h1 className="portal__title">Services & prices</h1>
          <p className="portal__lede" style={{ marginBottom: 0 }}>
            Set prices and use ↑ ↓ to change the order students see.
          </p>
        </div>
        <button type="button" className="btn btn--ghost" onClick={onSeed} disabled={pending}>
          Seed defaults
        </button>
      </div>

      {error ? <p className="portal__error" style={{ marginBottom: '1rem' }}>{error}</p> : null}
      {message ? <p className="portal__success" style={{ marginBottom: '1rem' }}>{message}</p> : null}

      <form className="portal__card portal__form" onSubmit={onSave} style={{ marginBottom: '1.25rem' }}>
        <h2 className="entry__form-heading">{editing ? 'Edit service' : 'Add service'}</h2>
        <div className="portal__field">
          <label htmlFor="svc-name">Name</label>
          <input
            id="svc-name"
            required
            value={form.name}
            onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
          />
        </div>
        <div className="portal__field">
          <label htmlFor="svc-desc">Description</label>
          <input
            id="svc-desc"
            value={form.description}
            onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
          />
        </div>
        <div className="portal__field">
          <label htmlFor="svc-price">Price (ETB)</label>
          <input
            id="svc-price"
            type="number"
            min={0}
            step="0.01"
            required
            value={form.priceEtb}
            onChange={(e) => setForm((f) => ({ ...f, priceEtb: Number(e.target.value) }))}
          />
        </div>
        <label className="portal__muted" style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
          <input
            type="checkbox"
            checked={form.active}
            onChange={(e) => setForm((f) => ({ ...f, active: e.target.checked }))}
          />
          Active (visible to students)
        </label>
        <div className="portal__actions">
          <button type="submit" className="btn btn--teal" disabled={pending}>
            {pending ? 'Saving…' : editing ? 'Update service' : 'Add service'}
          </button>
          {editing ? (
            <button type="button" className="btn btn--ghost" onClick={resetForm}>
              Cancel
            </button>
          ) : null}
        </div>
      </form>

      <div className="portal__table-wrap">
        <table className="portal__table">
          <thead>
            <tr>
              <th style={{ width: '5.5rem' }}>Order</th>
              <th>Service</th>
              <th>Price</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {sorted.length === 0 ? (
              <tr>
                <td colSpan={5} className="portal__muted">
                  No services yet. Add one or click Seed defaults.
                </td>
              </tr>
            ) : (
              sorted.map((service, index) => (
                <tr key={service.id}>
                  <td>
                    <div className="portal__actions" style={{ flexDirection: 'column', gap: '0.2rem' }}>
                      <button
                        type="button"
                        className="portal__copy"
                        disabled={pending || index === 0}
                        onClick={() => onMove(service.id, 'up')}
                        aria-label={`Move ${service.name} up`}
                      >
                        ↑ Up
                      </button>
                      <button
                        type="button"
                        className="portal__copy"
                        disabled={pending || index === sorted.length - 1}
                        onClick={() => onMove(service.id, 'down')}
                        aria-label={`Move ${service.name} down`}
                      >
                        ↓ Down
                      </button>
                    </div>
                  </td>
                  <td>
                    <strong>{service.name}</strong>
                    {service.description ? (
                      <div className="portal__muted">{service.description}</div>
                    ) : null}
                  </td>
                  <td>{formatEtb(service.price_etb)}</td>
                  <td>
                    <span
                      className={`portal__badge ${service.active ? 'portal__badge--profile_complete' : 'portal__badge--revoked'}`}
                    >
                      {service.active ? 'Active' : 'Hidden'}
                    </span>
                  </td>
                  <td>
                    <div className="portal__actions">
                      <button type="button" className="portal__copy" onClick={() => startEdit(service)}>
                        Edit
                      </button>
                      <button type="button" className="portal__copy" onClick={() => onDelete(service.id)}>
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
