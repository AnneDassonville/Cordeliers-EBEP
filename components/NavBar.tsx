'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import clsx from 'clsx';

const links = [
  { href: '/generate', label: 'Générateur' },
  { href: '/library', label: 'Banque' },
  { href: '/resources', label: 'Ressources' },
  { href: '/logs', label: 'Journal' }
];

export function NavBar() {
  const pathname = usePathname();

  return (
    <header className="border-b bg-white">
      <nav className="mx-auto flex max-w-5xl flex-wrap gap-2 p-3">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={clsx('btn-secondary text-sm', pathname === link.href && 'bg-primary text-white hover:bg-blue-800')}
          >
            {link.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
