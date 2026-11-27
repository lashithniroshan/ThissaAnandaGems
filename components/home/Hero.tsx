import Button from '@/components/Button';
import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section className={styles.hero}>
      <img src="/images/home/hero-banner.png" alt="" className={styles.bg} />
      <div className={styles.shade} aria-hidden />
      <div className={`container ${styles.content}`}>
        <div className={styles.text}>
          <p className={styles.eyebrow}>SRI LANKA</p>
          <h1 className={styles.title}>From the Earth of Ceylon</h1>
          <p className={styles.lead}>
            Thissa Ananda Gems is a Sri Lankan gem enterprise specializing in rough gemstones, responsible gem mining,
            and value addition through expert cutting and polishing
          </p>
        </div>
        <div className={styles.actions}>
          <Button href="/about" variant="green">
            About Us
          </Button>
          <Button href="/contact" variant="white">
            Contact Us
          </Button>
        </div>
      </div>
    </section>
  );
}
