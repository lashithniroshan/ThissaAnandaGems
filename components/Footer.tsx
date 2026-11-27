import Link from 'next/link';
import { navLinks, site } from '@/data/site';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.cols}>
          <div className={styles.brandCol}>
            <div className={styles.brand}>
              <img src="/images/shared/logo.png" alt="" width={44} height={56} className={styles.logo} />
              <span className={styles.brandName}>{site.name}</span>
            </div>
            <p className={styles.about}>{site.about}</p>
            <div className={styles.social}>
              {site.social.map((s) => (
                <a key={s.label} href={s.href} aria-label={s.label} className={styles.socialLink}>
                  <img src={s.icon} alt="" width={16} height={16} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className={styles.heading}>Direct Contacts</h4>
            <ul className={styles.contactList}>
              <li>
                <img src="/images/shared/icon-footer-phone.svg" alt="" width={16} height={16} />
                <a href={site.phoneHref}>{site.phone}</a>
              </li>
              <li>
                <img src="/images/shared/icon-footer-mail.svg" alt="" width={16} height={16} />
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className={styles.heading}>Our Locations</h4>
            <p className={styles.locationName}>Sri Lanka</p>
            <address className={styles.address}>
              {site.address[0]}
              <br />
              {site.address[1]}
            </address>
          </div>

          <div>
            <h4 className={styles.heading}>Navigation</h4>
            <ul className={styles.navList}>
              {navLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className={styles.bottom}>
          <p>© 2026 {site.legalName}. All rights reserved.</p>
          <a href="#" className={styles.privacy}>
            Privacy Policy
          </a>
        </div>
      </div>
    </footer>
  );
}
