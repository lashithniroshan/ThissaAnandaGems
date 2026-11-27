import Button from '@/components/Button';
import SectionHeading from '@/components/SectionHeading';
import styles from './Heritage.module.css';

export default function Heritage() {
  return (
    <section className={styles.section}>
      <img src="/images/home/wave-heritage-right.svg" alt="" aria-hidden className={styles.waveRight} />
      <div className={styles.waveLeft} aria-hidden>
        <img src="/images/home/wave-heritage-left.svg" alt="" className={styles.waveLeftImg} />
      </div>

      <div className={`container ${styles.inner}`}>
        <div className={styles.head}>
          <SectionHeading
            eyebrow="SRI LANKA'S GEM MINING HERITAGE"
            title="Unearthing the Natural Treasures of Ceylon"
            variant="center-lime"
          />
          <p className={styles.lead}>
            Sri Lanka&apos;s rich gemstone heritage is built on generations of mining knowledge, traditional craftsmanship,
            and a deep connection to the earth. At Thissa Ananda Gems, we carry this legacy forward through responsible
            mining practices and expertise in discovering nature&apos;s most precious treasures.
          </p>
        </div>

        <div className={styles.row}>
          <div className={styles.photo}>
            <img src="/images/home/traditional-mining.png" alt="Miners washing gem-bearing gravel by hand" className="fillImg coverImg" />
          </div>
          <div className={styles.copy}>
            <SectionHeading
              eyebrow="traditional gem mining"
              title="A Timeless Tradition Beneath the Earth"
              variant="left-slate"
            />
            <p className={styles.body}>
              Rooted in generations of Sri Lankan expertise, traditional gem mining relies on skilled hands, patience,
              and time-honoured techniques. From carefully excavating gem-bearing gravel to washing and sorting sediments
              by hand, these methods preserve the heritage and craftsmanship behind Sri Lanka&apos;s world-renowned gemstones.
            </p>
          </div>
        </div>

        <div className={`${styles.row} ${styles.reverse}`}>
          <div className={styles.copy}>
            <SectionHeading
              eyebrow="Mechanized Gem Mining"
              title="Combining Experience with Modern Mining Techniques"
              variant="left-slate"
            />
            <p className={styles.body}>
              For larger mining operations, modern machinery and equipment help excavate gem-bearing earth more
              efficiently. By combining practical mining knowledge with carefully managed extraction methods, we work to
              uncover natural gemstone deposits while maintaining a commitment to responsible mining practices.
            </p>
          </div>
          <div className={styles.photo}>
            {/* Cropped from a taller export in Figma */}
            <img src="/images/home/mechanized-mining.png" alt="Excavator working a licensed gem pit" className={styles.cropImg} />
          </div>
        </div>

        <div className={styles.cta}>
          <Button href="/mining" variant="blue" size="md" arrow>
            Learn More About Mining
          </Button>
        </div>
      </div>
    </section>
  );
}
