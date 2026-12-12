import CompactFooter from "../components/Layout/CompactFooter";
import CompactHeader from "../components/Layout/CompactHeader";
import React, { useState, useEffect } from 'react';
import '../styles/Track.css';

interface SosProduct {
  title: string;
  description: string;
  href: string;
  icon?: string;
}

interface SosCategory {
  key: string;
  label: string;
  products: SosProduct[];
}

const SELL_ONLINE_CATEGORIES: SosCategory[] = [
  {
    key: 'shipping',
    label: 'Shipping',
    products: [
      {
        title: 'Domestic Shipping',
        description: '19,000+ pin codes nationwide',
        href: '/',
        icon: 'https://sr-website.shiprocket.in/wp-content/uploads/2023/07/h1.svg',
      },
      {
        title: 'Cargo',
        description: 'B2B & bulk shipping',
        href: '/products/cargo',
        icon: 'https://sr-website.shiprocket.in/wp-content/uploads/2024/11/h4.svg',
      },
      {
        title: 'Quick',
        description: 'Speedy local deliveries',
        href: '/products/quick',
        icon: 'https://sr-website.shiprocket.in/wp-content/uploads/2023/07/h6.svg',
      },
      {
        title: 'Fulfillment',
        description: 'Warehousing & packaging',
        href: '/products/fulfillment',
        icon: 'https://sr-website.shiprocket.in/wp-content/uploads/2024/11/h11.svg',
      },
    ],
  },
  {
    key: 'crossborder',
    label: 'Cross-border',
    products: [
      {
        title: 'ShipX',
        description: '220+ countries & territories',
        href: '/products/shiprocketx',
        icon: 'https://sr-website.shiprocket.in/wp-content/uploads/2024/11/ShipX.svg',
      },
      {
        title: 'CargoX',
        description: 'Cross-border bulk shipping',
        href: '/products/cargox',
        icon: 'https://sr-website.shiprocket.in/wp-content/uploads/2024/11/cargox.svg',
      },
      {
        title: 'LaunchX',
        description: 'Global trade enablement',
        href: 'https://www.shiprocket.in/x/launchx/',
        icon: 'https://shiprocket2stg.wpengine.com/wp-content/uploads/2024/11/launchx.svg',
      },
      {
        title: 'Duty Calculator',
        description: 'International duty estimator',
        href: 'https://xborder.shiprocket.in/',
        icon: 'https://sr-website.shiprocket.in/wp-content/uploads/2025/09/hsnC.svg',
      },
    ],
  },
  {
    key: 'growth',
    label: 'Growth & mktg',
    products: [
      {
        title: 'fastrr By Shiprocket',
        description: 'India first AI Native Pre-Order Suite',
        href: 'https://fastrrai.shiprocket.in/',
        icon: 'https://sr-website.shiprocket.in/wp-content/uploads/2026/07/favicon.png',
      },
      {
        title: 'Promise',
        description: 'EDD & trust badges',
        href: '/products/promise',
        icon: 'https://sr-website.shiprocket.in/wp-content/uploads/2024/05/promise-02-svg.svg',
      },
      {
        title: 'ONDC',
        description: 'Open network selling',
        href: 'https://sell.shiprocket.in/',
        icon: 'https://sr-website.shiprocket.in/wp-content/uploads/2024/11/SR-Quick-Icon.svg',
      },
    ],
  },
  {
    key: 'financial',
    label: 'Financial',
    products: [
      {
        title: 'Capital',
        description: 'Financial services support',
        href: '/products/capital',
        icon: 'https://sr-website.shiprocket.in/wp-content/uploads/2023/07/h3.svg',
      },
      {
        title: 'Credit Score',
        description: 'Free score check',
        href: 'https://capital-web.shiprocket.in/check-score/',
        icon: 'https://sr-website.shiprocket.in/wp-content/uploads/2024/11/CREDIT-SCORE-1.svg',
      },
    ],
  },
  {
    key: 'ai',
    label: 'AI enabled',
    products: [
      {
        title: 'Sense',
        description: 'Data intelligence APIs',
        href: '/products/sense',
        icon: 'https://sr-website.shiprocket.in/wp-content/uploads/2024/11/sense-.svg',
      },
      {
        title: 'Voice AI',
        description: 'Voice-enabled experiences',
        href: '/products/voice',
        icon: 'https://sr-website.shiprocket.in/wp-content/uploads/2025/11/ai-voice-icon.svg',
      },
      {
        title: 'Trends',
        description: 'Consumer behaviour analytics',
        href: '/products/trends',
        icon: 'https://sr-website.shiprocket.in/wp-content/uploads/2024/11/SR-Trends-Icon.svg',
      },
    ],
  },
  {
    key: 'vas',
    label: 'Value added',
    products: [
      {
        title: 'Delivery Boost',
        description: 'Better delivery performance',
        href: '/products/delivery-boost',
      },
      {
        title: 'Dark Stores',
        description: 'Quick-commerce micro-fulfillment',
        href: '/products/darkstore',
      },
      {
        title: 'Delight Tracking',
        description: 'Branded tracking page',
        href: '/products/delight-tracking',
      },
      {
        title: 'Instant COD',
        description: 'Faster COD payouts',
        href: 'https://www.shiprocket.in/instant-cod/',
      },
    ],
  },
];

const ORDER_STATUS_TIMELINE = [
  {
    title: 'Order Received',
    description: 'Your order has been received by your courier partner',
    icon: 'https://sr-website.shiprocket.in/wp-content/uploads/2025/06/upload-do.svg',
  },
  {
    title: 'Order Picked',
    description: 'Your order has been picked up by your courier partner',
    icon: 'https://sr-website.shiprocket.in/wp-content/uploads/2023/07/t2.svg',
  },
  {
    title: 'Order In Transit',
    description: 'Your order is on it’s way to your customer’s address',
    icon: 'https://sr-website.shiprocket.in/wp-content/uploads/2023/07/t3.svg',
  },
  {
    title: 'Out For Delivery',
    description: 'The courier executive is on its way to deliver the order at your customer’s doorstep',
    icon: 'https://sr-website.shiprocket.in/wp-content/uploads/2023/07/t4.svg',
  },
  {
    title: 'Reached Destination',
    description: 'Your order has reached your customer’s city',
    icon: 'https://sr-website.shiprocket.in/wp-content/uploads/2025/06/multi-order-delivery.svg',
  },
];

const COURIER_LOGOS = [
  'https://sr-website.shiprocket.in/wp-content/uploads/2023/04/logos-1.png',
  'https://sr-website.shiprocket.in/wp-content/uploads/2023/04/logos-2.svg',
  'https://sr-website.shiprocket.in/wp-content/uploads/2023/04/logos-4.png',
  'https://sr-website.shiprocket.in/wp-content/uploads/2023/04/logos-5.png',
  'https://sr-website.shiprocket.in/wp-content/uploads/2023/04/logos-7.png',
  'https://sr-website.shiprocket.in/wp-content/uploads/2023/04/logos-8.png',
];

const BLOG_ARTICLES = [
  {
    title: 'What is a Channel Strategy? A Complete Beginner’s Guide',
    category: 'Shiprocket',
    categoryHref: 'https://www.shiprocket.in/blog/category/shiprocket/',
    readTime: '8 min read',
    author: 'Abhijeet',
    role: '@ Shiprocket',
    date: 'December 9, 2026',
    image:
      'https://sr-website.shiprocket.in/wp-content/uploads/2026/12/What-is-a-Channel-Strategy-1-768x402.webp',
    href: 'https://www.shiprocket.in/blog/what-is-a-channel-strategy-a-complete-beginners-guide/',
  },
  {
    title: 'DTG Printing Explained: Process, Benefits and Common Uses',
    category: 'Shiprocket',
    categoryHref: 'https://www.shiprocket.in/blog/category/shiprocket/',
    readTime: '8 min read',
    author: 'Sahil Bajaj',
    role: 'Senior Specialist @ Shiprocket',
    avatar: 'https://sr-website.shiprocket.in/wp-content/uploads/2023/09/saahil-150x150.png',
    date: 'December 9, 2026',
    image:
      'https://sr-website.shiprocket.in/wp-content/uploads/2026/12/DTG-Printing-Explained-768x402.webp',
    href: 'https://www.shiprocket.in/blog/dtg-printing-explained-process-benefits-and-common-uses/',
  },
  {
    title: 'Automated Loyalty Programme: Proven Strategies to Retain Customers and Grow Sales',
    category: 'Shiprocket Quick',
    categoryHref: 'https://www.shiprocket.in/blog/category/shiprocket-quick/',
    readTime: '9 min read',
    author: 'Sanjay Kumar Negi',
    role: 'Assoc Dir @ Shiprocket',
    avatar: 'https://sr-website.shiprocket.in/wp-content/uploads/2022/12/Sanjay-Negi.jpeg',
    date: 'December 9, 2026',
    image:
      'https://sr-website.shiprocket.in/wp-content/uploads/2026/12/Loyalty-programme-768x402.webp',
    href: 'https://www.shiprocket.in/blog/automated-loyalty-programme/',
  },
];

const FAQ_ITEMS = [
  {
    question: 'How can I know the status of my orders?',
    answer: 'Just enter your AWB number or order ID to track your packages.',
  },
  {
    question: 'Where can I find the AWB or order ID?',
    answer:
      'We sent your AWB tracking number to you via email and SMS upon order confirmation. You can find it there.',
  },
  {
    question: 'Whom shall I contact if I have concerns?',
    answer: 'Please get in touch with the seller you bought from.',
  },
  {
    question: 'Can I track international orders shipped through Shiprocket?',
    answer:
      'Yes. Shiprocket ships to 220+ countries through ShipX, so cross-border orders can be tracked the same way as domestic ones, right from this page.',
  },
  {
    question: "Why hasn't my tracking status updated?",
    answer:
      "Courier partners typically update tracking status once a shipment is scanned at their facility, so it can take a few hours to reflect the latest movement. If it's been longer than a day, contact the seller you bought from.",
  },
  {
    question: 'Still have questions about your order?',
    answerPrefix: 'Visit the ',
    linkText: 'Shiprocket FAQ page',
    linkHref: 'https://www.shiprocket.in/faq/',
    answerSuffix: ' for more help on shipping, payments, returns, and more.',
  },
];

export const ShiprocketTrackingPage: React.FC = () => {

  // Tracking widget tabs: 'awb' | 'order' | 'mobile'
  const [activeTrackTab, setActiveTrackTab] = useState<'awb' | 'order' | 'mobile'>('awb');
  const [awbNumber, setAwbNumber] = useState('');
  const [awbError, setAwbError] = useState('');
  const [awbLoading, setAwbLoading] = useState(false);

  // Order ID + OTP verification flow
  const [orderId, setOrderId] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [orderOtpStep, setOrderOtpStep] = useState<'idle' | 'otp_sent'>('idle');
  const [orderOtp, setOrderOtp] = useState('');
  const [orderError, setOrderError] = useState('');
  const [orderLoading, setOrderLoading] = useState(false);
  const [resendTimer, setResendTimer] = useState(0);

  // Sell online category tabs
  const [activeSosTab, setActiveSosTab] = useState('shipping');

  // FAQ accordion
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  useEffect(() => {
    if (resendTimer <= 0) return;
    const id = setInterval(() => {
      setResendTimer((t) => (t > 0 ? t - 1 : 0));
    }, 1000);
    return () => clearInterval(id);
  }, [resendTimer]);

  const handleAwbSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAwbError('');
    const trimmed = awbNumber.trim();
    if (!trimmed) {
      setAwbError('Please enter your Airway Bill Number (AWB)');
      return;
    }
    setAwbLoading(true);
    try {
      const url = `https://apiv2.shiprocket.in/tracking-form-check?track_type=awb&track_id=${encodeURIComponent(
        trimmed
      )}`;
      const res = await fetch(url);
      const data = await res.json();
      if (res.ok && data?.url) {
        window.open(data.url, '_blank', 'noopener,noreferrer');
      } else {
        setAwbError(data?.message || 'Unable to find shipment for this AWB.');
      }
    } catch {
      window.open(
        `https://shiprocket.co/tracking/${encodeURIComponent(trimmed)}`,
        '_blank',
        'noopener,noreferrer'
      );
    } finally {
      setAwbLoading(false);
    }
  };

  const handleOrderSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setOrderError('');

    if (orderOtpStep === 'idle') {
      if (!orderId.trim()) {
        setOrderError('Enter Order ID');
        return;
      }
      if (phoneNumber.length < 7) {
        setOrderError('Enter a valid 7–15 digit phone number');
        return;
      }
      setOrderLoading(true);
      setTimeout(() => {
        setOrderLoading(false);
        setOrderOtpStep('otp_sent');
        setResendTimer(30);
      }, 450);
      return;
    }

    if (orderOtp.trim().length < 4) {
      setOrderError('Please enter the OTP sent to your phone');
      return;
    }

    setOrderLoading(true);
    setTimeout(() => {
      setOrderLoading(false);
      window.open(
        `https://shiprocket.co/tracking/order/${encodeURIComponent(orderId.trim())}`,
        '_blank',
        'noopener,noreferrer'
      );
      setOrderOtpStep('idle');
      setOrderOtp('');
    }, 450);
  };

  const activeCategory =
    SELL_ONLINE_CATEGORIES.find((c) => c.key === activeSosTab) || SELL_ONLINE_CATEGORIES[0];

  return (
    <div id="page" className="srt-site">
      {/* MAIN GLOBAL HEADER */}
      <CompactHeader />

      {/* TRACKING HERO & FORM CARD */}
      <section className="srt-hero-section">
        <div className="srt-container">
          <div className="srt-track-hero">
            <h1 className="srt-hero-title srt-fluid-h1">
              Track your <span className="srt-blue-orange-gradient">orders easily</span>
            </h1>
            <p className="srt-hero-sub srt-fluid-body-lg">
              Just enter your Mobile Number, AWB tracking number or Order ID &amp; it’s done.
            </p>

            <div className="srt-form-card">
              <div className="srt-tabs-bar">
                <button
                  type="button"
                  className={`srt-tab-btn srt-fluid-sm-bold ${
                    activeTrackTab === 'awb' ? 'is-active' : ''
                  }`}
                  onClick={() => setActiveTrackTab('awb')}
                >
                  AWB
                </button>
                <button
                  type="button"
                  className={`srt-tab-btn srt-fluid-sm-bold ${
                    activeTrackTab === 'order' ? 'is-active' : ''
                  }`}
                  onClick={() => setActiveTrackTab('order')}
                >
                  Order Id
                </button>
                <button
                  type="button"
                  className={`srt-tab-btn srt-fluid-sm-bold ${
                    activeTrackTab === 'mobile' ? 'is-active' : ''
                  }`}
                  onClick={() => setActiveTrackTab('mobile')}
                >
                  Mobile Number
                </button>
              </div>

              {/* TAB 1: AWB */}
              {activeTrackTab === 'awb' && (
                <form className="srt-awb-form" onSubmit={handleAwbSubmit}>
                  <input
                    type="text"
                    value={awbNumber}
                    onChange={(e) => setAwbNumber(e.target.value)}
                    placeholder="Enter your Airway Bill Number(AWB)"
                    required
                    className="srt-input srt-fluid-input"
                  />
                  <button
                    type="submit"
                    disabled={awbLoading}
                    className="srt-submit-btn srt-awb-btn srt-fluid-btn"
                  >
                    {awbLoading ? 'Tracking...' : 'Track now'}
                  </button>
                </form>
              )}
              {activeTrackTab === 'awb' && awbError && (
                <p className="srt-error-msg srt-fluid-xs">{awbError}</p>
              )}

              {/* TAB 2: ORDER ID + OTP */}
              {activeTrackTab === 'order' && (
                <form className="srt-order-form" onSubmit={handleOrderSubmit}>
                  {orderOtpStep === 'otp_sent' && (
                    <div className="srt-steps-row srt-fluid-xs">
                      <div className="srt-step is-done">
                        <span>✓</span> Details
                      </div>
                      <div className="srt-step-line" />
                      <div className="srt-step is-active">
                        <span>2</span> Verify OTP
                      </div>
                    </div>
                  )}

                  <div className="srt-order-inputs-grid">
                    <input
                      type="text"
                      value={orderId}
                      disabled={orderOtpStep === 'otp_sent'}
                      onChange={(e) => setOrderId(e.target.value)}
                      placeholder="Order Id"
                      required
                      className="srt-input srt-fluid-input"
                    />
                    <input
                      type="tel"
                      value={phoneNumber}
                      disabled={orderOtpStep === 'otp_sent'}
                      onChange={(e) =>
                        setPhoneNumber(e.target.value.replace(/\D/g, '').slice(0, 15))
                      }
                      placeholder="Phone No."
                      required
                      maxLength={15}
                      className="srt-input srt-fluid-input"
                    />
                  </div>

                  {orderOtpStep === 'otp_sent' && (
                    <div className="srt-otp-area">
                      <input
                        type="text"
                        value={orderOtp}
                        onChange={(e) =>
                          setOrderOtp(e.target.value.replace(/\D/g, '').slice(0, 6))
                        }
                        placeholder="Enter OTP"
                        maxLength={6}
                        className="srt-input srt-fluid-input"
                      />
                      <div className="srt-otp-actions-row srt-fluid-xs">
                        <button
                          type="button"
                          className="srt-text-link"
                          onClick={() => {
                            setOrderOtpStep('idle');
                            setOrderOtp('');
                          }}
                        >
                          Edit details
                        </button>
                        {resendTimer > 0 ? (
                          <span className="srt-muted">Resend OTP in {resendTimer}s</span>
                        ) : (
                          <button
                            type="button"
                            className="srt-text-link"
                            onClick={() => setResendTimer(30)}
                          >
                            Resend OTP
                          </button>
                        )}
                      </div>
                    </div>
                  )}

                  {orderError && <p className="srt-error-msg srt-fluid-xs">{orderError}</p>}

                  <button
                    type="submit"
                    disabled={orderLoading}
                    className="srt-submit-btn srt-fluid-btn"
                  >
                    {orderLoading
                      ? 'Please wait...'
                      : orderOtpStep === 'otp_sent'
                      ? 'Verify OTP'
                      : 'Track Now'}
                  </button>
                </form>
              )}

              {/* TAB 3: MOBILE NUMBER */}
              {activeTrackTab === 'mobile' && (
                <div className="srt-mobile-tab">
                  <p className="srt-mobile-note srt-fluid-sm">
                    You will be redirected to myShiprocket to track all your orders.
                  </p>
                  <a
                    href="https://my.shiprocket.in/t.html?&utm_source=SRTrackOrder&utm_medium=Web&utm_campaign=shipmentTracking"
                    target="_blank"
                    rel="noreferrer"
                    className="srt-submit-btn srt-fluid-btn"
                  >
                    Track Now
                  </a>
                </div>
              )}

              <div className="srt-form-footer">
                <h3 className="srt-form-footer-title srt-fluid-sm-bold">
                  Can’t Find Your Order Details?
                </h3>
                <p className="srt-form-footer-desc srt-fluid-xs">
                  We sent your AWB tracking number to you via Email &amp; SMS upon order
                  confirmation.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SELL ONLINE & ORDER STATUS TIMELINE TWO-CARD SECTION */}
      <section className="srt-sos-section">
        <div className="srt-container">
          <div className="srt-sos-two-col">
            {/* LEFT CARD: SELL ONLINE TOO? */}
            <div className="srt-sos-card">
              <h2 className="srt-sos-title srt-fluid-h3">Sell online too?</h2>
              <p className="srt-sos-sub srt-fluid-sm">
                From domestic shipping to global expansion, see what else Shiprocket can do for your
                business. Click a tab to browse each category.
              </p>

              <div className="srt-sos-tabs">
                {SELL_ONLINE_CATEGORIES.map((cat) => (
                  <button
                    key={cat.key}
                    type="button"
                    onClick={() => setActiveSosTab(cat.key)}
                    className={`srt-sos-tab-btn srt-fluid-xs ${
                      activeSosTab === cat.key ? 'is-active' : ''
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>

              <div className="srt-sos-products-grid">
                {activeCategory.products.map((prod) => (
                  <div key={prod.title} className="srt-sos-prod-card">
                    {prod.icon && (
                      <span className="srt-sos-badge">
                        <img src={prod.icon} alt={prod.title} />
                      </span>
                    )}
                    <h4 className="srt-sos-prod-title srt-fluid-sm-bold">{prod.title}</h4>
                    <p className="srt-sos-prod-desc srt-fluid-xs">{prod.description}</p>
                    <a href={prod.href} className="srt-sos-explore srt-fluid-xs">
                      Explore →
                    </a>
                  </div>
                ))}
              </div>
            </div>

            {/* RIGHT CARD: WHAT'S YOUR ORDER STATUS? */}
            <div className="srt-sos-card">
              <h2 className="srt-sos-title srt-fluid-h3">
                What’s your order <span className="srt-blue-orange-gradient">status?</span>
              </h2>

              <ul className="srt-timeline">
                {ORDER_STATUS_TIMELINE.map((step) => (
                  <li key={step.title} className="srt-timeline-item">
                    <span className="srt-tl-icon">
                      <img src={step.icon} alt="" />
                      <span className="srt-tl-check">✓</span>
                    </span>
                    <div className="srt-tl-body">
                      <h4 className="srt-tl-title srt-fluid-sm-bold">{step.title}</h4>
                      <p className="srt-tl-desc srt-fluid-sm">{step.description}</p>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="srt-sos-promo">
                <h4 className="srt-promo-title srt-fluid-sm-bold">
                  Like this tracking experience?
                </h4>
                <p className="srt-promo-desc srt-fluid-sm">
                  Give your customers a branded, real-time tracking page with Shiprocket Delight.
                </p>
                <a href="/delight-tracking/" className="srt-delight-btn srt-fluid-sm-bold">
                  Explore Delight
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHY DELIVERY TRACKING ON-THE-GO GRADIENT PROMO */}
      <section className="srt-section srt-wdt-section">
        <div className="srt-container">
          <div className="srt-wdt-card">
            <h2 className="srt-wdt-title srt-fluid-h2">Why delivery tracking on-the-go</h2>
            <p className="srt-wdt-sub srt-fluid-body">
              Power every shipment, yours or your customers&apos;, on the same trusted courier
              network built for sellers who ship at scale.
            </p>

            <div className="srt-wdt-stats">
              <div className="srt-wdt-stat">
                <div className="srt-wdt-num srt-fluid-stat">42+</div>
                <div className="srt-wdt-label srt-fluid-sm">Courier partners</div>
              </div>
              <div className="srt-wdt-stat">
                <div className="srt-wdt-num srt-fluid-stat">19,000+</div>
                <div className="srt-wdt-label srt-fluid-sm">Pin codes served</div>
              </div>
              <div className="srt-wdt-stat">
                <div className="srt-wdt-num srt-fluid-stat">220+</div>
                <div className="srt-wdt-label srt-fluid-sm">Countries reached</div>
              </div>
            </div>

            <div className="srt-wdt-logos">
              {COURIER_LOGOS.map((logo) => (
                <span key={logo} className="srt-wdt-logo">
                  <img src={logo} alt="Courier partner" />
                </span>
              ))}
            </div>

            <a
              className="srt-white-btn srt-fluid-btn"
              href="https://app.shiprocket.in/newlogin"
              target="_blank"
              rel="noopener noreferrer"
            >
              Start shipping
            </a>
          </div>
        </div>
      </section>

      {/* OPTIMIZE YOUR ORDER TRACKING EXPERIENCE VIDEO SECTION */}
      <section className="srt-section srt-video-section">
        <div className="srt-container">
          <div className="srt-two-col">
            <div className="srt-video-content">
              <h2 className="srt-section-title srt-fluid-h2">
                Optimize your order{' '}
                <span className="srt-blue-orange-gradient">tracking experience</span>
              </h2>
              <p className="srt-body-bold srt-fluid-body">
                <strong>
                  Always stay informed about your shipments, regardless of your courier partner
                </strong>
              </p>
              <ul className="srt-tick-list srt-fluid-body">
                <li>
                  Track orders shipped with 42 <a href="/partners/carrier-integrations">courier partners</a>{' '}
                  in one place
                </li>
                <li>Get real-time updates as and when your order status changes</li>
              </ul>

              <a
                href="https://app.shiprocket.in/newlogin"
                target="_blank"
                rel="noreferrer"
                className="srt-primary-btn srt-fluid-btn"
              >
                Begin now
              </a>
            </div>

            <div className="srt-video-embed">
              <iframe
                src="https://www.youtube.com/embed/DUm9T__NvzY?si=AbxVMLzGwo1uTxkV"
                title="Optimize your order tracking experience"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </section>

      {/* BLOG SECTION */}
      <section className="srt-section srt-blog-section" role="region">
        <div className="srt-container">
          <h2 className="srt-section-title srt-fluid-h2 srt-mb-40">
            Learn everything about{' '}
            <span className="srt-blue-orange-gradient">order tracking</span>
          </h2>

          <div className="srt-blog-grid">
            {BLOG_ARTICLES.map((post) => (
              <article key={post.title} className="srt-blog-card">
                <a href={post.href} className="srt-blog-thumb">
                  <img src={post.image} alt={post.title} />
                </a>
                <div className="srt-blog-body">
                  <div className="srt-blog-meta srt-fluid-xs">
                    <a href={post.categoryHref} className="srt-blog-cat">
                      {post.category}
                    </a>
                    <span>🕒 {post.readTime}</span>
                  </div>
                  <a href={post.href} className="srt-blog-title-link">
                    <h3 className="srt-blog-title srt-fluid-h4">{post.title}</h3>
                  </a>
                  <a href={post.href} className="srt-explore-link srt-fluid-sm-bold">
                    <span>Explore Article</span>
                    <img
                      src="https://sr-website-01.shiprocket.in/sr-website/purpelArrow-TnPjFJ.svg"
                      alt=""
                    />
                  </a>
                  <div className="srt-author-row">
                    <div className="srt-author-info">
                      {post.avatar && (
                        <img src={post.avatar} alt={post.author} className="srt-author-avatar" />
                      )}
                      <div>
                        <p className="srt-author-name srx-fluid-xs">{post.author}</p>
                        <p className="srt-author-role srt-fluid-xs">{post.role}</p>
                      </div>
                    </div>
                    <span className="srt-post-date srt-fluid-xs">{post.date}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FREQUENTLY ASKED QUESTIONS */}
      <section className="srt-section srt-faq-section">
        <div className="srt-container">
          <h2 className="srt-section-title srt-fluid-h2 srt-mb-36">
            Frequently <span className="srt-blue-orange-gradient">asked questions</span>
          </h2>

          <div className="srt-faq-list">
            {FAQ_ITEMS.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div key={faq.question} className={`srt-faq-item ${isOpen ? 'is-open' : ''}`}>
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="srt-faq-question srt-fluid-sm-bold"
                    aria-expanded={isOpen}
                  >
                    <strong>{faq.question}</strong>
                    <span className="srt-faq-icon">{isOpen ? '−' : '+'}</span>
                  </button>
                  {isOpen && (
                    <p className="srt-faq-answer srt-fluid-sm">
                      {faq.answer ? (
                        faq.answer
                      ) : (
                        <>
                          {faq.answerPrefix}
                          <a href={faq.linkHref} target="_blank" rel="noopener noreferrer">
                            {faq.linkText}
                          </a>
                          {faq.answerSuffix}
                        </>
                      )}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FULL 5-COLUMN FOOTER */}
      <CompactFooter />
    </div>
  );
};

export default ShiprocketTrackingPage;
