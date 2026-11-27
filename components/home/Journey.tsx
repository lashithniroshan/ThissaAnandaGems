import type { CSSProperties } from 'react';
import SectionHeading from '@/components/SectionHeading';
import styles from './Journey.module.css';

type Card =
  | { kind: 'icon'; icon: string; iconStyle: CSSProperties; label: [string, string] }
  | { kind: 'stat'; value: string; label: [string, string] };

// Icon boxes are positioned as percentages of the 232 x 184 card, copied from Figma.
const cards: Card[] = [
  {
    kind: 'icon',
    icon: '/images/home/icon-partners.svg',
    iconStyle: {
      top: 'calc(21.74% - 0.57px)',
      right: 'calc(36.21% - 0.28px)',
      bottom: 'calc(56.52% + 0.13px)',
      left: 'calc(36.21% - 0.28px)',
    },
    label: ['Trusted Global', 'Partners'],
  },
  { kind: 'stat', value: '20 +', label: ['Years of', 'Experience'] },
  {
    kind: 'icon',
    icon: '/images/home/icon-mining-sites.svg',
    iconStyle: {
      top: 'calc(21.74% - 0.57px)',
      right: 'calc(39.66% - 0.21px)',
      bottom: 'calc(56.52% + 0.13px)',
      left: 'calc(39.66% - 0.21px)',
    },
    label: ['Multiple Mining', 'Sites'],
  },
  {
    kind: 'icon',
    icon: '/images/home/icon-world.svg',
    iconStyle: { top: 39, left: '50%', width: 40, height: 40, transform: 'translateX(-50%)' },
    label: ['From Sri Lanka to', 'the World'],
  },
];

export default function Journey() {
  return (
    <section className={styles.section}>
      <img src="/images/home/journey-bg.svg" alt="" aria-hidden className={styles.bg} />
      <img src="/images/home/wave-journey.svg" alt="" aria-hidden className={styles.wave} />

      <div className={`container ${styles.inner}`}>
        <div className={styles.head}>
          <SectionHeading
            eyebrow="OUR JOURNEY & ACHIEVEMENTS"
            title="Built on Experience. Trusted Around the World."
            variant="center-dark"
          />
          <p className={styles.lead}>
            With over <strong>20 years</strong> in Sri Lanka&apos;s gem industry, our expertise, trusted partnerships, and
            multiple mining operations connect the natural treasures of Ceylon to the global market.
          </p>
        </div>

        <ul className={styles.cards}>
          {cards.map((card) => (
            <li key={card.label.join(' ')} className={`${styles.card} ${card.kind === 'stat' ? styles.highlight : ''}`}>
              {card.kind === 'icon' ? (
                <img src={card.icon} alt="" className={styles.icon} style={card.iconStyle} />
              ) : (
                <span className={styles.value}>{card.value}</span>
              )}
              <span className={styles.label}>
                {card.label[0]}
                <br />
                {card.label[1]}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
