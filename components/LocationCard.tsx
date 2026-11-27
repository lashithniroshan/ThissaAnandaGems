import { site } from '@/data/site';
import Button from './Button';
import DirectionsIcon from './DirectionsIcon';
import styles from './LocationCard.module.css';

/**
 * "Our Location In Sri Lanka" card: office photo, contact details and a Get Directions button.
 * Shared by the Home, About and Contact pages.
 */
export default function LocationCard({ className }: { className?: string }) {
  return (
    <article className={`${styles.card} ${className ?? ''}`}>
      <div className={styles.photo}>
        <img src="/images/shared/office-sign.png" alt="Thissa Ananda Gems office sign" className={styles.photoImg} />
      </div>

      <h3 className={styles.title}>Our Location In Sri Lanka</h3>

      <ul className={styles.list}>
        <li>
          <img src="/images/shared/icon-phone.svg" alt="" width={16} height={16} />
          <a href={site.phoneHref}>{site.phone}</a>
        </li>
        <li>
          <img src="/images/shared/icon-mail.svg" alt="" width={15} height={12} />
          <a href={`mailto:${site.email}`}>{site.email}</a>
        </li>
        <li className={styles.top}>
          <img src="/images/shared/icon-clock.svg" alt="" width={15} height={15} />
          <span>
            {site.hours[0]}
            <br />
            {site.hours[1]}
          </span>
        </li>
      </ul>

      <div className={styles.cta}>
        <Button href={site.directionsHref} variant="green" size="sm" external>
          Get Directions
          <DirectionsIcon />
        </Button>
      </div>
    </article>
  );
}
