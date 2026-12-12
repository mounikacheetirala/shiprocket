import SiteFooter from "../../components/Layout/SiteFooter";
import SiteHeader from "../../components/Layout/SiteHeader";
import React, { useState } from "react";
import "./CashonDelivery.css";

interface FeatureCardItem {
  title: string;
  description: string;
  icon: string;
  width: number;
  height: number;
}

interface StepItem {
  stepNumber: string;
  descriptionLines: string[];
  image: string;
}

interface FaqItem {
  id: string;
  question: string;
  answerHtml: string;
}

interface SidebarFeatureItem {
  label: string;
  href: string;
  active?: boolean;
}

interface BlogItem {
  categories: { name: string; url: string }[];
  readTime: string;
  title: string;
  url: string;
  image: string;
  author: string;
  authorUrl: string;
  authorAvatar: string;
  authorRole: string;
  date: string;
}

const PAYMENT_MODE_STEPS: StepItem[] = [
  {
    stepNumber: "STEP 1",
    descriptionLines: [
      "Log in to your Shiprocket account & go to Settings>Shipment Features.",
      "Click on the COD to Prepaid button",
    ],
    image: "https://sr-website.shiprocket.in/wp-content/uploads/2023/02/cs2-1.png",
  },
  {
    stepNumber: "STEP 2",
    descriptionLines: ["Go to all orders and filter out your shipment."],
    image: "https://sr-website.shiprocket.in/wp-content/uploads/2023/02/cs2-2.png",
  },
  {
    stepNumber: "STEP 3",
    descriptionLines: [
      "Next, go to the Payment Column and click on the edit icon",
      "to switch your payment mode from Cash on Delivery to Prepaid.",
    ],
    image: "https://sr-website.shiprocket.in/wp-content/uploads/2023/02/cs2-2.png",
  },
];

const MULTIPLE_MODES_CARDS: FeatureCardItem[] = [
  {
    title: "More Conversions",
    description: "Help your customers choose the right option at the right time",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/Group-235196.svg",
    width: 61,
    height: 45,
  },
  {
    title: "Less Abandoned Carts",
    description: "No more losing buyers to your competitors",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/Group-235197.svg",
    width: 63,
    height: 48,
  },
  {
    title: "Better Customer Satisfaction",
    description: "Make payments an easier task for your customers",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/Group-235199.svg",
    width: 46,
    height: 48,
  },
  {
    title: "Increased Credibility",
    description: "Build trust by going an extra mile for your customers",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/Group-235198.svg",
    width: 52,
    height: 48,
  },
];

const COD_BENEFITS_CARDS: FeatureCardItem[] = [
  {
    title: "Convenient Transactions",
    description: "No dependency on payment cards",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2023/02/cart.svg",
    width: 53,
    height: 56,
  },
  {
    title: "No Frauds",
    description: "No need to disclose financial information",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2023/02/warehouse.svg",
    width: 67,
    height: 56,
  },
  {
    title: "Flexible Payments",
    description: "Payment after delivery & easy returns",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2023/02/warehouse.svg",
    width: 67,
    height: 56,
  },
];

const FAQ_ITEMS: FaqItem[] = [
  {
    id: "faq-question-1659960477644",
    question: "What is the difference between COD and prepaid payment?",
    answerHtml:
      'OD refers to cash on delivery. In this mode of payment, customers pay for the order with cash upon receiving the delivery. Prepaid payment refers to paying for the order before it ships. Prepaid payment is an online payment method while cash on delivery is offline payment.&nbsp;<a href="https://www.shiprocket.in/blog/payment-methods-ecommerce-store/" target="_blank" rel="noreferrer noopener">Learn More</a>',
  },
  {
    id: "faq-question-1659960491080",
    question: "Can I accept COD and prepaid payment for my orders?",
    answerHtml:
      'Yes. With Shiprocket, you can accept COD and prepaid payments for your orders.&nbsp;<a href="https://app.shiprocket.in/newlogin" target="_blank" rel="noreferrer noopener">Get Started</a>',
  },
  {
    id: "faq-question-1659960492216",
    question: "Can I change the payment mode for my orders?",
    answerHtml:
      'Yes. All you need to do is go to → Settings → Shipment Features → Click on the COD to Prepaid button. Next, Go to all orders, filter out your shipments and change the payment mode.<a href="https://www.shiprocket.in/early-cod/">Activate Early COD</a>',
  },
  {
    id: "faq-question-1770901874493",
    question: "What are the benefits of cash on delivery?",
    answerHtml:
      'Cash on delivery helps you with convenient currency transactions without having to depend on cards, apps, etc. Also, it gives your customers trust as they don’t need to share any financial information, and payment is done after the delivery.&nbsp;<a href="https://www.shiprocket.in/blog/cash-on-delivery-pros-cons-ecommerce/">Learn More</a>',
  },
  {
    id: "faq-question-1770969183883",
    question:
      "Are multiple modes of payments useful or confusing for customers?",
    answerHtml:
      "Multiple payment modes can help open up options for customers. Many urban customers prefer online payment as compared to COD as they are usually not available to receive packages. Meanwhile, tier-2 and tier-3 cities prefer COD as they are still building trust with eCommerce. Both are important options.",
  },
];

const SIDEBAR_FEATURES: SidebarFeatureItem[] = [
  { label: "Recommendation Engine", href: "/features/recommendation-engine/" },
  { label: "International Shipping", href: "/features/international-shipping/" },
  {
    label: "Automated Shipping Solution",
    href: "/features/automated-shipping-solutions/",
  },
  {
    label: "Prepaid & Cash On Delivery",
    href: "/platform/cash-on-delivery",
    active: true,
  },
  {
    label: "Multiple Shipping Partners",
    href: "/features/multiple-shipping-partners/",
  },
  {
    label: "Lowest Shipping Rates",
    href: "/features/discounted-shipping-rates/",
  },
  { label: "Serviceable Pin Codes", href: "/platform/serviceable-pincodes" },
  { label: "Sync & Import Orders", href: "/features/sync-import-orders/" },
  { label: "Track Your Order", href: "/features/track-your-orders/" },
  { label: "Print Your Labels", href: "/platform/print-shipping-labels" },
  { label: "Zero Monthly Fees", href: "/features/zero-monthly-fees/" },
  { label: "No Minimum Shipment", href: "/features/no-minimum-shipment/" },
  {
    label: "Email & SMS Notification",
    href: "/platform/email-sms-notification",
  },
  { label: "API Integration", href: "/platform/api-integration" },
  { label: "Reliable Support", href: "/features/reliable-support/" },
  {
    label: "Multiple Pickup Locations",
    href: "/platform/multiple-pickup",
  },
  { label: "eCommerce packaging", href: "/features/ecommerce-packaging/" },
];

const BLOG_POSTS: BlogItem[] = [
  {
    categories: [
      {
        name: "eCommerce Shipping",
        url: "https://www.shiprocket.in/blog/category/ecommerce-shipping/",
      },
      {
        name: "Shiprocket",
        url: "https://www.shiprocket.in/blog/category/shiprocket/",
      },
    ],
    readTime: "10 min read",
    title: "The Playbook for Selling Productized Services at Scale (2026)",
    url: "https://www.shiprocket.in/blog/productised-services/",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2026/07/Turn-Your-Service-Into-a-Ready-to-Sell-Package-768x402.webp",
    author: "Sahil Bajaj",
    authorUrl: "https://www.shiprocket.in/blog/author/sahil-bajaj/",
    authorAvatar:
      "https://sr-website.shiprocket.in/wp-content/uploads/2023/09/saahil-150x150.png",
    authorRole: "Senior Specialist @ ",
    date: "July 27, 2026",
  },
  {
    categories: [
      {
        name: "eCommerce Shipping",
        url: "https://www.shiprocket.in/blog/category/ecommerce-shipping/",
      },
    ],
    readTime: "7 min read",
    title: "Dropshipping Legal Requirements in India to Follow [2026]",
    url: "https://www.shiprocket.in/blog/dropshipping-legal-requirements/",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2026/05/Dropshipping-Legal-Requirement-768x402.webp",
    author: "Sahil Bajaj",
    authorUrl: "https://www.shiprocket.in/blog/author/sahil-bajaj/",
    authorAvatar:
      "https://sr-website.shiprocket.in/wp-content/uploads/2023/09/saahil-150x150.png",
    authorRole: "Senior Specialist @ ",
    date: "May 20, 2026",
  },
  {
    categories: [
      {
        name: "eCommerce Shipping",
        url: "https://www.shiprocket.in/blog/category/ecommerce-shipping/",
      },
    ],
    readTime: "6 min read",
    title: "Mobile Marketing for eCommerce: Trends, Strategies & Tips",
    url: "https://www.shiprocket.in/blog/mobile-marketing-for-ecommerce-how-to-capture-more-traffic/",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2022/09/9th-Sep-SRpsd-2-768x432.jpg",
    author: "Sahil Bajaj",
    authorUrl: "https://www.shiprocket.in/blog/author/sahil-bajaj/",
    authorAvatar:
      "https://sr-website.shiprocket.in/wp-content/uploads/2023/09/saahil-150x150.png",
    authorRole: "Senior Specialist @ ",
    date: "April 3, 2026",
  },
];

const CashOnDeliveryPage: React.FC = () => {
  const [phone, setPhone] = useState<string>("");
  const [otpSent, setOtpSent] = useState<boolean>(false);
  const [otpDigits, setOtpDigits] = useState<string[]>([
    "",
    "",
    "",
    "",
    "",
    "",
  ]);
  const [formNotice, setFormNotice] = useState<string>("");
  const [activeTrackTab, setActiveTrackTab] = useState<
    "mobileTab" | "menu1" | "home"
  >("mobileTab");
  const [awbInput, setAwbInput] = useState<string>("");
  const [orderIdInput, setOrderIdInput] = useState<string>("");
  const [trackPhoneInput, setTrackPhoneInput] = useState<string>("");
  const [trackMessage, setTrackMessage] = useState<string>("");
  const [stepIndex, setStepIndex] = useState<number>(0);
  const [activeSidebarHref, setActiveSidebarHref] = useState<string>(
    "/features/cod-cash-on-delivery-courier-services/"
  );

  const isPhoneValid = /^\d{10}$/.test(phone.trim());
  const combinedOtp = otpDigits.join("");

  const handleRequestOtp = () => {
    if (!isPhoneValid) return;
    setOtpSent(true);
    setFormNotice(`6-digit OTP sent to +91 ${phone.trim()}.`);
  };

  const handleDigitChange = (index: number, val: string) => {
    const cleaned = val.replace(/\D/g, "").slice(-1);
    setOtpDigits((prev) => {
      const next = [...prev];
      next[index] = cleaned;
      return next;
    });
    if (cleaned && index < 5) {
      const nextEl = document.getElementById(`cod-otp-${index + 1}`);
      nextEl?.focus();
    }
  };

  const handleVerifyOtp = () => {
    if (combinedOtp.length < 6) return;
    setFormNotice("Phone number verified! Redirecting to Shiprocket...");
  };

  const handleAwbTrack = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!awbInput.trim()) return;
    setTrackMessage(`Tracking AWB ${awbInput.trim()}...`);
  };

  const handleOrderIdTrack = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!orderIdInput.trim() || !trackPhoneInput.trim()) return;
    setTrackMessage(
      `Tracking Order ID ${orderIdInput.trim()} for ${trackPhoneInput.trim()}...`
    );
  };

  const currentStep = PAYMENT_MODE_STEPS[stepIndex];

  return (
    <div id="page" className="cod-page">
      {/* Top Promo Strip */}
      <div className="cod-top-strip" role="banner">
        <div className="cod-inner cod-top-strip__inner">
          <p className="cod-top-strip__text">
            <img
              src="https://sr-website.shiprocket.in/wp-content/uploads/2023/11/speaker.png"
              alt="icon"
              className="cod-speaker-icon"
            />
            Recharge Now for <strong>&nbsp;₹500&nbsp;</strong> &amp; Get
            <strong>&nbsp;₹1000*&nbsp;</strong> In Your Wallet. Use Code:
            <strong>&nbsp;FLAT500&nbsp;</strong> | Limited Period Offer On First
            Recharge
          </p>
          <div className="cod-top-strip__cta">
            <span className="cod-tc">*T&amp;C Apply.</span>
            <a
              href="/pages/login"
              target="_blank"
              rel="noopener noreferrer"
              className="cod-top-strip__link"
            >
              Signup Now
            </a>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <SiteHeader />

      <main className="cod-main">
        {/* Hero Banner + Signup / Order Tracking Card */}
        <section className="cod-hero">
          <div className="cod-inner cod-hero__grid">
            <div className="cod-hero__copy">
              <h1>Prepaid or Cash on Delivery?</h1>
              <p>
                No need to choose one. Offer your buyers both <br />
                prepaid &amp; cash on delivery payment options.
              </p>
            </div>

            <div className="cod-hero__form-col">
              <div className="cod-form-card">
                {!otpSent ? (
                  <div>
                    <h3>Grow Your Business with Shiprocket</h3>
                    <div className="cod-phone-row">
                      <span className="cod-phone-code">+91</span>
                      <input
                        type="tel"
                        maxLength={10}
                        placeholder="Phone Number"
                        value={phone}
                        onChange={(e) =>
                          setPhone(e.target.value.replace(/\D/g, ""))
                        }
                        className="cod-phone-input"
                      />
                    </div>

                    <p className="cod-terms-note">
                      By clicking on Continue, I accept the{" "}
                      <a
                        href="https://www.shiprocket.in/privacy-policy/"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Privacy Policy
                      </a>{" "}
                      &amp;{" "}
                      <a
                        href="https://www.shiprocket.in/terms-conditions/"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Terms &amp; Conditions
                      </a>
                    </p>

                    <button
                      type="button"
                      disabled={!isPhoneValid}
                      onClick={handleRequestOtp}
                      className="cod-primary-btn"
                    >
                      Continue
                    </button>

                    <div className="cod-or-divider">
                      <span>OR</span>
                    </div>

                    <div className="cod-social-row">
                      <button
                        type="button"
                        className="cod-social-btn"
                        onClick={() =>
                          setFormNotice("Connecting to Google Sign-In...")
                        }
                      >
                        <img
                          src="https://developers.google.com/identity/images/g-logo.png"
                          alt="Google"
                        />
                        Google
                      </button>
                      <button
                        type="button"
                        className="cod-social-btn"
                        onClick={() =>
                          setFormNotice("Connecting to Shopify login...")
                        }
                      >
                        <img
                          src="https://app.shiprocket.in/sr_login/assets/images/Shopify-logo.png"
                          alt="Shopify"
                        />
                        Shopify
                      </button>
                    </div>
                  </div>
                ) : (
                  <div>
                    <h3>Verify Your Phone Number</h3>
                    <p className="cod-otp-sub">
                      Enter the 6 digit OTP sent to <strong>+91 {phone}</strong>{" "}
                      <button
                        type="button"
                        className="cod-inline-edit"
                        onClick={() => {
                          setOtpSent(false);
                          setFormNotice("");
                        }}
                      >
                        ✏️ Edit
                      </button>
                    </p>
                    <div className="cod-otp-boxes">
                      {otpDigits.map((digit, idx) => (
                        <input
                          key={idx}
                          id={`cod-otp-${idx}`}
                          type="text"
                          inputMode="numeric"
                          maxLength={1}
                          value={digit}
                          onChange={(e) => handleDigitChange(idx, e.target.value)}
                          className="cod-otp-box"
                        />
                      ))}
                    </div>
                    <button
                      type="button"
                      disabled={combinedOtp.length < 6}
                      onClick={handleVerifyOtp}
                      className="cod-primary-btn"
                    >
                      Verify Number
                    </button>
                  </div>
                )}

                {formNotice && <p className="cod-notice">{formNotice}</p>}

                {/* For Order Tracking Widget */}
                <div className="cod-track-box">
                  <h3>FOR ORDER TRACKING</h3>
                  <h4>Know when your order will arrive</h4>
                  <p className="cod-track-sub">Enter details to track order</p>

                  <div className="cod-track-tabs" role="tablist">
                    <button
                      type="button"
                      role="tab"
                      aria-selected={activeTrackTab === "mobileTab"}
                      className={`cod-track-tab ${
                        activeTrackTab === "mobileTab" ? "active" : ""
                      }`}
                      onClick={() => {
                        setActiveTrackTab("mobileTab");
                        setTrackMessage("");
                      }}
                    >
                      Mobile Number
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={activeTrackTab === "menu1"}
                      className={`cod-track-tab ${
                        activeTrackTab === "menu1" ? "active" : ""
                      }`}
                      onClick={() => {
                        setActiveTrackTab("menu1");
                        setTrackMessage("");
                      }}
                    >
                      AWB
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={activeTrackTab === "home"}
                      className={`cod-track-tab ${
                        activeTrackTab === "home" ? "active" : ""
                      }`}
                      onClick={() => {
                        setActiveTrackTab("home");
                        setTrackMessage("");
                      }}
                    >
                      Order Id
                    </button>
                  </div>

                  {activeTrackTab === "mobileTab" && (
                    <a
                      href="https://my.shiprocket.in/t.html?&utm_source=SRTrackOrder&utm_medium=Web&utm_campaign=shipmentTracking"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="cod-track-cta"
                    >
                      Track Now
                    </a>
                  )}

                  {activeTrackTab === "menu1" && (
                    <form onSubmit={handleAwbTrack} className="cod-track-form">
                      <input
                        type="text"
                        placeholder="Enter your Airway Bill Number(AWB)"
                        value={awbInput}
                        onChange={(e) => setAwbInput(e.target.value)}
                        required
                      />
                      <button type="submit" className="cod-track-submit">
                        Track now
                      </button>
                    </form>
                  )}

                  {activeTrackTab === "home" && (
                    <form
                      onSubmit={handleOrderIdTrack}
                      className="cod-track-form"
                    >
                      <input
                        type="text"
                        placeholder="Order Id"
                        value={orderIdInput}
                        onChange={(e) => setOrderIdInput(e.target.value)}
                        required
                      />
                      <input
                        type="text"
                        placeholder="Phone No."
                        value={trackPhoneInput}
                        onChange={(e) => setTrackPhoneInput(e.target.value)}
                        required
                      />
                      <button type="submit" className="cod-track-submit">
                        Track Now
                      </button>
                    </form>
                  )}

                  {trackMessage && (
                    <p className="cod-notice">{trackMessage}</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Main Split Layout: Left Feature Content + Right Sticky Features Sidebar */}
        <section className="cod-content-shell">
          <div className="cod-inner cod-split-layout">
            <div className="cod-left-col">
              {/* Change Payment Mode Easily (3 Steps) */}
              <div className="cod-steps-block">
                <div className="cod-steps-head">
                  <div>
                    <h2>Change Payment Mode Easily</h2>
                    <p>
                      Convert COD delivery to Prepaid delivery in just 3 quick
                      steps:
                    </p>
                  </div>
                  <div className="cod-step-arrows">
                    <button
                      type="button"
                      aria-label="Previous step"
                      onClick={() =>
                        setStepIndex((prev) =>
                          prev === 0 ? PAYMENT_MODE_STEPS.length - 1 : prev - 1
                        )
                      }
                    >
                      ←
                    </button>
                    <button
                      type="button"
                      aria-label="Next step"
                      onClick={() =>
                        setStepIndex((prev) =>
                          prev === PAYMENT_MODE_STEPS.length - 1 ? 0 : prev + 1
                        )
                      }
                    >
                      →
                    </button>
                  </div>
                </div>

                <div className="cod-step-pills">
                  {PAYMENT_MODE_STEPS.map((st, idx) => (
                    <button
                      key={st.stepNumber}
                      type="button"
                      className={`cod-step-pill ${
                        stepIndex === idx ? "active" : ""
                      }`}
                      onClick={() => setStepIndex(idx)}
                    >
                      {st.stepNumber}
                    </button>
                  ))}
                </div>

                <div className="cod-step-panel">
                  <div className="cod-step-copy">
                    <h4>{currentStep.stepNumber}</h4>
                    <p>
                      {currentStep.descriptionLines.map((line, i) => (
                        <React.Fragment key={line}>
                          {line}
                          {i < currentStep.descriptionLines.length - 1 && (
                            <br />
                          )}
                        </React.Fragment>
                      ))}
                    </p>
                  </div>
                  <div className="cod-step-media">
                    <img
                      src={currentStep.image}
                      alt={currentStep.stepNumber}
                    />
                  </div>
                </div>
              </div>

              {/* Gradient CTA */}
              <div className="cod-gradient-cta">
                <h2>Don’t have an account?</h2>
                <a
                  href="https://app.shiprocket.in/newlogin"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cod-white-btn"
                >
                  Sign up for free
                </a>
              </div>

              {/* Why Offer Multiple Payment Modes? */}
              <div className="cod-cards-section">
                <h2>Why Offer Multiple Payment Modes?</h2>
                <div className="cod-cards-grid cod-cards-grid--2">
                  {MULTIPLE_MODES_CARDS.map((card) => (
                    <div key={card.title} className="cod-info-card">
                      <img
                        src={card.icon}
                        alt="icon"
                        width={card.width}
                        height={card.height}
                      />
                      <h3>{card.title}</h3>
                      <p>{card.description}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Instant COD Banner */}
              <div className="cod-instant-cta">
                <h2>
                  Cash on Delivery Gets <br />
                  Better with Instant COD
                </h2>
                <p>
                  Super accelerate your cash flow with 70% of your COD amount{" "}
                  <br />
                  remitted within 24 hours of order shipping.
                </p>
                <a
                  href="https://www.shiprocket.in/instant-cod/"
                  className="cod-white-btn"
                >
                  Know more
                </a>
              </div>

              {/* Benefits of Offering Cash on Delivery */}
              <div className="cod-cards-section">
                <h2>Benefits of Offering Cash on Delivery</h2>
                <div className="cod-cards-grid cod-cards-grid--3">
                  {COD_BENEFITS_CARDS.map((card) => (
                    <div key={card.title} className="cod-info-card">
                      <img
                        src={card.icon}
                        alt="icon"
                        width={card.width}
                        height={card.height}
                      />
                      <h3>{card.title}</h3>
                      <p>{card.description}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Frequently Asked Questions */}
              <div className="cod-faq-section">
                <h2>
                  Frequently Asked{" "}
                  <span className="cod-grad-text">Questions</span>
                </h2>
                <div className="cod-faq-list">
                  {FAQ_ITEMS.map((item) => (
                    <div key={item.id} id={item.id} className="cod-faq-item">
                      <strong>{item.question}</strong>
                      <p
                        dangerouslySetInnerHTML={{ __html: item.answerHtml }}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Sidebar Features Menu */}
            <aside className="cod-right-col" aria-label="All Shiprocket Features">
              <ul className="cod-side-menu">
                {SIDEBAR_FEATURES.map((item) => {
                  const isActive = item.href === activeSidebarHref;
                  return (
                    <li
                      key={item.label}
                      className={isActive ? "active" : undefined}
                    >
                      <a
                        href={item.href}
                        onClick={(e) => {
                          e.preventDefault();
                          setActiveSidebarHref(item.href);
                        }}
                      >
                        {item.label}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </aside>
          </div>
        </section>

        {/* Explore Our Blog */}
        <section className="cod-blog-section">
          <div className="cod-inner">
            <h2>
              <span className="cod-grad-text">Explore</span> our blog
            </h2>
            <div className="cod-blog-grid">
              {BLOG_POSTS.map((post) => (
                <article key={post.title} className="cod-blog-card">
                  <a href={post.url} className="cod-blog-thumb">
                    <img src={post.image} alt={post.title} />
                  </a>
                  <div className="cod-blog-body">
                    <div className="cod-blog-top">
                      <div className="cod-blog-cats">
                        {post.categories.map((cat) => (
                          <a key={cat.name} href={cat.url}>
                            {cat.name}
                          </a>
                        ))}
                      </div>
                      <span className="cod-blog-time">⏱ {post.readTime}</span>
                    </div>

                    <a href={post.url} className="cod-blog-title">
                      <h3>{post.title}</h3>
                    </a>

                    <a href={post.url} className="cod-blog-explore">
                      Explore Article →
                    </a>

                    <div className="cod-blog-author-row">
                      <div className="cod-author-info">
                        <a href={post.authorUrl}>
                          <img src={post.authorAvatar} alt={post.author} />
                        </a>
                        <div>
                          <p className="cod-author-name">{post.author}</p>
                          <p className="cod-author-role">
                            {post.authorRole}
                            <a href="/">Shiprocket</a>
                          </p>
                        </div>
                      </div>
                      <span className="cod-blog-date">📅 {post.date}</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Get Started for FREE CTA */}
        <section className="cod-bottom-cta">
          <div className="cod-inner">
            <div className="cod-bottom-cta__box">
              <h2>Get Started for FREE</h2>
              <p>
                No Fees. No Minimum Sign up Period. No Credit Card Required
              </p>
              <a
                href="https://app.shiprocket.in/newlogin"
                target="_blank"
                rel="noopener noreferrer"
                className="cod-white-btn"
              >
                Create an Account
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <SiteFooter />
    </div>
  );
};

export default CashOnDeliveryPage;
