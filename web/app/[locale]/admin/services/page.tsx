import { redirect } from 'next/navigation';

/** Old nested route — keep working via redirect */
export default function AdminServicesRedirect() {
  redirect('/admin?tab=services');
}
