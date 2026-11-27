import type { ReactNode } from 'react';
import styles from './SectionHeading.module.css';

/**
 * Eyebrow + large serif title used across all sections.
 *  - left-slate : left aligned, 1px slate rule after the eyebrow
 *  - left-lime  : left aligned, 2px lime rule after the eyebrow
 *  - center-lime: centered, 2px lime rules on both sides, blue eyebrow
 *  - center-dark: centered, 1px lime rules on both sides, white text (dark backgrounds)
 */
export type HeadingVariant = 'left-slate' | 'left-lime' | 'center-lime' | 'center-dark';

type Props = {
  eyebrow: string;
  title: ReactNode;
  variant?: HeadingVariant;
  as?: 'h1' | 'h2';
  className?: string;
};

export default function SectionHeading({ eyebrow, title, variant = 'left-slate', as: Title = 'h2', className }: Props) {
  return (
    <div className={`${styles.root} ${styles[variant]} ${className ?? ''}`}>
      <p className={styles.eyebrow}>
        {variant.startsWith('center') && <span className={styles.rule} aria-hidden />}
        <span>{eyebrow}</span>
        <span className={styles.rule} aria-hidden />
      </p>
      <Title className={styles.title}>{title}</Title>
    </div>
  );
}
