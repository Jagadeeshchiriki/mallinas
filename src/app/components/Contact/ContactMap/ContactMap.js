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
        src="/images/contact/mallinas-route-map2.png"
        alt="Illustrated route from Main Road to Mallinas Chocolates"
        width={1412}
        height={1114}
        sizes="(max-width: 700px) calc(100vw - 2rem), min(94vw, 1600px)"
        className={styles.mapImage}
      />

      <span className={styles.mapHotspot} aria-hidden="true">
        <span className={styles.mapLabel}>Mallinas Chocolates</span>
      </span>
    </a>
  );
}
