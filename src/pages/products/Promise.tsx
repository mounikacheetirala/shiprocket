import CompactFooter from "../../components/Layout/CompactFooter";
import CompactHeader from "../../components/Layout/CompactHeader";
import React, { useState } from 'react';
import './Promise.css';

const TRUSTED_LOGOS = [
  'https://sr-website.shiprocket.in/wp-content/uploads/2024/09/l1.svg',
  'https://sr-website.shiprocket.in/wp-content/uploads/2024/09/l2.svg',
  'https://sr-website.shiprocket.in/wp-content/uploads/2024/09/l3.svg',
  'https://sr-website.shiprocket.in/wp-content/uploads/2024/09/l4.svg',
  'https://sr-website.shiprocket.in/wp-content/uploads/2024/09/l5.svg',
  'https://sr-website.shiprocket.in/wp-content/uploads/2024/09/l6.svg',
];

interface AlternatingFeature {
  titleBefore?: string;
  titleGradient: string;
  titleAfter?: string;
  titleLine2Before?: string;
  titleLine2Gradient?: string;
  titleLine2After?: string;
  description: string;
  image: string;
  reverse: boolean;
}

const FEATURE_BLOCKS: AlternatingFeature[] = [
  {
    titleBefore: 'Display ',
    titleGradient: 'EDD',
    titleAfter: ' in real',
    titleLine2Before: 'time',
    description:
      'Show expected delivery dates upfront on the product page, leading upto 10% increase in conversion.',
    image: 'https://sr-website.shiprocket.in/wp-content/uploads/2024/09/i1.webp',
    reverse: true,
  },
  {
    titleBefore: 'Build credibility with our',
    titleGradient: '',
    titleLine2Gradient: 'trust badges',
    description:
      'Add unlimited Shiprocket Promise badges with custom colors to your store and position your brand as a trusted, high-quality choice for customers.',
    image: 'https://sr-website.shiprocket.in/wp-content/uploads/2024/09/i2.webp',
    reverse: false,
  },
  {
    titleBefore: '',
    titleGradient: 'Showcase verified',
    titleLine2Before: 'seller information',
    description:
      'Reassure your visitors with verified seller details, fostering trust and confidence in your eCommerce store',
    image: 'https://sr-website.shiprocket.in/wp-content/uploads/2024/09/i3.webp',
    reverse: true,
  },
  {
    titleBefore: 'Optimise EDD with',
    titleGradient: '',
    titleLine2Gradient: 'multi-warehouse support',
    description:
      'Automatically calculate the most accurate EDD by selecting the nearest available warehouse based on the buyer’s pin code.',
    image: 'https://sr-website.shiprocket.in/wp-content/uploads/2024/09/i4.webp',
    reverse: false,
  },
  {
    titleBefore: 'Convey brand ',
    titleGradient: 'strengths',
    description:
      'Persuade your shoppers that they are purchasing from a dependable brand',
    image: 'https://sr-website.shiprocket.in/wp-content/uploads/2024/09/i5.webp',
    reverse: true,
  },
  {
    titleBefore: 'Build & maintain',
    titleGradient: '',
    titleLine2Gradient: 'unbreakable trust',
    description:
      'Deliver an exceptional shopping experience to become your customers’ absolute favourite',
    image: 'https://sr-website.shiprocket.in/wp-content/uploads/2024/09/i6.webp',
    reverse: false,
  },
];

interface FaqItem {
  question: string;
  answer?: string;
  bullets?: string[];
}

const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'What is Shiprocket Promise?',
    answer:
      'Shiprocket Promise is created to build customer trust at multiple touchpoints and increase website conversions.',
  },
  {
    question: 'What does Shiprocket Promise guarantee?',
    answer:
      'Shiprocket Promise guarantees a stress-free shopping experience to your customers with regard to timely delivery.',
  },
  {
    question: 'What makes me eligible for Shiprocket Promise?',
    bullets: [
      '1. You have an active website',
      '2. You agree to put the Shiprocket Promise badge on your website’s homepage, product detail page, and checkout page',
      '3. You ship 100% of your orders through Shiprocket',
      '4. You process all your returns using Shiprocket',
      '5. You agree to send all tracking communication through the myShiprocket app',
    ],
  },
  {
    question: 'Can I add multiple warehouses to calculate EDD?',
    answer:
      'Yes, you can add multiple warehouses while setting up the Shiprocket Promise. The EDD will be calculated from the nearest warehouse from the buyer’s address.',
  },
  {
    question: 'How many trust badges can be added?',
    answer:
      'You can choose the trust badges from the existing list based on the USPs your brand stands for. If you want to choose all the trust badges from the list, you can.',
  },
  {
    question: 'Can I customise the Promise widget according to my store?',
    answer:
      'Yes, the widget can be customised to make it a part of the product display page. The app offers multiple options to customise the widget including different colors, fonts, sizes and flexibility to show only the EDD widget.',
  },
  {
    question: 'How can I customise the EDD as per my own delivery rules?',
    answer:
      'EDD is calculated on the basis of the courier priority or courier rules that are set on the Shiprocket seller panel. In case you want to exclude any courier, the same needs to be set in the courier rules. The same needs to be done in case any courier has to be prioritised to calculate the EDD.',
  },
];

const TiltArrowIcon: React.FC = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M7 17L17 7" />
    <path d="M7 7h10v10" />
  </svg>
);

export const ShiprocketPromisePage: React.FC = () => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [videoModalOpen, setVideoModalOpen] = useState(false);

  const loopedLogos = [...TRUSTED_LOGOS, ...TRUSTED_LOGOS];

  return (
    <div id="page" className="srpr-site">
      {/* MAIN GLOBAL HEADER */}
      <CompactHeader />

      {/* SHIPROCKET PROMISE SUB-HEADER */}
      <div className="srpr-sub-header">
        <div className="srpr-container">
          <div className="srpr-sub-row">
            <a href="/products/promise" className="srpr-sub-logo">
              <img
                src="https://sr-website.shiprocket.in/wp-content/uploads/2023/10/SR-Promise.svg"
                alt="Shiprocket Promise"
              />
            </a>

            <nav className="srpr-sub-nav" aria-label="Shiprocket Promise Navigation">
              <a href="#overview" className="srpr-sub-link srpr-fluid-nav">
                Overview
              </a>
              <a
                href="https://apps.shopify.com/shiprocket-promise-app"
                target="_blank"
                rel="noreferrer"
                className="srpr-sub-cta srpr-fluid-nav"
              >
                Get Started
              </a>
            </nav>
          </div>
        </div>
      </div>

      <main id="primary" className="srpr-main">
        {/* HERO BANNER */}
        <section
          id="overview"
          className="srpr-hero"
          style={{
            backgroundImage:
              'url(https://sr-website.shiprocket.in/wp-content/uploads/2023/10/bgpromise.webp)',
          }}
        >
          <div className="srpr-container">
            <div className="srpr-hero-grid">
              <div className="srpr-hero-copy">
                <h1 className="srpr-hero-title srpr-fluid-h1">
                  Convert upto 10%
                  <br /> more visitors with a{' '}
                  <span className="srpr-gradient-text">trust &amp; quality badge</span>
                </h1>
                <p className="srpr-hero-sub srpr-fluid-body-lg">
                  Build trust by assuring a stress-free shopping experience, giving your visitors a
                  reason to choose you.
                </p>
                <a
                  href="https://apps.shopify.com/shiprocket-promise-app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="srpr-primary-btn srpr-fluid-btn"
                >
                  Get Started
                </a>
              </div>

              <div className="srpr-hero-media">
                <img
                  src="https://sr-website.shiprocket.in/wp-content/uploads/2024/09/bn.webp"
                  alt="Shiprocket Promise EDD and Trust Badge"
                />
              </div>
            </div>
          </div>
        </section>

        {/* TRUSTED BY CLIENT LOGO MARQUEE */}
        <section className="srpr-trusted-section">
          <div className="srpr-container">
            <h2 className="srpr-trusted-title srpr-fluid-h2">
              <span className="srpr-gradient-text">Trusted</span> by
            </h2>
          </div>

          <div className="srpr-marquee-wrap">
            <div className="srpr-marquee-track">
              {loopedLogos.map((logo, idx) => (
                <div key={`${logo}-${idx}`} className="srpr-logo-slide">
                  <img src={logo} alt="Trusted partner" />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION INTRO HEADING */}
        <section className="srpr-intro-band">
          <div className="srpr-container">
            <h2 className="srpr-intro-heading srpr-fluid-h2">
              <span className="srpr-gradient-text">Build trust to turn your window</span> shoppers
              into
              <br /> paying customers
            </h2>
          </div>
        </section>

        {/* 6 ALTERNATING FEATURE SHOWCASES */}
        {FEATURE_BLOCKS.map((block, index) => (
          <section key={index} className="srpr-feature-section">
            <div className="srpr-container">
              <div className={`srpr-feature-grid ${block.reverse ? 'is-reverse' : ''}`}>
                <div className="srpr-feature-copy">
                  <h3 className="srpr-feature-title srpr-fluid-h2">
                    {block.titleBefore}
                    {block.titleGradient && (
                      <span className="srpr-gradient-text">{block.titleGradient}</span>
                    )}
                    {block.titleAfter}
                    {(block.titleLine2Before || block.titleLine2Gradient) && (
                      <>
                        <br />
                        {block.titleLine2Before}
                        {block.titleLine2Gradient && (
                          <span className="srpr-gradient-text">{block.titleLine2Gradient}</span>
                        )}
                        {block.titleLine2After}
                      </>
                    )}
                  </h3>
                  <p className="srpr-feature-desc srpr-fluid-body-lg">{block.description}</p>
                  <a
                    href="https://apps.shopify.com/shiprocket-promise-app"
                    target="_blank"
                    rel="noreferrer"
                    className="srpr-link-btn srpr-fluid-sm-bold"
                  >
                    <span>Know more</span>
                    <TiltArrowIcon />
                  </a>
                </div>

                <div className="srpr-feature-media">
                  <img src={block.image} alt={block.description} />
                </div>
              </div>
            </div>
          </section>
        ))}

        {/* PRICING DETAILS CTA BANNER */}
        <section className="srpr-pricing-cta-section">
          <div className="srpr-container">
            <div className="srpr-gradient-cta-box">
              <div className="srpr-cta-copy">
                <h2 className="srpr-cta-heading srpr-fluid-h2">
                  Pricing <span className="srpr-gradient-light">Details</span>
                </h2>
                <p className="srpr-cta-text srpr-fluid-body-lg">
                  You’ll be charged only ₹1.49 per order.
                </p>
              </div>
              <a
                href="https://apps.shopify.com/shiprocket-promise-app"
                target="_blank"
                rel="noopener noreferrer"
                className="srpr-white-btn srpr-fluid-btn"
              >
                Get Started
              </a>
            </div>
          </div>
        </section>

        {/* ONBOARDING VIDEO SECTION */}
        <section className="srpr-video-section">
          <div className="srpr-container">
            <h2 className="srpr-video-heading srpr-fluid-h2">
              Learn how to onboard in just <span className="srpr-gradient-text">2 minutes</span>
            </h2>

            <div className="srpr-video-backdrop">
              <button
                type="button"
                onClick={() => setVideoModalOpen(true)}
                className="srpr-video-trigger"
                aria-label="Play Shiprocket Promise 2-minute onboarding video"
              >
                <span className="srpr-play-badge">▶</span>
                <img
                  src="https://sr-website.shiprocket.in/wp-content/uploads/2024/05/ss.webp"
                  alt="Shiprocket Promise onboarding walkthrough"
                />
              </button>
            </div>
          </div>
        </section>

        {/* LET'S GET IN TOUCH BANNER */}
        <section className="srpr-contact-cta-section">
          <div className="srpr-container">
            <div
              className="srpr-contact-banner"
              style={{
                backgroundImage:
                  'url(https://sr-website.shiprocket.in/wp-content/uploads/2024/05/CTABG-scaled.webp)',
              }}
            >
              <div className="srpr-contact-copy">
                <h2 className="srpr-contact-title srpr-fluid-h2">Let’s get in touch</h2>
                <p className="srpr-contact-sub srpr-fluid-body-lg">
                  Have questions? Feel free to reach out to{' '}
                  <a href="mailto:srpromise@shiprocket.com">srpromise@shiprocket.com</a>
                </p>
              </div>
              <img
                src="https://sr-website.shiprocket.in/wp-content/uploads/2024/05/pic.webp"
                alt="Shiprocket support specialist"
                className="srpr-boy-img"
              />
            </div>
          </div>
        </section>

        {/* FREQUENTLY ASKED QUESTIONS */}
        <section className="srpr-faq-section">
          <div className="srpr-container">
            <h2 className="srpr-faq-heading srpr-fluid-h2">Frequently Asked Questions</h2>

            <div className="srpr-faq-list">
              {FAQ_ITEMS.map((faq, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div key={faq.question} className={`srpr-faq-item ${isOpen ? 'is-open' : ''}`}>
                    <button
                      type="button"
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="srpr-faq-question srpr-fluid-h4"
                    >
                      <strong>{faq.question}</strong>
                      <span className="srpr-faq-toggle">{isOpen ? '−' : '+'}</span>
                    </button>
                    {isOpen && (
                      <div className="srpr-faq-answer srpr-fluid-body">
                        {faq.answer && <p>{faq.answer}</p>}
                        {faq.bullets && (
                          <div className="srpr-faq-lines">
                            {faq.bullets.map((line) => (
                              <p key={line}>{line}</p>
                            ))}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      {/* FULL 5-COLUMN FOOTER */}
      <CompactFooter />

      {/* YOUTUBE VIDEO LIGHTBOX MODAL */}
      {videoModalOpen && (
        <div className="srpr-modal-overlay" onClick={() => setVideoModalOpen(false)}>
          <div className="srpr-modal-box" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              onClick={() => setVideoModalOpen(false)}
              className="srpr-modal-close"
              aria-label="Close video"
            >
              ×
            </button>
            <iframe
              src="https://www.youtube.com/embed/m_s3kHLX4j8?autoplay=1"
              title="Learn how to onboard in just 2 minutes"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default ShiprocketPromisePage;
