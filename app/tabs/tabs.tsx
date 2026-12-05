'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export function Tabs({ a, b }: { a: React.ReactNode; b: React.ReactNode }) {
  const pathname = usePathname();
  return (
    <div>
      <Link replace href="/tabs">A</Link> <Link replace href="/tabs/b">B</Link>
      <div hidden={pathname !== '/tabs'}>{a}</div>
      <div hidden={pathname !== '/tabs/b'}>{b}</div>
    </div>
  );
}
