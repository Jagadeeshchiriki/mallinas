'use client';

import { useEffect, useRef } from 'react';

import styles from './Reveal.module.css';

export default function Reveal({ children, className = '', direction = 'left', delay = '0ms' }) {
  const revealRef = useRef(null);

  useEffect(() => {
    const element = revealRef.current;
    if (!element) return undefined;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return undefined;
    }

    element.dataset.reveal = 'pending';

    const showElement = () => {
      element.dataset.reveal = 'visible';
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          showElement();
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.16, rootMargin: '0px 0px -8% 0px' },
    );

    observer.observe(element);
    const fallback = window.setTimeout(showElement, 1200);

    return () => {
      observer.disconnect();
      window.clearTimeout(fallback);
    };
  }, []);

  return (
    <div
      ref={revealRef}
      className={`${styles.reveal} ${className}`}
      data-direction={direction}
      style={{ '--reveal-delay': delay }}
    >
      {children}
    </div>
  );
}
