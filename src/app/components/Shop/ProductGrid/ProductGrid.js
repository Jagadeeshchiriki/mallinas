'use client';

import { useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useCart } from '../../../context/CartContext';
import { PRODUCTS } from '../../../data/products';
import styles from './ProductGrid.module.css';

const ITEMS_PER_PAGE = 12;

const ALL_PRODUCTS = [
  ...PRODUCTS.map((product) => ({ ...product, productId: product.id })),
  ...PRODUCTS.map((product) => ({
    ...product,
    id: `${product.id}-page2`,
    productId: product.id,
  })),
];

export default function ProductGrid() {
  const { addItem } = useCart();
  const [addedNotice, setAddedNotice] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [availability, setAvailability] = useState('all');
  const [priceRange, setPriceRange] = useState('all');
  const [sortBy, setSortBy] = useState('featured');

  const filteredProducts = useMemo(() => {
    const products = ALL_PRODUCTS.filter((product) => {
      const isAvailable = product.available !== false;
      const matchesAvailability = availability === 'all' || isAvailable;
      const matchesPrice =
        priceRange === 'all' ||
        (priceRange === 'under-100' && product.priceVal < 100) ||
        (priceRange === '100-200' && product.priceVal >= 100 && product.priceVal <= 200) ||
        (priceRange === 'over-200' && product.priceVal > 200);

      return matchesAvailability && matchesPrice;
    });

    if (sortBy === 'name-asc') {
      products.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === 'name-desc') {
      products.sort((a, b) => b.name.localeCompare(a.name));
    } else if (sortBy === 'price-asc') {
      products.sort((a, b) => a.priceVal - b.priceVal);
    } else if (sortBy === 'price-desc') {
      products.sort((a, b) => b.priceVal - a.priceVal);
    }

    return products;
  }, [availability, priceRange, sortBy]);

  const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE);
  const visibleProducts = filteredProducts.slice(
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
    <section id="products" className={styles.productSection}>
      <div className={styles.container}>
        {/* Section Heading */}
        <div className={styles.header}>
          <h2 className={styles.title}>Our Products</h2>

          <div className={styles.filterBar} aria-label="Product filters">
            <div className={styles.filterSide}>
              <label className={styles.filterGroup}>
                <select
                  aria-label="Filter by availability"
                  value={availability}
                  onChange={(event) => {
                    setAvailability(event.target.value);
                    setCurrentPage(1);
                  }}
                >
                  <option value="all">Availability</option>
                  <option value="in-stock">In stock</option>
                </select>
              </label>

              <label className={styles.filterGroup}>
                <select
                  aria-label="Filter by price"
                  value={priceRange}
                  onChange={(event) => {
                    setPriceRange(event.target.value);
                    setCurrentPage(1);
                  }}
                >
                  <option value="all">Price</option>
                  <option value="under-100">Under Rs. 100</option>
                  <option value="100-200">Rs. 100 - Rs. 200</option>
                  <option value="over-200">Over Rs. 200</option>
                </select>
              </label>
            </div>

            <div className={styles.filterSide}>
              <span className={styles.filterCount}>{filteredProducts.length} items</span>
              <label className={styles.filterGroup}>
                <select
                  aria-label="Sort products"
                  value={sortBy}
                  onChange={(event) => {
                    setSortBy(event.target.value);
                    setCurrentPage(1);
                  }}
                >
                  <option value="featured">Sort</option>
                  <option value="name-asc">Name: A to Z</option>
                  <option value="name-desc">Name: Z to A</option>
                  <option value="price-asc">Price: Low to high</option>
                  <option value="price-desc">Price: High to low</option>
                </select>
              </label>
            </div>
          </div>
        </div>

        {/* 4-Column Grid */}
        <div className={styles.grid}>
          {visibleProducts.map((prod) => {
            const isJustAdded = addedNotice?.id === prod.id;

            return (
              <div key={prod.id} className={styles.card}>
                {/* Product Image Frame */}
                <Link
                  href={`/shop/${prod.productId}`}
                  className={styles.imageFrame}
                  aria-label={`View ${prod.name}`}
                >
                  <Image
                    src={prod.image}
                    alt={prod.name}
                    fill
                    sizes="(max-width: 580px) 100vw, (max-width: 900px) 50vw, (max-width: 1200px) 33vw, (max-width: 1500px) 25vw, 344px"
                    className={styles.productImage}
                  />
                </Link>

                <div className={styles.details}>
                  {/* Info */}
                  <div className={styles.cardInfo}>
                    <h3 className={styles.productName}>
                      <Link href={`/shop/${prod.productId}`}>{prod.name}</Link>
                    </h3>
                  </div>

                  {/* Bottom Controls Row: Price & Add to Cart */}
                  <div className={styles.actionRow}>
                    <Link href={`/shop/${prod.productId}`} className={styles.productPrice}>
                      {prod.price}
                    </Link>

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
              </div>
            );
          })}
        </div>

        {visibleProducts.length === 0 && (
          <p className={styles.emptyState}>No products match these filters.</p>
        )}

        {/* Pagination Bar */}
        {totalPages > 1 && <div className={styles.pagination} aria-label="Product pages">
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
        </div>}
      </div>
    </section>
  );
}

