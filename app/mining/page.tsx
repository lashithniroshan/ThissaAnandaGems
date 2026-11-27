import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import PageBanner from '@/components/PageBanner';
import SectionHeading from '@/components/SectionHeading';
import styles from './mining.module.css';

export const metadata: Metadata = {
  title: 'Mining',
  description:
    "Sri Lanka's legacy of gem mining: traditional pit mining, mechanized mining and river mining explained.",
};

type Stat = { value: string; label: string };

function Stats({ items }: { items: Stat[] }) {
  return (
    <dl className={styles.stats}>
      {items.map((s) => (
        <div key={s.value}>
          <dt>{s.value}</dt>
          <dd>{s.label}</dd>
        </div>
      ))}
    </dl>
  );
}

function Steps({ title, items }: { title: string; items: ReactNode[] }) {
  return (
    <div className={styles.steps}>
      <h3>{title}</h3>
      <ol>
        {items.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ol>
    </div>
  );
}

function Photo({ src, alt, crop }: { src: string; alt: string; crop?: boolean }) {
  return (
    <div className={styles.photo}>
      <img src={src} alt={alt} className={crop ? styles.cropImg : 'fillImg coverImg'} />
    </div>
  );
}

export default function MiningPage() {
  return (
    <>
      <PageBanner
        eyebrow="SRI LANKA’S LEGACY OF GEM MINING"
        title="Discovering the Hidden Treasures of Ceylon"
        glow="bottom-left"
        glowSrc="/images/mining/banner-glow.svg"
        width={960}
      >
        For centuries, Sri Lanka has been renowned for its exceptional gemstones and rich mining heritage. Rooted in
        generations of traditional knowledge and craftsmanship, this legacy reflects the island’s natural beauty and
        geological wonders. At Thissa Ananda Gems, we proudly preserve this heritage through responsible mining
        practices, passion, and expertise, bringing the timeless treasures of Ceylon to light.
      </PageBanner>

      <div className={styles.page}>
        <img src="/images/mining/bg-wave.svg" alt="" aria-hidden className={`${styles.wave} ${styles.wave1}`} />
        <img src="/images/mining/bg-wave.svg" alt="" aria-hidden className={`${styles.wave} ${styles.wave2}`} />

        <section className={`container ${styles.block}`}>
          <div className={styles.text}>
            <SectionHeading eyebrow="traditional gem mining" title="A Heritage Beneath the Earth" variant="left-slate" />
            <p>
              Rooted in generations of Sri Lankan expertise, traditional gem mining uses skilled, hands-on techniques to
              uncover precious stones. From digging gem-bearing gravel to washing and sorting by hand, these methods
              preserve the island&apos;s rich mining heritage.
            </p>
            <p>
              Most gems are found in secondary deposits, where weathered stones collect in gravel layers known as{' '}
              <em>illam</em>. Pit mining is the most common method, relying mainly on manual labour.
            </p>
            <Stats
              items={[
                { value: '5–25 m', label: 'Typical pit depth, sometimes reaching 50 m' },
                { value: '2 × 4 m', label: 'Typical shaft dimensions' },
                { value: 'Hand-mined', label: 'Digging, hauling, washing and sorting' },
              ]}
            />
            <Steps
              title="HOW A PIT WORKS"
              items={[
                'A shaft is dug through soil and clay to reach the gem-bearing gravel.',
                <>
                  Miners dig sideways through the <strong>illam</strong> to follow the deposit.
                </>,
                'Gravel is hauled to the surface using baskets, workers or a hand winch, while pumps remove water.',
                'The gravel is washed and carefully searched for gemstones.',
              ]}
            />
          </div>
          <Photo src="/images/mining/pit-mining.png" alt="Miner sieving gem gravel at a pit" />
        </section>

        <section className={`container ${styles.block} ${styles.reverse}`}>
          <Photo src="/images/mining/mechanized-mining.png" alt="Excavator at a mechanized gem mine" crop />
          <div className={styles.text}>
            <SectionHeading
              eyebrow="Mechanized Gem Mining"
              title="Traditional Knowledge, Modern Techniques"
              variant="left-slate"
            />
            <p>
              Mechanized mining combines mining expertise with machinery to extract gem-bearing gravel from larger
              deposits. Though less common in Sri Lanka, it is used under strict licensing where conditions require more
              efficient excavation.
            </p>
            <Stats
              items={[
                { value: '≈10', label: 'Mechanized licences issued in 2013, compared with over 6,000 pit mining licences' },
                { value: 'Licensed', label: 'Regulated by the National Gem and Jewellery Authority (NGJA)' },
                { value: 'Refilled', label: 'Mining pits must be restored after operations end' },
              ]}
            />
            <Steps
              title="THE MACHINERY AT WORK"
              items={[
                'Excavators and trucks remove overburden and extract gem-bearing gravel.',
                'Backhoes clear mud while pumps drain collected water.',
                'Gravel is washed through sluices, and gemstones are picked by hand.',
                'Remaining gravel may be rewashed to recover missed stones.',
              ]}
            />
          </div>
        </section>

        <section className={`container ${styles.block}`}>
          <div className={styles.text}>
            <SectionHeading eyebrow="RIVER GEM MINING" title="Gems Carried by the Rivers of Ceylon" variant="left-slate" />
            <p>
              Over millions of years, rivers have carried gemstones from their parent rock into gravel deposits along
              riverbeds and valleys. River mining uses natural water flow to help recover these stones.
            </p>
            <p>Small crews work in shallow, slow-moving areas where heavy gravel naturally settles.</p>
            <Stats
              items={[
                { value: '≈7', label: 'People in a typical mining crew' },
                { value: 'Shallow', label: 'Calm river bends and gravel-rich areas' },
                { value: 'Alluvial', label: 'Gem-bearing deposits formed by flowing water' },
              ]}
            />
            <Steps
              title="HOW THE RIVER IS WORKED"
              items={[
                'A simple wood or stone dam slows the current and traps gravel.',
                'Bladed wooden poles, called mammoties, remove overlying soil.',
                'Steel rods loosen the illam, allowing the current to wash the gravel.',
                'Gemstones are collected by hand, and remaining gravel may be rewashed.',
              ]}
            />
          </div>
          <Photo src="/images/mining/river-mining.png" alt="Illustration of river gem mining" />
        </section>
      </div>
    </>
  );
}
