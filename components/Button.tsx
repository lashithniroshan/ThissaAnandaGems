import Link from 'next/link';
import type { ReactNode } from 'react';

type Props = {
  href: string;
  variant?: 'green' | 'blue' | 'white';
  /** 'md' = wider padding, medium weight (used by arrow buttons); 'sm' = 40px tall (Get Directions) */
  size?: 'base' | 'md' | 'sm';
  arrow?: boolean;
  external?: boolean;
  children: ReactNode;
  className?: string;
};

export default function Button({
  href,
  variant = 'green',
  size = 'base',
  arrow = false,
  external = false,
  children,
  className,
}: Props) {
  const cls = ['btn', `btn--${variant}`, size !== 'base' ? `btn--${size}` : '', className ?? ''].filter(Boolean).join(' ');
  const content = (
    <>
      {children}
      {arrow && <img src="/images/shared/icon-arrow-right.svg" alt="" width={16} height={16} className="btnIcon" />}
    </>
  );

  if (external) {
    return (
      <a href={href} className={cls} target="_blank" rel="noopener noreferrer">
        {content}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {content}
    </Link>
  );
}
