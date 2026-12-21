import ContactMap from '../components/Contact/ContactMap/ContactMap';
import styles from './contact.module.css';

const GOOGLE_MAPS_URL = 'https://maps.app.goo.gl/ejQD7PWb5PvwRCFL8';

export const metadata = {
  title: "Contact Us | Mallina's Chocolates",
  description:
    "Contact Mallina's Chocolates for orders, farm-to-bar bookings, corporate gifting, wholesale enquiries, or a visit to our Godavari farm.",
};

export default function ContactPage() {
  return (
    <>
      <section className={styles.pageHero}>
        <div className="container">
          <h1 className={styles.pageHeroTitle}>Get in Touch</h1>
          <p className={styles.pageHeroDesc}>
            Planning a visit, placing a custom order, or booking a farm-to-bar experience?
            Reach out to Mallinas Chocolates directly.
          </p>
        </div>
      </section>

      <section className={styles.contactSection} aria-label="Mallinas Chocolates contact details">
        <div className="container">
          <div className={styles.contactDetails}>
            <address className={styles.detailsGrid}>
              <a
                href={GOOGLE_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.detailItem}
              >
                <span className={styles.detailIcon} aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
                    <circle cx="12" cy="10" r="2.5" />
                  </svg>
                </span>
                <span>
                  3-170, Chivatam Road, Undrajavaram Mandal, Karravari Savaram,
                  Andhra Pradesh 534211
                </span>
              </a>

              <a href="tel:+919502540033" className={styles.detailItem}>
                <span className={styles.detailIcon} aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.69 2.8a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.33 1.85.56 2.81.69A2 2 0 0 1 22 16.92Z" />
                  </svg>
                </span>
                <span>+91 95025 40033</span>
              </a>

              <a href="mailto:mallinaschocolates@gmail.com" className={styles.detailItem}>
                <span className={styles.detailIcon} aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <rect x="3" y="5" width="18" height="14" rx="2" />
                    <path d="m3 7 9 6 9-6" />
                  </svg>
                </span>
                <span>mallinaschocolates@gmail.com</span>
              </a>
            </address>
          </div>
        </div>
      </section>

      <section className={styles.mapSection} aria-label="Mallinas Chocolates location">
        <div className={styles.mapLayout}>
          <div className={styles.mapIntro}>
            <h2><span>Find Your Way</span>{' '}<span>to Mallinas</span></h2>
            <p>
              Follow the highlighted route on the map to reach us with ease.
            </p>
          </div>
          <ContactMap />
        </div>
      </section>
    </>
  );
}
