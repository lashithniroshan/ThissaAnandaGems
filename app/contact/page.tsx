import type { Metadata } from 'next';
import PageBanner from '@/components/PageBanner';
import ContactForm from '@/components/ContactForm';
import LocationCard from '@/components/LocationCard';
import styles from './contact.module.css';

export const metadata: Metadata = {
  title: 'Contact Us',
  description: "Have a question about our gemstones? Get in touch with Thissa Ananda Gems.",
};

export default function ContactPage() {
  return (
    <>
      <PageBanner
        eyebrow="LET'S CONNECT"
        title="We'd love to hear from you."
        glow="bottom-center"
        glowSrc="/images/contact/banner-glow.svg"
      >
        Have a question about our gemstones or looking for something special? We&apos;re here to help.
        <br />
        Get in touch with Thissa Ananda Gems, and let us guide you with honest advice, personal attention, and care every
        step of the way.
      </PageBanner>

      <section className={styles.section}>
        <div className={`container ${styles.grid}`}>
          <ContactForm />
          <LocationCard className={styles.card} />
        </div>
      </section>
    </>
  );
}
