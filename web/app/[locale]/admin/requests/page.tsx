import { redirect } from 'next/navigation';

/** Old nested route — keep working via redirect */
export default function AdminRequestsRedirect() {
  redirect('/admin?tab=requests');
}
