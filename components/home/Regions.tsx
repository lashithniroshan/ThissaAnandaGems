import SectionHeading from '@/components/SectionHeading';
import SriLankaMap from './SriLankaMap';
import styles from './Regions.module.css';

const regions = [
  {
    name: 'Ratnapura',
    area: 'Ratnapura District · Sabaragamuwa Province.',
    img: '/images/home/region-ratnapura.png',
    slot: 'tl',
  },
  {
    name: 'Elahera',
    area: 'Matale District · Central Province',
    img: '/images/home/region-elahera.png',
    slot: 'tr',
  },
  {
    name: 'Balangoda',
    area: 'Ratnapura District · Sabaragamuwa Province',
    img: '/images/home/region-balangoda.png',
    slot: 'bl',
    // This photo is cropped from a taller export in Figma
    crop: { height: '305.57%', top: '-158.78%' },
  },
  {
    name: 'Okkampitiya',
    area: 'Monaragala District · Uva Province',
    img: '/images/home/region-okkampitiya.png',
    slot: 'br',
  },
] as const;

export default function Regions() {
  return (
    <section className={styles.section}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.head}>
          <SectionHeading
            eyebrow="SRI LANKA'S GEM MINING REGIONS"
            title="Discovering the Gem-Rich Heart of Ceylon"
            variant="center-lime"
          />
          <p className={styles.lead}>
            Sri Lanka is home to some of the world&apos;s most renowned gemstone deposits, shaped by centuries of mining
            heritage and craftsmanship. From the historic gem fields of Ratnapura to the mineral-rich lands of Elahera,
            Balangoda, and Okkampitiya, these regions represent the island&apos;s rich geological treasures and enduring
            gem-mining tradition.
          </p>
        </div>

        <div className={styles.grid}>
          <div className={styles.mapSlot}>
            <SriLankaMap />
          </div>
          {regions.map((r) => (
            <article key={r.name} className={`${styles.card} ${styles[r.slot]}`}>
              <div className={styles.photo}>
                {'crop' in r ? (
                  <img
                    src={r.img}
                    alt={`${r.name} gem mining region`}
                    className={styles.cropImg}
                    style={{ height: r.crop.height, top: r.crop.top }}
                  />
                ) : (
                  <img src={r.img} alt={`${r.name} gem mining region`} className="fillImg coverImg" />
                )}
              </div>
              <div className={styles.body}>
                <h3 className={styles.name}>{r.name}</h3>
                <p className={styles.area}>{r.area}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
