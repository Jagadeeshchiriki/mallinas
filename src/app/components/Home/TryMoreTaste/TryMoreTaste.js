'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useCart } from '../../../context/CartContext';
import styles from './TryMoreTaste.module.css';

// Statically imported images
import tasteDarkchocolate from '../../../../../public/images/products/dark2-100.png';
import tasteRaspberry from '../../../../../public/images/products/milk_almond1.png';
import tasteBlueberry from '../../../../../public/images/products/dark-80.png';
import tastemilkchocolate from '../../../../../public/images/products/milkchocolate.png';
import tasteHazelnutDark from '../../../../../public/images/products/dark-90.png';
import tasteAlmondDark from '../../../../../public/images/products/Dark chocolate_Almonds.jpeg';
import tasteCashewDark from '../../../../../public/images/products/dark-70-cashew.jpg';
import tasteHazelnutMilk from '../../../../../public/images/products/milk-50-hazelnut.jpg';
import tasteDarkPraline from '../../../../../public/images/products/prallins1.png';
import tasteMilkPraline from '../../../../../public/images/products/taste-milk-praline.png';
import darkchocolate80 from '../../../../../public/images/products/dark3-80.png';
import dakrchocolate90 from '../../../../../public/images/products/dark1-90.png';
import mangochocolate from '../../../../../public/images/products/mangochocolate.png';
import monkfruit from '../../../../../public/images/products/monkfruit2.png';
import milkcofeechocolate from '../../../../../public/images/products/milkcofee.png';
import antioxidant from '../../../../../public/images/products/anti-oxdiant2.png';
const PRODUCTS = [
  {
    id: 'dark-100',
    name: '100% Dark chocolate',
    subtitle: 'Pure single-origin cacao with an intense, unsweetened finish',
    price: 'Rs. 200.00',
    image: tasteDarkchocolate,
  },
 
  {
    id: 'dark-80',
    name: '80% Dark Chocolate',
    subtitle: 'Deep dark cacao with bold flavor and a gently smooth finish',
    price: 'Rs. 200.00',
    image: darkchocolate80,
  },
  {
    id: 'milk-50',
    name: '50% Milk chocolate',
    subtitle: 'Classic creamy milk chocolate with a soft, velvety melt',
    price: 'Rs. 200.00',
    image: tastemilkchocolate,
  },
  {
    id: 'dark-hazelnut',
    name: 'Hazelnut Dark Chocolate',
    subtitle: 'Rich dark chocolate paired with crunchy roasted hazelnuts',
    price: 'Rs. 200.00',
    image: dakrchocolate90,
  },
  {
    id: 'monkfruit',
    name: 'Monk Fruit Chocolate',
    subtitle: 'Rich chocolate sweetened with monk fruit, with no added sugar',
    price: 'Rs. 200.00',
    image: monkfruit,
  },
  {
    id: 'dark-almond',
    name: 'Almond Dark Chocolate',
    subtitle: 'Single-origin dark chocolate filled with whole roasted almonds',
    price: 'Rs. 200.00',
    image: tasteAlmondDark,
  },
  {
    id: 'mango',
    name: 'Mango Chocolate',
    subtitle: 'Tropical mango sweetness blended with smooth, creamy chocolate',
    price: 'Rs. 200.00',
    image: mangochocolate,
  },
  {
    id: 'antioxidant',
    name: 'Antioxidant Reserve',
    subtitle: 'Intense cacao with rich flavour and a refined dark chocolate finish',
    price: 'Rs. 200.00',
    image: antioxidant,
  },
   {
    id: 'milk-almond',
    name: 'Almond Milk Chocolate',
    subtitle: 'A balanced blend of rich cacao and smooth, creamy milk',
    price: 'Rs. 200.00',
    image: tasteRaspberry,
  },
  {
    id: 'dark-cashew',
    name: 'Cashew Nut Dark',
    subtitle: 'Velvety dark chocolate blended with creamy roasted cashews',
    price: 'Rs. 200.00',
    image: tasteCashewDark,
  },
  {
    id: 'milk-hazelnut',
    name: 'Hazelnut Milk Chocolate',
    subtitle: 'Smooth milk chocolate with crunchy roasted hazelnuts',
    price: 'Rs. 200.00',
    image: tasteHazelnutMilk,
  },
  {
    id: 'dark-praline',
    name: 'Artisan Dark Praline',
    subtitle: 'Handcrafted dark chocolate praline with a rich ganache center',
    price: 'Rs. 40.00',
    image: tasteDarkPraline,
  },
  {
    id: 'milk-praline',
    name: 'Silky Milk Praline',
    subtitle: 'Silky milk chocolate praline with a soft, creamy filling',
    price: 'Rs. 40.00',
    image: tasteMilkPraline,
  },
];

export default function TryMoreTaste() {
  const trackRef = useRef(null);
  const dragRef = useRef({ active: false, moved: false, startX: 0, scrollLeft: 0 });
  const { addItem } = useCart();
  const [favorites, setFavorites] = useState({});
  const [addedItems, setAddedItems] = useState({});
  const [expandedSubtitles, setExpandedSubtitles] = useState({});

  const handlePointerDown = (event) => {
    if (event.pointerType !== 'mouse' || event.button !== 0) return;
    if (event.target.closest('button, a, input, select, textarea')) return;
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

  const toggleFavorite = (id, e) => {
    e.stopPropagation();
    if (dragRef.current.moved) return;
    setFavorites((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const handleAddToCart = (item, e) => {
    e.stopPropagation();
    if (dragRef.current.moved) return;
    const priceMatch = item.price.match(/\d+(?:\.\d+)?/);
    const numericPrice = priceMatch ? Number.parseFloat(priceMatch[0]) : 200;
    addItem({
      id: item.id,
      name: item.name,
      priceVal: numericPrice,
      image: item.image,
    });
    setAddedItems((prev) => ({ ...prev, [item.id]: true }));
    setTimeout(() => {
      setAddedItems((prev) => ({ ...prev, [item.id]: false }));
    }, 1800);
  };

  const toggleSubtitle = (id, event) => {
    event.stopPropagation();
    if (dragRef.current.moved) return;
    setExpandedSubtitles((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section className={styles.section} aria-label="Explore Our Chocolates">
      <div className={styles.container}>
        {/* Section Heading */}
        <h2 className={styles.heading}>Explore Our Chocolates</h2>

        <div className={styles.carouselWrapper}>
          <div
            ref={trackRef}
            className={styles.track}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={stopDragging}
            onPointerCancel={stopDragging}
          >
            {PRODUCTS.map((item) => {
              const isFav = !!favorites[item.id];
              const isAdded = !!addedItems[item.id];
              const isSubtitleExpanded = !!expandedSubtitles[item.id];
              const subtitlePreview = `${item.subtitle.split(/\s+/).slice(0, 3).join(' ')}…`;

              return (
                <article
                  key={item.id}
                  className={styles.card}
                >
                  {/* Top Image */}
                  <div className={styles.imgWrapper}>
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="(max-width: 620px) 82vw, (max-width: 960px) 42vw, 354px"
                      className={styles.productImg}
                      draggable={false}
                    />
                  </div>

                  {/* Card Body */}
                  <div className={styles.cardBody}>
                    {/* Title & Wishlist */}
                    <div className={styles.titleRow}>
                      <h3 className={styles.productTitle}>{item.name}</h3>
                      <button
                        type="button"
                        className={`${styles.wishlistBtn} ${isFav ? styles.wishlistActive : ''}`}
                        onClick={(e) => toggleFavorite(item.id, e)}
                        aria-label={`Add ${item.name} to wishlist`}
                      >
                        <svg
                          width="18"
                          height="18"
                          viewBox="0 0 24 24"
                          fill={isFav ? '#C84F35' : 'none'}
                          stroke={isFav ? '#C84F35' : '#4A2E1F'}
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                        </svg>
                      </button>
                    </div>

                    {/* Subtitle */}
                    <button
                      type="button"
                      className={styles.productSubtitle}
                      onClick={(event) => toggleSubtitle(item.id, event)}
                      aria-expanded={isSubtitleExpanded}
                      aria-label={`${isSubtitleExpanded ? 'Collapse' : 'Expand'} description for ${item.name}`}
                    >
                      {isSubtitleExpanded ? item.subtitle : subtitlePreview}
                    </button>

                    {/* Bottom Row: Price & Add to Cart */}
                    <div className={styles.bottomRow}>
                      <span className={styles.price}>{item.price}</span>
                      <button
                        type="button"
                        className={`${styles.cartBtn} ${isAdded ? styles.cartBtnAdded : ''}`}
                        onClick={(e) => handleAddToCart(item, e)}
                        aria-label={`Add ${item.name} to cart`}
                      >
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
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
