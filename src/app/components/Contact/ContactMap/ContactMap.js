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
        src="/images/contact/mallinas-route-map1.png"
        alt="Illustrated route from Main Road to Mallinas Chocolates"
        width={1478}
        height={1064}
        sizes="(max-width: 900px) calc(100vw - 2.5rem), 58vw"
        className={styles.mapImage}
      />

      <span className={styles.mapHotspot} aria-hidden="true">
        <span className={styles.mapLabel}>Mallinas Chocolates</span>
      </span>
    </a>
  );
}
