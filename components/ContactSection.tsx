import SectionHeading from './SectionHeading';
import LocationCard from './LocationCard';
import LocationTabs from './LocationTabs';
import styles from './ContactSection.module.css';

/** "Visit Thissa Ananda Gems": heading, location tabs, map and location card (Home + About pages). */
export default function ContactSection() {
  return (
    <section id="contact" className={styles.section}>
      <img src="/images/shared/wave-contact.svg" alt="" aria-hidden className={styles.wave} />
      <div className={`container ${styles.inner}`}>
        <div className={styles.head}>
          <SectionHeading eyebrow="Contact us" title="Visit Thissa Ananda Gems" variant="left-lime" />
          <p className={styles.lead}>
            We welcome you to visit our company and gem premises to learn more about our gem mining
            <br className="desktopOnly" /> operations, view selected rough gemstones, and discuss potential opportunities.
          </p>
        </div>

        <LocationTabs />

        <div className={styles.cards}>
          <div className={styles.map}>
            <img src="/images/shared/location-map.png" alt="Map showing the location of Thissa Ananda Gems" className="fillImg coverImg" />
          </div>
          <LocationCard />
        </div>
      </div>
    </section>
  );
}
