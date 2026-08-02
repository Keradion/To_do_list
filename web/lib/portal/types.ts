export type InviteStatus = 'unused' | 'activated' | 'profile_complete' | 'revoked';
export type UserRole = 'student' | 'admin';
export type ServiceRequestStatus = 'pending' | 'approved' | 'rejected' | 'completed';

export type InviteLink = {
  id: string;
  code: string;
  status: InviteStatus;
  created_by: string | null;
  created_at: string;
  activated_at: string | null;
  used_by: string | null;
  student_email: string | null;
  student_name: string | null;
};

export type StudentProfile = {
  id: string;
  role: UserRole;
  email: string;
  first_name: string | null;
  last_name: string | null;
  phone: string | null;
  target_score: number | null;
  expected_test_month: string | null;
  expected_test_week: number | null;
  email_verified_at: string | null;
  profile_completed_at: string | null;
  invite_id: string | null;
  created_at: string;
  updated_at: string;
};

export type Service = {
  id: string;
  name: string;
  description: string;
  price_etb: number;
  active: boolean;
  sort_order: number;
  created_at: string;
  updated_at: string;
};

export type ServiceRequestItem = {
  id: string;
  request_id: string;
  service_id: string | null;
  service_name: string;
  unit_price_etb: number;
};

export type ServiceRequest = {
  id: string;
  student_id: string;
  status: ServiceRequestStatus;
  student_note: string;
  admin_note: string;
  total_etb: number;
  created_at: string;
  updated_at: string;
  items?: ServiceRequestItem[];
  student?: Pick<StudentProfile, 'id' | 'email' | 'first_name' | 'last_name' | 'phone'> | null;
};

export function generateInviteCode(): string {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let chunk = '';
  for (let i = 0; i < 6; i++) {
    chunk += alphabet[Math.floor(Math.random() * alphabet.length)];
  }
  return `LING-${chunk}`;
}

export function inviteRegisterPath(code: string): string {
  return `/register?invite=${encodeURIComponent(code)}`;
}

export function formatInviteStatus(status: InviteStatus): string {
  switch (status) {
    case 'unused':
      return 'Unused';
    case 'activated':
      return 'Activated';
    case 'profile_complete':
      return 'Profile complete';
    case 'revoked':
      return 'Revoked';
    default:
      return status;
  }
}

export function formatRequestStatus(status: ServiceRequestStatus): string {
  switch (status) {
    case 'pending':
      return 'Pending';
    case 'approved':
      return 'Approved';
    case 'rejected':
      return 'Rejected';
    case 'completed':
      return 'Completed';
    default:
      return status;
  }
}

export function formatEtb(amount: number): string {
  return `${Number(amount).toLocaleString('en-ET', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  })} ETB`;
}
