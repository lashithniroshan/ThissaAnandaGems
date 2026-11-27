import SectionHeading from '@/components/SectionHeading';
import styles from './WhyChoose.module.css';

const reasons = [
  { icon: '/images/home/feature-authentic-origin.svg', label: ['Authentic Sri Lankan', 'Origin'] },
  { icon: '/images/home/feature-integrated-mining.svg', label: ['Integrated Mining', '& Processing'] },
  { icon: '/images/home/feature-ethical-practices.svg', label: ['Ethical & Responsible', 'Practices'] },
  { icon: '/images/home/feature-skilled-team.svg', label: ['Experienced &', 'Skilled Team'] },
  { icon: '/images/home/feature-global-trade.svg', label: ['Reliable for Global', 'Trade'] },
] as const;

export default function WhyChoose() {
  return (
    <section className={styles.section}>
      <img src="/images/home/wave-why-top.svg" alt="" aria-hidden className={styles.waveTop} />
      <img src="/images/home/wave-why-bottom.svg" alt="" aria-hidden className={styles.waveBottom} />
      <div className={styles.glow} aria-hidden>
        <img src="/images/home/glow-ellipse.svg" alt="" className={styles.glowImg} />
      </div>

      <div className={`container ${styles.inner}`}>
        <SectionHeading eyebrow="WHY CHOOSE US" title="Why Choose Thissa Ananda Gems?" variant="center-dark" />

        <ul className={styles.cards}>
          {reasons.map((r) => (
            <li key={r.label[0]} className={styles.card}>
              <img src={r.icon} alt="" width={108} height={102} className={styles.icon} />
              <span className={styles.label}>
                {r.label[0]}
                <br />
                {r.label[1]}
              </span>
            </li>
          ))}
        </ul>

        <figure className={styles.quote}>
          <blockquote>
            <span className={styles.mark} aria-hidden>
              “
            </span>
            <span className={styles.gap} aria-hidden>
              {' '}
            </span>
            Rooted in Sri Lanka’s gem heritage, we bring natural gemstones from the earth to the world with integrity,
            craftsmanship, and responsibility.
          </blockquote>
          <figcaption className={styles.cite}>THISSA ANANDA GEMS</figcaption>
        </figure>
      </div>
    </section>
  );
}
