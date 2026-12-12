import CompactFooter from "../../components/Layout/CompactFooter";
import CompactHeader from "../../components/Layout/CompactHeader";
import React, { useState } from 'react';
import './DeliveryBoost.css';

interface FeatureBenefit {
  text: string;
  icon: string;
}

interface TestimonialCard {
  name: string;
  company: string;
  quote: string;
}

const FEATURES_LIST: FeatureBenefit[] = [
  {
    text: 'AI backed buyer whatsapp communication',
    icon: 'https://sr-website.shiprocket.in/wp-content/uploads/2023/07/AI-backed-icon.svg',
  },
  {
    text: 'Increase revenue & reduce RTO cost',
    icon: 'https://sr-website.shiprocket.in/wp-content/uploads/2023/07/Increase-revenue-icon.svg',
  },
  {
    text: 'On panel call buyer option',
    icon: 'https://sr-website.shiprocket.in/wp-content/uploads/2023/07/On-panel-icon.svg',
  },
  {
    text: 'Better delivery performance',
    icon: 'https://sr-website.shiprocket.in/wp-content/uploads/2023/07/Better-delivery-icon.svg',
  },
  {
    text: 'Visibility of extra revenue earned',
    icon: 'https://sr-website.shiprocket.in/wp-content/uploads/2023/07/Visibility-of-extra-icon.svg',
  },
  {
    text: 'Save time, effort & money',
    icon: 'https://sr-website.shiprocket.in/wp-content/uploads/2023/07/Save-time-icon.svg',
  },
];

const CLIENT_TESTIMONIALS: TestimonialCard[] = [
  {
    name: 'Sumit Upadhyay',
    company: 'Owner, Mine Desire Hub',
    quote:
      'We started using Delivery Boost feature which is extremely fruitful and helped to increase revenue by delivery of NDR shipments and helped to increase the revenue. We have, and will continue to, recommend your services to other companies and contacts. Our team could not be more satisfied with the impact delivery boost provides.',
  },
  {
    name: 'Vijay Kumar Jain',
    company: 'Owner, Bookkish',
    quote:
      'Shiprocket delivery boost has made our order’s RTO rate less than 1%, It’s saved us a lot of time & money Highly recommend it to other brands',
  },
];

export const ShiprocketDeliveryBoostPage: React.FC = () => {
  const [whatsappNumber, setWhatsappNumber] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [popupOpen, setPopupOpen] = useState(false);
  const [responseText, setResponseText] = useState('');

  const isValidPhone = /^[6-9]\d{9}$/.test(whatsappNumber);

  const handlePhoneChange = (val: string) => {
    const cleaned = val.replace(/\D/g, '').slice(0, 10);
    setWhatsappNumber(cleaned);
    if (cleaned.length === 0) {
      setErrorMsg(null);
    } else if (cleaned.length < 10) {
      setErrorMsg('Phone number should be 10 digits.');
    } else if (!/^[6-9]\d{9}$/.test(cleaned)) {
      setErrorMsg('Please enter a valid Indian mobile number.');
    } else {
      setErrorMsg(null);
    }
  };

  const handleStartDemo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[6-9]\d{9}$/.test(whatsappNumber)) {
      setErrorMsg(
        whatsappNumber.length < 10
          ? 'Phone number should be 10 digits.'
          : 'Please enter a valid Indian mobile number.'
      );
      return;
    }
    setErrorMsg(null);
    setResponseText(`Delivery Boost WhatsApp demo sent to +91 ${whatsappNumber}.`);
    setPopupOpen(true);
  };

  const closePopup = () => {
    setPopupOpen(false);
    setWhatsappNumber('');
    setResponseText('');
    setErrorMsg(null);
  };

  return (
    <div id="page" className="srdb-site">
      {/* MAIN GLOBAL HEADER */}
      <CompactHeader />

      {/* DELIVERY BOOST SUB-HEADER */}
      <div className="srdb-sub-header">
        <div className="srdb-container">
          <div className="srdb-sub-row">
            <a href="/delivery-boost/" className="srdb-sub-logo">
              <img
                src="https://sr-website.shiprocket.in/wp-content/uploads/2023/11/Delivery-Boost.svg"
                alt="Delivery Boost"
              />
            </a>
          </div>
        </div>
      </div>

      <main id="primary" className="srdb-main">
        {/* HERO BANNER WITH WHATSAPP DEMO INPUT & FEATURES */}
        <section
          className="srdb-hero"
          style={{
            backgroundImage:
              'url(https://sr-website.shiprocket.in/wp-content/uploads/2023/07/bg-delivery-boost.webp)',
          }}
        >
          <div className="srdb-container">
            <div className="srdb-hero-inner">
              <h1 className="srdb-hero-title srdb-fluid-h1">
                Experience the power of{' '}
                <span className="srdb-gold-purple-grad">Delivery Boost</span>{' '}
                <img
                  src="https://sr-website.shiprocket.in/wp-content/uploads/2023/07/chat-bot-icon.svg"
                  alt=""
                  className="srdb-bot-icon"
                />
              </h1>

              <p className="srdb-hero-sub srdb-fluid-body-lg">
                AI-driven solution that turbocharges your revenue and delivery performance.
              </p>

              <form onSubmit={handleStartDemo} className="srdb-demo-form-row" noValidate>
                <div className="srdb-number-box">
                  <span className="srdb-prefix srdb-fluid-sm">IND(+91)</span>
                  <input
                    type="tel"
                    inputMode="numeric"
                    maxLength={10}
                    placeholder="Add WhatsApp Number"
                    aria-label="WhatsApp Number"
                    value={whatsappNumber}
                    onChange={(e) => handlePhoneChange(e.target.value)}
                    className="srdb-tel-input srdb-fluid-sm"
                  />
                </div>

                <button
                  type="submit"
                  disabled={!isValidPhone}
                  className={`srdb-demo-btn srdb-fluid-btn ${isValidPhone ? 'is-enabled' : ''}`}
                >
                  Start Demo
                </button>
              </form>

              {errorMsg && (
                <div className="srdb-error-text srdb-fluid-xs" role="alert">
                  {errorMsg}
                </div>
              )}

              <h3 className="srdb-features-heading srdb-fluid-h4">Features and Benefits</h3>

              <ul className="srdb-features-list">
                {FEATURES_LIST.map((feat) => (
                  <li key={feat.text} className="srdb-feature-item srdb-fluid-sm">
                    <img src={feat.icon} alt="" />
                    <span>{feat.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* CLIENT TESTIMONIALS */}
        <section className="srdb-testi-section">
          <div className="srdb-container">
            <h2 className="srdb-testi-heading srdb-fluid-h2">
              Our Client <span className="srdb-gold-purple-grad">Experiences</span>
            </h2>

            <div className="srdb-testi-grid">
              {CLIENT_TESTIMONIALS.map((item) => (
                <article key={item.name} className="srdb-testi-card">
                  <img
                    src="https://sr-website.shiprocket.in/wp-content/uploads/2023/11/client-icon.svg"
                    alt=""
                    className="srdb-client-icon"
                  />
                  <div className="srdb-testi-name srdb-fluid-h4">{item.name}</div>
                  <div className="srdb-testi-company srdb-fluid-xs">{item.company}</div>
                  <p className="srdb-testi-quote srdb-fluid-sm">{item.quote}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* FULL 5-COLUMN FOOTER */}
      <CompactFooter />

      {/* CONFIRMATION POPUP */}
      {popupOpen && (
        <div className="srdb-modal-overlay" onClick={closePopup}>
          <div className="srdb-modal-card" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              onClick={closePopup}
              className="srdb-modal-close"
              aria-label="Close"
            >
              <img
                src="https://sr-website.shiprocket.in/wp-content/uploads/2023/03/crossSymbol.svg"
                alt="Close"
              />
            </button>
            <img
              src="https://sr-website.shiprocket.in/wp-content/uploads/2024/05/tickCircle.svg"
              alt="Confirmed"
              className="srdb-tick-icon"
            />
            <h3 className="srdb-popup-msg srdb-fluid-h4">{responseText}</h3>
          </div>
        </div>
      )}
    </div>
  );
};

export default ShiprocketDeliveryBoostPage;
