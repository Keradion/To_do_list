'use server';

import {
  sendServiceRequestAdminNotification,
  sendServiceRequestStudentConfirmation,
} from '@/lib/portal/email';
import { createClient } from '@/lib/supabase/server';
import { createServiceClient } from '@/lib/supabase/admin';
import { siteConfig } from '@/lib/site';
import type {
  Service,
  ServiceRequest,
  ServiceRequestItem,
  ServiceRequestStatus,
  StudentProfile,
} from '@/lib/portal/types';

async function requireUser() {
  const supabase = await createClient();
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();
  if (error || !user) return { supabase, user: null, profile: null as StudentProfile | null };

  const { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .maybeSingle();

  return { supabase, user, profile: profile as StudentProfile | null };
}

async function requireAdmin() {
  const ctx = await requireUser();
  if (!ctx.user || ctx.profile?.role !== 'admin') {
    return { ...ctx, ok: false as const };
  }
  return { ...ctx, ok: true as const };
}

function toService(row: Record<string, unknown>): Service {
  return {
    id: String(row.id),
    name: String(row.name),
    description: String(row.description ?? ''),
    price_etb: Number(row.price_etb),
    active: Boolean(row.active),
    sort_order: Number(row.sort_order ?? 0),
    created_at: String(row.created_at),
    updated_at: String(row.updated_at),
  };
}

export async function listServices(options?: {
  activeOnly?: boolean;
}): Promise<{ services: Service[]; error?: string }> {
  const { supabase, user } = await requireUser();
  if (!user) return { services: [], error: 'Unauthorized' };

  let query = supabase.from('services').select('*').order('sort_order').order('name');
  if (options?.activeOnly) query = query.eq('active', true);

  const { data, error } = await query;
  if (error) return { services: [], error: error.message };
  return { services: (data ?? []).map((row) => toService(row)) };
}

export async function upsertService(input: {
  id?: string;
  name: string;
  description: string;
  priceEtb: number;
  active: boolean;
  sortOrder: number;
}): Promise<{ service?: Service; error?: string }> {
  const ctx = await requireAdmin();
  if (!ctx.ok) return { error: 'Unauthorized' };

  const name = input.name.trim();
  const description = input.description.trim();
  const priceEtb = Number(input.priceEtb);
  const sortOrder = Number(input.sortOrder) || 0;

  if (!name) return { error: 'Service name is required.' };
  if (!Number.isFinite(priceEtb) || priceEtb < 0) {
    return { error: 'Price must be 0 or greater.' };
  }

  const payload = {
    name,
    description,
    price_etb: priceEtb,
    active: Boolean(input.active),
    sort_order: sortOrder,
  };

  if (input.id) {
    const { data, error } = await ctx.supabase
      .from('services')
      .update(payload)
      .eq('id', input.id)
      .select('*')
      .single();
    if (error) return { error: error.message };
    return { service: toService(data) };
  }

  const { data, error } = await ctx.supabase
    .from('services')
    .insert(payload)
    .select('*')
    .single();
  if (error) return { error: error.message };
  return { service: toService(data) };
}

export async function deleteService(id: string): Promise<{ error?: string }> {
  const ctx = await requireAdmin();
  if (!ctx.ok) return { error: 'Unauthorized' };

  const { error } = await ctx.supabase.from('services').delete().eq('id', id);
  return error ? { error: error.message } : {};
}

export async function moveService(input: {
  id: string;
  direction: 'up' | 'down';
}): Promise<{ services?: Service[]; error?: string }> {
  const ctx = await requireAdmin();
  if (!ctx.ok) return { error: 'Unauthorized' };

  const { data, error } = await ctx.supabase
    .from('services')
    .select('*')
    .order('sort_order', { ascending: true })
    .order('name', { ascending: true });

  if (error) return { error: error.message };

  const list = (data ?? []).map((row) => toService(row));
  const index = list.findIndex((s) => s.id === input.id);
  if (index < 0) return { error: 'Service not found' };

  const swapWith = input.direction === 'up' ? index - 1 : index + 1;
  if (swapWith < 0 || swapWith >= list.length) {
    return { services: list };
  }

  const a = list[index];
  const b = list[swapWith];

  // Normalize to sequential order, then swap positions
  const ordered = list.map((s, i) => ({ ...s, sort_order: (i + 1) * 10 }));
  const aOrder = ordered[index].sort_order;
  const bOrder = ordered[swapWith].sort_order;
  ordered[index] = { ...ordered[index], sort_order: bOrder };
  ordered[swapWith] = { ...ordered[swapWith], sort_order: aOrder };

  const { error: updateA } = await ctx.supabase
    .from('services')
    .update({ sort_order: ordered[index].sort_order })
    .eq('id', a.id);
  if (updateA) return { error: updateA.message };

  const { error: updateB } = await ctx.supabase
    .from('services')
    .update({ sort_order: ordered[swapWith].sort_order })
    .eq('id', b.id);
  if (updateB) return { error: updateB.message };

  // Also persist normalized orders for the rest so future moves stay stable
  await Promise.all(
    ordered.map((s, i) => {
      if (s.id === a.id || s.id === b.id) return Promise.resolve();
      if (list[i].sort_order === s.sort_order) return Promise.resolve();
      return ctx.supabase.from('services').update({ sort_order: s.sort_order }).eq('id', s.id);
    })
  );

  const resorted = [...ordered].sort(
    (x, y) => x.sort_order - y.sort_order || x.name.localeCompare(y.name)
  );
  return { services: resorted };
}

async function attachItems(
  supabase: Awaited<ReturnType<typeof createClient>>,
  requests: ServiceRequest[]
): Promise<ServiceRequest[]> {
  if (requests.length === 0) return requests;
  const ids = requests.map((r) => r.id);
  const { data: items } = await supabase
    .from('service_request_items')
    .select('*')
    .in('request_id', ids);

  const byRequest = new Map<string, ServiceRequestItem[]>();
  for (const row of items ?? []) {
    const item: ServiceRequestItem = {
      id: row.id,
      request_id: row.request_id,
      service_id: row.service_id,
      service_name: row.service_name,
      unit_price_etb: Number(row.unit_price_etb),
    };
    const list = byRequest.get(row.request_id) ?? [];
    list.push(item);
    byRequest.set(row.request_id, list);
  }

  return requests.map((r) => ({ ...r, items: byRequest.get(r.id) ?? [] }));
}

export async function listMyServiceRequests(): Promise<{
  requests: ServiceRequest[];
  error?: string;
}> {
  const { supabase, user } = await requireUser();
  if (!user) return { requests: [], error: 'Unauthorized' };

  const { data, error } = await supabase
    .from('service_requests')
    .select('*')
    .eq('student_id', user.id)
    .order('created_at', { ascending: false });

  if (error) return { requests: [], error: error.message };
  const base = (data ?? []).map((row) => ({
    ...row,
    total_etb: Number(row.total_etb),
  })) as ServiceRequest[];
  return { requests: await attachItems(supabase, base) };
}

export async function listAllServiceRequests(): Promise<{
  requests: ServiceRequest[];
  error?: string;
}> {
  const ctx = await requireAdmin();
  if (!ctx.ok) return { requests: [], error: 'Unauthorized' };

  const { data, error } = await ctx.supabase
    .from('service_requests')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) return { requests: [], error: error.message };

  const base = (data ?? []).map((row) => ({
    ...row,
    total_etb: Number(row.total_etb),
  })) as ServiceRequest[];

  const withItems = await attachItems(ctx.supabase, base);
  const studentIds = [...new Set(withItems.map((r) => r.student_id))];

  const { data: students } = await ctx.supabase
    .from('profiles')
    .select('id, email, first_name, last_name, phone')
    .in('id', studentIds);

  const byId = new Map((students ?? []).map((s) => [s.id, s]));
  return {
    requests: withItems.map((r) => ({
      ...r,
      student: byId.get(r.student_id) ?? null,
    })),
  };
}

export async function createServiceRequest(input: {
  serviceIds: string[];
  studentNote?: string;
}): Promise<{ request?: ServiceRequest; error?: string; warning?: string }> {
  const { supabase, user, profile } = await requireUser();
  if (!user) return { error: 'Unauthorized' };
  if (profile?.role === 'admin') return { error: 'Admins cannot submit student requests.' };
  if (!profile?.profile_completed_at) {
    return { error: 'Complete your profile before requesting services.' };
  }

  const ids = [...new Set(input.serviceIds.filter(Boolean))];
  if (ids.length === 0) return { error: 'Select at least one service.' };

  const { data: services, error: servicesError } = await supabase
    .from('services')
    .select('*')
    .in('id', ids)
    .eq('active', true);

  if (servicesError) return { error: servicesError.message };
  if (!services || services.length === 0) {
    return { error: 'No active services found for your selection.' };
  }
  if (services.length !== ids.length) {
    return { error: 'One or more selected services are unavailable.' };
  }

  const total = services.reduce((sum, s) => sum + Number(s.price_etb), 0);
  const note = (input.studentNote || '').trim();

  const { data: request, error: requestError } = await supabase
    .from('service_requests')
    .insert({
      student_id: user.id,
      status: 'pending',
      student_note: note,
      total_etb: total,
    })
    .select('*')
    .single();

  if (requestError || !request) {
    return { error: requestError?.message ?? 'Could not create request' };
  }

  const items = services.map((s) => ({
    request_id: request.id,
    service_id: s.id,
    service_name: s.name,
    unit_price_etb: Number(s.price_etb),
  }));

  const { error: itemsError } = await supabase.from('service_request_items').insert(items);
  if (itemsError) {
    await supabase.from('service_requests').delete().eq('id', request.id);
    return { error: itemsError.message };
  }

  const lineItems = services.map((s) => ({
    name: s.name,
    price: Number(s.price_etb),
  }));
  const studentName =
    [profile.first_name, profile.last_name].filter(Boolean).join(' ') || profile.email;

  // Notify student + admins (non-blocking for request success)
  const notifyErrors: string[] = [];
  try {
    const studentMail = await sendServiceRequestStudentConfirmation({
      to: profile.email,
      studentName: profile.first_name || studentName,
      items: lineItems,
      total,
      note,
    });
    if (!studentMail.sent) {
      notifyErrors.push(studentMail.error || 'Student confirmation email failed');
    }

    let adminEmails: string[] = [];
    try {
      const service = createServiceClient();
      const { data: admins } = await service
        .from('profiles')
        .select('email')
        .eq('role', 'admin');
      adminEmails = (admins ?? []).map((a) => a.email).filter(Boolean);
    } catch {
      // fall through to env / business email
    }

    const envAdmin = process.env.ADMIN_NOTIFY_EMAIL || '';
    if (envAdmin) {
      adminEmails.push(
        ...envAdmin
          .split(',')
          .map((e) => e.trim())
          .filter(Boolean)
      );
    }
    if (adminEmails.length === 0 && siteConfig.business.email) {
      adminEmails.push(siteConfig.business.email);
    }

    const adminMail = await sendServiceRequestAdminNotification({
      to: adminEmails,
      studentName,
      studentEmail: profile.email,
      studentPhone: profile.phone,
      items: lineItems,
      total,
      note,
    });
    if (!adminMail.sent) {
      notifyErrors.push(adminMail.error || 'Admin notification email failed');
    }
  } catch (err) {
    notifyErrors.push(err instanceof Error ? err.message : 'Notification failed');
  }

  return {
    request: {
      ...(request as ServiceRequest),
      total_etb: total,
      items: items.map((item, i) => ({
        id: `temp-${i}`,
        ...item,
      })),
    },
    warning: notifyErrors.length ? notifyErrors.join(' ') : undefined,
  };
}

export async function updateServiceRequestStatus(input: {
  id: string;
  status: ServiceRequestStatus;
  adminNote?: string;
}): Promise<{ error?: string }> {
  const ctx = await requireAdmin();
  if (!ctx.ok) return { error: 'Unauthorized' };

  const { error } = await ctx.supabase
    .from('service_requests')
    .update({
      status: input.status,
      admin_note: (input.adminNote || '').trim(),
    })
    .eq('id', input.id);

  return error ? { error: error.message } : {};
}

/** Seed helper if migration seed didn't run — admin only */
export async function ensureDefaultServices(): Promise<{ error?: string }> {
  const ctx = await requireAdmin();
  if (!ctx.ok) return { error: 'Unauthorized' };

  const { count } = await ctx.supabase
    .from('services')
    .select('*', { count: 'exact', head: true });

  if ((count ?? 0) > 0) return {};

  try {
    const service = createServiceClient();
    await service.from('services').insert([
      {
        name: '1:1 DET preparation',
        description: 'Structured one-to-one Duolingo English Test prep for your target score.',
        price_etb: 8000,
        active: true,
        sort_order: 1,
      },
      {
        name: 'Official DET purchase support',
        description: 'Help buying the official Duolingo English Test securely.',
        price_etb: 13500,
        active: true,
        sort_order: 2,
      },
      {
        name: 'Secure exam room',
        description: 'Quiet DET room in Addis Ababa with stable internet and power backup.',
        price_etb: 2500,
        active: true,
        sort_order: 3,
      },
      {
        name: 'Lingua Package (DET + room + materials)',
        description: 'Official DET, exam room, 24-hour results path, and prep materials.',
        price_etb: 13500,
        active: true,
        sort_order: 4,
      },
    ]);
  } catch (err) {
    return { error: err instanceof Error ? err.message : 'Could not seed services' };
  }
  return {};
}
