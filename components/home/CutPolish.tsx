'use client';

import { useState } from 'react';
import SectionHeading from '@/components/SectionHeading';
import styles from './CutPolish.module.css';

const stages = [
  {
    id: 'rough',
    label: 'Rough',
    thumb: { src: '/images/home/stage-rough.svg', w: 120, h: 108, top: 17 },
    // Figma only ships a large preview for the rough stage, so the other stages reuse their thumbnail artwork.
    large: '/images/home/stage-rough-large.svg',
  },
  {
    id: 'cut',
    label: 'Cut',
    thumb: { src: '/images/home/stage-cut.svg', w: 120, h: 90, top: 27 },
    large: '/images/home/stage-cut.svg',
  },
  {
    id: 'polish',
    label: 'Polish',
    thumb: { src: '/images/home/stage-polished.svg', w: 120, h: 90, top: 27 },
    large: '/images/home/stage-polished.svg',
  },
] as const;

export default function CutPolish() {
  const [active, setActive] = useState(0);
  const stage = stages[active];

  return (
    <section className={styles.section}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.left}>
          <div className={styles.head}>
            <SectionHeading eyebrow="How we do it " title="Cut & Polish" variant="left-lime" />
            <p className={styles.lead}>
              Transforming nature&apos;s rough treasures into exquisite gemstones through skilled
              <br className="desktopOnly" /> craftsmanship and precision polishing.
            </p>
          </div>

          <ul className={styles.steps} role="tablist" aria-label="Gem cutting stages" aria-orientation="vertical">
            {stages.map((s, i) => (
              <li key={s.id}>
                <button
                  type="button"
                  role="tab"
                  aria-selected={i === active}
                  className={`${styles.step} ${i === active ? styles.stepActive : ''}`}
                  onClick={() => setActive(i)}
                >
                  {s.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.card}>
          <span className={styles.number} aria-hidden>
            {String(active + 1).padStart(2, '0')}
          </span>

          <div className={styles.large}>
            <img src={stage.large} alt={`${stage.label} gemstone`} className="fillImg" />
          </div>

          <img src="/images/home/stage-arrow-1.svg" alt="" aria-hidden className={`${styles.arrow} ${styles.arrow1}`} />
          <img src="/images/home/stage-arrow-2.svg" alt="" aria-hidden className={`${styles.arrow} ${styles.arrow2}`} />

          <div className={styles.hint}>
            <span />
            <p>Select a stage to see it up close</p>
            <span />
          </div>

          {stages.map((s, i) => (
            <button
              key={s.id}
              type="button"
              aria-label={`Show the ${s.label.toLowerCase()} stage`}
              aria-pressed={i === active}
              className={`${styles.thumb} ${i === active ? styles.thumbActive : ''}`}
              style={{ left: [63, 263, 463][i] }}
              onClick={() => setActive(i)}
            >
              <img
                src={s.thumb.src}
                alt=""
                className={styles.thumbImg}
                style={{ width: s.thumb.w, height: s.thumb.h, top: s.thumb.top }}
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
