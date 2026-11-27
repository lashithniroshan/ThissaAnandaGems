import Button from '@/components/Button';
import SectionHeading from '@/components/SectionHeading';
import styles from './Gallery.module.css';

const photos = [
  { src: '/images/home/gallery-1.png', alt: 'Gemstones from the Thissa Ananda Gems collection' },
  { src: '/images/home/gallery-2.png', alt: 'Rough gemstones selected for cutting' },
  { src: '/images/home/gallery-3.png', alt: 'Polished gemstones' },
] as const;

export default function Gallery() {
  return (
    <section id="gallery" className={styles.section}>
      <img src="/images/home/wave-gallery-top.svg" alt="" aria-hidden className={styles.wave} />

      <div className={`container ${styles.inner}`}>
        <SectionHeading eyebrow="OUR GALLERY" title="Moments that Inspire" variant="center-dark" />

        <ul className={styles.photos}>
          {photos.map((p) => (
            <li key={p.src} className={styles.photo}>
              <img src={p.src} alt={p.alt} className="fillImg coverImg" loading="lazy" />
              <span className={styles.shade} aria-hidden />
            </li>
          ))}
        </ul>

        <Button href="#gallery" variant="green" size="md" arrow>
          View Full Gallery
        </Button>
      </div>
    </section>
  );
}
