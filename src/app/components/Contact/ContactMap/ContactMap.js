import Image from 'next/image';
import styles from './ContactMap.module.css';

const GOOGLE_MAPS_URL = 'https://maps.app.goo.gl/ejQD7PWb5PvwRCFL8';

export default function ContactMap() {
  return (
    <a
      href={GOOGLE_MAPS_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={styles.mapLink}
      aria-label="Open Mallinas Chocolates location in Google Maps"
    >
      <Image
        src="/images/contact/mallinas-map.svg"
        alt="Illustrated map showing roads and landmarks surrounding Mallinas Chocolates"
        fill
        sizes="(max-width: 700px) calc(100vw - 2rem), min(94vw, 1600px)"
        className={styles.mapImage}
        unoptimized
      />

      <span className={styles.marker} aria-hidden="true">
        <span className={styles.markerPulse} />
        <svg viewBox="0 0 32 42">
          <path d="M16 1C7.7 1 1 7.7 1 16c0 11.2 15 25 15 25s15-13.8 15-25C31 7.7 24.3 1 16 1Z" />
          <circle cx="16" cy="16" r="6" />
        </svg>
        <span className={styles.markerLabel}>Mallinas Chocolates</span>
      </span>
    </a>
  );
}
