'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useCart } from '../context/CartContext';
import styles from './checkout.module.css';

const INDIAN_STATES = [
  'Andhra Pradesh',
  'Telangana',
  'Karnataka',
  'Tamil Nadu',
  'Maharashtra',
  'Kerala',
  'Delhi',
  'Gujarat',
  'West Bengal',
  'Rajasthan',
  'Uttar Pradesh',
];

export default function CheckoutPage() {
  const { items, totalCount, subtotal, clearCart } = useCart();

  const [shippingOption, setShippingOption] = useState('standard');
  const [paymentOption, setPaymentOption] = useState('online');
  const [billingMode, setBillingMode] = useState('same');
  const [saveDetails, setSaveDetails] = useState(true);
  const [orderPlaced, setOrderPlaced] = useState(null);
  const [formError, setFormError] = useState('');

  const [form, setForm] = useState({
    email: '',
    phone: '',
    country: 'India',
    firstName: '',
    lastName: '',
    address: '',
    apartment: '',
    city: '',
    state: 'Andhra Pradesh',
    pinCode: '',
    billingFirstName: '',
    billingLastName: '',
    billingAddress: '',
    billingApartment: '',
    billingCity: '',
    billingState: 'Andhra Pradesh',
    billingPinCode: '',
  });

  const shippingFee = shippingOption === 'express' ? 120 : 0;
  const taxAmount = Number((subtotal * 0.05).toFixed(2));
  const grandTotal = subtotal + shippingFee + taxAmount;

  const isBillingComplete =
    billingMode === 'same' ||
    Boolean(
      form.billingLastName.trim() &&
        form.billingAddress.trim() &&
        form.billingCity.trim() &&
        form.billingPinCode.trim()
    );

  const isFormComplete = Boolean(
    form.email.trim() &&
      form.phone.trim() &&
      form.lastName.trim() &&
      form.address.trim() &&
      form.city.trim() &&
      form.pinCode.trim() &&
      isBillingComplete
  );

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (formError) setFormError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isFormComplete) {
      setFormError('Please complete all required contact and shipping destination fields.');
      return;
    }

    const orderRef = `MAL-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderPlaced({
      orderRef,
      total: grandTotal,
      email: form.email,
      city: form.city,
    });
    clearCart();
  };

  if (orderPlaced) {
    return (
      <main className={styles.page}>
        <div className={styles.stateWrapper}>
          <div className={styles.confirmCard}>
            <span className={styles.confirmIcon} aria-hidden="true">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </span>
            <p className={styles.eyebrow}>Order Confirmed</p>
            <h1 className={styles.confirmTitle}>Thank You For Your Order</h1>
            <p className={styles.confirmDesc}>
              Your handcrafted chocolates are being prepared with care. A confirmation for{' '}
              <strong>{orderPlaced.orderRef}</strong> has been noted for{' '}
              <strong>{orderPlaced.email}</strong>.
            </p>
            <div className={styles.confirmMeta}>
              <div>
                <span>Order Reference</span>
                <strong>{orderPlaced.orderRef}</strong>
              </div>
              <div>
                <span>Destination</span>
                <strong>{orderPlaced.city}</strong>
              </div>
              <div>
                <span>Amount Paid</span>
                <strong>₹{orderPlaced.total.toFixed(2)}</strong>
              </div>
            </div>
            <Link href="/shop" className={styles.primaryLinkBtn}>
              Continue Exploring Chocolates
            </Link>
          </div>
        </div>
      </main>
    );
  }

  if (items.length === 0) {
    return (
      <main className={styles.page}>
        <div className={styles.stateWrapper}>
          <div className={styles.confirmCard}>
            <p className={styles.eyebrow}>Checkout</p>
            <h1 className={styles.confirmTitle}>Your Cart Is Currently Empty</h1>
            <p className={styles.confirmDesc}>
              Add single-origin bars or artisan pralines to your cart before proceeding to checkout.
            </p>
            <Link href="/shop" className={styles.primaryLinkBtn}>
              Browse Our Collection
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className={styles.page}>
      <div className={styles.checkoutShell}>
        {/* Left Column: Checkout Form */}
        <div className={styles.formColumn}>
          <div className={styles.pageIntro}>
            <div className={styles.breadcrumb}>
              <Link href="/shop">Shop</Link>
              <span aria-hidden="true">/</span>
              <span>Checkout</span>
            </div>
            <h1 className={styles.pageTitle}>Complete Your Order</h1>
          </div>

          <form onSubmit={handleSubmit} className={styles.form} noValidate>
            {/* 1. Guest Details */}
            <section className={styles.sectionBlock}>
              <div className={styles.sectionHeader}>
                <h2 className={styles.sectionHeading}>Your Details</h2>
                <Link href="/contact" className={styles.helperLink}>
                  Need assistance?
                </Link>
              </div>
              <div className={styles.fieldGridTwo}>
                <div className={styles.field}>
                  <label htmlFor="email">Email Address</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className={styles.field}>
                  <label htmlFor="phone">Mobile Number</label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    placeholder="+91 00000 00000"
                    value={form.phone}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>
            </section>

            {/* 2. Shipping Destination */}
            <section className={styles.sectionBlock}>
              <div className={styles.sectionHeader}>
                <h2 className={styles.sectionHeading}>Shipping Destination</h2>
              </div>

              <div className={styles.fieldStack}>
                <div className={styles.field}>
                  <label htmlFor="country">Country / Region</label>
                  <select
                    id="country"
                    name="country"
                    value={form.country}
                    onChange={handleChange}
                  >
                    <option value="India">India</option>
                  </select>
                </div>

                <div className={styles.fieldGridTwo}>
                  <div className={styles.field}>
                    <label htmlFor="firstName">First Name (Optional)</label>
                    <input
                      id="firstName"
                      name="firstName"
                      type="text"
                      placeholder="First name"
                      value={form.firstName}
                      onChange={handleChange}
                    />
                  </div>
                  <div className={styles.field}>
                    <label htmlFor="lastName">Last Name</label>
                    <input
                      id="lastName"
                      name="lastName"
                      type="text"
                      placeholder="Last name"
                      value={form.lastName}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className={styles.field}>
                  <label htmlFor="address">Street Address</label>
                  <input
                    id="address"
                    name="address"
                    type="text"
                    placeholder="House no., street, locality"
                    value={form.address}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className={styles.field}>
                  <label htmlFor="apartment">Apartment, Suite, or Landmark (Optional)</label>
                  <input
                    id="apartment"
                    name="apartment"
                    type="text"
                    placeholder="Apartment, floor, or nearby landmark"
                    value={form.apartment}
                    onChange={handleChange}
                  />
                </div>

                <div className={styles.fieldGridThree}>
                  <div className={styles.field}>
                    <label htmlFor="city">City</label>
                    <input
                      id="city"
                      name="city"
                      type="text"
                      placeholder="City"
                      value={form.city}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className={styles.field}>
                    <label htmlFor="state">State</label>
                    <select
                      id="state"
                      name="state"
                      value={form.state}
                      onChange={handleChange}
                    >
                      {INDIAN_STATES.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className={styles.field}>
                    <label htmlFor="pinCode">PIN Code</label>
                    <input
                      id="pinCode"
                      name="pinCode"
                      type="text"
                      placeholder="000000"
                      value={form.pinCode}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <label className={styles.checkboxRow}>
                  <input
                    type="checkbox"
                    checked={saveDetails}
                    onChange={(e) => setSaveDetails(e.target.checked)}
                  />
                  <span>Save these details for faster future orders</span>
                </label>
              </div>
            </section>

            {/* 3. Delivery Preference */}
            <section className={styles.sectionBlock}>
              <div className={styles.sectionHeader}>
                <h2 className={styles.sectionHeading}>Delivery Preference</h2>
              </div>

              <div className={styles.optionGroup}>
                <label
                  className={`${styles.optionCard} ${shippingOption === 'standard' ? styles.optionCardActive : ''}`}
                >
                  <div className={styles.optionLeft}>
                    <input
                      type="radio"
                      name="shippingOption"
                      checked={shippingOption === 'standard'}
                      onChange={() => setShippingOption('standard')}
                    />
                    <div>
                      <span className={styles.optionTitle}>Standard Insulated Dispatch</span>
                      <span className={styles.optionSub}>Temperature-safe packaging · 3–5 business days</span>
                    </div>
                  </div>
                  <span className={styles.optionPrice}>Complimentary</span>
                </label>

                <label
                  className={`${styles.optionCard} ${shippingOption === 'express' ? styles.optionCardActive : ''}`}
                >
                  <div className={styles.optionLeft}>
                    <input
                      type="radio"
                      name="shippingOption"
                      checked={shippingOption === 'express'}
                      onChange={() => setShippingOption('express')}
                    />
                    <div>
                      <span className={styles.optionTitle}>Priority Cold-Pack Courier</span>
                      <span className={styles.optionSub}>Chilled gel-pack transit · 1–2 business days</span>
                    </div>
                  </div>
                  <span className={styles.optionPrice}>₹120.00</span>
                </label>
              </div>
            </section>

            {/* 4. Payment Method */}
            <section className={styles.sectionBlock}>
              <div className={styles.sectionHeader}>
                <h2 className={styles.sectionHeading}>Payment Method</h2>
                <span className={styles.secureNote}>Encrypted &amp; Secure</span>
              </div>

              <div className={styles.optionGroup}>
                <label
                  className={`${styles.optionCard} ${paymentOption === 'online' ? styles.optionCardActive : ''}`}
                >
                  <div className={styles.optionLeft}>
                    <input
                      type="radio"
                      name="paymentOption"
                      checked={paymentOption === 'online'}
                      onChange={() => setPaymentOption('online')}
                    />
                    <div>
                      <span className={styles.optionTitle}>UPI, Cards &amp; NetBanking</span>
                      <span className={styles.optionSub}>Instant confirmation via Razorpay / Cashfree</span>
                    </div>
                  </div>
                  <div className={styles.paymentBadges} aria-hidden="true">
                    <span>UPI</span>
                    <span>VISA</span>
                    <span>MC</span>
                  </div>
                </label>
              </div>
            </section>

            {/* 5. Billing Details */}
            <section className={styles.sectionBlock}>
              <div className={styles.sectionHeader}>
                <h2 className={styles.sectionHeading}>Billing Details</h2>
              </div>

              <div className={styles.optionGroup}>
                <label
                  className={`${styles.optionCard} ${billingMode === 'same' ? styles.optionCardActive : ''}`}
                >
                  <div className={styles.optionLeft}>
                    <input
                      type="radio"
                      name="billingMode"
                      checked={billingMode === 'same'}
                      onChange={() => setBillingMode('same')}
                    />
                    <span className={styles.optionTitle}>Match shipping destination</span>
                  </div>
                </label>

                <label
                  className={`${styles.optionCard} ${billingMode === 'different' ? styles.optionCardActive : ''}`}
                >
                  <div className={styles.optionLeft}>
                    <input
                      type="radio"
                      name="billingMode"
                      checked={billingMode === 'different'}
                      onChange={() => setBillingMode('different')}
                    />
                    <span className={styles.optionTitle}>Use an alternate billing address</span>
                  </div>
                </label>
              </div>

              {billingMode === 'different' && (
                <div className={styles.billingDrawer}>
                  <div className={styles.fieldGridTwo}>
                    <div className={styles.field}>
                      <label htmlFor="billingFirstName">First Name (Optional)</label>
                      <input
                        id="billingFirstName"
                        name="billingFirstName"
                        type="text"
                        placeholder="First name"
                        value={form.billingFirstName}
                        onChange={handleChange}
                      />
                    </div>
                    <div className={styles.field}>
                      <label htmlFor="billingLastName">Last Name</label>
                      <input
                        id="billingLastName"
                        name="billingLastName"
                        type="text"
                        placeholder="Last name"
                        value={form.billingLastName}
                        onChange={handleChange}
                      />
                    </div>
                  </div>

                  <div className={styles.field}>
                    <label htmlFor="billingAddress">Billing Street Address</label>
                    <input
                      id="billingAddress"
                      name="billingAddress"
                      type="text"
                      placeholder="Street address"
                      value={form.billingAddress}
                      onChange={handleChange}
                    />
                  </div>

                  <div className={styles.field}>
                    <label htmlFor="billingApartment">Apartment, Suite, or Landmark (Optional)</label>
                    <input
                      id="billingApartment"
                      name="billingApartment"
                      type="text"
                      placeholder="Apartment or landmark"
                      value={form.billingApartment}
                      onChange={handleChange}
                    />
                  </div>

                  <div className={styles.fieldGridThree}>
                    <div className={styles.field}>
                      <label htmlFor="billingCity">City</label>
                      <input
                        id="billingCity"
                        name="billingCity"
                        type="text"
                        placeholder="City"
                        value={form.billingCity}
                        onChange={handleChange}
                      />
                    </div>
                    <div className={styles.field}>
                      <label htmlFor="billingState">State</label>
                      <select
                        id="billingState"
                        name="billingState"
                        value={form.billingState}
                        onChange={handleChange}
                      >
                        {INDIAN_STATES.map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className={styles.field}>
                      <label htmlFor="billingPinCode">PIN Code</label>
                      <input
                        id="billingPinCode"
                        name="billingPinCode"
                        type="text"
                        placeholder="534101"
                        value={form.billingPinCode}
                        onChange={handleChange}
                      />
                    </div>
                  </div>
                </div>
              )}
            </section>

            {formError && <p className={styles.errorText}>{formError}</p>}

            <button
              type="submit"
              className={styles.submitBtn}
              disabled={!isFormComplete}
            >
              Confirm &amp; Pay ₹{grandTotal.toFixed(2)}
            </button>
          </form>
        </div>

        {/* Right Column: Sticky Order Summary */}
        <aside className={styles.summaryColumn} aria-label="Order Summary">
          <div className={styles.summaryInner}>
            <h2 className={styles.summaryHeading}>Order Summary</h2>

            <div className={styles.summaryItems}>
              {items.map((item) => (
                <div key={item.id} className={styles.summaryItem}>
                  <div className={styles.summaryThumbWrap}>
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="64px"
                      className={styles.summaryThumb}
                    />
                    <span className={styles.summaryQtyBadge}>{item.quantity}</span>
                  </div>
                  <div className={styles.summaryItemInfo}>
                    <p className={styles.summaryItemName}>{item.name}</p>
                    <span className={styles.summaryItemMeta}>Qty {item.quantity}</span>
                  </div>
                  <span className={styles.summaryItemPrice}>
                    ₹{(item.priceVal * item.quantity).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>

            <div className={styles.summaryBreakdown}>
              <div className={styles.summaryRow}>
                <span>Subtotal · {totalCount} {totalCount === 1 ? 'item' : 'items'}</span>
                <span>₹{subtotal.toFixed(2)}</span>
              </div>
              <div className={styles.summaryRow}>
                <span>Insulated Shipping</span>
                <span>{shippingFee === 0 ? 'Complimentary' : `₹${shippingFee.toFixed(2)}`}</span>
              </div>
              <div className={styles.summaryRow}>
                <span>Estimated Taxes (5%)</span>
                <span>₹{taxAmount.toFixed(2)}</span>
              </div>
            </div>

            <div className={styles.summaryTotalRow}>
              <span>Order Total</span>
              <div className={styles.summaryTotalValue}>
                <span className={styles.currencyCode}>INR</span>
                <strong>₹{grandTotal.toFixed(2)}</strong>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
}
