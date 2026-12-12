import SiteFooter from "../../components/Layout/SiteFooter";
import SiteHeader from "../../components/Layout/SiteHeader";
import React, {  } from "react";
import "./SameDayDelivery.css";
import "../../styles/navbar.css"

interface SameDayBenefitCard {
  title: string;
  icon: string;
}

interface CourierPartnerLogo {
  name: string;
  src: string;
  maxWidth: number;
}

interface CityCoverageItem {
  label: string;
  href: string;
}

interface SameDayFaqItem {
  id: string;
  question: string;
  answerHtml: string;
}

const BENEFIT_CARDS: SameDayBenefitCard[] = [
  {
    title: "Process orders in one day",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2023/04/icon1.png",
  },
  {
    title: "Integrate with multiple sales channels",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2023/04/icon2.png",
  },
  {
    title: "Drive more repeat purchases",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2023/04/icon3.png",
  },
  {
    title: "Reduce your shipping costs",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2023/04/icon4.png",
  },
];

const COURIER_PARTNERS: CourierPartnerLogo[] = [
  {
    name: "Dunzo",
    src: "https://sr-website.shiprocket.in/wp-content/uploads/2022/12/Dunzo_Logo2x.png",
    maxWidth: 184,
  },
  {
    name: "Shadowfax",
    src: "https://sr-website.shiprocket.in/wp-content/uploads/2022/12/shadowfax-logo2x.png",
    maxWidth: 170,
  },
  {
    name: "Borzo",
    src: "https://sr-website.shiprocket.in/wp-content/uploads/2022/12/borzo2x.png",
    maxWidth: 142,
  },
  {
    name: "Xpressbees",
    src: "https://sr-website.shiprocket.in/wp-content/uploads/2022/12/expressbees2x.png",
    maxWidth: 188,
  },
];

const COVERAGE_CITIES: CityCoverageItem[] = [
  { label: "Same Day Delivery in Gurgaon", href: "/same-day-delivery-gurgaon/" },
  { label: "Same Day Delivery in Noida", href: "/same-day-delivery-noida/" },
  {
    label: "Same Day Delivery in Chandigarh",
    href: "/same-day-delivery-chandigarh/",
  },
  { label: "Same Day Delivery in Indore", href: "/same-day-delivery-indore/" },
  {
    label: "Same Day Delivery in Bangalore",
    href: "/same-day-delivery-bangalore/",
  },
  { label: "Same Day Delivery in Kolkata", href: "/same-day-delivery-kolkata/" },
];

const SAME_DAY_FAQS: SameDayFaqItem[] = [
  {
    id: "faq-question-1659960477644",
    question: "Can my orders be delivered in one day?",
    answerHtml:
      "Yes, your orders can be delivered in one day with an express delivery option.",
  },
  {
    id: "faq-question-1659960491080",
    question: "Which couriers offer same-day delivery options?",
    answerHtml:
      "Shiprocket offers multiple courier partners for businesses to provide same-day delivery services.",
  },
  {
    id: "faq-question-1659960492216",
    question: "How can I get same-day delivery courier service for my orders?",
    answerHtml:
      "Go to the Shiprocket Seller panel&gt; Settings&gt; Courier Priority&gt; Fastest&gt; Save Courier Priority.",
  },
  {
    id: "faq-question-1770901874493",
    question: "How does Shiprocket provide same-day delivery services?",
    answerHtml:
      'Shiprocket provides same-day delivery services with several courier partners for eCommerce shipping. Know more about it&nbsp;<a href="https://www.shiprocket.in/features/multiple-shipping-partners/">here</a>.',
  },
];

const SameDayDelivery: React.FC = () => {

  return (
    <div id="page" className="srsd-page">
      {/* Top Promo Strip */}
      {/* <div className="srsd-top-strip" role="banner">
        <div className="srsd-inner srsd-top-strip__inner">
          <p className="srsd-top-strip__text">
            <img
              src="https://sr-website.shiprocket.in/wp-content/uploads/2023/11/speaker.png"
              alt="icon"
              className="srsd-speaker-icon"
            />
            Recharge Now for <strong>&nbsp;₹500&nbsp;</strong> &amp; Get
            <strong>&nbsp;₹1000*&nbsp;</strong> In Your Wallet. Use Code:
            <strong>&nbsp;FLAT500&nbsp;</strong> | Limited Period Offer On First
            Recharge
          </p>
          <div className="srsd-top-strip__cta">
            <span className="srsd-tc">*T&amp;C Apply.</span>
            <a
              href="https://app.shiprocket.in/newlogin?rel=TopStrip"
              target="_blank"
              rel="noopener noreferrer"
              className="srsd-top-strip__link"
            >
              Signup Now
            </a>
          </div>
        </div>
      </div> */}

      {/* Sticky Main Header */}
      <SiteHeader />

      <main className="srsd-main">
        {/* 1. Hero Banner */}
        <section className="srsd-hero">
          <div className="srsd-inner srsd-hero__grid">
            <div className="srsd-hero__copy">
              <h1>
                <span className="srsd-grad-text">Superfast shipping</span>
                <br />
                with same-day delivery service
              </h1>
              <p>
                Delight customers with one-day delivery of orders <br />
                and expedite the shipping process
              </p>
              <a
                href="https://app.shiprocket.in/newlogin"
                target="_blank"
                rel="noopener noreferrer"
                className="srsd-blue-btn"
              >
                Start Shipping
              </a>
            </div>

            <div className="srsd-hero__media">
              <img
                src="https://sr-website.shiprocket.in/wp-content/uploads/2023/07/samedayBanner.webp"
                alt="samedayBanner"
                width={546}
                height={535}
              />
            </div>
          </div>
        </section>

        {/* 2. Deliver faster, better & cheaper */}
        <section className="srsd-benefits">
          <div className="srsd-inner">
            <div className="srsd-benefits__head">
              <h2>
                <span className="srsd-grad-text">Deliver faster,</span> better
                &amp; cheaper
              </h2>
              <p>
                Quick{" "}
                <a href="https://shiprocket2stg.wpengine.com/ecommerce-shipping/">
                  shipping solutions
                </a>{" "}
                for digital-first brands. Improve your eCommerce
                <br />
                order deliveries with Shiprocket.
              </p>
            </div>

            <div className="srsd-benefits__grid">
              {BENEFIT_CARDS.map((b) => (
                <div key={b.title} className="srsd-benefit-card">
                  <div className="srsd-benefit-card__icon">
                    <img src={b.icon} alt="icon" />
                  </div>
                  <h3>{b.title}</h3>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Multiple courier partners */}
        <section className="srsd-partners">
          <div className="srsd-inner srsd-partners__inner">
            <h2>
              <span className="srsd-grad-text">Multiple courier</span> partners
              for same-day delivery
            </h2>
            <p>
              Ship orders with top carriers that offer same-day delivery. With
              multiple{" "}
              <a href="https://shiprocket2stg.wpengine.com/carrier-integrations/">
                courier partners
              </a>
              , <br />
              load distribution becomes easier for your business.
            </p>

            <ul className="srsd-logos-row">
              {COURIER_PARTNERS.map((p) => (
                <li key={p.name}>
                  <img
                    src={p.src}
                    alt={p.name}
                    style={{ maxWidth: `${p.maxWidth}px` }}
                  />
                </li>
              ))}
            </ul>

            <a
              href="https://app.shiprocket.in/newlogin"
              target="_blank"
              rel="noopener noreferrer"
              className="srsd-blue-btn"
            >
              Get Started
            </a>
          </div>
        </section>

        {/* 4. Same Day Delivery Coverage */}
        <section className="srsd-coverage">
          <div className="srsd-inner">
            <h2>Same Day Delivery Coverage</h2>
            <p>
              Check if we deliver in your city! Our service covers major cities
              across India, ensuring your furniture reach their destination
              quickly.
            </p>

            <ul className="srsd-city-grid">
              {COVERAGE_CITIES.map((c) => (
                <li key={c.href}>
                  <a href={c.href}>
                    <span>{c.label}</span>
                    <span>↗</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 5. Frequently Asked Questions */}
        <section className="srsd-faqs">
          <div className="srsd-inner">
            <h2>
              Frequently Asked <span className="srsd-grad-text">Questions</span>
            </h2>

            <div className="srsd-faq-list">
              {SAME_DAY_FAQS.map((faq) => (
                <div key={faq.id} id={faq.id} className="srsd-faq-item">
                  <strong>{faq.question}</strong>
                  <p dangerouslySetInnerHTML={{ __html: faq.answerHtml }} />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. Footer CTA Banner */}
        <section className="srsd-cta">
          <div className="srsd-inner">
            <div className="srsd-cta__box">
              <div className="srsd-cta__copy">
                <h2>Never stop growing</h2>
                <p>
                  Unlock your D2C brand’s growth potential and be unstoppable.
                </p>
              </div>
              <div className="srsd-cta__action">
                <a
                  href="https://app.shiprocket.in/newlogin"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="srsd-white-btn"
                >
                  Let’s go
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <SiteFooter />
    </div>
  );
};

export default SameDayDelivery;
