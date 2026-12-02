import type { ComponentProps } from 'react';
import Link from 'next/link';

type AppLinkProps = Omit<ComponentProps<'a'>, 'href'> & { href: string };

export function AppLink({ href, ...props }: AppLinkProps) {
  if (href.startsWith('#')) return <a {...props} href={href} />;
  const { onClick, onMouseEnter, onTouchStart, ...anchorProps } = props;
  return (
    <Link
      {...anchorProps}
      href={href}
      {...(onClick ? { onClick } : {})}
      {...(onMouseEnter ? { onMouseEnter } : {})}
      {...(onTouchStart ? { onTouchStart } : {})}
    />
  );
}
