import CompactFooter from "../../components/Layout/CompactFooter";
import React, { useState } from 'react';
import './Connect.css';

interface SubNavLink {
  label: string;
  href: string;
}

interface ConnectSubNavItem {
  label: string;
  href: string;
  children?: SubNavLink[];
}

interface MarqueeSlide {
  src: string;
  alt: string;
}

interface DestinationFeature {
  title: string;
  description: string;
  iconType: 'pickup' | 'customs' | 'tracking';
}

interface StepItem {
  number: number;
  title: string;
  description: string;
  badgeColor: string;
  shadowColor: string;
}

interface FaqItem {
  question: string;
  answer: string;
}

const CONNECT_SUB_NAV: ConnectSubNavItem[] = [
  { label: 'Overview', href: '/products/shiprocketx' },
  { label: 'Channel Integrations', href: '/shiprocketx/channel-integrations' },
  {
    label: 'Resources',
    href: '#',
    children: [
      { label: 'Blog', href: '/shiprocketx/blog' },
      { label: 'Prohibited Goods', href: '/shiprocketx/prohibited-items' },
      {
        label: 'Integrating Marketplace & eCommerce Store',
        href: '/shiprocketx/integration-guide',
      },
      { label: 'Getting Started', href: '/shiprocketx/getting-started' },
      { label: 'Book and Process Shipments', href: '/x/guides/how-to-book-and-process-shipments/' },
      { label: 'Terms & Conditions', href: '/shiprocketx/terms' },
    ],
  },
  {
    label: 'Top Location',
    href: '#',
    children: [
      { label: 'India To UK', href: '/shiprocketx/india-to-uk' },
      { label: 'India To USA', href: 'https://www.shiprocket.in/shipping-from-india-to-usa/' },
      { label: 'India To Australia', href: 'https://www.shiprocket.in/shipping-from-india-to-australia/' },
      { label: 'India To Canada', href: '/shiprocketx/india-to-canada' },
      { label: 'India To Germany', href: 'https://www.shiprocket.in/shipping-from-india-to-germany/' },
      { label: 'India To UAE', href: 'https://www.shiprocket.in/shipping-from-india-to-uae/' },
      { label: 'India To Russia', href: '/shiprocketx/india-to-russia' },
      { label: 'India To Singapore', href: 'https://www.shiprocket.in/shipping-from-india-to-singapore/' },
      { label: 'India To New Zealand', href: 'https://www.shiprocket.in/shipping-from-india-to-new-zealand/' },
    ],
  },
  { label: 'Shipping Rate Calculator', href: '/x/shipping-rate-calculator/' },
  { label: 'Try for free', href: '/products/shiprocketx' },
];

const MARQUEE_SLIDES: MarqueeSlide[] = [
  {
    src: 'https://sr-website-01.shiprocket.in/sr-website/sc-shot-deliver-anywhere-El0Ofq.png',
    alt: 'Deliver anywhere, door-to-door',
  },
  {
    src: 'https://sr-website-01.shiprocket.in/sr-website/sc-shot-book-minutes-saYxzS.png',
    alt: 'Book your international delivery in minutes',
  },
  {
    src: 'https://sr-website-01.shiprocket.in/sr-website/sc-shot-rates-hG3El9.png',
    alt: 'See rates upfront, no hidden charges',
  },
  {
    src: 'https://sr-website-01.shiprocket.in/sr-website/sc-shot-tracking-ZRGhjE.png',
    alt: 'Track every mile',
  },
  {
    src: 'https://sr-website-01.shiprocket.in/sr-website/sc-shot-countries-imggGy.png',
    alt: 'Ship to 200+ countries',
  },
  {
    src: 'https://sr-website-01.shiprocket.in/sr-website/sc-shot-doorstep-u56XBW.png',
    alt: 'Doorstep pickup',
  },
];

const COUNTRY_CHIPS = [
  '🇺🇸 United States',
  '🇬🇧 United Kingdom',
  '🇦🇪 UAE',
  '🇦🇺 Australia',
  '🇸🇬 Singapore',
  '🇪🇺 Europe',
  '🇨🇦 Canada',
];

const DESTINATION_FEATURES: DestinationFeature[] = [
  {
    title: 'Doorstep pickup',
    description: 'We collect your shipment from your home, at a time that suits you.',
    iconType: 'pickup',
  },
  {
    title: 'Simple customs',
    description: 'Complete KYC and documentation without the usual complexity.',
    iconType: 'customs',
  },
  {
    title: 'Track every step',
    description: 'Real-time tracking from pickup to delivery, so you always stay informed.',
    iconType: 'tracking',
  },
];

const HOW_IT_WORKS_STEPS: StepItem[] = [
  {
    number: 1,
    title: 'Enter shipment & recipient details',
    description: "Tell us what you're sending, where it's going, and who it's for.",
    badgeColor: '#1E2FA8',
    shadowColor: 'rgba(30,47,168,.35)',
  },
  {
    number: 2,
    title: 'Verify with PAN & Aadhaar',
    description: 'No business paperwork, no GST, no company registration.',
    badgeColor: '#6a3fd4',
    shadowColor: 'rgba(106,63,212,.35)',
  },
  {
    number: 3,
    title: 'Automatic doorstep pickup scheduled',
    description: 'A courier collects the package from your home.',
    badgeColor: '#7C5CFF',
    shadowColor: 'rgba(124,92,255,.35)',
  },
  {
    number: 4,
    title: 'Track your parcel live',
    description: 'From pickup, through customs, to final delivery.',
    badgeColor: '#3f7fe6',
    shadowColor: 'rgba(63,127,230,.35)',
  },
  {
    number: 5,
    title: 'Delivered abroad',
    description: 'Complete pricing transparency, no surprise fees.',
    badgeColor: '#22c55e',
    shadowColor: 'rgba(34,197,94,.35)',
  },
];

const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'What is Shiprocket Connect?',
    answer:
      'Shiprocket Connect is a dedicated international shipping application designed to simplify the process of sending personal parcels from India to over 200 countries worldwide. The platform allows users to manage the entire shipping lifecycle, including booking, doorstep pickup, and tracking, from a single interface.',
  },
  {
    question: 'What types of items can I ship internationally?',
    answer:
      'You can ship a wide variety of permitted items, including personal belongings, gifts, student essentials, documents, clothing, and excess luggage. However, it is highly recommended to review the specific import regulations and restricted items lists of the destination country prior to booking to ensure compliance.',
  },
  {
    question: 'Does Shiprocket Connect offer doorstep pickup?',
    answer:
      'Yes, Shiprocket Connect provides convenient doorstep pickup services. Users can input their shipment details into the app, complete the necessary verification, and schedule a courier pickup from their preferred location, eliminating the need to visit a shipping center.',
  },
  {
    question: 'What documentation is required to send a parcel?',
    answer:
      'For individual shipments, the application offers a streamlined digital verification process using your PAN and Aadhaar. To facilitate smooth customs clearance and prevent delays, users must provide highly accurate descriptions and exact declared values for all contents within the shipment.',
  },
  {
    question: 'How are international shipping costs calculated?',
    answer:
      'Shipping rates are not fixed; they vary based on the destination country, as well as the actual weight and dimensions of the parcel. Shiprocket Connect utilizes a transparent pricing model, allowing you to view the complete, upfront shipping cost within the app before confirming your shipment.',
  },
  {
    question: 'Can I track my international parcel?',
    answer:
      "Yes, the platform includes comprehensive, live shipment tracking. Users can monitor their parcel's status in real-time, receiving updates at every stage of the logistics journey from initial pickup to final delivery.",
  },
];

export const ShiprocketConnectPage: React.FC = () => {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const loopedSlides = [...MARQUEE_SLIDES, ...MARQUEE_SLIDES];

  return (
    <div id="page" className="scc-site">
      {/* CONNECT SUB-HEADER */}
      <header className="scc-sub-header" role="navigation">
        <div className="scc-container">
          <div className="scc-header-row">
            <a href="/products/connect" className="scc-logo">
              <img
                src="https://sr-website.shiprocket.in/wp-content/uploads/2026/08/srConnect-1-scaled.png"
                alt="Shiprocket Connect"
              />
            </a>

            <nav className="scc-nav" aria-label="Connect Navigation">
              <ul className="scc-nav-list">
                {CONNECT_SUB_NAV.map((item) => {
                  const hasChildren = Boolean(item.children?.length);
                  const isOpen = openDropdown === item.label;
                  const isTryFree = item.label === 'Try for free';
                  return (
                    <li
                      key={item.label}
                      className="scc-nav-item"
                      onMouseEnter={() => hasChildren && setOpenDropdown(item.label)}
                      onMouseLeave={() => hasChildren && setOpenDropdown(null)}
                    >
                      {hasChildren ? (
                        <>
                          <button
                            type="button"
                            className="scc-nav-trigger scc-fluid-nav"
                            onClick={() => setOpenDropdown(isOpen ? null : item.label)}
                            aria-expanded={isOpen}
                          >
                            <span>{item.label}</span>
                            <span>▾</span>
                          </button>
                          {isOpen && (
                            <ul className="scc-dropdown-menu">
                              {item.children?.map((child) => (
                                <li key={child.label}>
                                  <a href={child.href} className="scc-fluid-xs">
                                    {child.label}
                                  </a>
                                </li>
                              ))}
                            </ul>
                          )}
                        </>
                      ) : (
                        <a
                          href={item.href}
                          className={`scc-nav-link scc-fluid-nav ${
                            isTryFree ? 'is-cta' : ''
                          }`}
                        >
                          {item.label}
                        </a>
                      )}
                    </li>
                  );
                })}
              </ul>
            </nav>
          </div>
        </div>
      </header>

      <div className="sc-connect" data-sc-ready="1">
        <div className="sx-shell">
          {/* HERO */}
          <section id="home" className="sc-hero">
            <div className="container">
              <div className="row">
                <div className="col-12">
                  <div className="sc-hero-copy">
                    <h1 className="scc-fluid-h1">
                      Send a little piece of <span className="em">home</span>, anywhere in the world.
                    </h1>
                    <p className="sub scc-fluid-body-lg">
                      Ship gifts, documents and personal belongings from India to 200+ countries
                      with doorstep pickup, simple KYC and live tracking.
                    </p>
                    <div className="sc-store-row">
                      <a
                        className="sc-store"
                        href="https://apps.apple.com/in/app/shiprocket-connect/id6790683744"
                      >
                        <svg
                          width="18"
                          height="22"
                          viewBox="0 0 384 512"
                          fill="#0d1454"
                          aria-hidden="true"
                        >
                          <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.3-41.7-84.7-44.6-35.2-2.8-73.4 20.5-92.8 20.5-20.4 0-52.2-19.6-85.7-19.1-38.7.6-74.6 22.5-94.2 57.2-40.5 70.2-10.4 174.8 28.7 232.1 19.3 28.1 42.4 59.6 72.6 58.5 29.3-1.1 40.4-19 76-19 35.6 0 45.7 19 76.4 18.5 30.5-.5 51.3-29.2 70.6-57.3 22.2-32.5 31.4-64.1 31.8-65.7-.7-.3-61.1-23.4-61.7-92.7zM227.6 91.2c15.9-19.2 26.6-45.8 23.7-72.4-22.9 1.3-51.1 15.7-67.6 34.8-14.8 17-27.8 44.2-24.3 70.2 25.5 2 51.5-13 68.2-32.6z" />
                        </svg>
                        <span>
                          <span className="sc-store-name">App Store</span>
                        </span>
                      </a>
                      <a
                        className="sc-store"
                        href="https://play.google.com/store/apps/details?id=com.shiprocket.connectsrx"
                      >
                        <svg
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="#0d1454"
                          strokeWidth="1.6"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="M4 3l16 9-16 9V3z" />
                        </svg>
                        <span>
                          <span className="sc-store-name">Google Play</span>
                        </span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="sc-hero-media">
              <img
                src="https://sr-website-01.shiprocket.in/sr-website/sc-hero-shipment-card-v2-z7o7d9.png"
                alt="Packing a Shiprocket Connect shipment, with live tracking"
              />
            </div>
          </section>

          {/* AT A GLANCE MARQUEE */}
          <div className="sc-marquee">
            <div className="container sc-head sc-marquee-head">
              <div className="eyebrow">At a glance</div>
              <h2 className="scc-fluid-h2">From booking to your recipient&apos;s door</h2>
            </div>
            <div className="sc-marquee-track">
              {loopedSlides.map((slide, i) => (
                <img key={`${slide.src}-${i}`} src={slide.src} alt={slide.alt} />
              ))}
            </div>
          </div>

          {/* WHERE YOU CAN SHIP */}
          <section id="where-you-can-ship" className="sc-sec sc-where">
            <div className="container">
              <div className="row">
                <div className="col-12">
                  <div className="sc-where-grid">
                    <div>
                      <h2 className="sc-where-title scc-fluid-display">
                        Your parcel, <span>wherever</span>
                        <br />
                        in the world
                      </h2>
                      <p className="p-lead scc-fluid-body-lg">
                        From gifts and documents to excess baggage and personal belongings, ship from
                        India to 200+ countries with doorstep pickup and delivery.
                      </p>
                      <div className="sc-stat">
                        <div className="sc-stat-icon">
                          <img
                            src="https://sr-website-01.shiprocket.in/sr-website/ct2-wApeqm.svg"
                            alt=""
                          />
                        </div>
                        <div>
                          <div className="sc-stat-num scc-fluid-stat">200+</div>
                          <div className="sc-stat-word scc-fluid-h4">destinations</div>
                        </div>
                      </div>
                    </div>

                    <div className="sc-map">
                      <img
                        src="https://sr-website-01.shiprocket.in/sr-website/sc-world-map-routes-J67pUC.png"
                        alt="Shipping routes from India to the US, UK, Singapore and Australia"
                      />
                    </div>
                  </div>

                  <div className="sc-chips">
                    {COUNTRY_CHIPS.map((chip) => (
                      <span key={chip} className="sc-chip scc-fluid-sm">
                        {chip}
                      </span>
                    ))}
                    <span className="sc-chip is-more scc-fluid-sm">+193 more</span>
                  </div>

                  <div className="sc-feature-grid">
                    {DESTINATION_FEATURES.map((feat) => (
                      <div key={feat.title} className="sc-feature">
                        <div className="sc-feature-icon">
                          {feat.iconType === 'pickup' && (
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="60"
                              height="60"
                              viewBox="0 0 37.212 45"
                              aria-hidden="true"
                            >
                              <path
                                d="M31.263,0V30.549H23.118a.853.853,0,0,0-.746.845V39.44H4.04V19.759h7.267v-4.27H4.04V14.424h9.9v-4.27H4.04V9.385H18.508V5.115H4.04V0Z"
                                transform="translate(0.395 0)"
                                fill="#abffc7"
                              />
                              <path
                                d="M36.323,5.064V36.1l-8.4,8.405H9.1V40.615H22.708a.83.83,0,0,0,.327-.068.788.788,0,0,0,.261-.176l8.891-8.884a.9.9,0,0,0,.193-.287.932.932,0,0,0,.05-.3V5.064Z"
                                transform="translate(0.889 0.494)"
                                fill="#abffc7"
                              />
                              <path
                                d="M21.592,28.6l.172,8.043,7.783-7.794Z"
                                transform="translate(2.109 2.794)"
                                fill="#6b9bf6"
                              />
                              <rect
                                width="14.468"
                                height="4.27"
                                transform="translate(4.435 5.115)"
                                fill="#1E2FA8"
                              />
                              <rect
                                width="4.435"
                                height="4.27"
                                transform="translate(0 5.115)"
                                fill="#6b9bf6"
                              />
                              <rect
                                width="9.901"
                                height="4.27"
                                transform="translate(4.435 10.154)"
                                fill="#1E2FA8"
                              />
                              <rect
                                width="4.435"
                                height="4.27"
                                transform="translate(0 10.154)"
                                fill="#6b9bf6"
                              />
                              <rect
                                width="7.267"
                                height="4.27"
                                transform="translate(4.435 15.488)"
                                fill="#1E2FA8"
                              />
                              <rect
                                width="4.435"
                                height="4.27"
                                transform="translate(0 15.488)"
                                fill="#6b9bf6"
                              />
                            </svg>
                          )}
                          {feat.iconType === 'customs' && (
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="60"
                              height="60"
                              viewBox="0 0 52.86 45"
                              aria-hidden="true"
                            >
                              <path
                                d="M51.767,9.606H1.094A1.094,1.094,0,0,0,0,10.708V34a1.086,1.086,0,0,0,1.092,1.092H20.106a21.631,21.631,0,0,1-2.184-8.6,8.632,8.632,0,1,1,17.265,0c0,.19,0,.38-.009.57a22.609,22.609,0,0,1-2.156,8.034H51.767A1.092,1.092,0,0,0,52.859,34V10.708a1.1,1.1,0,0,0-1.092-1.1Z"
                                transform="translate(0 -0.483)"
                                fill="#abffc7"
                              />
                              <rect
                                width="52.86"
                                height="7.24"
                                rx="0.76"
                                transform="translate(0 0)"
                                fill="#6b9bf6"
                              />
                              <path
                                d="M27.514,18.3a8.641,8.641,0,0,0-8.642,8.632,21.631,21.631,0,0,0,2.184,8.6H33.971A22.609,22.609,0,0,0,36.127,27.5c.009-.19.009-.38.009-.57A8.631,8.631,0,0,0,27.514,18.3Zm0,14.672a6.04,6.04,0,1,1,6.04-6.04,6.051,6.051,0,0,1-6.04,6.04Z"
                                transform="translate(-0.95 -0.921)"
                                fill="#1E2FA8"
                              />
                            </svg>
                          )}
                          {feat.iconType === 'tracking' && (
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="60"
                              height="60"
                              viewBox="0 0 45.821 49.998"
                              aria-hidden="true"
                            >
                              <path
                                d="M46.227,28.64l-.636-.4A42.128,42.128,0,0,1,43.01,31.9s-3.691-4.571-4.9-8.3L27.826,17.21a3.859,3.859,0,0,0-4.069,0l-9.9,6.148a37.045,37.045,0,0,1-4.451,7.124S8.386,29.213,7.241,27.47L5.353,28.643A3.236,3.236,0,0,0,3.822,31.39V58.354a2.4,2.4,0,0,0,2.4,2.4h4.963a.576.576,0,0,0,.573-.576V38.7a1.951,1.951,0,0,1,1.877-2.019H37.944A1.95,1.95,0,0,1,39.821,38.7V60.174a.57.57,0,0,0,.573.573h4.967a2.393,2.393,0,0,0,2.393-2.393V31.39a3.234,3.234,0,0,0-1.527-2.75Z"
                                transform="translate(-2.471 -10.751)"
                                fill="#6b9bf6"
                              />
                              <path
                                d="M7.332,0A7.088,7.088,0,0,0,0,6.807C0,9.77,2.3,13.919,4.321,17l9.186-5.7A11.952,11.952,0,0,0,14.66,6.807,7.084,7.084,0,0,0,7.332,0Z"
                                fill="#abffc7"
                              />
                            </svg>
                          )}
                        </div>
                        <div>
                          <div className="sc-feature-title scc-fluid-sm-bold">{feat.title}</div>
                          <div className="p-small scc-fluid-xs">{feat.description}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* HOW IT WORKS */}
          <section id="how-it-works" className="sc-sec sc-how">
            <div className="container">
              <div className="row">
                <div className="col-12">
                  <div className="sc-head sc-how-head">
                    <div className="eyebrow">How it works</div>
                    <h2 className="scc-fluid-h2">
                      Book in <span className="em">minutes</span>, from your door to theirs
                    </h2>
                  </div>

                  <div className="sc-steps">
                    {HOW_IT_WORKS_STEPS.map((step) => (
                      <div key={step.number} className="sc-step">
                        <div className="sc-step-dot">
                          <span
                            className="sc-step-num scc-fluid-sm-bold"
                            style={{
                              background: step.badgeColor,
                              boxShadow: `0 6px 16px ${step.shadowColor}`,
                            }}
                          >
                            {step.number}
                          </span>
                        </div>
                        <div className="sc-step-title scc-fluid-sm-bold">{step.title}</div>
                        <div className="p-small sc-step-desc scc-fluid-xs">{step.description}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* DOWNLOAD CTA */}
          <section id="download" className="sc-download">
            <div className="container">
              <div className="row">
                <div className="col-12">
                  <div className="sc-head sc-download-copy">
                    <div className="eyebrow">Get the app</div>
                    <h2 className="scc-fluid-h2">Download Shiprocket Connect</h2>
                    <p className="sc-download-sub scc-fluid-body">
                      Send your next parcel abroad — to family, to friends, to loved ones — across
                      200+ countries, with doorstep pickup, live tracking, and complete pricing
                      transparency.
                    </p>
                    <div className="sc-download-badges">
                      <a href="https://apps.apple.com/in/app/shiprocket-connect/id6790683744">
                        <img
                          src="https://sr-website.shiprocket.in/wp-content/uploads/2024/11/IOS.png"
                          alt="Download on the App Store"
                        />
                      </a>
                      <a href="https://play.google.com/store/apps/details?id=com.shiprocket.connectsrx">
                        <img
                          src="https://sr-website.shiprocket.in/wp-content/uploads/2024/11/android.png"
                          alt="Get it on Google Play"
                        />
                      </a>
                    </div>
                    <div className="sc-download-note scc-fluid-xs">
                      <span>No business paperwork</span>
                      <span className="bullet">·</span>
                      <span>Just PAN &amp; Aadhaar</span>
                      <span className="bullet">·</span>
                      <span>Powered by Shiprocket</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* FAQ ACCORDION */}
          <section id="faq" className="sc-faq">
            <div className="container">
              <div className="row">
                <div className="col-12">
                  <div className="sc-faq-inner">
                    <div className="sc-head sc-faq-head">
                      <div className="eyebrow">FAQ</div>
                      <h2 className="scc-fluid-h2">Frequently Asked Questions</h2>
                    </div>

                    {FAQ_ITEMS.map((item, idx) => {
                      const isOpen = openFaqIndex === idx;
                      return (
                        <div
                          key={item.question}
                          className={`sc-faq-item ${isOpen ? 'is-open' : ''}`}
                        >
                          <button
                            type="button"
                            className="sc-faq-q scc-fluid-sm-bold"
                            aria-expanded={isOpen}
                            onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                          >
                            <span>{item.question}</span>
                            <span className="sc-faq-icon">
                              <svg
                                width="14"
                                height="14"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2.2"
                                aria-hidden="true"
                              >
                                <path d="M6 9l6 6 6-6" />
                              </svg>
                            </span>
                          </button>
                          {isOpen && (
                            <div className="sc-faq-a">
                              <p className="p-small scc-fluid-xs">{item.answer}</p>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>

      {/* FULL 5-COLUMN FOOTER */}
      <CompactFooter />
    </div>
  );
};

export default ShiprocketConnectPage;
