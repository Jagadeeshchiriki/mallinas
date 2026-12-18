'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useCart } from '../../../context/CartContext';
import { PRODUCTS as SHOP_PRODUCTS } from '../../../data/products';
import styles from './TryMoreTaste.module.css';

const PRODUCTS = SHOP_PRODUCTS.slice(0, 12);

export default function TryMoreTaste() {
  const trackRef = useRef(null);
  const dragRef = useRef({ active: false, moved: false, startX: 0, scrollLeft: 0 });
  const { addItem } = useCart();
  const [addedItems, setAddedItems] = useState({});
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const updateArrowState = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;

    const maxScrollLeft = track.scrollWidth - track.clientWidth;
    setCanScrollLeft(track.scrollLeft > 2);
    setCanScrollRight(track.scrollLeft < maxScrollLeft - 2);
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    updateArrowState();
    track.addEventListener('scroll', updateArrowState, { passive: true });

    const resizeObserver = new ResizeObserver(updateArrowState);
    resizeObserver.observe(track);

    return () => {
      track.removeEventListener('scroll', updateArrowState);
      resizeObserver.disconnect();
    };
  }, [updateArrowState]);

  const scrollOneCard = (direction) => {
    const track = trackRef.current;
    const firstCard = track?.querySelector(`.${styles.card}`);
    if (!track || !firstCard) return;

    const trackStyles = window.getComputedStyle(track);
    const gap = Number.parseFloat(trackStyles.columnGap) || 0;
    const distance = firstCard.getBoundingClientRect().width + gap;

    track.scrollBy({
      left: direction * distance,
      behavior: 'smooth',
    });
  };

  const handlePointerDown = (event) => {
    if (event.pointerType !== 'mouse' || event.button !== 0) return;
    if (event.target.closest('button, input, select, textarea')) return;
    const track = trackRef.current;
    if (!track) return;

    dragRef.current = {
      active: true,
      moved: false,
      startX: event.clientX,
      scrollLeft: track.scrollLeft,
    };
    track.setPointerCapture(event.pointerId);
    track.style.scrollBehavior = 'auto';
    track.style.scrollSnapType = 'none';
  };

  const handlePointerMove = (event) => {
    const track = trackRef.current;
    const drag = dragRef.current;
    if (!track || !drag.active) return;

    const distance = event.clientX - drag.startX;
    if (Math.abs(distance) > 5) drag.moved = true;
    track.scrollLeft = drag.scrollLeft - distance;
  };

  const stopDragging = (event) => {
    const track = trackRef.current;
    if (!track || !dragRef.current.active) return;

    dragRef.current.active = false;
    if (track.hasPointerCapture(event.pointerId)) {
      track.releasePointerCapture(event.pointerId);
    }
    track.style.scrollBehavior = 'smooth';
    track.style.scrollSnapType = 'x mandatory';
    window.setTimeout(() => {
      dragRef.current.moved = false;
    }, 60);
  };

  const handleAddToCart = (item, event) => {
    event.stopPropagation();
    if (dragRef.current.moved) return;

    addItem({
      id: item.id,
      name: item.name,
      priceVal: item.priceVal,
      image: item.image,
    });
    setAddedItems((current) => ({ ...current, [item.id]: true }));
    window.setTimeout(() => {
      setAddedItems((current) => ({ ...current, [item.id]: false }));
    }, 1800);
  };

  const handleProductLinkClick = (event) => {
    if (dragRef.current.moved) {
      event.preventDefault();
    }
  };

  return (
    <section className={styles.section} aria-label="Explore Our Chocolates">
      <div className={styles.container}>
        <h2 className={styles.heading}>Explore Our Chocolates</h2>

        <div className={styles.carouselWrapper}>
          <button
            type="button"
            className={`${styles.carouselButton} ${styles.previousButton}`}
            onClick={() => scrollOneCard(-1)}
            disabled={!canScrollLeft}
            aria-label="Show previous chocolate"
            aria-controls="try-more-taste-products"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="m15 18-6-6 6-6" />
            </svg>
          </button>

          <div
            id="try-more-taste-products"
            ref={trackRef}
            className={styles.track}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={stopDragging}
            onPointerCancel={stopDragging}
          >
            {PRODUCTS.map((item) => {
              const isAdded = !!addedItems[item.id];

              return (
                <article key={item.id} className={styles.card}>
                  <Link
                    href={`/shop/${item.id}`}
                    className={styles.imgWrapper}
                    aria-label={`View ${item.name}`}
                    draggable={false}
                    onClick={handleProductLinkClick}
                  >
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="(max-width: 620px) 82vw, (max-width: 960px) 42vw, 354px"
                      className={styles.productImg}
                      draggable={false}
                    />
                  </Link>

                  <div className={styles.cardBody}>
                    <h3 className={styles.productTitle}>
                      <Link href={`/shop/${item.id}`} onClick={handleProductLinkClick}>
                        {item.name}
                      </Link>
                    </h3>

                    <div className={styles.bottomRow}>
                      <Link
                        href={`/shop/${item.id}`}
                        className={styles.price}
                        onClick={handleProductLinkClick}
                      >
                        {item.price}
                      </Link>
                      <button
                        type="button"
                        className={`${styles.cartBtn} ${isAdded ? styles.cartBtnAdded : ''}`}
                        onClick={(event) => handleAddToCart(item, event)}
                        aria-label={`Add ${item.name} to cart`}
                      >
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <circle cx="9" cy="21" r="1" />
                          <circle cx="20" cy="21" r="1" />
                          <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                        </svg>
                        <span>{isAdded ? 'Added' : 'Add To Cart'}</span>
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <button
            type="button"
            className={`${styles.carouselButton} ${styles.nextButton}`}
            onClick={() => scrollOneCard(1)}
            disabled={!canScrollRight}
            aria-label="Show next chocolate"
            aria-controls="try-more-taste-products"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="m9 18 6-6-6-6" />
            </svg>
          </button>
        </div>

        <div className={styles.viewAllWrap}>
          <Link href="/shop" className={styles.viewAllBtn}>
            View All
          </Link>
        </div>
      </div>
    </section>
  );
}
