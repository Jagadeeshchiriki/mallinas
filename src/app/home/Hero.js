'use client';

import { useState } from 'react';
import styles from './Hero.module.css';

const heroMessages = [
  {
    startTime: 0,
    lineOne: 'Rooted in Nature',
    lineTwo: 'Grown with Care',
  },
  {
    startTime: 6,
    lineOne: 'Dried Under The Sun',
    lineTwo: 'Enriched with Nature',
  },
  {
    startTime: 13,
    lineOne: 'A journey from',
    lineTwo: 'Our Farm To Your Heart',
  },
];

function getMessageIndex(currentTime) {
  if (currentTime >= heroMessages[2].startTime) return 2;
  if (currentTime >= heroMessages[1].startTime) return 1;
  return 0;
}

export default function Hero() {
  const [messageIndex, setMessageIndex] = useState(0);
  const activeMessage = heroMessages[messageIndex];

  const syncHeadlineToVideo = (event) => {
    setMessageIndex(getMessageIndex(event.currentTarget.currentTime));
  };

  return (
    <section className={styles.heroSection}>
      {/* Full-bleed Continuous Background Video */}
      <div className={styles.videoWrapper}>
        <video
          className={styles.videoBackground}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          aria-hidden="true"
          onLoadedMetadata={syncHeadlineToVideo}
          onPlay={syncHeadlineToVideo}
          onSeeked={syncHeadlineToVideo}
          onTimeUpdate={syncHeadlineToVideo}
          onEnded={() => setMessageIndex(0)}
        >
          <source src="/videos/chocolatemaking3.mp4" type="video/mp4" />
          {/* <source src="/images/home/cocoa_1.mp4" type="video/mp4" /> */}
          Your browser does not support the video tag.
        </video>
        <div className={styles.videoOverlay} />
      </div>

      {/* Hero Content - Heading Only (Delta Cafés inspired minimalist editorial) */}
      <div className={styles.contentContainer}>
        <h1 className={styles.headline}>
          <span key={`line-one-${messageIndex}`} className={styles.headlineLine1}>
            {activeMessage.lineOne}
          </span>
          <span key={`line-two-${messageIndex}`} className={styles.headlineLine2}>
            {activeMessage.lineTwo}
          </span>
        </h1>
      </div>
    </section>
  );
}
