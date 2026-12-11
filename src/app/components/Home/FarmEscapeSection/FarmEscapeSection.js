'use client';

import { useRef, useEffect, useState } from 'react';
import Image from 'next/image';
import styles from './FarmEscapeSection.module.css';
import stayImage from '../../../../../public/images/home/farmtoescape/stayhome2.png';
import diningImage from '../../../../../public/images/home/farmtoescape/farmdining3.png';
import trailsImage from '../../../../../public/images/home/farmtoescape/canopy.png';
import experienceImage from '../../../../../public/images/home/farmtoescape/chocolate2.png';
import poolImage from '../../../../../public/images/home/farmtoescape/poolside1.png';

const ESCAPES = [
  {
    id: 'stay',
    title: 'The Stay',
    subtitle: 'A minimalist, sun-drenched sanctuary nestled in the heart of our cocoa estate.',
    tagline: 'Private Villa',
    image: stayImage,
  },
  {
    id: 'dining',
    title: 'Farm Dining',
    subtitle: 'Traditional Godavari meals served in a peaceful, green farm setting.',
    tagline: 'Farm to Table',
    image: diningImage,
  },
  {
    id: 'trails',
    title: 'A Walk in Nature',
    subtitle: 'Guided botanical walks through flowering cocoa trees and bird sanctuaries.',
    tagline: 'Nature Trails',
    image: trailsImage,
  },
  {
    id: 'experience',
    title: 'The Experience',
    subtitle: 'Turn everyday moments into something special',
    tagline: 'Moments to Savour',
    image: experienceImage,
  },
  {
  id: 'pool',
  title: 'The Poolside',
  subtitle: 'Relax by the pool, enjoy the refreshing water, and soak in the beauty of nature around you.',
  tagline: 'Relax & Refresh',
  image: poolImage,
},
];

export default function FarmEscapeSection() {
  const outerRef = useRef(null);
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    const outer = outerRef.current;
    if (!outer) return;

    const onScroll = () => {
      const rect = outer.getBoundingClientRect();
      const scrolled = -rect.top;
      const totalScroll = outer.offsetHeight - window.innerHeight;
      const prog = Math.min(Math.max(scrolled / totalScroll, 0), 1);
      const idx = Math.min(
        Math.floor(prog * ESCAPES.length),
        ESCAPES.length - 1
      );
      setActiveIdx(idx);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div
      ref={outerRef}
      className={styles.outerWrapper}
      style={{ height: `${ESCAPES.length * 100}vh` }}
    >
      <div className={styles.stickyContainer}>

        {/* ── LEFT: Heading + description only (never changes) ── */}
        <div className={styles.leftPanel}>
          <div className={styles.leftInner}>
            <h2 className={styles.heading}>
              A Farm Escape
            </h2>
            <p className={styles.desc}>
              {/* <span className={styles.descHighlight}>5 </span> */}
               A collection of curated 
              experiences at our Godavari cocoa estate, where nature, slow craft, and genuine warmth come together in one living sanctuary.
            </p>
          </div>
        </div>

        {/* ── RIGHT: Accordion — active=large, others=thin strips ── */}
        <div className={styles.rightPanel}>
          {ESCAPES.map((item, idx) => {
            const isActive = idx === activeIdx;
            return (
              <div
                key={item.id}
                className={`${styles.card} ${isActive ? styles.cardActive : styles.cardStrip}`}
              >
                {/* Full image — always rendered, just cropped in strip mode */}
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 860px) 85vw, 65vw"
                  className={styles.cardImage}
                  priority={idx === 0}
                />

                {/* Overlay — lighter on active, heavier on strips */}
                <div className={`${styles.cardOverlay} ${isActive ? styles.overlayActive : styles.overlayStrip}`} />

                {/* Active card: full content block at bottom */}
                {isActive && (
                  <div className={styles.cardContent}>
                    <h3 className={styles.cardTitle}>{item.title}</h3>
                    <p className={styles.cardDesc}>{item.subtitle}</p>
                  </div>
                )}

                {/* Strip (inactive): rotated title */}
                {!isActive && (
                  <div className={styles.stripLabel}>
                    <span className={styles.stripTitle}>{item.title}</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
