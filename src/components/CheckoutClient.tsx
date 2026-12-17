"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  CreditCard,
  MapPin,
  Minus,
  PackageCheck,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Trash2,
  Truck,
  Wallet,
} from "lucide-react";
import { useEnquiry, EnquiryItem } from "@/context/EnquiryContext";
import { computeBagTotals, formatProductPrice } from "@/lib/pricing";

type PaymentMethod = "cod" | "upi" | "card";

interface ConfirmedOrder {
  orderId: string;
  items: EnquiryItem[];
  totalFormatted: string;
  customerName: string;
  addressLine: string;
  cityStateCountry: string;
  phone: string;
  paymentMethod: PaymentMethod;
}

const PAYMENT_OPTIONS: {
  id: PaymentMethod;
  label: string;
  subtitle: string;
  icon: React.ElementType;
}[] = [
  {
    id: "upi",
    label: "UPI / Instant Transfer",
    subtitle: "Google Pay, PhonePe, Apple Pay, or UAE Bank Transfer",
    icon: Smartphone,
  },
  {
    id: "card",
    label: "Credit / Debit Card",
    subtitle: "Visa, Mastercard, RuPay & International Cards",
    icon: CreditCard,
  },
  {
    id: "cod",
    label: "Cash on Delivery (COD)",
    subtitle: "Pay in cash or card at your doorstep upon delivery",
    icon: Wallet,
  },
];

export function CheckoutClient() {
  const { items, updateQuantity, removeItem, clearItems } = useEnquiry();
  const { formattedTotal } = computeBagTotals(items);

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [stateOrEmirate, setStateOrEmirate] = useState("");
  const [postalCode, setPostalCode] = useState("");
  const [country, setCountry] = useState("United Arab Emirates");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("cod");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmedOrder, setConfirmedOrder] = useState<ConfirmedOrder | null>(
    null
  );

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (items.length === 0) {
      setErrorMsg("Your bag is empty.");
      return;
    }
    if (fullName.trim().length < 2) {
      setErrorMsg("Please enter your full name for delivery.");
      return;
    }
    if (phone.trim().length < 6) {
      setErrorMsg("Please enter a valid mobile or WhatsApp number.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setErrorMsg("Please enter a valid email address for order updates.");
      return;
    }
    if (address.trim().length < 5 || city.trim().length < 2) {
      setErrorMsg("Please enter your complete street address and city.");
      return;
    }

    const orderId = `RSC-${Math.floor(100000 + Math.random() * 900000)}`;
    const snapshot: ConfirmedOrder = {
      orderId,
      items: [...items],
      totalFormatted: formattedTotal,
      customerName: fullName.trim(),
      addressLine: address.trim(),
      cityStateCountry: [city.trim(), stateOrEmirate.trim(), postalCode.trim(), country]
        .filter(Boolean)
        .join(", "),
      phone: phone.trim(),
      paymentMethod,
    };

    clearItems();
    setConfirmedOrder(snapshot);
  };

  if (confirmedOrder) {
    const paymentLabel =
      PAYMENT_OPTIONS.find((p) => p.id === confirmedOrder.paymentMethod)?.label ||
      "Cash on Delivery";

    return (
      <div className="max-w-3xl mx-auto bg-white rounded-3xl border border-gold/35 p-8 sm:p-12 shadow-[0_20px_60px_rgba(14,42,34,0.08)] space-y-8">
        <div className="text-center space-y-3">
          <div className="w-16 h-16 mx-auto rounded-full bg-emerald-deep text-gold-light flex items-center justify-center">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-dark">
            Order Confirmed
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-emerald-deep">
            Thank you, {confirmedOrder.customerName}!
          </h2>
          <p className="text-sm text-charcoal/70">
            Your order <span className="font-mono font-semibold text-emerald-deep">{confirmedOrder.orderId}</span> has been placed and is being prepared for dispatch.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-5 rounded-2xl bg-cream border border-charcoal/10 text-sm">
          <div className="space-y-1">
            <p className="text-[11px] uppercase tracking-wider text-charcoal/55 font-semibold">
              Delivery Address
            </p>
            <p className="font-semibold text-emerald-deep">{confirmedOrder.customerName}</p>
            <p className="text-charcoal/75">{confirmedOrder.addressLine}</p>
            <p className="text-charcoal/75">{confirmedOrder.cityStateCountry}</p>
            <p className="text-charcoal/65 text-xs">Phone: {confirmedOrder.phone}</p>
          </div>
          <div className="space-y-2">
            <div>
              <p className="text-[11px] uppercase tracking-wider text-charcoal/55 font-semibold">
                Payment Method
              </p>
              <p className="font-medium text-emerald-deep">{paymentLabel}</p>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-wider text-charcoal/55 font-semibold">
                Estimated Delivery
              </p>
              <p className="font-medium text-emerald-deep flex items-center gap-1.5">
                <Truck className="w-4 h-4 text-gold-dark" />
                <span>3 – 5 Business Days (Express)</span>
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <p className="text-xs font-semibold uppercase tracking-wider text-charcoal/60">
            Items Ordered
          </p>
          <div className="divide-y divide-charcoal/10 border border-charcoal/10 rounded-2xl overflow-hidden">
            {confirmedOrder.items.map(({ product, quantity }) => (
              <div
                key={product.id}
                className="flex items-center justify-between gap-4 p-4 bg-white"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="relative w-14 h-14 rounded-xl overflow-hidden bg-linen shrink-0">
                    <Image
                      src={product.images[0]}
                      alt={product.name}
                      fill
                      className="object-cover"
                      sizes="56px"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="font-serif text-base font-semibold text-emerald-deep truncate">
                      {product.name}
                    </p>
                    <p className="text-xs text-charcoal/60">
                      {product.brandName} &bull; Qty: {quantity}
                    </p>
                  </div>
                </div>
                <span className="text-sm font-semibold text-emerald-deep shrink-0">
                  {formatProductPrice(product.samplePriceDisplay)}
                </span>
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between pt-2 text-base font-semibold text-emerald-deep">
            <span>Order Total</span>
            <span>{confirmedOrder.totalFormatted}</span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <Link
            href="/products"
            className="flex-1 inline-flex items-center justify-center gap-2 py-3.5 rounded-full bg-emerald-deep text-cream text-xs font-semibold uppercase tracking-wider hover:bg-emerald-rich transition-colors btn-luxury"
          >
            <span>Continue Shopping</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/"
            className="flex-1 inline-flex items-center justify-center gap-2 py-3.5 rounded-full border border-emerald-deep/25 text-emerald-deep text-xs font-semibold uppercase tracking-wider hover:bg-linen transition-colors"
          >
            <span>Back to Home</span>
          </Link>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="max-w-xl mx-auto text-center py-16 px-6 bg-white rounded-3xl border border-charcoal/10 shadow-xs space-y-5">
        <div className="w-16 h-16 mx-auto rounded-full bg-linen flex items-center justify-center text-gold-dark">
          <ShoppingBag className="w-7 h-7" />
        </div>
        <h2 className="font-serif text-3xl font-semibold text-emerald-deep">
          Your Shopping Bag is Empty
        </h2>
        <p className="text-sm text-charcoal/70">
          Add SPICES, 1GM Gold Chain, Kajura, or Perfumes to your bag before checking out.
        </p>
        <Link
          href="/products"
          className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-emerald-deep text-cream text-xs font-semibold uppercase tracking-wider hover:bg-emerald-rich transition-colors btn-luxury"
        >
          <span>Shop All Products</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  return (
    <form
      onSubmit={handlePlaceOrder}
      noValidate
      className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
    >
      {/* Left Column: Address + Payment */}
      <div className="lg:col-span-7 space-y-6">
        {errorMsg && (
          <div
            role="alert"
            className="p-4 rounded-2xl bg-red-50 border border-red-200 text-red-800 text-sm flex items-start gap-2.5"
          >
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Step 1: Delivery Address */}
        <div className="bg-white rounded-3xl border border-charcoal/10 p-6 sm:p-8 shadow-xs space-y-5">
          <div className="flex items-center gap-2.5 pb-3 border-b border-charcoal/8">
            <span className="w-7 h-7 rounded-full bg-emerald-deep text-gold-light text-xs font-bold flex items-center justify-center">
              1
            </span>
            <MapPin className="w-4 h-4 text-gold-dark" />
            <h2 className="font-serif text-2xl font-semibold text-emerald-deep">
              Delivery Address
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal/70 mb-1.5">
                Full Name *
              </label>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Recipient full name"
                className="w-full px-4 py-3 rounded-xl bg-cream border border-charcoal/12 text-sm focus:outline-none focus:border-gold"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal/70 mb-1.5">
                Mobile Number *
              </label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+971 / +91 ..."
                className="w-full px-4 py-3 rounded-xl bg-cream border border-charcoal/12 text-sm focus:outline-none focus:border-gold"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal/70 mb-1.5">
                Email Address *
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full px-4 py-3 rounded-xl bg-cream border border-charcoal/12 text-sm focus:outline-none focus:border-gold"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal/70 mb-1.5">
                Country *
              </label>
              <select
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-cream border border-charcoal/12 text-sm focus:outline-none focus:border-gold cursor-pointer"
              >
                <option value="United Arab Emirates">United Arab Emirates</option>
                <option value="India">India</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal/70 mb-1.5">
              Street Address / Apartment / Landmark *
            </label>
            <input
              type="text"
              required
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="House / Flat No., Building, Street Name"
              className="w-full px-4 py-3 rounded-xl bg-cream border border-charcoal/12 text-sm focus:outline-none focus:border-gold"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal/70 mb-1.5">
                City *
              </label>
              <input
                type="text"
                required
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="Dubai / Mumbai"
                className="w-full px-4 py-3 rounded-xl bg-cream border border-charcoal/12 text-sm focus:outline-none focus:border-gold"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal/70 mb-1.5">
                Emirate / State
              </label>
              <input
                type="text"
                value={stateOrEmirate}
                onChange={(e) => setStateOrEmirate(e.target.value)}
                placeholder="Dubai / Maharashtra"
                className="w-full px-4 py-3 rounded-xl bg-cream border border-charcoal/12 text-sm focus:outline-none focus:border-gold"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal/70 mb-1.5">
                PIN / Postal Code
              </label>
              <input
                type="text"
                value={postalCode}
                onChange={(e) => setPostalCode(e.target.value)}
                placeholder="00000 / 400001"
                className="w-full px-4 py-3 rounded-xl bg-cream border border-charcoal/12 text-sm focus:outline-none focus:border-gold"
              />
            </div>
          </div>
        </div>

        {/* Step 2: Payment Method */}
        <div className="bg-white rounded-3xl border border-charcoal/10 p-6 sm:p-8 shadow-xs space-y-5">
          <div className="flex items-center gap-2.5 pb-3 border-b border-charcoal/8">
            <span className="w-7 h-7 rounded-full bg-emerald-deep text-gold-light text-xs font-bold flex items-center justify-center">
              2
            </span>
            <CreditCard className="w-4 h-4 text-gold-dark" />
            <h2 className="font-serif text-2xl font-semibold text-emerald-deep">
              Payment Method
            </h2>
          </div>

          <div className="space-y-3">
            {PAYMENT_OPTIONS.map((option) => {
              const Icon = option.icon;
              const selected = paymentMethod === option.id;
              return (
                <label
                  key={option.id}
                  className={`flex items-start gap-3.5 p-4 rounded-2xl border transition-all cursor-pointer ${
                    selected
                      ? "border-gold bg-linen/70 shadow-xs"
                      : "border-charcoal/12 bg-cream/40 hover:border-gold/50"
                  }`}
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    value={option.id}
                    checked={selected}
                    onChange={() => setPaymentMethod(option.id)}
                    className="mt-1 accent-emerald-deep"
                  />
                  <Icon className="w-5 h-5 text-gold-dark shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-semibold text-emerald-deep">
                      {option.label}
                    </p>
                    <p className="text-xs text-charcoal/65 mt-0.5">
                      {option.subtitle}
                    </p>
                  </div>
                </label>
              );
            })}
          </div>
        </div>
      </div>

      {/* Right Column: Order Summary */}
      <div className="lg:col-span-5 lg:sticky lg:top-28 bg-white rounded-3xl border border-charcoal/10 p-6 sm:p-8 shadow-[0_16px_50px_rgba(14,42,34,0.06)] space-y-6">
        <div className="flex items-center justify-between pb-3 border-b border-charcoal/8">
          <div className="flex items-center gap-2">
            <PackageCheck className="w-5 h-5 text-gold-dark" />
            <h2 className="font-serif text-2xl font-semibold text-emerald-deep">
              Order Summary
            </h2>
          </div>
          <span className="text-xs font-semibold text-charcoal/60">
            {items.reduce((sum, i) => sum + i.quantity, 0)} items
          </span>
        </div>

        <div className="space-y-4 max-h-[340px] overflow-y-auto pr-1">
          {items.map(({ product, quantity }) => (
            <div
              key={product.id}
              className="flex gap-3 p-3 rounded-2xl bg-cream/60 border border-charcoal/8"
            >
              <div className="relative w-16 h-16 rounded-xl overflow-hidden shrink-0 bg-linen">
                <Image
                  src={product.images[0]}
                  alt={product.name}
                  fill
                  className="object-cover"
                  sizes="64px"
                />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-gold-dark">
                  {product.brandName}
                </p>
                <p className="font-serif text-sm font-semibold text-emerald-deep truncate">
                  {product.name}
                </p>
                <p className="text-xs font-semibold text-emerald-deep mt-0.5">
                  {formatProductPrice(product.samplePriceDisplay)}
                </p>
                <div className="mt-2 flex items-center justify-between">
                  <div className="inline-flex items-center gap-2 rounded-full border border-charcoal/15 px-2 py-0.5 bg-white">
                    <button
                      type="button"
                      onClick={() => updateQuantity(product.id, quantity - 1)}
                      aria-label="Decrease quantity"
                      className="p-0.5 text-charcoal/70 hover:text-emerald-deep cursor-pointer"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="text-xs font-semibold w-4 text-center">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => updateQuantity(product.id, quantity + 1)}
                      aria-label="Increase quantity"
                      className="p-0.5 text-charcoal/70 hover:text-emerald-deep cursor-pointer"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeItem(product.id)}
                    aria-label="Remove item"
                    className="text-charcoal/45 hover:text-red-600 transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="space-y-2.5 pt-4 border-t border-charcoal/10 text-sm">
          <div className="flex items-center justify-between text-charcoal/75">
            <span>Subtotal</span>
            <span>{formattedTotal}</span>
          </div>
          <div className="flex items-center justify-between text-charcoal/75">
            <span>Express India ⇄ UAE Shipping</span>
            <span className="text-emerald-deep font-semibold">FREE</span>
          </div>
          <div className="flex items-center justify-between text-lg font-semibold text-emerald-deep pt-3 border-t border-charcoal/10">
            <span>Order Total</span>
            <span>{formattedTotal}</span>
          </div>
        </div>

        <button
          type="submit"
          className="w-full flex items-center justify-center gap-2 py-4 rounded-full bg-gold text-emerald-deep text-xs font-semibold uppercase tracking-wider hover:bg-gold-light transition-colors btn-luxury shadow-sm cursor-pointer"
        >
          <span>Place Order</span>
          <ArrowRight className="w-4 h-4" />
        </button>

        <div className="flex items-center justify-center gap-2 text-[11px] text-charcoal/60">
          <ShieldCheck className="w-4 h-4 text-gold-dark shrink-0" />
          <span>Safe &amp; Secure Payments &bull; Tracked Express Delivery</span>
        </div>
      </div>
    </form>
  );
}
