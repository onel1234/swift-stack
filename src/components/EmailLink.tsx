'use client';

import React, { useSyncExternalStore } from 'react';
import { SITE_EMAIL } from '@/lib/site';

const emptySubscribe = () => () => {};

function useIsHydrated(): boolean {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
}

function formatDisplayEmail(email: string, isHydrated: boolean): string {
  return isHydrated ? email : email.replace('@', ' [at] ');
}

export function EmailAddress({ email = SITE_EMAIL }: { email?: string }) {
  const isHydrated = useIsHydrated();
  return <>{formatDisplayEmail(email, isHydrated)}</>;
}

interface EmailLinkProps {
  email?: string;
  className?: string;
  onClick?: React.MouseEventHandler<HTMLAnchorElement>;
  children?: React.ReactNode;
}

/**
 * Defers `mailto:` and the `@` character until client hydration so Cloudflare
 * Email Address Obfuscation does not rewrite SSR HTML into `/cdn-cgi/l/email-protection`
 * links that return 404 to crawlers.
 */
export function EmailLink({
  email = SITE_EMAIL,
  className,
  onClick,
  children,
}: EmailLinkProps) {
  const isHydrated = useIsHydrated();

  return (
    <a
      href={isHydrated ? `mailto:${email}` : '/contact'}
      onClick={onClick}
      className={className}
    >
      {children ?? formatDisplayEmail(email, isHydrated)}
    </a>
  );
}
