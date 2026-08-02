import Link from 'next/link';
import { logout } from '@/lib/portal/actions';

export function PortalHeader({
  email,
  showLogout = true,
  links = [],
}: {
  email?: string | null;
  showLogout?: boolean;
  links?: { href: string; label: string }[];
}) {
  return (
    <div className="portal__top">
      <div className="portal__actions" style={{ gap: '1rem' }}>
        <Link href="/" className="portal__brand" aria-label="Lingua home">
          <img src="/assets/logos/lingua-nav.svg" alt="Lingua" width={148} height={38} />
        </Link>
        {links.map((link) => (
          <Link key={link.href} href={link.href} className="portal__link">
            {link.label}
          </Link>
        ))}
      </div>
      <div className="portal__actions">
        {email ? <span className="portal__muted">{email}</span> : null}
        {showLogout ? (
          <form action={logout}>
            <button type="submit" className="btn btn--ghost">
              Log out
            </button>
          </form>
        ) : (
          <Link href="/login" className="portal__link">
            Log in
          </Link>
        )}
      </div>
    </div>
  );
}

export const adminNav = [
  { href: '/admin', label: 'Invites' },
  { href: '/admin?tab=services', label: 'Services' },
  { href: '/admin?tab=requests', label: 'Requests' },
];

export const studentNav = [
  { href: '/dashboard', label: 'Dashboard' },
  { href: '/services', label: 'Request services' },
];
