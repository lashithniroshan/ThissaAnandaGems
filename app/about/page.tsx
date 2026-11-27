import type { Metadata } from 'next';
import Button from '@/components/Button';
import PageBanner from '@/components/PageBanner';
import SectionHeading from '@/components/SectionHeading';
import ContactSection from '@/components/ContactSection';
import styles from './about.module.css';

export const metadata: Metadata = {
  title: 'About Us',
  description: 'Gemstones chosen with care and sold with honesty. Meet the owner behind Thissa Ananda Gems.',
};

export default function AboutPage() {
  return (
    <>
      <PageBanner
        eyebrow="About Thissa Ananda Gems"
        title="Gemstones chosen with care and sold with honesty."
        glow="top-right"
        glowSrc="/images/about/banner-glow.svg"
        actions={
          <>
            <Button href="/contact" variant="green">
              Get in touch
            </Button>
            <Button href="/#gallery" variant="white">
              View Full Gallery
            </Button>
          </>
        }
      >
        Thissa Ananda Gems is built on one idea: you should know exactly what you are buying. Every stone we offer is
        selected with care and described plainly, so you can decide with confidence.
      </PageBanner>

      <section className={styles.story}>
        <div className={`container ${styles.grid}`}>
          <div className={styles.photo}>
            <img src="/images/about/owner.png" alt="Mr. Thissa Ananda, owner of Thissa Ananda Gems" className="fillImg coverImg" />
          </div>

          <div className={styles.copy}>
            <SectionHeading eyebrow="Our Story" title="Run by the person who selects the stones." variant="left-slate" />
            <div className={styles.body}>
              <p>
                Thissa Ananda Gems is owned and run by Mr. Thissa Ananda. He deals with customers personally, so whether
                you are looking for a single stone, a gift or material for a jeweller, you speak directly with the person
                responsible for what you receive.
              </p>
              <p>
                Gemstones are bought on trust. That is why we explain what each stone is, how it has been treated and what
                makes it worth its price, before you spend anything.
              </p>
              <p className={styles.sign}>
                <strong>Mr. Thissa Ananda</strong>
                <span>Owner, Thissa Ananda Gems</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      <ContactSection />
    </>
  );
}
