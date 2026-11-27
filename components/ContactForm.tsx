'use client';

import { useState, type FormEvent } from 'react';
import { site } from '@/data/site';
import styles from './ContactForm.module.css';

// The Figma file shows an empty dropdown, so these options are placeholders. Edit freely.
const inquiryTypes = ['Buying gemstones', 'Rough gemstones for jewellers', 'Visiting the mine / premises', 'Other'];

/**
 * Contact form. There is no backend in the design, so on submit this opens the visitor's email client
 * with the message pre-filled (mailto). Replace `handleSubmit` with a fetch() to your API / email service
 * (Resend, Formspree, a Next.js route handler, ...) when one is available.
 */
export default function ContactForm() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const subject = `Website inquiry: ${data.get('inquiry')}`;
    const body = [
      `Name: ${data.get('name')}`,
      `Email: ${data.get('email')}`,
      `Phone: ${data.get('phone') || '-'}`,
      '',
      String(data.get('message')),
    ].join('\n');
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <label className={styles.field}>
        <span>Your Name</span>
        <input name="name" type="text" autoComplete="name" required />
      </label>

      <label className={styles.field}>
        <span>Email address</span>
        <input name="email" type="email" autoComplete="email" required />
      </label>

      <label className={styles.field}>
        <span>Phone number</span>
        <input name="phone" type="tel" autoComplete="tel" />
      </label>

      <label className={styles.field}>
        <span>What is your inquiry about?</span>
        <div className={styles.select}>
          <select name="inquiry" required defaultValue="">
            <option value="" disabled />
            {inquiryTypes.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
          <img src="/images/contact/chevron-down.svg" alt="" width={16} height={11} aria-hidden />
        </div>
      </label>

      <label className={`${styles.field} ${styles.message}`}>
        <span>Your message</span>
        <textarea name="message" required />
      </label>

      <div className={styles.actions}>
        <button type="submit" className="btn btn--blue">
          Send message
        </button>
        {sent && (
          <p role="status" className={styles.note}>
            Your email app should open with the message ready to send.
          </p>
        )}
      </div>
    </form>
  );
}
