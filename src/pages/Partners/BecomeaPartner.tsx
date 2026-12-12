import SiteFooter from "../../components/Layout/SiteFooter";
import SiteHeader from "../../components/Layout/SiteHeader";
import React, { useState } from "react";
import "./BecomeaPartner.css";

interface PartnershipBenefitSlide {
  title: string;
  description: string;
  image: string;
}

interface PartnershipStep {
  icon: string;
  heading?: string;
  text: string;
}

interface PartnershipTrack {
  id: string;
  title: string;
  subtitle?: string;
  description: string;
  bgColor: string;
  steps: PartnershipStep[];
  ctaLabel: string;
  ctaUrl: string;
}

interface PartnerFaqItem {
  id: string;
  question: string;
  answer: string;
}

const BRAND_LOGOS = [
  "https://sr-website.shiprocket.in/wp-content/uploads/2025/02/image-1.png",
  "https://sr-website.shiprocket.in/wp-content/uploads/2025/02/image-134.png",
  "https://sr-website.shiprocket.in/wp-content/uploads/2025/02/image-3.png",
  "https://sr-website.shiprocket.in/wp-content/uploads/2025/02/image-4.png",
  "https://sr-website.shiprocket.in/wp-content/uploads/2025/02/image-5.png",
  "https://sr-website.shiprocket.in/wp-content/uploads/2025/02/image.png",
  "https://sr-website.shiprocket.in/wp-content/uploads/2025/02/image-135.png",
  "https://sr-website.shiprocket.in/wp-content/uploads/2025/02/image-136.png",
  "https://sr-website.shiprocket.in/wp-content/uploads/2025/02/image-137.png",
  "https://sr-website.shiprocket.in/wp-content/uploads/2025/02/Mask-group.png",
];

const PARTNERSHIP_BENEFITS: PartnershipBenefitSlide[] = [
  {
    title: "Acquisition & renewal payouts",
    description:
      "Get commissions whenever a user from your platform onboards or renews their plan.",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2025/02/Graphic-2-1.webp",
  },
  {
    title: "Seamless API access",
    description:
      "Integrate powerful tools into your platform for a personalised client experience.",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2025/02/Graphic-3.webp",
  },
  {
    title: "Comprehensive training & knowledge sharing",
    description:
      "Access complete training to ensure smooth integration and clear communication.",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2025/02/Graphic-1-1.webp",
  },
  {
    title: "Exclusive deals & discounts",
    description:
      "Enjoy specially curated discounts and deals for your customer base.",
    image: "https://sr-website.shiprocket.in/wp-content/uploads/2025/02/s1.webp",
  },
  {
    title: "Event sponsorship opportunities",
    description:
      "Take part in exclusive events and co-promote for increased visibility.",
    image: "https://sr-website.shiprocket.in/wp-content/uploads/2025/02/s2.webp",
  },
  {
    title: "Dedicated account manager",
    description:
      "Receive personalised support for seamless partnership management.",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2025/02/Graphic-2.webp",
  },
  {
    title: "Exciting Opportunities for Every Business",
    description:
      "As a service provider, distributor or digital platform, uncover the ideal opportunities to grow and earn.",
    image: "https://sr-website.shiprocket.in/wp-content/uploads/2025/02/s3.webp",
  },
];

const PARTNERSHIP_TRACKS: PartnershipTrack[] = [
  {
    id: "affiliate",
    title: "Affiliate Partnership",
    subtitle: "Earn while helping businesses ship smarter",
    description:
      "Promote our logistics and fulfillment solutions via your blog, social media or email list to drive traffic and help businesses access fast, reliable shipping.",
    bgColor: "#FFF6ED",
    steps: [
      {
        icon: "https://sr-website.shiprocket.in/wp-content/uploads/2025/02/c10.svg",
        heading: "Promote Shiprocket",
        text: "Help us connect with eCommerce businesses.",
      },
      {
        icon: "https://sr-website.shiprocket.in/wp-content/uploads/2025/02/c11.svg",
        heading: "Get paid",
        text: "Earn for every successful referral that results in a sign-up.",
      },
      {
        icon: "https://sr-website.shiprocket.in/wp-content/uploads/2025/02/c12.svg",
        heading: "Future-proof your business",
        text: "Become a affiliate partner",
      },
    ],
    ctaLabel: "Become a affiliate partner",
    ctaUrl: "https://partner.shiprocket.in/",
  },
  {
    id: "channel",
    title: "Channel Partnership",
    description:
      "For businesses already serving eCommerce clients and looking to expand their value proposition.",
    bgColor: "#fffded",
    steps: [
      {
        icon: "https://sr-website.shiprocket.in/wp-content/uploads/2025/02/c1.svg",
        text: "Refer sellers to Shiprocket",
      },
      {
        icon: "https://sr-website.shiprocket.in/wp-content/uploads/2025/02/c2.svg",
        text: "Shiprocket provides API tools and integrations for seamless platform connectivity",
      },
      {
        icon: "https://sr-website.shiprocket.in/wp-content/uploads/2025/02/c3.svg",
        text: "Enable smooth operations and fulfillment for your sellers through Shiprocket’s solutions",
      },
    ],
    ctaLabel: "Become a channel partner",
    ctaUrl:
      "https://docs.google.com/forms/d/1qW3xm6HFW51MlrP3Drh4piiD96QvfVgU2O3zfMBuOEA/viewform?ts=696f4257&edit_requested=true",
  },
  {
    id: "incubators",
    title: "Incubators & Accelerators Partnership",
    description:
      "For platforms, communities, and ecosystem enablers supporting early and growing sellers.",
    bgColor: "#F6FFF0",
    steps: [
      {
        icon: "https://sr-website.shiprocket.in/wp-content/uploads/2025/02/c4.svg",
        text: "Promote exclusive offers such as discounts and cashback rewards",
      },
      {
        icon: "https://sr-website.shiprocket.in/wp-content/uploads/2025/02/c5.svg",
        text: "Collaborate on content, insights, and industry trends",
      },
      {
        icon: "https://sr-website.shiprocket.in/wp-content/uploads/2025/02/c6.svg",
        text: "Drive seller onboarding, engagement, and long-term growth",
      },
    ],
    ctaLabel: "Become a partner",
    ctaUrl:
      "https://docs.google.com/forms/d/1qW3xm6HFW51MlrP3Drh4piiD96QvfVgU2O3zfMBuOEA/viewform?ts=696f4257&edit_requested=true",
  },
];

const PARTNER_FAQS: PartnerFaqItem[] = [
  {
    id: "faq-question-1659960477644",
    question: "Who is the Shiprocket Partner program for?",
    answer:
      "The Shiprocket Partner program is designed for anyone who can refer eCommerce clients to us.",
  },
  {
    id: "faq-question-1659960491080",
    question: "What kind of businesses can I approach for partnerships?",
    answer:
      "You can approach anyone who is doing business and requires logistics services.",
  },
  {
    id: "faq-question-1659960492216",
    question: "How will I be able to track my referrals?",
    answer:
      "You can track your referrals through an exclusive dashboard designed to monitor your referral journey.",
  },
  {
    id: "faq-question-1770901874493",
    question: "How will the payouts be processed?",
    answer:
      "The payment cycle operates on a 30-day basis. Once KYC is completed, partners must raise an invoice and upload it to the portal. The payout will be processed within 30 days of the invoice submission.",
  },
  {
    id: "faq-question-1770981395220",
    question: "How can I refer sellers?",
    answer:
      "To help you refer new sellers, sign-ups are facilitated through the UTM. Simply publish your referral link, and you’re all set. For reactivating previous sellers, just provide their company ID, and the process is complete.",
  },
  {
    id: "faq-question-1770981413269",
    question: "Will there be any commission for channel partnerships?",
    answer:
      "No, there is no commission associated with channel partnerships.",
  },
  {
    id: "faq-question-1770981431456",
    question: "How do we raise tickets in case of any query?",
    answer:
      "For any queries, please send an email to partnersupport@shiprocket.com.",
  },
];

const PartnersPage: React.FC = () => {
  const [benefitStartIdx, setBenefitStartIdx] = useState<number>(0);
  const [popupOpen, setPopupOpen] = useState<boolean>(false);
  const [fullName, setFullName] = useState<string>("");
  const [companyName, setCompanyName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [contactNumber, setContactNumber] = useState<string>("");
  const [address, setAddress] = useState<string>("");
  const [services, setServices] = useState<string>("");
  const [about, setAbout] = useState<string>("");
  const [franchise, setFranchise] = useState<string>("");
  const [formSubmitted, setFormSubmitted] = useState<boolean>(false);

  const visibleBenefits = [
    PARTNERSHIP_BENEFITS[benefitStartIdx % PARTNERSHIP_BENEFITS.length],
    PARTNERSHIP_BENEFITS[(benefitStartIdx + 1) % PARTNERSHIP_BENEFITS.length],
    PARTNERSHIP_BENEFITS[(benefitStartIdx + 2) % PARTNERSHIP_BENEFITS.length],
  ];

  const handlePopupSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormSubmitted(true);
  };

  return (
    <div id="page" className="pr-page">
      {/* Fixed Navbar while scrolling down */}
      <SiteHeader />

      <main className="pr-main">
        {/* 1. Hero Section */}
        <section className="pr-hero">
          <div className="pr-inner pr-hero__grid">
            <div className="pr-hero__copy">
              <h1>
                Let’s become <br />
                partners in growth
              </h1>
              <p>
                Our partnership program earns you lucrative commissions and gives{" "}
                <br />
                you better opportunities to grow your business.
              </p>
              <a
                href="https://partner.shiprocket.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="pr-blue-btn"
              >
                Become a partner
              </a>
            </div>

            <div className="pr-hero__media">
              <img
                src="https://sr-website.shiprocket.in/wp-content/uploads/2025/02/img-1.webp"
                alt="img"
              />
            </div>
          </div>
        </section>

        {/* 2. Join 3,000+ Brands Logo Strip */}
        <section className="pr-brands">
          <div className="pr-inner">
            <h2>Join 3,000+ brands powering their growth</h2>
            <div className="pr-brands__row">
              {BRAND_LOGOS.map((logo, idx) => (
                <div key={idx} className="pr-brand-pill">
                  <img src={logo} alt="logo" />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Grow Faster With Exclusive Partnerships */}
        <section className="pr-benefits">
          <div className="pr-inner">
            <div className="pr-benefits__head">
              <div>
                <h2>Grow Faster With Exclusive Partnerships</h2>
                <p>
                  Unlock benefits, maximise revenue and accelerate your growth
                  with our exclusive partnership programme.
                </p>
              </div>
              <div className="pr-benefits__arrows">
                <button
                  type="button"
                  aria-label="Previous benefits"
                  onClick={() =>
                    setBenefitStartIdx((prev) =>
                      prev === 0
                        ? PARTNERSHIP_BENEFITS.length - 1
                        : prev - 1
                    )
                  }
                >
                  ←
                </button>
                <button
                  type="button"
                  aria-label="Next benefits"
                  onClick={() =>
                    setBenefitStartIdx(
                      (prev) => (prev + 1) % PARTNERSHIP_BENEFITS.length
                    )
                  }
                >
                  →
                </button>
              </div>
            </div>

            <div className="pr-benefits__grid">
              {visibleBenefits.map((b) => (
                <div key={b.title} className="pr-benefit-card">
                  <h3>{b.title}</h3>
                  <p>{b.description}</p>
                  <img src={b.image} alt={b.title} />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Partnership Tracks (Affiliate, Channel, Incubators & Accelerators) */}
        <section className="pr-tracks">
          <div className="pr-inner">
            <div className="pr-tracks__head">
              <h2>Exciting Opportunities for Every Business</h2>
              <p>
                As a service provider, distributor or digital platform, uncover
                the ideal opportunities to grow and earn.
              </p>
            </div>

            <div className="pr-tracks__stack">
              {PARTNERSHIP_TRACKS.map((track) => (
                <div
                  key={track.id}
                  className="pr-track-card"
                  style={{ backgroundColor: track.bgColor }}
                >
                  <h3>{track.title}</h3>
                  {track.subtitle && <h4>{track.subtitle}</h4>}
                  <p className="pr-track-card__desc">{track.description}</p>

                  <h4>How it works:</h4>
                  <div className="pr-track-steps">
                    {track.steps.map((st, idx) => (
                      <div key={idx} className="pr-track-step">
                        <img src={st.icon} alt="" />
                        {st.heading && <h5>{st.heading}</h5>}
                        <p>{st.text}</p>
                      </div>
                    ))}
                  </div>

                  <div className="pr-track-card__cta">
                    <a
                      href={track.ctaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="pr-blue-btn"
                    >
                      {track.ctaLabel}
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Dark CTA Section */}
        <section className="pr-dark-cta">
          <div className="pr-inner">
            <div className="pr-dark-cta__box">
              <div className="pr-dark-cta__copy">
                <h2>Ready to Join a Growth-Driven Partner Ecosystem?</h2>
                <p>
                  See how fast your business can grow with partnerships that
                  unlock new revenue streams and keep you ahead of the
                  competition.
                </p>
                <a
                  href="https://partner.shiprocket.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pr-white-btn"
                >
                  Partner with us
                </a>
              </div>
              <div className="pr-dark-cta__media">
                <img
                  src="https://sr-website.shiprocket.in/wp-content/uploads/2025/02/Group-222539.webp"
                  alt=""
                />
              </div>
            </div>
          </div>
        </section>

        {/* 6. FAQs */}
        <section className="pr-faqs">
          <div className="pr-inner">
            <h2>
              Frequently Asked <span className="pr-grad-text">Questions</span>
            </h2>

            <div className="pr-faq-list">
              {PARTNER_FAQS.map((faq) => (
                <div key={faq.id} id={faq.id} className="pr-faq-item">
                  <strong>{faq.question}</strong>
                  <p>{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Partner Application Modal */}
      {popupOpen && (
        <div
          className="pr-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Partner Application Form"
        >
          <div className="pr-modal">
            <div className="pr-modal__head">
              <h3>Become a valued partner and unlock exclusive benefits.</h3>
              <button
                type="button"
                aria-label="Close popup"
                onClick={() => {
                  setPopupOpen(false);
                  setFormSubmitted(false);
                }}
                className="pr-modal__close"
              >
                ×
              </button>
            </div>

            <div className="pr-modal__body">
              <form onSubmit={handlePopupSubmit} className="pr-modal__form">
                <input
                  type="text"
                  placeholder="Full Name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  required
                />
                <input
                  type="text"
                  placeholder="Company Name"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  required
                />
                <input
                  type="email"
                  placeholder="E-mail"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <input
                  type="tel"
                  maxLength={10}
                  placeholder="Contact Number"
                  value={contactNumber}
                  onChange={(e) =>
                    setContactNumber(e.target.value.replace(/\D/g, ""))
                  }
                  required
                />
                <textarea
                  rows={3}
                  placeholder="Address, City, Pincode, State"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  required
                />
                <input
                  type="text"
                  placeholder="What services do you offer?"
                  value={services}
                  onChange={(e) => setServices(e.target.value)}
                  required
                />
                <input
                  type="text"
                  placeholder="Tell us about your business (100 words)"
                  value={about}
                  onChange={(e) => setAbout(e.target.value)}
                  required
                />
                <select
                  value={franchise}
                  onChange={(e) => setFranchise(e.target.value)}
                  required
                >
                  <option value="">Are you looking for a franchise?</option>
                  <option value="Yes">Yes</option>
                  <option value="No">No</option>
                </select>
                <button type="submit" className="pr-blue-btn">
                  submit
                </button>
                {formSubmitted && (
                  <p className="pr-modal__success">
                    Thank you! Your partnership inquiry has been recorded.
                  </p>
                )}
              </form>
              <div className="pr-modal__visual">
                <img
                  src="https://sr-website.shiprocket.in/wp-content/uploads/2023/05/growth.png"
                  alt=""
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <SiteFooter />
    </div>
  );
};

export default PartnersPage;
