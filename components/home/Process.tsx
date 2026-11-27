import SectionHeading from '@/components/SectionHeading';
import Gem from './Gem';
import styles from './Process.module.css';

const steps = ['Exploration', 'Extraction', 'Rough Selection', 'Cut & Polish', 'Quality Assessment', 'Supply'];

export default function Process() {
  return (
    <section className={styles.section}>
      <img src="/images/home/wave-process.svg" alt="" aria-hidden className={styles.wave} />

      <div className={`container ${styles.inner}`}>
        <div className={styles.head}>
          <SectionHeading eyebrow="Our Process" title="Our End - to - End Process" variant="left-lime" />
          <p className={styles.lead}>
            From the earth to a fine gemstone, we manage the complete journey with expertise and care.
          </p>
        </div>

        <div className={styles.stage}>
          <ol className={styles.steps}>
            {steps.map((step, i) => (
              <li key={step} className={i === 0 ? styles.active : undefined} aria-current={i === 0 ? 'step' : undefined}>
                {step}
              </li>
            ))}
          </ol>

          <div className={styles.card}>
            <span className={styles.number} aria-hidden>
              01
            </span>
            <p className={styles.copy}>
              <strong>Exploration</strong>
              <br />
              We carefully explore gemstone-rich locations to identify promising deposits and natural resources. Our
              expertise and research help us discover stones with exceptional potential and beauty.
            </p>
          </div>

          <div className={styles.gem}>
            <Gem />
          </div>
        </div>
      </div>
    </section>
  );
}
