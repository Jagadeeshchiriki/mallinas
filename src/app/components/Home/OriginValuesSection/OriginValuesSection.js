'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import bannerImage from '../../../../../public/images/home/collection/Mallinas Chocolate Flat-Lay Collection.png';
import pureCacaoSeal from '../../../../../public/images/home/collection/pure-cacao-seal.png';
import premiumQualitySeal from '../../../../../public/images/home/collection/premium-quality-seal.png';
import godavariSeal from '../../../../../public/images/home/collection/godavari-carecrafted-seal.png';
import styles from './OriginValuesSection.module.css';

const clamp = (value) => Math.min(1, Math.max(0, value));

const VALUES = [
  { title: '100% Pure Cacao', image: pureCacaoSeal },
  { title: 'Premium Quality', image: premiumQualitySeal },
  { title: 'Handcrafted In Godavari', image: godavariSeal },
];

export default function OriginValuesSection() {
  const stageRef = useRef(null);
  const frameRef = useRef(null);

  useEffect(() => {
    const stage = stageRef.current;
    const frame = frameRef.current;
    if (!stage || !frame) return undefined;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frameId = 0;

    const update = () => {
      frameId = 0;
      const scrollDistance = Math.max(stage.offsetHeight - window.innerHeight, 1);
      const progress = reducedMotion.matches
        ? 1
        : clamp(-stage.getBoundingClientRect().top / scrollDistance);
      const eased = progress * progress * (3 - 2 * progress);
      const isMobile = window.innerWidth <= 700;
      const startWidth = isMobile ? 86 : 68;
      const startHeight = isMobile ? 50 : 58;
      const endHeight = isMobile ? 66 : 82;

      frame.style.width = `${startWidth + (100 - startWidth) * eased}vw`;
      frame.style.height = `${startHeight + (endHeight - startHeight) * eased}vh`;
      frame.style.borderRadius = `${(1 - eased) * (isMobile ? 18 : 28)}px`;
      frame.style.boxShadow = `0 ${18 + eased * 12}px ${45 + eased * 35}px rgba(42, 24, 15, ${0.16 - eased * 0.08})`;
    };

    const requestUpdate = () => {
      if (!frameId) frameId = window.requestAnimationFrame(update);
    };

    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', requestUpdate);
    reducedMotion.addEventListener('change', requestUpdate);
    requestUpdate();

    return () => {
      window.removeEventListener('scroll', requestUpdate);
      window.removeEventListener('resize', requestUpdate);
      reducedMotion.removeEventListener('change', requestUpdate);
      if (frameId) window.cancelAnimationFrame(frameId);
    };
  }, []);

  return (
    <section className={styles.section} aria-label="Mallinas product values">
      <div ref={stageRef} className={styles.expandStage}>
        <div className={styles.stickyStage}>
          <div ref={frameRef} className={styles.imageFrame}>
            <Image
              src={bannerImage}
              alt="Mallinas chocolate collection with cacao pods and chocolate pieces"
              fill
              sizes="100vw"
              className={styles.bannerImage}
              placeholder="blur"
            />
          </div>
        </div>
      </div>

      {/* <div className={styles.valuesGrid}>
        {VALUES.map((value) => (
          <article className={styles.valueCard} key={value.title}>
            <div className={styles.seal}>
              <Image
                src={value.image}
                alt=""
                fill
                sizes="(max-width: 700px) 160px, 208px"
                className={styles.sealImage}
              />
            </div>
            <h2>{value.title}</h2>
          </article>
        ))}
      </div> */}
    </section>
  );
}
