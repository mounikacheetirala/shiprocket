import SiteFooter from "../../components/Layout/SiteFooter";
import SiteHeader from "../../components/Layout/SiteHeader";
import React, {  } from "react";
import "./DoorstepDelivery.css";

interface PickupFeatureCard {
  title: string;
  descriptionHtml: string;
  icon: string;
}

interface RelatedArticleItem {
  title: string;
  excerpt: string;
  image: string;
  url: string;
}

interface PickupFaqItem {
  id: string;
  question: string;
  answerHtml: string;
}

const PICKUP_CARDS: PickupFeatureCard[] = [
  {
    title: "Courier recommendation engine",
    descriptionHtml:
      "Select the most suitable courier partner using AI-backed recommendations.",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2023/04/icon6.png",
  },
  {
    title: "Real-time order tracking",
    descriptionHtml:
      "Get live updates about your shipments via SMS, email &amp; WhatsApp.",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2023/04/icon7.png",
  },
  {
    title: "Shipping rate calculator",
    descriptionHtml:
      'Quickly plan your eCommerce shipments and estimate courier charges with the <a href="/resources/shipping-rate-calculator">Shipping rate calculator</a>.',
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2023/04/icon8.png",
  },
  {
    title: "Easy returns &amp; refunds",
    descriptionHtml:
      "Accept returns from your order tracking page &amp; process refunds instantly.",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2023/04/icon9.png",
  },
  {
    title: "User-friendly mobile app",
    descriptionHtml:
      "Create a courier pickup from home conveniently with a few taps.",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2023/04/icon10.png",
  },
];

const RELATED_ARTICLES: RelatedArticleItem[] = [
  {
    title: "How to Ship & Sell from your Home? [Updated]",
    excerpt:
      "eCommerce is a thriving business segment in the present times. With the technology boom and increase in digitisation, people have…",
    image: "https://sr-website.shiprocket.in/wp-content/uploads/2017/08/4-1.jpg",
    url: "https://www.shiprocket.in/blog/ship-products-from-home-india/",
  },
  {
    title: "How To Set Up Your Business From Home?",
    excerpt:
      "Generally, when people think of setting up their business, they think about renting real estate, daily commutes, managing employees, and…",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2021/03/15th-March-1-2.jpg",
    url: "https://www.shiprocket.in/blog/set-up-your-business-from-home/",
  },
];

const PICKUP_FAQS: PickupFaqItem[] = [
  {
    id: "faq-question-1659960477644",
    question: "Can I get courier pickup from home?",
    answerHtml:
      'Yes, you can arrange a courier pickup from home using the&nbsp;<a href="https://app.shiprocket.in/newlogin" target="_blank" rel="noreferrer noopener">Shiprocket dashboard</a>.',
  },
  {
    id: "faq-question-1659960491080",
    question: "What is an online courier service?",
    answerHtml:
      "An online courier service allows you to send and receive packages through the internet. It typically involves booking, tracking and managing shipments online for convenience.",
  },
  {
    id: "faq-question-1659960492216",
    question:
      "Which domestic courier offers the most economical home pickup service?",
    answerHtml:
      "Some options include Shiprocket, Delhivery, DTDC and Ecom Express.",
  },
];

const DoorstepDelivery: React.FC = () => {

  return (
    <div id="page" className="srhp-page">
      {/* Sticky Main Header */}
      <SiteHeader />

      <main className="srhp-main">
        {/* 1. Hero Banner */}
        <section className="srhp-hero">
          <div className="srhp-inner srhp-hero__grid">
            <div className="srhp-hero__copy">
              <h1>
                Schedule courier{" "}
                <span className="srhp-grad-text">pickup from home</span>
              </h1>
              <p>
                Running your online business from home? Avail our home pickup
                courier <br />
                service to ship your orders comfortably across India.
              </p>
              <a
                href="https://app.shiprocket.in/newlogin"
                target="_blank"
                rel="noopener noreferrer"
                className="srhp-blue-btn"
              >
                Get started
              </a>
            </div>

            <div className="srhp-hero__media">
              <img
                src="https://sr-website.shiprocket.in/wp-content/uploads/2023/07/banner-3.webp"
                alt="banner"
                width={1212}
                height={907}
              />
            </div>
          </div>
        </section>

        {/* 2. From your home to every home */}
        <section className="srhp-reach">
          <div className="srhp-inner srhp-reach__grid">
            <div className="srhp-reach__copy">
              <h2>
                From your home
                <br />
                <span className="srhp-grad-text">to every home</span>
              </h2>
              <p>
                With 42 courier partners on board, stop depending on a single
                <br />
                courier partner &amp; take your brand to more than
                <br />
                19000 pin codes.
              </p>
            </div>

            <div className="srhp-reach__media">
              <img
                src="https://sr-website.shiprocket.in/wp-content/uploads/2023/07/map-1.webp"
                alt="india map"
              />
            </div>
          </div>
        </section>

        {/* 3. A simplified home pickup courier service */}
        <section className="srhp-features">
          <div className="srhp-inner">
            <div className="srhp-features__head">
              <h2>
                <span className="srhp-grad-text">A simplified</span> home pickup
                courier service
              </h2>
              <p>
                Using our feature-rich platform, arranging courier pickup from
                home is a matter of just a few clicks.
              </p>
            </div>

            <div className="srhp-features__grid">
              {PICKUP_CARDS.map((card) => (
                <div key={card.title} className="srhp-feat-card">
                  <div className="srhp-feat-card__icon">
                    <img src={card.icon} alt="icon" />
                  </div>
                  <h3>{card.title}</h3>
                  <p
                    dangerouslySetInnerHTML={{ __html: card.descriptionHtml }}
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Articles you might be interested in */}
        <section className="srhp-articles">
          <div className="srhp-inner">
            <h2>
              Articles you might{" "}
              <span className="srhp-grad-text">be interested in</span>
            </h2>

            <div className="srhp-articles__grid">
              {RELATED_ARTICLES.map((art) => (
                <article key={art.url} className="srhp-article-card">
                  <a href={art.url} className="srhp-article-card__img">
                    <img src={art.image} alt={art.title} />
                  </a>
                  <div className="srhp-article-card__body">
                    <h4>
                      <a href={art.url}>{art.title}</a>
                    </h4>
                    <p>{art.excerpt}</p>
                    <a href={art.url} className="srhp-article-link">
                      Know more →
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Frequently Asked Questions */}
        <section className="srhp-faqs">
          <div className="srhp-inner">
            <h2>
              Frequently Asked{" "}
              <span className="srhp-grad-text">Questions</span>
            </h2>

            <div className="srhp-faq-list">
              {PICKUP_FAQS.map((faq) => (
                <div key={faq.id} id={faq.id} className="srhp-faq-item">
                  <strong>{faq.question}</strong>
                  <p dangerouslySetInnerHTML={{ __html: faq.answerHtml }} />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. Footer CTA Banner */}
        <section className="srhp-cta">
          <div className="srhp-inner">
            <div className="srhp-cta__box">
              <div className="srhp-cta__copy">
                <h2>
                  Request courier pickup
                  <br />
                  from home today
                </h2>
                <p>
                  Opt for our shipping platform to experience reliable
                  <br />
                  home pickup courier service &amp; grow your eCommerce
                  business.
                </p>
              </div>
              <div className="srhp-cta__action">
                <a
                  href="https://app.shiprocket.in/newlogin"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="srhp-white-btn"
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

export default DoorstepDelivery;
