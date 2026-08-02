'use server';

import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { createServiceClient } from '@/lib/supabase/admin';
import {
  generateOtpCode,
  hashOtpCode,
  sendStudentInviteEmail,
  sendVerificationCodeEmail,
} from '@/lib/portal/email';
import { generateInviteCode, type InviteLink, type StudentProfile } from '@/lib/portal/types';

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

export async function getSessionProfile(): Promise<StudentProfile | null> {
  const { profile } = await requireUser();
  return profile;
}

export async function listInvites(): Promise<{ invites: InviteLink[]; error?: string }> {
  const ctx = await requireAdmin();
  if (!ctx.ok) return { invites: [], error: 'Unauthorized' };

  const { data, error } = await ctx.supabase
    .from('invite_links')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) return { invites: [], error: error.message };
  return { invites: (data ?? []) as InviteLink[] };
}

export async function createInvite(studentEmail: string): Promise<{
  invite?: InviteLink;
  inviteUrl?: string;
  emailSent?: boolean;
  resent?: boolean;
  error?: string;
  warning?: string;
}> {
  const ctx = await requireAdmin();
  if (!ctx.ok) return { error: 'Unauthorized' };

  const email = studentEmail.trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { error: 'Enter a valid student email address.' };
  }

  // If an unused invite already exists for this email, resend that link
  const { data: existingUnused } = await ctx.supabase
    .from('invite_links')
    .select('*')
    .eq('student_email', email)
    .eq('status', 'unused')
    .order('created_at', { ascending: false })
    .limit(1)
    .maybeSingle();

  if (existingUnused) {
    const invite = existingUnused as InviteLink;
    const mail = await sendStudentInviteEmail({ to: email, code: invite.code });
    if (!mail.sent) {
      return {
        invite,
        inviteUrl: mail.inviteUrl,
        emailSent: false,
        resent: true,
        warning: mail.error || 'Existing invite found, but email was not resent.',
      };
    }
    return {
      invite,
      inviteUrl: mail.inviteUrl,
      emailSent: true,
      resent: true,
      warning: 'This email already had an unused invite — we resent the same link.',
    };
  }

  // Existing user account (profile)
  const { data: existingProfile } = await ctx.supabase
    .from('profiles')
    .select('id, email, role, profile_completed_at, first_name, last_name')
    .ilike('email', email)
    .maybeSingle();

  if (existingProfile) {
    if (existingProfile.role === 'admin') {
      return {
        error: 'This email belongs to an admin account. Invite a student email instead.',
      };
    }
    if (existingProfile.profile_completed_at) {
      const name = [existingProfile.first_name, existingProfile.last_name]
        .filter(Boolean)
        .join(' ');
      return {
        error: name
          ? `${name} already has a Lingua student account (${email}). Ask them to log in — no new invite needed.`
          : `This email already has a Lingua student account. Ask them to log in at /login — no new invite needed.`,
      };
    }
    return {
      error:
        'This email already has an account that is not finished yet. Ask the student to log in and complete their profile (or use password recovery if they forgot it).',
    };
  }

  // Invite already activated but profile not linked / incomplete edge case
  const { data: activatedInvite } = await ctx.supabase
    .from('invite_links')
    .select('id, status')
    .eq('student_email', email)
    .eq('status', 'activated')
    .limit(1)
    .maybeSingle();

  if (activatedInvite) {
    return {
      error:
        'This email already started registration (invite activated). Ask the student to log in and finish their profile instead of sending a new invite.',
    };
  }

  // Block only if this email already finished registration via invite history
  const { data: alreadyComplete } = await ctx.supabase
    .from('invite_links')
    .select('id, status')
    .eq('student_email', email)
    .eq('status', 'profile_complete')
    .limit(1)
    .maybeSingle();

  if (alreadyComplete) {
    return {
      error:
        'This email already completed registration. Ask the student to log in — no new invite needed.',
    };
  }

  let code = generateInviteCode();
  let invite: InviteLink | undefined;

  for (let attempt = 0; attempt < 5; attempt++) {
    const { data, error } = await ctx.supabase
      .from('invite_links')
      .insert({
        code,
        status: 'unused',
        created_by: ctx.user!.id,
        student_email: email,
      })
      .select('*')
      .single();

    if (!error && data) {
      invite = data as InviteLink;
      break;
    }
    if (error?.code === '23505') {
      code = generateInviteCode();
      continue;
    }
    return { error: error?.message ?? 'Failed to create invite' };
  }

  if (!invite) return { error: 'Failed to create unique invite code' };

  const mail = await sendStudentInviteEmail({ to: email, code: invite.code });
  if (!mail.sent) {
    return {
      invite,
      inviteUrl: mail.inviteUrl,
      emailSent: false,
      warning: mail.error || 'Invite created, but email was not sent.',
    };
  }

  return {
    invite,
    inviteUrl: mail.inviteUrl,
    emailSent: true,
  };
}

export async function resendInviteEmail(id: string): Promise<{
  emailSent?: boolean;
  inviteUrl?: string;
  error?: string;
  warning?: string;
}> {
  const ctx = await requireAdmin();
  if (!ctx.ok) return { error: 'Unauthorized' };

  const { data: invite, error } = await ctx.supabase
    .from('invite_links')
    .select('*')
    .eq('id', id)
    .eq('status', 'unused')
    .maybeSingle();

  if (error || !invite) return { error: 'Unused invite not found' };
  if (!invite.student_email) {
    return { error: 'This invite has no student email. Create a new invite with an email.' };
  }

  const mail = await sendStudentInviteEmail({
    to: invite.student_email,
    code: invite.code,
  });

  if (!mail.sent) {
    return {
      emailSent: false,
      inviteUrl: mail.inviteUrl,
      warning: mail.error || 'Email was not sent.',
    };
  }

  return { emailSent: true, inviteUrl: mail.inviteUrl };
}

export async function revokeInvite(id: string): Promise<{ error?: string }> {
  const ctx = await requireAdmin();
  if (!ctx.ok) return { error: 'Unauthorized' };

  const { error } = await ctx.supabase
    .from('invite_links')
    .update({ status: 'revoked' })
    .eq('id', id)
    .eq('status', 'unused');

  return error ? { error: error.message } : {};
}

export async function deleteInvite(id: string): Promise<{ error?: string }> {
  const ctx = await requireAdmin();
  if (!ctx.ok) return { error: 'Unauthorized' };

  const { error } = await ctx.supabase.from('invite_links').delete().eq('id', id);

  return error ? { error: error.message } : {};
}

export async function validateInviteCode(
  code: string
): Promise<{ ok: boolean; inviteId?: string; studentEmail?: string | null; error?: string }> {
  try {
    const service = createServiceClient();
    const { data, error } = await service
      .from('invite_links')
      .select('id, code, status, student_email')
      .ilike('code', code.trim())
      .maybeSingle();

    if (error) return { ok: false, error: error.message };
    if (!data) return { ok: false, error: 'Invite not found' };
    if (data.status === 'revoked') return { ok: false, error: 'This invite was revoked' };
    if (data.status !== 'unused') return { ok: false, error: 'This invite has already been used' };
    return {
      ok: true,
      inviteId: data.id,
      studentEmail: data.student_email,
    };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : 'Could not validate invite',
    };
  }
}

async function findUserIdByEmail(
  service: ReturnType<typeof createServiceClient>,
  email: string
): Promise<string | null> {
  const normalized = email.toLowerCase();
  for (let page = 1; page <= 5; page++) {
    const { data, error } = await service.auth.admin.listUsers({ page, perPage: 200 });
    if (error) return null;
    const found = data.users.find((u) => u.email?.toLowerCase() === normalized);
    if (found) return found.id;
    if (data.users.length < 200) break;
  }
  return null;
}

async function issueAndSendEmailOtp(
  service: ReturnType<typeof createServiceClient>,
  userId: string,
  email: string
): Promise<{ error?: string }> {
  const code = generateOtpCode();
  const expiresAt = new Date(Date.now() + 15 * 60 * 1000).toISOString();

  const { error: metaError } = await service.auth.admin.updateUserById(userId, {
    user_metadata: {
      email_otp_hash: hashOtpCode(code),
      email_otp_expires: expiresAt,
    },
  });
  if (metaError) return { error: metaError.message };

  const mail = await sendVerificationCodeEmail({ to: email, code });
  if (!mail.sent) {
    return { error: mail.error || 'Could not send verification email via Brevo.' };
  }
  return {};
}

export async function registerWithInvite(input: {
  inviteCode: string;
  email: string;
  password: string;
}): Promise<{ error?: string; warning?: string }> {
  const email = input.email.trim().toLowerCase();
  const password = input.password;
  const inviteCode = input.inviteCode.trim();

  if (!email || !password || password.length < 8) {
    return { error: 'Use a valid email and a password of at least 8 characters.' };
  }

  const check = await validateInviteCode(inviteCode);
  if (!check.ok || !check.inviteId) return { error: check.error ?? 'Invalid invite' };

  if (check.studentEmail && check.studentEmail.toLowerCase() !== email) {
    return { error: 'Use the email address this invite was sent to.' };
  }

  const service = createServiceClient();

  // Claim invite first (one-time) to avoid double registration
  const { data: invite, error: claimError } = await service
    .from('invite_links')
    .update({
      status: 'activated',
      activated_at: new Date().toISOString(),
      student_email: email,
    })
    .eq('id', check.inviteId)
    .eq('status', 'unused')
    .select('*')
    .maybeSingle();

  if (claimError || !invite) {
    return { error: 'This invite is no longer available.' };
  }

  const invitedEmail = check.studentEmail;

  async function releaseInvite() {
    await service
      .from('invite_links')
      .update({
        status: 'unused',
        activated_at: null,
        student_email: invitedEmail,
        used_by: null,
      })
      .eq('id', invite.id);
  }

  // Confirm in Supabase so sign-in works. App still requires Brevo OTP (email_verified_at).
  let userId: string | null = null;
  const { data: created, error: createError } = await service.auth.admin.createUser({
    email,
    password,
    email_confirm: true,
    user_metadata: { role: 'student', invite_id: invite.id },
  });

  if (created?.user) {
    userId = created.user.id;
  } else {
    const existingId = await findUserIdByEmail(service, email);
    if (!existingId) {
      await releaseInvite();
      return { error: createError?.message ?? 'Could not create account' };
    }

    // Reuse incomplete account from a previous failed attempt
    const { error: updateError } = await service.auth.admin.updateUserById(existingId, {
      password,
      email_confirm: true,
      user_metadata: { role: 'student', invite_id: invite.id },
    });
    if (updateError) {
      await releaseInvite();
      return { error: updateError.message };
    }
    userId = existingId;
  }

  await service
    .from('profiles')
    .upsert({
      id: userId,
      invite_id: invite.id,
      email,
      role: 'student',
    });

  await service
    .from('invite_links')
    .update({ used_by: userId })
    .eq('id', invite.id);

  const otpResult = await issueAndSendEmailOtp(service, userId, email);
  if (otpResult.error) {
    // Account exists; student can still use Resend on verify step
    // Keep invite activated since account was created
  }

  const supabase = await createClient();
  const { error: signInError } = await supabase.auth.signInWithPassword({ email, password });
  if (signInError) {
    return {
      error: `Account created, but sign-in failed: ${signInError.message}. Try logging in.`,
    };
  }

  if (otpResult.error) {
    return {
      warning: `Verification email issue: ${otpResult.error}. Tap Resend code on the next step.`,
    };
  }

  return {};
}

export async function verifyEmailCode(input: {
  email: string;
  code: string;
}): Promise<{ error?: string }> {
  const email = input.email.trim().toLowerCase();
  const token = input.code.trim();
  if (!/^\d{6}$/.test(token)) {
    return { error: 'Enter the 6-digit code from your email.' };
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const service = createServiceClient();
  let userId = user?.id ?? null;
  if (!userId) {
    userId = await findUserIdByEmail(service, email);
  }
  if (!userId) return { error: 'Account not found. Start registration again from your invite link.' };

  const { data: authUser, error: getError } = await service.auth.admin.getUserById(userId);
  if (getError || !authUser.user) return { error: 'Account not found.' };

  const meta = authUser.user.user_metadata || {};
  const expectedHash = meta.email_otp_hash as string | undefined;
  const expires = meta.email_otp_expires as string | undefined;

  if (!expectedHash || !expires) {
    return { error: 'No verification code found. Tap Resend code.' };
  }
  if (new Date(expires).getTime() < Date.now()) {
    return { error: 'Code expired. Tap Resend code.' };
  }
  if (hashOtpCode(token) !== expectedHash) {
    return { error: 'Incorrect code. Try again.' };
  }

  await service.auth.admin.updateUserById(userId, {
    email_confirm: true,
    user_metadata: {
      ...meta,
      email_otp_hash: null,
      email_otp_expires: null,
      role: 'student',
    },
  });

  await service
    .from('profiles')
    .update({ email_verified_at: new Date().toISOString() })
    .eq('id', userId);

  // Refresh session if needed
  if (!user) {
    return { error: 'Code accepted. Please log in to continue your profile.' };
  }

  return {};
}

export async function resendVerificationCode(email: string): Promise<{ error?: string }> {
  const normalized = email.trim().toLowerCase();
  const service = createServiceClient();

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const userId = user?.id || (await findUserIdByEmail(service, normalized));
  if (!userId) return { error: 'Account not found.' };

  return issueAndSendEmailOtp(service, userId, normalized);
}

export async function completeStudentProfile(input: {
  firstName: string;
  lastName: string;
  phone: string;
  targetScore: number;
  expectedTestMonth: string;
  expectedTestWeek: number;
}): Promise<{ error?: string }> {
  const { supabase, user, profile } = await requireUser();
  if (!user) return { error: 'Please sign in first' };

  const firstName = input.firstName.trim();
  const lastName = input.lastName.trim();
  const phone = input.phone.trim();
  const score = Number(input.targetScore);
  const week = Number(input.expectedTestWeek);

  if (!firstName || !lastName || !phone) {
    return { error: 'First name, last name, and phone are required.' };
  }
  if (!Number.isFinite(score) || score < 10 || score > 160) {
    return { error: 'Target score must be between 10 and 160.' };
  }
  if (!/^\d{4}-\d{2}$/.test(input.expectedTestMonth)) {
    return { error: 'Pick a valid test month.' };
  }
  if (!Number.isInteger(week) || week < 1 || week > 4) {
    return { error: 'Pick a test week (1–4).' };
  }

  const studentName = `${firstName} ${lastName}`;

  const { error } = await supabase
    .from('profiles')
    .update({
      first_name: firstName,
      last_name: lastName,
      phone,
      target_score: score,
      expected_test_month: input.expectedTestMonth,
      expected_test_week: week,
      profile_completed_at: new Date().toISOString(),
      email_verified_at: profile?.email_verified_at ?? new Date().toISOString(),
    })
    .eq('id', user.id);

  if (error) return { error: error.message };

  if (profile?.invite_id) {
    try {
      const service = createServiceClient();
      await service
        .from('invite_links')
        .update({
          status: 'profile_complete',
          student_name: studentName,
          student_email: profile.email,
        })
        .eq('id', profile.invite_id);
    } catch {
      // Non-fatal for the student; admin may still see activated
    }
  }

  return {};
}

export async function loginStudent(input: {
  email: string;
  password: string;
}): Promise<{ error?: string; redirectTo?: string }> {
  const supabase = await createClient();
  const email = input.email.trim().toLowerCase();

  const { error } = await supabase.auth.signInWithPassword({
    email,
    password: input.password,
  });
  if (error) return { error: error.message };

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { error: 'Login failed' };

  const { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .maybeSingle();

  const p = profile as StudentProfile | null;
  if (p?.role === 'admin') return { redirectTo: '/admin' };
  if (!p?.profile_completed_at) return { redirectTo: '/register?step=profile' };
  return { redirectTo: '/dashboard' };
}

export async function logout(): Promise<void> {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect('/login');
}
