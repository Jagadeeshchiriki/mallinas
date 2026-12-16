'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import backgroundImage from '../../../../../public/images/home/making/handcocao.webp';
import harvestImage from '../../../../../public/images/home/making/cocaocrop.png';
import grindingImage from '../../../../../public/images/home/making/grinding.png';
import finishedImage from '../../../../../public/images/home/making/Finished_Chocolate2.png';
import styles from './MakingSection.module.css';

const MAKING_STAGES = [
  {
    image: harvestImage,
    alt: 'Fresh cacao pods gathered at the Mallinas farm',
  },
  {
    image: grindingImage,
    alt: 'Cacao beans being carefully processed for chocolate making',
  },
  {
    image: finishedImage,
    alt: 'Finished Mallinas chocolate crafted from estate cacao',
  },
];

const clamp = (value) => Math.min(1, Math.max(0, value));
const ease = (value) => 1 - Math.pow(1 - clamp(value), 3);

export default function MakingSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frameId = 0;

    const showFinalState = () => {
      section.style.setProperty('--frame-scale', '1');
      section.style.setProperty('--frame-radius', '0px');
      section.style.setProperty('--overlay-opacity', '0.5');
      section.style.setProperty('--copy-opacity', '1');
      section.style.setProperty('--copy-y', '0px');
      section.style.setProperty('--copy-blur', '0px');

      MAKING_STAGES.forEach((_, index) => {
        const card = index + 1;
        section.style.setProperty(`--card-${card}-opacity`, '1');
        section.style.setProperty(`--card-${card}-y`, '0px');
        section.style.setProperty(`--card-${card}-blur`, '0px');
        section.style.setProperty(`--card-${card}-scale`, '1');
      });
    };

    const update = () => {
      frameId = 0;

      if (reducedMotion.matches) {
        showFinalState();
        return;
      }

      const rect = section.getBoundingClientRect();
      const scrollDistance = Math.max(section.offsetHeight - window.innerHeight, 1);
      const progress = clamp(-rect.top / scrollDistance);
      const expandProgress = ease(progress / 0.28);
      const copyProgress = ease((progress - 0.28) / 0.2);

      section.style.setProperty('--frame-scale', String(0.84 + expandProgress * 0.16));
      section.style.setProperty('--frame-radius', `${(1 - expandProgress) * 32}px`);
      section.style.setProperty('--overlay-opacity', String(0.18 + copyProgress * 0.32));
      section.style.setProperty('--copy-opacity', String(copyProgress));
      section.style.setProperty('--copy-y', `${(1 - copyProgress) * 48}px`);
      section.style.setProperty('--copy-blur', `${(1 - copyProgress) * 14}px`);

      MAKING_STAGES.forEach((_, index) => {
        const card = index + 1;
        const cardProgress = ease((progress - (0.52 + index * 0.08)) / 0.18);
        section.style.setProperty(`--card-${card}-opacity`, String(cardProgress));
        section.style.setProperty(`--card-${card}-y`, `${(1 - cardProgress) * 110}px`);
        section.style.setProperty(`--card-${card}-blur`, `${(1 - cardProgress) * 18}px`);
        section.style.setProperty(`--card-${card}-scale`, String(0.92 + cardProgress * 0.08));
      });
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
    <section ref={sectionRef} className={styles.section} aria-labelledby="making-title">
      <div className={styles.stickyStage}>
        <div className={styles.backgroundFrame}>
          <Image
            src={backgroundImage}
            alt="Hands holding fermented cacao beans"
            fill
            sizes="100vw"
            className={styles.backgroundImage}
          />
          <div className={styles.overlay} />
        </div>

        <div className={styles.content}>
          <div className={styles.headingWrap}>
            <h2 id="making-title">The Hands Behind Every Bar</h2>
            <div className={styles.divider} aria-hidden="true">
              <span />
              <svg viewBox="0 0 64 64">
                <path d="M32 4v14" />
                <path d="M31.5 17C25 7 14 8 6 25c10-1 19-5 25.5-15Z" />
                <path d="M32.5 17C39 7 50 8 58 25c-10-1-19-5-25.5-15Z" />
                <path d="M32 17c-11 2-14 16-11 29 2 7 7 13 11 16 4-3 9-9 11-16 3-13 0-27-11-29Z" />
                <path d="M28 24c-4 10-3 22 1 30M36 24c4 10 3 22-1 30" />
              </svg>
              <span />
            </div>
          </div>

          <div className={styles.cards}>
            {MAKING_STAGES.map((stage, index) => (
              <div className={`${styles.card} ${styles[`card${index + 1}`]}`} key={stage.alt}>
                <Image
                  src={stage.image}
                  alt={stage.alt}
                  fill
                  sizes="(max-width: 700px) 86vw, 31vw"
                  className={styles.cardImage}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
