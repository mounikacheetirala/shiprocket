import CompactFooter from "../../components/Layout/CompactFooter";
import CompactHeader from "../../components/Layout/CompactHeader";
import React, { useState } from 'react';
import './Sense.css';

interface ApiShowcase {
  title: string;
  description: string;
  image: string;
  reverse: boolean;
}

interface BoundaryCard {
  label: string;
  image: string;
}

interface ActionBox {
  title: string;
  bullets: string[];
}

interface PersonaCard {
  title: string;
  icon: string;
}

const HERO_BULLETS = [
  'More accurate deliveries',
  'Reduced RTOs and return rates',
  'Robust fraud prevention',
];

const API_SHOWCASES: ApiShowcase[] = [
  {
    title: 'Risk intelligence',
    description:
      'Prevent potential fraud threats by assessing various parameters and reduce costs by 30%.',
    image: 'https://sr-website.shiprocket.in/wp-content/uploads/2024/04/feat-sense-4.webp',
    reverse: true,
  },
  {
    title: 'Address standardisation',
    description:
      'Improve delivery performance by 60%, refine addresses, eliminate ambiguity, and ensure accuracy with precise auto-fill, covering PIN codes, cities and more.',
    image: 'https://sr-website.shiprocket.in/wp-content/uploads/2024/04/feat-sense-2.webp',
    reverse: false,
  },
  {
    title: 'Address validation',
    description:
      'Validate addresses for accuracy, significantly reduce overhead costs by 80% and optimise logistics costs.',
    image: 'https://sr-website.shiprocket.in/wp-content/uploads/2024/04/feat-sense-1.webp',
    reverse: true,
  },
  {
    title: 'Checkout intelligence',
    description:
      'Enable fast transactions, predict delivery dates and serviceability accurately and Optimize conversion by 50%.',
    image: 'https://sr-website.shiprocket.in/wp-content/uploads/2024/04/feat-sense-3.webp',
    reverse: false,
  },
];

const BOUNDARY_CARDS: BoundaryCard[] = [
  {
    label: 'eCommerce',
    image: 'https://sr-website.shiprocket.in/wp-content/uploads/2024/04/ib-1.webp',
  },
  {
    label: 'Retail',
    image: 'https://sr-website.shiprocket.in/wp-content/uploads/2024/04/ib-2.webp',
  },
  {
    label: 'BFSI',
    image: 'https://sr-website.shiprocket.in/wp-content/uploads/2024/04/ib-3.webp',
  },
  {
    label: 'Fintech',
    image: 'https://sr-website.shiprocket.in/wp-content/uploads/2024/04/ib-4.webp',
  },
];

const ACTION_BOXES: ActionBox[] = [
  {
    title: 'Safeguard against risks',
    bullets: ['Predict fraud', 'Forecast demand', 'Assess credit risk'],
  },
  {
    title: 'Ensure precision deliveries',
    bullets: ['Enhance delivery accuracy', 'Reduce failed deliveries', 'Scale route optimisation'],
  },
  {
    title: 'Mark every product',
    bullets: ['Tag product categories', 'Simplify product sorting', 'Enhance catalogue management'],
  },
  {
    title: 'Streamline transactions',
    bullets: ['Optimise delivery reach', 'Boost user experience', 'Minimise errors'],
  },
];

const PERSONA_CARDS: PersonaCard[] = [
  {
    title: 'eCommerce Businesses',
    icon: 'https://sr-website.shiprocket.in/wp-content/uploads/2024/04/ecomm.svg',
  },
  {
    title: 'Retail Analysts',
    icon: 'https://sr-website.shiprocket.in/wp-content/uploads/2024/04/Retail-Analysts.svg',
  },
  {
    title: 'Product Managers',
    icon: 'https://sr-website.shiprocket.in/wp-content/uploads/2024/04/Product-Managers.svg',
  },
  {
    title: 'Marketing experts',
    icon: 'https://sr-website.shiprocket.in/wp-content/uploads/2024/04/marketing-experts.svg',
  },
  {
    title: 'Supply chain managers',
    icon: 'https://sr-website.shiprocket.in/wp-content/uploads/2024/04/supply-chain-managers.svg',
  },
];

const TiltArrowNoFill: React.FC = () => (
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

export const ShiprocketSensePage: React.FC = () => {
  const [phone, setPhone] = useState('');
  const [otpSentMessage, setOtpSentMessage] = useState<string | null>(null);
  const [trackTab, setTrackTab] = useState<'mobile' | 'awb' | 'order'>('mobile');
  const [awbInput, setAwbInput] = useState('');
  const [orderIdInput, setOrderIdInput] = useState('');
  const [orderPhoneInput, setOrderPhoneInput] = useState('');
  const [trackNotice, setTrackNotice] = useState<string | null>(null);

  const [callbackModalOpen, setCallbackModalOpen] = useState(false);
  const [callbackSubmitted, setCallbackSubmitted] = useState(false);
  const [callbackForm, setCallbackForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    company: '',
    interests: [] as string[],
  });

  const handleOtpRequest = (e: React.FormEvent) => {
    e.preventDefault();
    if (phone.length === 10) {
      setOtpSentMessage(`OTP verification initiated for +91 ${phone}.`);
    }
  };

  const toggleInterest = (label: string) => {
    setCallbackForm((prev) => {
      const exists = prev.interests.includes(label);
      return {
        ...prev,
        interests: exists
          ? prev.interests.filter((item) => item !== label)
          : [...prev.interests, label],
      };
    });
  };

  const handleCallbackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setCallbackSubmitted(true);
  };

  return (
    <div id="page" className="srsn-site">
      {/* MAIN GLOBAL HEADER */}
      <CompactHeader />

      {/* SHIPROCKET SENSE SUB-HEADER */}
      <div className="srsn-sub-header">
        <div className="srsn-container">
          <div className="srsn-sub-row">
            <a href="/products/sense" className="srsn-sub-logo">
              <img
                src="https://sr-website.shiprocket.in/wp-content/uploads/2024/11/sense-1.svg"
                alt="Shiprocket Sense"
              />
            </a>

            <nav className="srsn-sub-nav" aria-label="Shiprocket Sense Navigation">
              <a
                href="/products/voice"
                className="srsn-sub-link srsn-fluid-nav"
              >
                Voice AI
              </a>
              <a
                href="https://console.shiprocket.in/"
                target="_blank"
                rel="noreferrer"
                className="srsn-sub-cta srsn-fluid-nav"
              >
                Get started
              </a>
            </nav>
          </div>
        </div>
      </div>

      <main id="primary" className="srsn-main">
        {/* HERO BANNER WITH SIGNUP & ORDER TRACKING WIDGET */}
        <section
          className="srsn-hero"
          style={{
            backgroundImage:
              'url(https://sr-website.shiprocket.in/wp-content/uploads/2024/04/bg-sense.webp)',
          }}
        >
          <div className="srsn-container">
            <div className="srsn-hero-grid">
              <div className="srsn-hero-copy">
                <h1 className="srsn-hero-title srsn-fluid-h1">
                  Perfect your <span className="srsn-gradient-text">field operations</span>
                </h1>

                <ul className="srsn-hero-bullets">
                  {HERO_BULLETS.map((b) => (
                    <li key={b} className="srsn-hero-bullet srsn-fluid-sm-bold">
                      <span>✓</span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>

                <p className="srsn-hero-sub srsn-fluid-body">
                  Leverage address and risk intelligence to minimise address inaccuracies and
                  delivery failures.
                </p>

                {/* SIGNUP & ORDER TRACKING BOX */}
                <div className="srsn-widget-card">
                  <form onSubmit={handleOtpRequest}>
                    <h3 className="srsn-widget-title srsn-fluid-h4">
                      Sign Up for Exclusive Discounts
                    </h3>
                    <div className="srsn-phone-row">
                      <span className="srsn-prefix srsn-fluid-sm">+91</span>
                      <input
                        type="tel"
                        inputMode="numeric"
                        maxLength={10}
                        placeholder="Enter Your Phone Number"
                        value={phone}
                        onChange={(e) =>
                          setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))
                        }
                        className="srsn-phone-input srsn-fluid-sm"
                      />
                    </div>
                    <p className="srsn-terms-note srsn-fluid-xs">
                      By signing up, you agree to our{' '}
                      <a href="https://www.shiprocket.in/privacy-policy/" target="_blank" rel="noreferrer">
                        Privacy Policy
                      </a>{' '}
                      &amp;{' '}
                      <a href="https://www.shiprocket.in/terms-conditions/" target="_blank" rel="noreferrer">
                        T&amp;C
                      </a>
                      . To track your order{' '}
                      <a href="/track-order">click here</a>.
                    </p>
                    <button
                      type="submit"
                      disabled={phone.length !== 10}
                      className={`srsn-otp-btn srsn-fluid-sm-bold ${
                        phone.length === 10 ? 'is-active' : ''
                      }`}
                    >
                      Get Started
                    </button>
                    {otpSentMessage && (
                      <div className="srsn-status-msg srsn-fluid-xs" role="status">
                        {otpSentMessage}
                      </div>
                    )}
                  </form>

                  <div className="srsn-divider srsn-fluid-xs">
                    <span>OR</span>
                  </div>

                  <div className="srsn-social-btns">
                    <a
                      href="https://app.shiprocket.in/newlogin"
                      target="_blank"
                      rel="noreferrer"
                      className="srsn-social-btn srsn-fluid-xs"
                    >
                      <img
                        src="https://developers.google.com/identity/images/g-logo.png"
                        alt="Google"
                      />
                      <span>Google</span>
                    </a>
                    <a
                      href="https://app.shiprocket.in/newlogin"
                      target="_blank"
                      rel="noreferrer"
                      className="srsn-social-btn srsn-fluid-xs"
                    >
                      <img
                        src="https://app.shiprocket.in/sr_login/assets/images/Shopify-logo.png"
                        alt="Shopify"
                      />
                      <span>Shopify</span>
                    </a>
                  </div>

                  {/* ORDER TRACKING SUB-PANEL */}
                  <div className="srsn-track-box">
                    <div className="srsn-track-kicker srsn-fluid-xs">FOR ORDER TRACKING</div>
                    <h4 className="srsn-track-heading srsn-fluid-sm-bold">
                      Know when your order will arrive
                    </h4>
                    <p className="srsn-track-sub srsn-fluid-xs">Enter details to track order</p>

                    <div className="srsn-track-tabs srsn-fluid-xs">
                      <button
                        type="button"
                        onClick={() => {
                          setTrackTab('mobile');
                          setTrackNotice(null);
                        }}
                        className={`srsn-track-tab ${trackTab === 'mobile' ? 'is-active' : ''}`}
                      >
                        Mobile Number
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setTrackTab('awb');
                          setTrackNotice(null);
                        }}
                        className={`srsn-track-tab ${trackTab === 'awb' ? 'is-active' : ''}`}
                      >
                        AWB
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setTrackTab('order');
                          setTrackNotice(null);
                        }}
                        className={`srsn-track-tab ${trackTab === 'order' ? 'is-active' : ''}`}
                      >
                        Order Id
                      </button>
                    </div>

                    {trackTab === 'mobile' && (
                      <a
                        href="https://my.shiprocket.in/t.html?&utm_source=SRTrackOrder&utm_medium=Web&utm_campaign=shipmentTracking"
                        target="_blank"
                        rel="noreferrer"
                        className="srsn-track-link-btn srsn-fluid-sm-bold"
                      >
                        Track Now
                      </a>
                    )}

                    {trackTab === 'awb' && (
                      <form
                        onSubmit={(e) => {
                          e.preventDefault();
                          setTrackNotice(`Tracking AWB: ${awbInput}`);
                        }}
                        className="srsn-track-form"
                      >
                        <input
                          type="text"
                          placeholder="Enter your Airway Bill Number(AWB)"
                          value={awbInput}
                          onChange={(e) => setAwbInput(e.target.value)}
                          required
                          className="srsn-track-input srsn-fluid-xs"
                        />
                        <button type="submit" className="srsn-track-submit srsn-fluid-xs">
                          Track now
                        </button>
                      </form>
                    )}

                    {trackTab === 'order' && (
                      <form
                        onSubmit={(e) => {
                          e.preventDefault();
                          setTrackNotice(`Tracking Order ID: ${orderIdInput}`);
                        }}
                        className="srsn-track-form"
                      >
                        <input
                          type="text"
                          placeholder="Order Id"
                          value={orderIdInput}
                          onChange={(e) => setOrderIdInput(e.target.value)}
                          required
                          className="srsn-track-input srsn-fluid-xs"
                        />
                        <input
                          type="text"
                          placeholder="Phone No."
                          value={orderPhoneInput}
                          onChange={(e) => setOrderPhoneInput(e.target.value)}
                          required
                          className="srsn-track-input srsn-fluid-xs"
                        />
                        <button type="submit" className="srsn-track-submit srsn-fluid-xs">
                          Track Now
                        </button>
                      </form>
                    )}

                    {trackNotice && (
                      <div className="srsn-status-msg srsn-fluid-xs">{trackNotice}</div>
                    )}
                  </div>
                </div>
              </div>

              <div className="srsn-hero-media">
                <img
                  src="https://sr-website.shiprocket.in/wp-content/uploads/2024/04/sense-banner-image.webp"
                  alt="Shiprocket Sense AI intelligence"
                />
              </div>
            </div>
          </div>
        </section>

        {/* UNBUNDLE NEXT-GEN AI INTELLIGENCE APIS */}
        <section className="srsn-apis-intro">
          <div className="srsn-container">
            <h2 className="srsn-h2 srsn-fluid-h2">
              Unbundle next-gen <span className="srsn-gradient-text">AI intelligence APIs</span>
            </h2>
            <p className="srsn-apis-sub srsn-fluid-body">
              Put the power of trusted APIs to use for end-to-end verification. Take full control of
              your field operations for more visibility, near-perfect accuracy and minimised losses.
            </p>
          </div>
        </section>

        {API_SHOWCASES.map((api, idx) => (
          <section
            key={api.title}
            className={`srsn-api-section ${idx === API_SHOWCASES.length - 1 ? 'is-last' : ''}`}
          >
            <div className="srsn-container">
              <div className={`srsn-api-grid ${api.reverse ? 'is-reverse' : ''}`}>
                <div className="srsn-api-copy">
                  <h3 className="srsn-api-title srsn-fluid-h3">{api.title}</h3>
                  <p className="srsn-api-desc srsn-fluid-body-lg">{api.description}</p>
                  <a
                    href="https://console.shiprocket.in/"
                    target="_blank"
                    rel="noreferrer"
                    className="srsn-know-more srsn-fluid-sm-bold"
                  >
                    <span>Know more</span>
                    <TiltArrowNoFill />
                  </a>
                </div>

                <div className="srsn-api-media">
                  <img src={api.image} alt={api.title} />
                </div>
              </div>
            </div>
          </section>
        ))}

        {/* INTELLIGENCE BEYOND INDUSTRIAL BOUNDARIES (4 CARDS) */}
        <section className="srsn-boundaries-section">
          <div className="srsn-container">
            <h2 className="srsn-h2 srsn-fluid-h2 srsn-center srsn-mb-48">
              Intelligence beyond <span className="srsn-gradient-text">industrial boundaries</span>
            </h2>

            <div className="srsn-boundaries-grid">
              {BOUNDARY_CARDS.map((card) => (
                <div key={card.label} className="srsn-boundary-card">
                  <h3 className="srsn-boundary-title srsn-fluid-h4">{card.label}</h3>
                  <img src={card.image} alt={card.label} />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* WITNESS SOLUTIONS IN ACTION (DARK SECTION) */}
        <section className="srsn-action-section">
          <div className="srsn-container">
            <h2 className="srsn-h2 srsn-fluid-h2 srsn-white srsn-mb-48">
              Witness solutions in <span className="srsn-gradient-text">action</span>
            </h2>

            <div className="srsn-action-grid">
              <div className="srsn-action-boxes">
                {ACTION_BOXES.map((box) => (
                  <div key={box.title} className="srsn-action-box">
                    <h3 className="srsn-action-title srsn-fluid-h4">{box.title}</h3>
                    <ul className="srsn-action-list srsn-fluid-sm">
                      {box.bullets.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <div className="srsn-action-graphic">
                <img
                  src="https://sr-website.shiprocket.in/wp-content/uploads/2024/04/sense-graphic.webp"
                  alt="Sense AI architecture"
                />
              </div>
            </div>
          </div>
        </section>

        {/* MID-PAGE GRADIENT CTA */}
        <section className="srsn-mid-cta-section">
          <div className="srsn-container">
            <div className="srsn-mid-cta-box">
              <h2 className="srsn-mid-cta-title srsn-fluid-h2">
                Trust on AI and perfect your <br /> decision-making
              </h2>
              <a
                href="https://console.shiprocket.in/"
                target="_blank"
                rel="noreferrer"
                className="srsn-white-btn srsn-fluid-btn"
              >
                Try it Now
              </a>
            </div>
          </div>
        </section>

        {/* VERSATILITY AT THE FOREFRONT (5 PERSONAS) */}
        <section className="srsn-versatility-section">
          <div className="srsn-container">
            <h2 className="srsn-h2 srsn-fluid-h2 srsn-mb-40">
              <span className="srsn-gradient-text">Versatility</span> at the forefront
            </h2>

            <div className="srsn-persona-row">
              {PERSONA_CARDS.map((p) => (
                <div key={p.title} className="srsn-persona-card">
                  <img src={p.icon} alt={p.title} />
                  <h3 className="srsn-persona-title srsn-fluid-sm-bold">{p.title}</h3>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* BOTTOM DARK CTA BANNER */}
        <section className="srsn-bottom-cta-section">
          <div className="srsn-container">
            <div className="srsn-bottom-cta-box">
              <div className="srsn-bottom-cta-copy">
                <h2 className="srsn-h2 srsn-fluid-h2 srsn-white srsn-mb-24">
                  Upgrade your decisions and join the{' '}
                  <span className="srsn-gradient-text">revolution!</span>
                </h2>
                <a
                  href="https://console.shiprocket.in/"
                  target="_blank"
                  rel="noreferrer"
                  className="srsn-white-btn srsn-fluid-btn"
                >
                  Get Started Now
                </a>
              </div>

              <div className="srsn-bottom-cta-art">
                <img
                  src="https://sr-website.shiprocket.in/wp-content/uploads/2024/04/sense-footer.webp"
                  alt="Upgrade your decisions"
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FULL 5-COLUMN FOOTER */}
      <CompactFooter />

      {/* CALLBACK POPUP MODAL */}
      {callbackModalOpen && (
        <div className="srsn-modal-overlay" onClick={() => setCallbackModalOpen(false)}>
          <div className="srsn-modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="srsn-modal-head">
              <h3 className="srsn-fluid-h4">Get a Callback From Our Expert Within Minutes</h3>
              <button
                type="button"
                onClick={() => setCallbackModalOpen(false)}
                className="srsn-modal-close"
                aria-label="Close"
              >
                <img
                  src="https://sr-website.shiprocket.in/wp-content/uploads/2023/03/crossSymbol.svg"
                  alt="Close"
                />
              </button>
            </div>

            <div className="srsn-modal-body">
              <div>
                {!callbackSubmitted ? (
                  <form onSubmit={handleCallbackSubmit}>
                    <div className="srsn-modal-two-col">
                      <input
                        type="text"
                        placeholder="First Name*"
                        required
                        value={callbackForm.firstName}
                        onChange={(e) =>
                          setCallbackForm({ ...callbackForm, firstName: e.target.value })
                        }
                        className="srsn-modal-input srsn-fluid-xs"
                      />
                      <input
                        type="text"
                        placeholder="Last Name*"
                        required
                        value={callbackForm.lastName}
                        onChange={(e) =>
                          setCallbackForm({ ...callbackForm, lastName: e.target.value })
                        }
                        className="srsn-modal-input srsn-fluid-xs"
                      />
                    </div>
                    <div className="srsn-modal-two-col">
                      <input
                        type="email"
                        placeholder="Work Email Address*"
                        required
                        value={callbackForm.email}
                        onChange={(e) =>
                          setCallbackForm({ ...callbackForm, email: e.target.value })
                        }
                        className="srsn-modal-input srsn-fluid-xs"
                      />
                      <input
                        type="tel"
                        maxLength={10}
                        placeholder="Phone*"
                        required
                        value={callbackForm.phone}
                        onChange={(e) =>
                          setCallbackForm({
                            ...callbackForm,
                            phone: e.target.value.replace(/\D/g, '').slice(0, 10),
                          })
                        }
                        className="srsn-modal-input srsn-fluid-xs"
                      />
                    </div>
                    <input
                      type="text"
                      placeholder="Company Name*"
                      required
                      value={callbackForm.company}
                      onChange={(e) =>
                        setCallbackForm({ ...callbackForm, company: e.target.value })
                      }
                      className="srsn-modal-input srsn-fluid-xs srsn-mb-12"
                    />

                    <div className="srsn-interest-group srsn-fluid-xs">
                      <b>Interested In</b>
                      <div className="srsn-interest-grid">
                        {[
                          'Address verification and validation intelligence',
                          'Checkout intelligence',
                          'RTO and fraud intelligence',
                          'Others',
                        ].map((label) => (
                          <label key={label} className="srsn-interest-item">
                            <input
                              type="checkbox"
                              checked={callbackForm.interests.includes(label)}
                              onChange={() => toggleInterest(label)}
                            />
                            <span>{label}</span>
                          </label>
                        ))}
                      </div>
                    </div>

                    <button type="submit" className="srsn-otp-btn is-active srsn-fluid-sm-bold">
                      Connect Now
                    </button>
                  </form>
                ) : (
                  <div className="srsn-status-msg srsn-fluid-sm">
                    Thank you! Our Sense expert will reach out within minutes.
                  </div>
                )}
              </div>

              <div className="srsn-modal-art">
                <img
                  src="https://sr-website.shiprocket.in/wp-content/uploads/2024/04/PopupImage.webp"
                  alt="Callback"
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ShiprocketSensePage;
