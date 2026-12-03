'use client';

import { useState } from 'react';
import Image from 'next/image';
import { useCart } from '../../../context/CartContext';
import styles from './ProductGrid.module.css';
import dark100Image from '../../../../../public/images/products/dark2-100.png';
import dark80Image from '../../../../../public/images/products/dark3-80.png';
import milkClassicImage from '../../../../../public/images/products/milkchocolate.png';
import dark90Image from '../../../../../public/images/products/dark1-90.png';
import monkfruitImage from '../../../../../public/images/products/monkfruit2.png';
import darkAlmondImage from '../../../../../public/images/products/Dark chocolate_Almonds.jpeg';
import mangoImage from '../../../../../public/images/products/mangochocolate.png';
import antioxidantImage from '../../../../../public/images/products/anti-oxdiant2.png';
import milkHazelnutImage from '../../../../../public/images/products/milk-50-hazelnut.jpg';
import darkPralineImage from '../../../../../public/images/products/prallins1.png';
import milkPralineImage from '../../../../../public/images/products/taste-milk-praline.png';
import milkCoffeeImage from '../../../../../public/images/products/milkcofee2.png';
import milkAlmondImage from '../../../../../public/images/products/milk_almond1.png';
import milkCashenutsImage from '../../../../../public/images/products/milkc_chashenuts.png';


const PRODUCTS = [
  {
    id: 'dark-100',
    name: '100% Dark Chocolate',
    price: 'Rs. 200.00',
    priceVal: 200,
    image: dark100Image,
  },
  {
    id: 'dark-80',
    name: '80% Dark Chocolate',
    price: 'Rs. 200.00',
    priceVal: 200,
    image: dark80Image,
  },
  {
    id: 'milk-classic',
    name: '50% Milk Chocolate',
    price: 'Rs. 200.00',
    priceVal: 200,
    image: milkClassicImage,
  },
  {
    id: 'dark-90',
    name: '90% Dark Chocolate',
    price: 'Rs. 200.00',
    priceVal: 200,
    image: dark90Image,
  },
  {
    id: 'monkfruit',
    name: 'Monk Fruit Chocolate',
    price: 'Rs. 200.00',
    priceVal: 200,
    image: monkfruitImage,
  },
  {
    id: 'dark-almond',
    name: 'Almonds Dark Chocolate',
    price: 'Rs. 200.00',
    priceVal: 200,
    image: darkAlmondImage,
  },
  {
    id: 'mango',
    name: 'Mango Chocolate',
    price: 'Rs. 200.00',
    priceVal: 200,
    image: mangoImage,
  },
  {
    id: 'antioxidant',
    name: 'Antioxidant Reserve',
    price: 'Rs. 200.00',
    priceVal: 200,
    image: antioxidantImage,
  },

  {
    id: 'milk-hazelnut',
    name: 'Hazelnuts Milk Chocolate',
    price: 'Rs. 200.00',
    priceVal: 200,
    image: milkHazelnutImage,
  },
  {
  id: 'milk-coffee',
  name: 'Milk Coffee Chocolate',
  price: 'Rs. 200.00',
  priceVal: 200,
  image: milkCoffeeImage,
},
{
  id: 'milk-almond',
  name: ' Almonds Milk Chocolate',
  price: 'Rs. 200.00',
  priceVal: 200,
  image: milkAlmondImage,
},
{
  id: 'milk-cashenuts',
  name: 'Cashewnuts Milk Chocolate',
  price: 'Rs. 200.00',
  priceVal: 200,
  image: milkCashenutsImage,
},

  {
    id: 'dark-praline',
    name: 'Artisan Dark Praline',
    price: 'Rs. 40.00',
    priceVal: 40,
    image: darkPralineImage,
  },
  {
    id: 'milk-praline',
    name: 'Silky Milk Praline',
    price: 'Rs. 40.00',
    priceVal: 40,
    image: milkPralineImage,
  },
];

const ITEMS_PER_PAGE = 12;

const ALL_PRODUCTS = [
  ...PRODUCTS,
  ...PRODUCTS.map((product) => ({
    ...product,
    id: `${product.id}-page2`,
  })),
];

export default function ProductGrid() {
  const { addItem } = useCart();
  const [addedNotice, setAddedNotice] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(ALL_PRODUCTS.length / ITEMS_PER_PAGE);
  const visibleProducts = ALL_PRODUCTS.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE,
  );

  const handleAddToCart = (product) => {
    addItem({
      id: product.id,
      name: product.name,
      priceVal: product.priceVal,
      image: product.image,
    });
    setAddedNotice({ id: product.id, name: product.name });
    setTimeout(() => {
      setAddedNotice(null);
    }, 2000);
  };

  return (
    <section className={styles.productSection}>
      <div className={styles.container}>
        {/* Section Heading */}
        <div className={styles.header}>
          <h2 className={styles.title}>Our Products</h2>
        </div>

        {/* 4-Column Grid */}
        <div className={styles.grid}>
          {visibleProducts.map((prod) => {
            const isJustAdded = addedNotice?.id === prod.id;

            return (
              <div key={prod.id} className={styles.card}>
                {/* Product Image Frame */}
                <div className={styles.imageFrame}>
                  <Image
                    src={prod.image}
                    alt={prod.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 900px) 50vw, 25vw"
                    className={styles.productImage}
                  />
                </div>

                {/* Info */}
                <div className={styles.cardInfo}>
                  <h3 className={styles.productName}>{prod.name}</h3>
                </div>

                {/* Bottom Controls Row: Price & Add to Cart */}
                <div className={styles.actionRow}>
                  <div className={styles.productPrice}>{prod.price}</div>

                  <button
                    type="button"
                    className={`${styles.addToCartBtn} ${isJustAdded ? styles.added : ''}`}
                    onClick={() => handleAddToCart(prod)}
                  >
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <circle cx="9" cy="21" r="1" />
                      <circle cx="20" cy="21" r="1" />
                      <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                    </svg>
                    <span>{isJustAdded ? 'Added' : 'Add To Cart'}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Pagination Bar */}
        <div className={styles.pagination} aria-label="Product pages">
          {Array.from({ length: totalPages }, (_, index) => {
            const page = index + 1;
            return (
              <button
                key={page}
                type="button"
                className={`${styles.pageNumber} ${currentPage === page ? styles.pageActive : ''}`}
                onClick={() => setCurrentPage(page)}
                aria-current={currentPage === page ? 'page' : undefined}
              >
                {page}
              </button>
            );
          })}
          <button
            type="button"
            className={styles.pageArrow}
            onClick={() => setCurrentPage((prev) => Math.min(totalPages, prev + 1))}
            disabled={currentPage === totalPages}
            aria-label="Next page"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}

