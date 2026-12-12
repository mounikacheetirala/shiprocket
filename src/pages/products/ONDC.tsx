import React, { useState } from 'react';
import './ONDC.css';

interface BenefitCard {
  title: string;
  description: string;
  icon: string;
}

interface StepItem {
  number: number;
  title: string;
  description: string;
}

interface FaqItem {
  question: string;
  answer: string[];
}

const BENEFIT_CARDS: BenefitCard[] = [
  {
    title: 'Maximum reach',
    description: 'Exposure to a large and diverse buyer base',
    icon: 'https://sell.shiprocket.in/wp-content/uploads/2023/07/ondc-icons-6.svg',
  },
  {
    title: 'Fair opportunity',
    description: 'No preferential selling of private labels',
    icon: 'https://sell.shiprocket.in/wp-content/uploads/2023/07/ondc-icons-5.svg',
  },
  {
    title: 'No restrictions',
    description: 'ONDC’s open network allows anyone to sell online',
    icon: 'https://sell.shiprocket.in/wp-content/uploads/2023/07/ondc-icons-4.svg',
  },
  {
    title: 'Know your customer',
    description: 'Complete visibility of customers across the platform',
    icon: 'https://sell.shiprocket.in/wp-content/uploads/2023/07/ondc-icons-3.svg',
  },
  {
    title: 'Additional revenue',
    description: 'New revenue opportunities resulting from a wider reach',
    icon: 'https://sell.shiprocket.in/wp-content/uploads/2023/07/ondc-icons-2.svg',
  },
  {
    title: 'Convenient operations',
    description: 'Customisable terms to operate as per your needs',
    icon: 'https://sell.shiprocket.in/wp-content/uploads/2023/07/ondc-icons-1.svg',
  },
];

const JOIN_PERKS = [
  'No upfront cost for integration to the ONDC network (Limited Period Offer)',
  'Lower customer acquisition cost (CAC)',
  'End-to-end tech and operation support',
  'Lowest commission on conversion',
];

const GETTING_STARTED_STEPS: StepItem[] = [
  {
    number: 1,
    title: 'Signup',
    description: 'Fill out and submit the signup form.',
  },
  {
    number: 2,
    title: 'Sign the agreement',
    description: 'Sign the seller agreement to initiate onboarding.',
  },
  {
    number: 3,
    title: 'One-click integration',
    description: 'Avail easy integration through your OMS.',
  },
];

const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'What is ONDC?',
    answer: [
      'The Open Network for Digital Commerce (ONDC) is a network based on an open protocol that facilitates discovery, purchase and engagement with local commerce across various verticals, including but not limited to grocery, food ordering, fashion and travel, through any network-enabled application.',
    ],
  },
  {
    question: 'What is the aim of ONDC?',
    answer: [
      'ONDC, the Department for Promotion of Industry and Internal Trade (DPIIT) initiative, aims to create new opportunities, promote fair competition by restraining digital monopolies, and help small and medium enterprises establish their digital presence.',
    ],
  },
  {
    question: 'What are the features of ONDC?',
    answer: [
      'Popularly termed UPI of e-commerce, ONDC seeks to democratise digital commerce, moving it from a platform-centric model to an open network.',
      'Here are some of the most talked about features of ONDC:',
      '1. The network aims to create a level playing field for e-commerce players of all sizes and domains.',
      '2. The platform enables merchants to save their data to build credit history and reach buyers.',
      '3. ONDC allows sellers and buyers to be digitally visible and transact through an open network, regardless of their platform or application.',
      '4. The network is created with the objective to digitise the entire value chain, standardise operations, and facilitate inclusive e-commerce.',
      '5. The network shall take all the necessary steps to ensure the confidentiality and privacy of data.',
    ],
  },
  {
    question: 'Why should I choose Shiprocket?',
    answer: [
      "Shiprocket, India's leading and trusted all-in-one eCommerce shipping solution provider, is not only known for keeping pace with the latest industry trends but also for coming up with industry-first initiatives.",
      'With Shiprocket, you can easily leverage the unparalleled potential of ONDC to widen your reach and increase the bottom line at no upfront cost. You can count on us to help you with the much-needed technical and operational support and enable you to make the most of ONDC opportunities.',
    ],
  },
  {
    question: 'How much time does it take to be visible on the network?',
    answer: [
      'It depends on various factors, such as your existing setup. Please fill up the form or email us, and someone from our team will contact you to update you on the same and proceed with your request.',
    ],
  },
  {
    question: 'What are your charges?',
    answer: [
      'You only need to pay a nominal conversion fee and courier charges. Our representatives will get in touch with you for the charges once you fill the form.',
    ],
  },
];

export const ShiprocketOndcPage: React.FC = () => {
  const [popupOpen, setPopupOpen] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    ondcName: '',
    ondcEmail: '',
    ondcNumber: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const openModal = () => {
    setSubmitted(false);
    setErrors({});
    setPopupOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (!formData.ondcName.trim()) {
      nextErrors.ondcName = 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(formData.ondcEmail.trim())) {
      nextErrors.ondcEmail = 'Please enter a valid company email.';
    }
    if (formData.ondcNumber.replace(/\D/g, '').length !== 10) {
      nextErrors.ondcNumber = 'Please enter a valid 10-digit mobile number.';
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setSubmitted(true);
    }
  };

  return (
    <div id="page" className="srondc-site">
      {/* HEADER */}
      <header className="srondc-header">
        <div className="srondc-container">
          <div className="srondc-header-row">
            <a href="https://sell.shiprocket.in/" className="srondc-logo">
              <img
                src="https://sell.shiprocket.in/wp-content/uploads/2023/07/shiprocket_logo.svg"
                alt="Shiprocket"
              />
            </a>

            <button
              type="button"
              onClick={openModal}
              className="srondc-header-cta srondc-fluid-btn"
            >
              Try For Free
            </button>
          </div>
        </div>
      </header>

      <main id="primary" className="srondc-main">
        {/* HERO BANNER */}
        <section className="srondc-hero">
          <div className="srondc-container">
            <div className="srondc-hero-grid">
              <div className="srondc-hero-copy">
                <h1 className="srondc-hero-title srondc-fluid-h1">
                  Accelerate your growth with{' '}
                  <span className="srondc-darkblue-gradient">ONDC</span>
                </h1>
                <p className="srondc-hero-sub srondc-fluid-body-lg">
                  Integrate with ONDC easily to reach millions of buyers and unlock additional
                  growth opportunities.
                </p>
                <button
                  type="button"
                  onClick={openModal}
                  className="srondc-blue-btn srondc-fluid-btn"
                >
                  Get started now
                </button>
              </div>

              <div className="srondc-hero-media">
                <img
                  src="https://sell.shiprocket.in/wp-content/uploads/2023/07/ondcBanner.png"
                  alt="Shiprocket ONDC Seller Growth"
                />
              </div>
            </div>
          </div>
        </section>

        {/* WHY ONDC IS THE BEST MATCH (6-CARD GRID) */}
        <section className="srondc-benefits-section">
          <div className="srondc-container">
            <div className="srondc-section-head">
              <h2 className="srondc-h2 srondc-fluid-h2">
                Why ONDC is the best match for <br />
                your <span className="srondc-darkblue-gradient">eCommerce business</span>
              </h2>
              <p className="srondc-section-sub srondc-fluid-body">
                Get the level-playing field to compete with leading eCommerce companies <br />
                and enhance your online visibility.
              </p>
            </div>

            <div className="srondc-cards-grid">
              {BENEFIT_CARDS.map((card) => (
                <div key={card.title} className="srondc-benefit-card">
                  <div className="srondc-icon-wrap">
                    <img src={card.icon} alt={card.title} />
                  </div>
                  <h3 className="srondc-card-title srondc-fluid-h3">{card.title}</h3>
                  <p className="srondc-card-desc srondc-fluid-body">{card.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* JOIN THE ONDC NETWORK FOR FREE */}
        <section className="srondc-join-section">
          <div className="srondc-container">
            <div className="srondc-join-box">
              <div className="srondc-join-copy">
                <h2 className="srondc-h2 srondc-fluid-h2">
                  Join the <span className="srondc-darkblue-gradient">ONDC</span> network for{' '}
                  <span className="srondc-darkblue-gradient">free</span>
                </h2>
                <p className="srondc-join-desc srondc-fluid-body">
                  With Shiprocket, you only pay a nominal conversion fee and courier charges.
                  Everything else, such as onboarding, tech support, and tracking, is{' '}
                  <strong>free!</strong>
                </p>

                <ul className="srondc-perk-list">
                  {JOIN_PERKS.map((perk) => (
                    <li key={perk} className="srondc-perk-item srondc-fluid-body">
                      <span className="srondc-tick-badge" aria-hidden="true">
                        ✓
                      </span>
                      <span>{perk}</span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={openModal}
                  className="srondc-blue-btn srondc-fluid-btn"
                >
                  Join today
                </button>
              </div>

              <div className="srondc-join-media">
                <img
                  src="https://sell.shiprocket.in/wp-content/uploads/2023/07/ondcPromo.svg"
                  alt="Join ONDC Promo"
                />
              </div>
            </div>
          </div>
        </section>

        {/* GET STARTED IN 3 EASY STEPS */}
        <section className="srondc-timeline-section">
          <div className="srondc-container">
            <div className="srondc-timeline-header">
              <h2 className="srondc-h2 srondc-fluid-h2">
                <span className="srondc-darkblue-gradient">Get Started</span> in 3 easy steps
              </h2>
            </div>

            <div className="srondc-timeline-grid">
              <div className="srondc-timeline-media">
                <img
                  src="https://sell.shiprocket.in/wp-content/uploads/2023/07/man.png"
                  alt="Seller onboarding"
                />
              </div>

              <div className="srondc-timeline-col">
                <div className="srondc-steps-stack">
                  {GETTING_STARTED_STEPS.map((step, idx) => {
                    const isLast = idx === GETTING_STARTED_STEPS.length - 1;
                    return (
                      <div key={step.number} className="srondc-step-row">
                        <div className={`srondc-count-wrap ${isLast ? 'is-last' : ''}`}>
                          <span className="srondc-count-circle srondc-fluid-sm-bold">
                            {step.number}
                          </span>
                        </div>
                        <div className="srondc-step-copy">
                          <h4 className="srondc-step-title srondc-fluid-h4">{step.title}</h4>
                          <p className="srondc-step-desc srondc-fluid-body">{step.description}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="srondc-timeline-cta">
                  <button
                    type="button"
                    onClick={openModal}
                    className="srondc-blue-btn srondc-fluid-btn"
                  >
                    Signup now
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FREQUENTLY ASKED QUESTIONS */}
        <section className="srondc-faq-section">
          <div className="srondc-container">
            <h2 className="srondc-h2 srondc-fluid-h2 srondc-mb-36">
              Frequently asked <span className="srondc-darkblue-gradient">questions</span>
            </h2>

            <div className="srondc-faq-list">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div
                    key={item.question}
                    className={`srondc-faq-item ${isOpen ? 'is-open' : ''}`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="srondc-faq-question srondc-fluid-h4"
                    >
                      <strong>{item.question}</strong>
                      <span className="srondc-faq-toggle">{isOpen ? '−' : '+'}</span>
                    </button>
                    {isOpen && (
                      <div className="srondc-faq-answer srondc-fluid-body">
                        {item.answer.map((paragraph, pIdx) => (
                          <p key={pIdx}>{paragraph}</p>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="srondc-footer">
        <div className="srondc-container">
          <ul className="srondc-contact-list">
            <li className="srondc-contact-item is-mail">
              <a
                href="mailto:supportondc@shiprocket.com"
                target="_blank"
                rel="noreferrer"
                className="srondc-fluid-sm"
              >
                supportondc@shiprocket.com
              </a>
            </li>
            <li className="srondc-contact-item is-mail">
              <a
                href="mailto:escalationONDC@shiprocket.com"
                target="_blank"
                rel="noreferrer"
                className="srondc-fluid-sm"
              >
                escalationONDC@shiprocket.com
              </a>
            </li>
            <li className="srondc-contact-item is-tel">
              <a href="tel:+918860542050" className="srondc-fluid-sm">
                8860542050
              </a>
            </li>
          </ul>

          <div className="srondc-copyright-row srondc-fluid-xs">
            <p>© 2026 Shiprocket. All rights reserved.</p>
            <div className="srondc-legal-links">
              <a href="https://sell.shiprocket.in/privacy-policy/">Privacy Policy</a>
              <span className="srondc-sep">|</span>
              <a href="https://sell.shiprocket.in/policy-compliance/">Compliance</a>
              <span className="srondc-sep">|</span>
              <a href="https://sell.shiprocket.in/terms-and-conditions/">Terms &amp; Conditions</a>
            </div>
          </div>
        </div>
      </footer>

      {/* JOIN THE ONDC NETWORK MODAL */}
      {popupOpen && (
        <div className="srondc-modal-overlay" onClick={() => setPopupOpen(false)}>
          <div className="srondc-modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="srondc-modal-head">
              <h3 className="srondc-modal-title srondc-fluid-h3">Join the ONDC network</h3>
              <button
                type="button"
                onClick={() => setPopupOpen(false)}
                className="srondc-modal-close"
                aria-label="Close modal"
              >
                <img
                  src="https://sell.shiprocket.in/wp-content/uploads/2023/07/crossSymbol.svg"
                  alt="Close"
                />
              </button>
            </div>

            <div className="srondc-modal-body">
              <div className="srondc-form-col">
                {!submitted ? (
                  <form onSubmit={handleSubmit} noValidate>
                    <div className="srondc-field-group">
                      <input
                        type="text"
                        placeholder="Full Name"
                        value={formData.ondcName}
                        onChange={(e) =>
                          setFormData({ ...formData, ondcName: e.target.value })
                        }
                        className="srondc-input srondc-fluid-sm"
                      />
                      {errors.ondcName && (
                        <small className="srondc-err">{errors.ondcName}</small>
                      )}
                    </div>

                    <div className="srondc-field-group">
                      <input
                        type="email"
                        placeholder="Company Email"
                        value={formData.ondcEmail}
                        onChange={(e) =>
                          setFormData({ ...formData, ondcEmail: e.target.value })
                        }
                        className="srondc-input srondc-fluid-sm"
                      />
                      {errors.ondcEmail && (
                        <small className="srondc-err">{errors.ondcEmail}</small>
                      )}
                    </div>

                    <div className="srondc-field-group">
                      <input
                        type="tel"
                        maxLength={10}
                        placeholder="Mobile Number"
                        value={formData.ondcNumber}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            ondcNumber: e.target.value.replace(/\D/g, '').slice(0, 10),
                          })
                        }
                        className="srondc-input srondc-fluid-sm"
                      />
                      {errors.ondcNumber && (
                        <small className="srondc-err">{errors.ondcNumber}</small>
                      )}
                    </div>

                    <button
                      type="submit"
                      className="srondc-submit-btn srondc-fluid-btn"
                    >
                      Submit
                    </button>
                  </form>
                ) : (
                  <div className="srondc-success-box">
                    <div className="srondc-success-check">✓</div>
                    <h4 className="srondc-fluid-h4">Application Received</h4>
                    <p className="srondc-fluid-sm">
                      Thank you! Our ONDC onboarding team will contact you shortly.
                    </p>
                  </div>
                )}
              </div>

              <div className="srondc-modal-art">
                <img
                  src="https://sell.shiprocket.in/wp-content/uploads/2023/07/popupBanner.png"
                  alt="Join ONDC"
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ShiprocketOndcPage;
