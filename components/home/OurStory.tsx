import Button from '@/components/Button';
import SectionHeading from '@/components/SectionHeading';
import styles from './OurStory.module.css';

export default function OurStory() {
  return (
    <section className={styles.section}>
      <img src="/images/home/wave-story.svg" alt="" aria-hidden className={styles.wave} />
      <div className={`container ${styles.grid}`}>
        <div className={styles.text}>
          <SectionHeading
            eyebrow="Our Story"
            variant="left-slate"
            title={
              <>
                Unearthing the Natural <br className="desktopOnly" />
                Treasures of <span className={styles.accent}>Ceylon</span> – A <br className="desktopOnly" />
                Heritage Beneath Every Stone.
              </>
            }
          />
          <p className={styles.body}>
            This positioning gives Thissa Ananda Gems a more established, authentic, and internationally appealing
            identity, particularly for a business focused on Sri Lankan gemstone mining and the supply of natural rough
            gemstones.
          </p>
          <div>
            <Button href="/about" variant="blue" size="md" arrow>
              Learn More
            </Button>
          </div>
        </div>
        <div className={styles.photo}>
          <img src="/images/home/our-story.png" alt="Rough and cut Sri Lankan gemstones" className="fillImg coverImg" />
        </div>
      </div>
    </section>
  );
}
