import type { ReactNode } from 'react';
import styles from './PageBanner.module.css';

type Props = {
  eyebrow: string;
  title: string;
  children?: ReactNode;
  /** Where the green glow sits, matching each page's Figma frame */
  glow: 'top-right' | 'bottom-left' | 'bottom-center';
  glowSrc: string;
  /** Text column width in px (872 on About/Contact, 960 on Mining) */
  width?: number;
  actions?: ReactNode;
};

export default function PageBanner({ eyebrow, title, children, glow, glowSrc, width = 872, actions }: Props) {
  return (
    <section className={styles.banner}>
      <div className={`${styles.glow} ${styles[glow]}`} aria-hidden>
        <img src={glowSrc} alt="" className={styles.glowImg} />
      </div>
      <div className={styles.content} style={{ maxWidth: width }}>
        <p className={styles.eyebrow}>{eyebrow}</p>
        <h1 className={styles.title}>{title}</h1>
        <div className={styles.body}>{children}</div>
        {actions && <div className={styles.actions}>{actions}</div>}
      </div>
    </section>
  );
}
