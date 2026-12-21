'use client';

import { useEffect, useRef, useState } from 'react';
import styles from './Hero.module.css';

const heroMessages = [
  {
      startTime: 0,
      lineOne: 'Rooted in Nature',
      lineTwo: 'Grown with Care',
  },
  {
      startTime: 3,
      lineOne: 'Harvested by Hand',
      lineTwo: 'A Gift from Nature',
  },
  {
      startTime: 7,
      lineOne: 'From Every Pod',
      lineTwo: 'A Promise of Purity',
  },
  {
      startTime: 10,
      lineOne: 'Dried Under the Sun',
      lineTwo: 'Enriched by Nature',
  },
  {
      startTime: 13,
      lineOne: 'Crafted with Passion',
      lineTwo: 'Perfected with Patience',
  },
  {
      startTime: 17,
      lineOne: 'A Journey from',
      lineTwo: 'Our Farm to Your Heart',
  },
];

function getMessageIndex(currentTime) {
  if (currentTime >= heroMessages[5].startTime) return 5;
  if (currentTime >= heroMessages[4].startTime) return 4;
  if (currentTime >= heroMessages[3].startTime) return 3;
  if (currentTime >= heroMessages[2].startTime) return 2;
  if (currentTime >= heroMessages[1].startTime) return 1;
  return 0;
}

export default function Hero() {
  const [messageIndex, setMessageIndex] = useState(0);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const heroRef = useRef(null);
  const audioRef = useRef(null);
  const shouldPlayMusicRef = useRef(true);
  const activeMessage = heroMessages[messageIndex];

  useEffect(() => {
    const hero = heroRef.current;
    const audio = audioRef.current;

    if (!hero || !audio) return;

    audio.volume = 0.3;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && shouldPlayMusicRef.current) {
        audio.play().catch(() => {
          // Browsers can block audible autoplay until the visitor interacts.
          setIsMusicPlaying(false);
        });
      } else {
        audio.pause();
      }
    }, {
      threshold: 0.15,
    });

    observer.observe(hero);

    return () => observer.disconnect();
  }, []);

  const syncHeadlineToVideo = (event) => {
    setMessageIndex(getMessageIndex(event.currentTarget.currentTime));
  };

  const toggleMusic = () => {
    const audio = audioRef.current;

    if (!audio) return;

    if (audio.paused) {
      shouldPlayMusicRef.current = true;
      audio.play().catch(() => setIsMusicPlaying(false));
    } else {
      shouldPlayMusicRef.current = false;
      audio.pause();
    }
  };

  return (
    <section ref={heroRef} className={styles.heroSection}>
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

      <audio
        ref={audioRef}
        src="/Instrumental_Song_Ringtone.mp3"
        loop
        preload="auto"
        onPlay={() => setIsMusicPlaying(true)}
        onPause={() => setIsMusicPlaying(false)}
      />

      <button
        type="button"
        className={`${styles.musicControl} ${isMusicPlaying ? styles.musicPlaying : ''}`}
        onClick={toggleMusic}
        aria-label={isMusicPlaying ? 'Pause background music' : 'Play background music'}
        aria-pressed={isMusicPlaying}
        title={isMusicPlaying ? 'Pause music' : 'Play music'}
      >
        <svg
          className={styles.musicIcon}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M9 18V5l10-2v13" />
          <circle cx="6" cy="18" r="3" />
          <circle cx="16" cy="16" r="3" />
          {!isMusicPlaying && <path d="M4 4l16 16" />}
        </svg>
      </button>
    </section>
  );
}
