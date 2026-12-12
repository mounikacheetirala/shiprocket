import CompactFooter from "../components/Layout/CompactFooter";
import CompactHeader from "../components/Layout/CompactHeader";
import React, { useState } from 'react';
import '../styles/Pricing.css';

interface PricingPlan {
  name: string;
  price: string;
  period?: string;
  isFree?: boolean;
  recommended?: boolean;
  avgCost: string;
  description: string;
  features: string[];
  refundNote?: { boldPart: string; suffix: string };
}

const PRICING_PLANS: PricingPlan[] = [
  {
    name: 'Lite',
    price: 'FREE',
    isFree: true,
    avgCost: '₹45',
    description: 'Ideal for shipping upto 5 orders monthly',
    features: [
      'Standard shipping rates for low volumes',
      'Basic courier selection',
      'Standard support access',
    ],
  },
  {
    name: 'Business',
    price: '₹199',
    period: '/month',
    avgCost: '₹41',
    description: 'Ideal for shipping upto 5-50 orders monthly',
    features: [
      'Improved shipping rates for growing volumes',
      'Optimized courier selection',
      'Guided support',
    ],
    refundNote: {
      boldPart: '100 shipments',
      suffix: ' in any month & get plan fee refund.',
    },
  },
  {
    name: 'Advanced',
    price: '₹499',
    period: '/month',
    recommended: true,
    avgCost: '₹39',
    description: 'Ideal for shipping upto 50-200 orders monthly',
    features: [
      'Cost-efficient pricing as you scale',
      'Proactive courier optimization',
      'Dedicated customer support',
    ],
    refundNote: {
      boldPart: '500 shipments',
      suffix: ' in any month & get plan fee refund.',
    },
  },
  {
    name: 'Pro',
    price: '₹799',
    period: '/month',
    avgCost: '₹36',
    description: 'Ideal for shipping upto 3000-10,000 orders monthly',
    features: [
      'Best-in-class pricing for high volumes',
      'Advanced courier optimization',
      'Priority ticket resolution',
    ],
    refundNote: {
      boldPart: '1000 shipments',
      suffix: ' in any month & get plan fee refund.',
    },
  },
];

const SUPERIOR_FEATURES = [
  {
    title: 'NDR automation',
    description:
      'Reduce your RTO by empowering your buyers to take action on undelivered shipments',
    href: 'https://www.shiprocket.in/ndr-management/',
    image: 'https://sr-website-01.shiprocket.in/sr-website/sr-pricing-1-6g0tdU.webp',
  },
  {
    title: 'Post ship',
    description:
      'Get your own branded tracking page to keep buyers updated and increase customer retention',
    href: 'https://www.shiprocket.in/post-purchase-tracking/',
    image: 'https://sr-website-01.shiprocket.in/sr-website/sr-pricing-2-aaH85X.webp',
  },
  {
    title: 'Early COD',
    description:
      'Take control of your business cash flow with daily COD remittance and grow your business',
    href: 'https://www.shiprocket.in/early-cod/',
    image: 'https://sr-website-01.shiprocket.in/sr-website/sr-pricing-3-591Og6.webp',
  },
  {
    title: 'Multi user',
    description:
      'Manage your account effortlessly by having multiple users and specific user permissions',
    href: '#',
    image: 'https://sr-website-01.shiprocket.in/sr-website/sr-pricing-4-3axHmS.webp',
  },
  {
    title: 'Postpaid',
    description:
      'Choose Postpaid to enjoy COD remittance as shipping credits, uninterrupted shipping, and transparent reconciliations',
    href: 'https://www.shiprocket.in/postpaid/',
    image: 'https://sr-website-01.shiprocket.in/sr-website/sr-pricing-5-FydeHj.webp',
  },
  {
    title: 'Courier recommendation engine',
    description:
      'Choose the right courier partner based on cost, estimated pickup time, service quality, and delivery performance',
    href: 'https://www.shiprocket.in/features/recommendation-engine/',
    image: 'https://sr-website-01.shiprocket.in/sr-website/sr-pricing-6-gHPqJY.webp',
  },
];

const ESSENTIAL_FEATURES = [
  {
    title: 'Manifestation and labels',
    icon: 'https://sr-website.shiprocket.in/wp-content/uploads/2023/07/Label-and-Manifest-Generation-2.svg',
  },
  {
    title: '25+ Courier partners',
    icon: 'https://sr-website.shiprocket.in/wp-content/uploads/2023/07/Courier-Partners-14-Courier-Partners.svg',
  },
  {
    title: 'Automated shipment tracking',
    icon: 'https://sr-website.shiprocket.in/wp-content/uploads/2023/07/Group-260955.svg',
  },
  {
    title: 'Sales channel sync',
    icon: 'https://sr-website.shiprocket.in/wp-content/uploads/2023/07/Label-and-Manifest-Generation.svg',
  },
  {
    title: 'Live rate calculator',
    icon: 'https://sr-website.shiprocket.in/wp-content/uploads/2023/07/Group-235284.svg',
  },
  {
    title: 'Bulk order processing',
    icon: 'https://sr-website.shiprocket.in/wp-content/uploads/2023/07/Multiple-Delivery-Options.svg',
  },
  {
    title: 'Live email & sms notifications',
    icon: 'https://sr-website.shiprocket.in/wp-content/uploads/2023/07/Group-253789.svg',
  },
  {
    title: 'Catalog sync',
    icon: 'https://sr-website.shiprocket.in/wp-content/uploads/2023/07/Group-247103.svg',
  },
  {
    title: 'Multi pickup location',
    icon: 'https://sr-website.shiprocket.in/wp-content/uploads/2023/07/Group-246304.svg',
  },
  {
    title: 'Chat, call & email support',
    icon: 'https://sr-website.shiprocket.in/wp-content/uploads/2023/07/Instant-Help-For-Order-Queries.svg',
  },
  {
    title: 'COD reconciliation, reporting & settlement',
    icon: 'https://sr-website.shiprocket.in/wp-content/uploads/2023/07/Group-235168.svg',
  },
  {
    title: 'Basic reporting & passbook',
    icon: 'https://sr-website.shiprocket.in/wp-content/uploads/2023/07/Group-260962.svg',
  },
];

const FAQ_ITEMS = [
  {
    question: 'What all plans are included in the professional plan?',
    answerPrefix:
      'The professional plan includes Basic, Advanced, and Pro plans. There are different charges based on the monthly, quarterly, half-yearly, and annual billing cycles. ',
    linkText: 'Learn More',
    linkHref: 'https://www.shiprocket.in/pricing-plan-professionals/',
  },
  {
    question: 'None of the plans match my need. How can I use Shiprocket?',
    answerPrefix:
      'To get a customized plan for your eCommerce shipping needs, you can consult with one of our shipping experts and they will get you started. ',
    linkText: 'Start Now',
    linkHref: 'https://www.shiprocket.in/enterprise/',
  },
  {
    question: 'What are the basic features included with the Shiprocket plans?',
    answerPrefix:
      'All the plans contain the essentials like 42+ courier partners, automated shipment tracking, live rate calculator, multi pickup location, COD reconciliation, bulk order processing, etc.',
  },
];

const PurpleArrowIcon: React.FC = () => (
  <img
    src="https://sr-website.shiprocket.in/wp-content/uploads/2024/11/purpelArrow.svg"
    alt=""
    className="srp-arrow-icon"
  />
);

export const ShiprocketPricingPage: React.FC = () => {
  const [featureIndex, setFeatureIndex] = useState(0);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const maxFeatureIndex = Math.max(0, SUPERIOR_FEATURES.length - 3);
  const visibleFeatures = SUPERIOR_FEATURES.slice(featureIndex, featureIndex + 3);

  const handlePrevFeatures = () => {
    setFeatureIndex((prev) => Math.max(0, prev - 1));
  };

  const handleNextFeatures = () => {
    setFeatureIndex((prev) => Math.min(maxFeatureIndex, prev + 1));
  };

  const toggleFaq = (idx: number) => {
    setOpenFaqIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <div id="page" className="srp-site">
      {/* MAIN HEADER */}
      <CompactHeader />

      <main id="primary" className="srp-main">
        {/* PRICING PLANS HERO SECTION */}
        <section
          className="srp-pricing-section"
          style={{
            backgroundImage:
              'url(https://sr-website-01.shiprocket.in/sr-website/banner-pricing-8W5neq.webp)',
          }}
        >
          <div className="srp-container">
            <h1 className="srp-hero-heading srp-fluid-h1">
              Choose a plan that works best for you
            </h1>

            <div className="srp-plans-grid">
              {PRICING_PLANS.map((plan) => (
                <div key={plan.name} className="srp-plan-column">
                  {plan.recommended ? (
                    <div className="srp-recommended-wrap">
                      <div className="srp-recommended-badge srp-fluid-sm">Recommended</div>
                      <div className="srp-plan-card is-recommended">
                        <h4 className="srp-plan-name srp-fluid-h4">{plan.name}</h4>
                        <h2 className="srp-plan-price srp-fluid-price">
                          {plan.price}
                          {plan.period && <span className="srp-fluid-sm">{plan.period}</span>}
                        </h2>
                        <div className="srp-avg-box srp-fluid-sm">
                          <span>Avg shipment cost*</span>
                          <strong className="srp-fluid-h3">{plan.avgCost}</strong>
                        </div>
                        <p className="srp-plan-desc srp-fluid-body">{plan.description}</p>
                        <a
                          href="https://www.shiprocket.in/pricing/rate-card/"
                          className="srp-rate-card-link srp-fluid-sm-bold"
                        >
                          <span>View detailed rate card</span>
                          <PurpleArrowIcon />
                        </a>
                        <a
                          href="https://app.shiprocket.in/seller/plans"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="srp-blue-btn srp-fluid-btn"
                        >
                          Get Started
                        </a>
                      </div>
                    </div>
                  ) : (
                    <div className="srp-plan-card">
                      <h4 className="srp-plan-name srp-fluid-h4">{plan.name}</h4>
                      <h2 className="srp-plan-price srp-fluid-price">
                        {plan.price}
                        {plan.period && <span className="srp-fluid-sm">{plan.period}</span>}
                      </h2>
                      <div className="srp-avg-box srp-fluid-sm">
                        <span>Avg shipment cost*</span>
                        <strong className="srp-fluid-h3">{plan.avgCost}</strong>
                      </div>
                      <p className="srp-plan-desc srp-fluid-body">{plan.description}</p>
                      <a
                        href="https://www.shiprocket.in/pricing/rate-card/"
                        className="srp-rate-card-link srp-fluid-sm-bold"
                      >
                        <span>View detailed rate card</span>
                        <PurpleArrowIcon />
                      </a>
                      <a
                        href="https://app.shiprocket.in/seller/plans"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="srp-blue-btn srp-fluid-btn"
                      >
                        Get Started
                      </a>
                    </div>
                  )}

                  <div className="srp-feature-row">
                    <ul className="srp-feature-list srp-fluid-sm">
                      {plan.features.map((feat) => (
                        <li key={feat}>{feat}</li>
                      ))}
                    </ul>
                    {plan.refundNote && (
                      <div className="srp-note-box srp-fluid-xs">
                        Achieve <b>{plan.refundNote.boldPart}</b>
                        {plan.refundNote.suffix}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SUPERIOR FEATURES SLIDER SECTION */}
        <section className="srp-section srp-superior-section">
          <div className="srp-container">
            <div className="srp-superior-header">
              <h2 className="srp-section-title srp-fluid-h2">
                Superior features to launch <br /> your business growth
              </h2>

              <div className="srp-slider-arrows">
                <button
                  type="button"
                  onClick={handlePrevFeatures}
                  disabled={featureIndex === 0}
                  aria-label="Previous features"
                  className="srp-arrow-btn"
                >
                  ←
                </button>
                <button
                  type="button"
                  onClick={handleNextFeatures}
                  disabled={featureIndex >= maxFeatureIndex}
                  aria-label="Next features"
                  className="srp-arrow-btn"
                >
                  →
                </button>
              </div>
            </div>

            <div className="srp-superior-grid">
              {visibleFeatures.map((feat) => (
                <div key={feat.title} className="srp-superior-card">
                  <h3 className="srp-superior-title srp-fluid-h3">
                    <strong>{feat.title}</strong>
                  </h3>
                  <p className="srp-superior-desc srp-fluid-body">{feat.description}</p>
                  <a href={feat.href} className="srp-learn-link srp-fluid-sm-bold">
                    <span>Learn More</span>
                    <PurpleArrowIcon />
                  </a>
                  <div className="srp-superior-img">
                    <img src={feat.image} alt={feat.title} />
                  </div>
                </div>
              ))}
            </div>

            <div className="srp-slider-dots">
              {Array.from({ length: maxFeatureIndex + 1 }).map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setFeatureIndex(idx)}
                  aria-label={`Slide ${idx + 1}`}
                  className={`srp-dot ${featureIndex === idx ? 'is-active' : ''}`}
                />
              ))}
            </div>
          </div>
        </section>

        {/* ALL OUR PLANS INCLUDE THE ESSENTIALS */}
        <section className="srp-section srp-essentials-section">
          <div className="srp-container">
            <div className="srp-essentials-header">
              <h2 className="srp-section-title srp-fluid-h2">
                All our plans include the essentials
              </h2>
              <a
                href="/pages/login"
                target="_blank"
                rel="noreferrer"
                className="srp-blue-btn srp-cta-inline srp-fluid-btn"
              >
                Start shipping now
              </a>
            </div>

            <ul className="srp-essentials-grid">
              {ESSENTIAL_FEATURES.map((item) => (
                <li key={item.title} className="srp-essential-item">
                  <div className="srp-essential-icon">
                    <img src={item.icon} alt="" />
                  </div>
                  <h3 className="srp-essential-title srp-fluid-h4">{item.title}</h3>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* GET STARTED FOR FREE CTA BANNER */}
        <section className="srp-cta-section">
          <div className="srp-container">
            <div className="srp-cta-box">
              <h2 className="srp-cta-title srp-fluid-h2">Get started for FREE</h2>
              <p className="srp-cta-subtitle srp-fluid-body-lg">
                No fees. No minimum sign up period. No credit card required
              </p>
              <a
                href="https://app.shiprocket.in/newlogin"
                target="_blank"
                rel="noreferrer"
                className="srp-blue-btn srp-cta-btn srp-fluid-btn"
              >
                Create an account
              </a>
            </div>
          </div>
        </section>

        {/* FREQUENTLY ASKED QUESTIONS */}
        <section className="srp-section srp-faq-section">
          <div className="srp-container">
            <h2 className="srp-section-title srp-fluid-h2 srp-mb-36">
              Frequently asked questions
            </h2>

            <div className="srp-faq-list">
              {FAQ_ITEMS.map((faq, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div
                    key={faq.question}
                    className={`srp-faq-item ${isOpen ? 'is-open' : ''}`}
                  >
                    <button
                      type="button"
                      onClick={() => toggleFaq(idx)}
                      className="srp-faq-question srp-fluid-h4"
                      aria-expanded={isOpen}
                    >
                      <strong>{faq.question}</strong>
                      <span className="srp-faq-toggle">{isOpen ? '−' : '+'}</span>
                    </button>
                    {isOpen && (
                      <p className="srp-faq-answer srp-fluid-body">
                        {faq.answerPrefix}
                        {faq.linkText && faq.linkHref && (
                          <a href={faq.linkHref}>{faq.linkText}</a>
                        )}
                      </p>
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
    </div>
  );
};

export default ShiprocketPricingPage;
