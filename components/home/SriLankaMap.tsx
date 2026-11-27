import type { CSSProperties } from 'react';
import styles from './SriLankaMap.module.css';

type Inset = [top: string, right: string, bottom: string, left: string];
const inset = ([top, right, bottom, left]: Inset): CSSProperties => ({ top, right, bottom, left });

const outlines = [
  { src: '/images/home/map-outline-1.svg', bleed: ['-0.87%', '-1.6%'] },
  { src: '/images/home/map-outline-2.svg', bleed: ['-0.17%', '-0.32%'] },
] as const;

// Positions are percentages of the 505 x 800 map frame in Figma.
const pins = [
  { name: 'Elahera', box: ['50.05%', '46.66%', '45.78%', '48.48%'] as Inset, pin: 'elahera', label: { box: ['54.75%', '43.96%', '43.13%', '45.74%'] as Inset, align: 'center' } },
  { name: 'Ratnapura', box: ['72.96%', '60.49%', '22.87%', '34.65%'] as Inset, pin: 'ratnapura', label: { box: ['77.66%', '61.16%', '20.21%', '24.78%'] as Inset, align: 'right' } },
  { name: 'Balangoda', box: ['73.63%', '50.46%', '22.2%', '44.68%'] as Inset, pin: 'balangoda', label: { box: ['78.33%', '40.26%', '19.54%', '45.29%'] as Inset, align: 'left' } },
  { name: 'Okkampitiya', box: ['70.95%', '32.22%', '24.88%', '62.92%'] as Inset, pin: 'okkampitiya', label: { box: ['75.65%', '26.07%', '22.23%', '56.7%'] as Inset, align: 'center' } },
] as const;

export default function SriLankaMap() {
  return (
    <div className={styles.map} role="img" aria-label="Map of Sri Lanka marking the gem mining regions of Elahera, Ratnapura, Balangoda and Okkampitiya">
      {outlines.map((o) => (
        <div key={o.src} className={styles.outline}>
          <div className={styles.bleed} style={{ inset: `${o.bleed[0]} ${o.bleed[1]}` }}>
            <img src={o.src} alt="" className={styles.fill} />
          </div>
        </div>
      ))}

      {pins.map((p) => (
        <div key={p.name} className={styles.pin} style={inset(p.box)}>
          <div className={styles.ripple}>
            <img src={`/images/home/pin-ripple-${p.pin}.svg`} alt="" className={styles.fill} />
          </div>
          <div className={styles.pinBody}>
            <div className={styles.pinBleed}>
              <img src={`/images/home/pin-${p.pin}.svg`} alt="" className={styles.fill} />
            </div>
          </div>
        </div>
      ))}

      {pins.map((p) => (
        <span key={`${p.name}-label`} className={styles.label} style={{ ...inset(p.label.box), textAlign: p.label.align as CSSProperties['textAlign'] }}>
          {p.name}
        </span>
      ))}
    </div>
  );
}
