'use client';

import NextLink, { type LinkProps } from 'next/link';
import type { AnchorHTMLAttributes, ReactNode } from 'react';

type BulexLinkProps = LinkProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof LinkProps> & {
    children?: ReactNode;
  };

/**
 * Wrapper around `next/link` that defaults `prefetch` to `false`.
 * Prevents viewport link-prefetch storms (`?_rsc=...`) from overwhelming
 * shared Node.js hosting during Googlebot rendering and normal visits.
 */
export default function BulexLink({ prefetch = false, ...props }: BulexLinkProps) {
  return <NextLink prefetch={prefetch} {...props} />;
}
