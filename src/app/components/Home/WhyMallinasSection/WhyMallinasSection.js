import Image from 'next/image';
import Link from 'next/link';
import collectionImage from '../../../../../public/images/home/collection/viewcollection.png';
import styles from './WhyMallinasSection.module.css';

export default function WhyMallinasSection() {
  return (
    <section className={styles.section} aria-labelledby="why-mallinas-title">
      <div className={styles.inner}>
        <div className={styles.copy}>
          <h2 id="why-mallinas-title">Why Mallinas Chocolate?</h2>
          <p>
            At Mallinas, every chocolate begins with cacao grown in the Godavari region and
            cared for through each stage of its journey. From thoughtful farming and patience
            fermentation to slow refining and careful finishing, we keep the process close to
            the source. The result is a collection with honest flavour, smooth texture, and a
            true sense of where it came from.
          </p>
          <Link href="/shop#products" className={styles.shopLink}>
            Shop Our Collection
          </Link>
        </div>

        <div className={styles.imageWrap}>
          <Image
            src={collectionImage}
            alt="Mallinas chocolate collection with cacao beans, cocoa powder, and chocolate pieces"
            fill
            sizes="(max-width: 800px) 100vw, 50vw"
            className={styles.image}
            placeholder="blur"
          />
        </div>
      </div>
    </section>
  );
}
