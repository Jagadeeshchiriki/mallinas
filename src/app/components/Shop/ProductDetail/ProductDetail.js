'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useCart } from '../../../context/CartContext';
import styles from './ProductDetail.module.css';

const FEATURES = [
  {
    label: 'Godavari Cacao',
    icon: <path d="M4 20c8-1 14-7 16-16C11 5 5 11 4 20Zm0 0c3-5 7-8 12-11" />,
  },
  {
    label: 'Farm to Bar',
    icon: <path d="M6 3h12l-1 7a6 6 0 0 1-12 0L6 3Zm0 14h12M9 21h6" />,
  },
  {
    label: 'Small Batch',
    icon: <path d="M12 3v18M5.5 6.5l13 11M18.5 6.5l-13 11M4 12h16" />,
  },
  {
    label: 'Hand Finished',
    icon: <path d="M12 21C6 17 3 12 4 5c4 0 6 2 8 5 2-3 4-5 8-5 1 7-2 12-8 16Z" />,
  },
];

export default function ProductDetail({ product, description, relatedProducts }) {
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const [addedRelatedProductId, setAddedRelatedProductId] = useState(null);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const productImages = [
    { src: product.image, label: 'Front', alt: `${product.name} front` },
    {
      src: '/images/products/product-back2.png',
      label: 'Back',
      alt: `${product.name} product information`,
    },
    {
      src: '/images/products/nutrition-information.png',
      label: 'Nutrition',
      alt: `${product.name} nutrition information`,
    },
  ];
  const activeImage = productImages[activeImageIndex];

  const handleAddToCart = () => {
    for (let item = 0; item < quantity; item += 1) {
      addItem({
        id: product.id,
        name: product.name,
        priceVal: product.priceVal,
        image: product.image,
      });
    }
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1800);
  };

  const handleRelatedAddToCart = (relatedProduct) => {
    addItem({
      id: relatedProduct.id,
      name: relatedProduct.name,
      priceVal: relatedProduct.priceVal,
      image: relatedProduct.image,
    });
    setAddedRelatedProductId(relatedProduct.id);
    window.setTimeout(() => setAddedRelatedProductId(null), 1800);
  };

  return (
    <div className={styles.page}>
      <nav className={styles.breadcrumbs} aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span aria-hidden="true">/</span>
        <Link href="/shop#products">Shop</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{product.name}</span>
      </nav>

      <section className={styles.productHero} aria-labelledby="product-title">
        <div className={styles.mediaColumn}>
          <div className={styles.mainImage}>
            <Image
              key={`${product.id}-${activeImageIndex}`}
              src={activeImage.src}
              alt={activeImage.alt}
              fill
              priority
              sizes="(max-width: 900px) 100vw, 50vw"
              className={styles.productImage}
              unoptimized={typeof activeImage.src === 'string' && activeImage.src.endsWith('.svg')}
            />
          </div>

          <div className={styles.thumbnailList} aria-label={`${product.name} images`}>
            {productImages.map((image, index) => {
              const isActive = index === activeImageIndex;

              return (
                <button
                  type="button"
                  key={image.label}
                  className={`${styles.thumbnailButton} ${isActive ? styles.thumbnailButtonActive : ''}`}
                  onClick={() => setActiveImageIndex(index)}
                  aria-label={`Show ${image.label.toLowerCase()} image`}
                  aria-pressed={isActive}
                >
                  <span className={styles.thumbnailImage}>
                    <Image
                      src={image.src}
                      alt=""
                      fill
                      sizes="96px"
                      unoptimized={typeof image.src === 'string' && image.src.endsWith('.svg')}
                    />
                  </span>
                  <span>{image.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className={styles.productInfo}>
          {/* <span className={styles.collectionTag}>Estate Collection</span> */}
          <h1 id="product-title">{product.name}</h1>
          <p className={styles.price}>{product.price}</p>
          <p className={styles.weight}>Weight: 50g</p>
          <p className={styles.lead}>{description}</p>

          <div className={styles.features}>
            {FEATURES.map((feature) => (
              <div className={styles.feature} key={feature.label}>
                <span className={styles.featureIcon} aria-hidden="true">
                  <svg viewBox="0 0 24 24">{feature.icon}</svg>
                </span>
                <span>{feature.label}</span>
              </div>
            ))}
          </div>

          <div className={styles.purchaseControls}>
            <div>
              <span className={styles.controlLabel}>Quantity</span>
              <div className={styles.quantityControl}>
                <button
                  type="button"
                  onClick={() => setQuantity((current) => Math.max(1, current - 1))}
                  aria-label="Decrease quantity"
                >
                  −
                </button>
                <span aria-live="polite">{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity((current) => current + 1)}
                  aria-label="Increase quantity"
                >
                  +
                </button>
              </div>
            </div>

            <button type="button" className={styles.addButton} onClick={handleAddToCart}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="9" cy="20" r="1" />
                <circle cx="19" cy="20" r="1" />
                <path d="M3 4h2l2.4 10.2a2 2 0 0 0 2 1.55h7.95a2 2 0 0 0 1.95-1.56L21 7H6" />
              </svg>
              {added ? 'Added to Cart' : 'Add to Cart'}
            </button>
          </div>

          <div className={styles.serviceNotes}>
            <span>Carefully packed</span>
            <span>Secure payment</span>
          </div>
        </div>
      </section>

      <section className={styles.details} aria-labelledby="about-product">
        <div>
          <span className={styles.sectionEyebrow}>Description</span>
          <h2 id="about-product">About This Chocolate</h2>
          <p>{description}</p>
        </div>
        <div className={styles.highlights}>
          <h2>Highlights</h2>
          <ul>
            <li>Made with cacao from the Godavari region</li>
            <li>Small-batch, farm-to-bar craft</li>
            <li>Slow processed for a smooth finish</li>
            <li>Carefully finished and packed by hand</li>
          </ul>
        </div>
      </section>

      <section className={styles.related} aria-labelledby="related-products">
        <div className={styles.relatedHeading}>
          <h2 id="related-products">You May Also Like</h2>
        </div>

        <div className={styles.relatedGrid}>
          {relatedProducts.map((relatedProduct) => {
            const isAdded = addedRelatedProductId === relatedProduct.id;

            return (
              <article className={styles.relatedCard} key={relatedProduct.id}>
                <Link href={`/shop/${relatedProduct.id}`} className={styles.relatedImage}>
                  <Image
                    src={relatedProduct.image}
                    alt={relatedProduct.name}
                    fill
                    sizes="(max-width: 600px) 50vw, (max-width: 1000px) 33vw, 25vw"
                  />
                </Link>
                <h3>
                  <Link href={`/shop/${relatedProduct.id}`}>{relatedProduct.name}</Link>
                </h3>
                <p>{relatedProduct.price}</p>
                <button
                  type="button"
                  className={`${styles.relatedCartButton} ${isAdded ? styles.relatedCartButtonAdded : ''}`}
                  onClick={() => handleRelatedAddToCart(relatedProduct)}
                  aria-label={`Add ${relatedProduct.name} to cart`}
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <circle cx="9" cy="21" r="1" />
                    <circle cx="20" cy="21" r="1" />
                    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                  </svg>
                  <span>{isAdded ? 'Added' : 'Add To Cart'}</span>
                </button>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
