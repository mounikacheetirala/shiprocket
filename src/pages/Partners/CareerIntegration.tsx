import SiteFooter from "../../components/Layout/SiteFooter";
import SiteHeader from "../../components/Layout/SiteHeader";
import React, { useState } from "react";
import "./CareerIntegration.css";

interface CarrierSpecRow {
  label: string;
  value: string;
}

interface CarrierCardItem {
  name: string;
  logo: string;
  logoAlt: string;
  description: string;
  specs: CarrierSpecRow[];
  integrateUrl: string;
}

interface SellerQuoteSlide {
  name: string;
  company: string;
  quote: string;
  quoteIcon: string;
  avatar?: string;
  sideImage: string;
}

interface CarrierFaqItem {
  id: string;
  question: string;
  answer: string;
}

const LEFT_BANNER_LOGOS = [
  "https://sr-website.shiprocket.in/wp-content/uploads/2023/11/India-Post.png",
  "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/carrier-logo-1.png",
  "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/carrier-logo-2.png",
  "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/carrier-logo-4.png",
];

const RIGHT_BANNER_LOGOS = [
  "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/carrier-logo-5.png",
  "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/carrier-logo-6.png",
  "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/carrier-logo-7.png",
  "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/carrier-logo-8.png",
];

const CARRIER_CARDS: CarrierCardItem[] = [
  {
    name: "Xpressbees",
    logo: "https://sr-website.shiprocket.in/wp-content/uploads/2023/02/crl-5.png",
    logoAlt: "Xpressbees",
    description:
      "Xpressbees, one of the fastest growing express logistics service providers in India, specialise in providing same/next day delivery, cash on delivery, reverse pickup, and reverse shipping.",
    specs: [
      { label: "Serviceability:", value: "20000 pin codes" },
      { label: "Cash on delivery:", value: "Yes" },
      { label: "Tracking:", value: "Yes" },
      { label: "International courier facility:", value: "No" },
      { label: "Domestic courier facility:", value: "Yes" },
    ],
    integrateUrl: "/carrier-integrations/xpressbees/",
  },
  {
    name: "Delhivery",
    logo: "https://sr-website.shiprocket.in/wp-content/uploads/2023/02/crl-2.png",
    logoAlt: "Delhivery",
    description:
      "Delhivery, India’s fastest growing courier company, with same/next day delivery capabilities. It services over 18000 pin codes in India, offering 48-96 hour deliveries for long-distance orders.",
    specs: [
      { label: "Serviceability:", value: "18000 pin codes" },
      { label: "Cash on delivery:", value: "Yes" },
      { label: "Tracking:", value: "Yes" },
      { label: "International courier facility:", value: "No" },
      { label: "Domestic courier facility:", value: "Yes" },
    ],
    integrateUrl: "/carrier-integrations/delhivery/",
  },
  {
    name: "Ecom Express",
    logo: "https://sr-website.shiprocket.in/wp-content/uploads/2023/05/ecomExpress.png",
    logoAlt: "Ecom Express",
    description:
      "Ecom Express is a leading logistics solutions provider that offers end-to-end services. It focuses on delivery capability, scalability, customisation and sustainability.",
    specs: [
      { label: "Serviceability:", value: "27000 pin codes" },
      { label: "Cash on delivery:", value: "Yes" },
      { label: "Tracking:", value: "Yes" },
      { label: "International courier facility:", value: "No" },
      { label: "Domestic courier facility:", value: "Yes" },
    ],
    integrateUrl: "/carrier-integrations/ecomexpress/",
  },
  {
    name: "Blue Dart",
    logo: "https://sr-website.shiprocket.in/wp-content/uploads/2023/02/crl-1.png",
    logoAlt: "Blue Dart",
    description:
      "Blue Dart shipping, South Asia’s premier express air and integrated transportation & distribution company, provides secure and reliable delivery of consignments to 35000+ locations in India.",
    specs: [
      { label: "Serviceability:", value: "17000 pin codes" },
      { label: "Cash on delivery:", value: "Yes" },
      { label: "Tracking:", value: "Yes" },
      { label: "International courier facility:", value: "No" },
      { label: "Domestic courier facility:", value: "Yes" },
    ],
    integrateUrl: "/carrier-integrations/bluedart/",
  },
  {
    name: "Dotzot",
    logo: "https://sr-website.shiprocket.in/wp-content/uploads/2023/02/crl-3.png",
    logoAlt: "Dotzot",
    description:
      "Dotzot is DTDC’s division solely for providing shipping services to e-commerce sellers. It aims to enhance the e-retail delivery experience by focusing on design, technology and operations.",
    specs: [
      { label: "Serviceability:", value: "9900 pin codes" },
      { label: "Cash on delivery:", value: "Yes" },
      { label: "Tracking:", value: "Yes" },
      { label: "International courier facility:", value: "No" },
      { label: "Domestic courier facility:", value: "Yes" },
    ],
    integrateUrl: "/carrier-integrations/dotzot/",
  },
  {
    name: "Ecom Express Reverse",
    logo: "https://sr-website.shiprocket.in/wp-content/uploads/2023/05/ecomExpress.png",
    logoAlt: "Ecom Express Reverse",
    description:
      "Ecom Reverse is part of Ecom-express that ensures reverse pick-up and delivery within 24 to 72 hours 365 days a year, including Sundays/Holidays, so customers can get refunds timely.",
    specs: [
      { label: "Serviceability:", value: "27000 pin codes" },
      { label: "Cash on delivery:", value: "No" },
      { label: "Tracking:", value: "Yes" },
      { label: "International courier facility:", value: "No" },
      { label: "Domestic courier facility:", value: "Yes" },
    ],
    integrateUrl: "/carrier-integrations/ecom-express-reverse/",
  },
  {
    name: "Shadowfax",
    logo: "https://sr-website.shiprocket.in/wp-content/uploads/2023/02/crl-4.png",
    logoAlt: "Shadowfax",
    description:
      "Shadowfax offers pickups, same-day delivery, and assured next-day deliveries for intercity. On integrating with Shiprocket, you also get return order pickups and reverse shipping.",
    specs: [
      { label: "Serviceability:", value: "8500 pin codes" },
      { label: "Cash on delivery:", value: "—" },
      { label: "Tracking:", value: "Yes" },
      { label: "International courier facility:", value: "No" },
      { label: "Domestic courier facility:", value: "Yes" },
    ],
    integrateUrl: "/carrier-integrations/shadowfax/",
  },
  {
    name: "Aramex",
    logo: "https://sr-website.shiprocket.in/wp-content/uploads/2023/05/Aramex.png",
    logoAlt: "Aramex",
    description:
      "Founded in 1982, Aramex has a network of 40 independent express companies in 54 countries, providing comprehensive courier services.",
    specs: [
      { label: "Serviceability:", value: "3200 pin codes" },
      { label: "Cash on delivery:", value: "No" },
      { label: "Tracking:", value: "Yes" },
      { label: "International courier facility:", value: "Yes" },
      { label: "Domestic courier facility:", value: "No" },
    ],
    integrateUrl: "/carrier-integrations/aramex/",
  },
  {
    name: "Ekart Logistics",
    logo: "https://sr-website.shiprocket.in/wp-content/uploads/2023/05/ekblueLogo.png",
    logoAlt: "Ekart Logistics",
    description:
      "Ekart logistics started operations in 2009 as Flipkart’s in-house supply chain arm. It delivers across 3800+ pin codes in India, offering both COD & prepaid payment modes.",
    specs: [
      { label: "Serviceability:", value: "3800 pin codes" },
      { label: "Cash on delivery:", value: "Yes" },
      { label: "Tracking:", value: "Yes" },
      { label: "International courier facility:", value: "No" },
      { label: "Domestic courier facility:", value: "Yes" },
    ],
    integrateUrl: "/carrier-integrations/Ekart/",
  },
  {
    name: "Borzo",
    logo: "https://sr-website.shiprocket.in/wp-content/uploads/2023/05/borzo.svg",
    logoAlt: "Borzo",
    description:
      "Borzo delivery (formerly WeFast) is a hyperlocal and intra-city delivery expert specialising in delivering products within hours. They offer delivery within a range of 50 km at affordable rates.",
    specs: [
      { label: "Serviceability:", value: "—" },
      { label: "Cash on delivery:", value: "Yes" },
      { label: "Tracking:", value: "Yes" },
      { label: "Expedited delivery:", value: "Yes" },
      { label: "Hyperlocal delivery:", value: "Yes" },
    ],
    integrateUrl: "/carrier-integrations/wefast/",
  },
  {
    name: "Dunzo",
    logo: "https://sr-website.shiprocket.in/wp-content/uploads/2023/05/dunzo.webp",
    logoAlt: "Dunzo",
    description:
      "Dunzo courier is a popular hyperlocal delivery specialist that provides same-day delivery options for groceries, medicines, pet supplies, and more. There’s no minimum order commitment.",
    specs: [
      { label: "Serviceability:", value: "—" },
      { label: "Cash on delivery:", value: "Yes" },
      { label: "Tracking:", value: "Yes" },
      { label: "Expedited delivery:", value: "Yes" },
      { label: "Hyperlocal delivery:", value: "Yes" },
    ],
    integrateUrl: "/carrier-integrations/dunzo/",
  },
  {
    name: "DTDC",
    logo: "https://sr-website.shiprocket.in/wp-content/uploads/2023/05/Dtdc.png",
    logoAlt: "DTDC",
    description:
      "Established in 1990, DTDC India is one of the first choice courier brands with a large network of delivery destinations and the expertise of handling more than 12 million shipments every month.",
    specs: [
      { label: "Serviceability:", value: "10500 pin codes" },
      { label: "Cash on delivery:", value: "—" },
      { label: "Tracking:", value: "—" },
      { label: "International courier facility:", value: "—" },
      { label: "Domestic courier facility:", value: "—" },
    ],
    integrateUrl: "/carrier-integrations/dtdc/",
  },
  {
    name: "Amazon Shipping",
    logo: "https://sr-website.shiprocket.in/wp-content/uploads/2023/05/as.png",
    logoAlt: "Amazon Shipping",
    description:
      "Launched in 2022, Amazon shipping aims to offer extensive reach and highly reliable services at the minimum total logistics cost without any extra fees for weekends.",
    specs: [
      { label: "Serviceability:", value: "14000 pin codes" },
      { label: "Cash on delivery:", value: "—" },
      { label: "Tracking:", value: "—" },
      { label: "International courier facility:", value: "—" },
      { label: "Domestic courier facility:", value: "—" },
    ],
    integrateUrl: "/carrier-integrations/amazon-shipping/",
  },
  {
    name: "Kerry Indev",
    logo: "https://sr-website.shiprocket.in/wp-content/uploads/2023/05/kie.png",
    logoAlt: "Kerry Indev",
    description:
      "Kerry Indev Express is an integrated logistics provider that offers door-to-door service with advanced infrastructural facilities and technology.",
    specs: [
      { label: "Serviceability:", value: "3000 pin codes" },
      { label: "Cash on delivery:", value: "—" },
      { label: "Tracking:", value: "—" },
      { label: "International courier facility:", value: "—" },
      { label: "Domestic courier facility:", value: "—" },
    ],
    integrateUrl: "/carrier-integrations/kerry-indev-express/",
  },
  {
    name: "Gati",
    logo: "https://sr-website.shiprocket.in/wp-content/uploads/2023/05/gati.png",
    logoAlt: "Gati",
    description:
      "Gati courier, one of India’s premier express distribution and supply chain management companies, extends network coverage across 735 of India’s 739 districts.",
    specs: [
      { label: "Serviceability:", value: "19800 pin codes" },
      { label: "Cash on delivery:", value: "No" },
      { label: "Tracking:", value: "Yes" },
      { label: "International courier facility:", value: "No" },
      { label: "Domestic courier facility:", value: "Yes" },
    ],
    integrateUrl: "/carrier-integrations/gati/",
  },
  {
    name: "Loadshare",
    logo: "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/loadshare-logo.png",
    logoAlt: "Loadshare",
    description:
      "Managing over 2 lakh e-commerce deliveries per day, Loadshare is a new-age logistics expert that focuses on deep reach, customer support and professionalism.",
    specs: [
      { label: "Serviceability:", value: "10000 pin codes" },
      { label: "Cash on delivery:", value: "—" },
      { label: "Tracking:", value: "—" },
      { label: "International courier facility:", value: "—" },
      { label: "Domestic courier facility:", value: "—" },
    ],
    integrateUrl: "/carrier-integrations/",
  },
  {
    name: "Pik N Del",
    logo: "https://sr-website.shiprocket.in/wp-content/uploads/2023/05/pikndel_logo.png",
    logoAlt: "Pik N Del",
    description:
      "Pik N Del empowers businesses by offering state-of-the-art delivery services like same-day deliveries and on-demand deliveries.",
    specs: [
      { label: "Serviceability:", value: "—" },
      { label: "Cash on delivery:", value: "—" },
      { label: "Tracking:", value: "—" },
      { label: "International courier facility:", value: "—" },
      { label: "Domestic courier facility:", value: "—" },
    ],
    integrateUrl: "/carrier-integrations/",
  },
  {
    name: "Smartr Logistics",
    logo: "https://sr-website.shiprocket.in/wp-content/uploads/2023/05/smart.jpeg",
    logoAlt: "Smartr Logistics",
    description:
      "Smartr Logistics provides fast delivery services for time-sensitive shipments with efficient operations, real-time tracking facilities and 24×7 customer support.",
    specs: [
      { label: "Serviceability:", value: "2200 pin codes" },
      { label: "Cash on delivery:", value: "—" },
      { label: "Tracking:", value: "—" },
      { label: "International courier facility:", value: "—" },
      { label: "Domestic courier facility:", value: "—" },
    ],
    integrateUrl: "/carrier-integrations/",
  },
  {
    name: "Zomato",
    logo: "https://sr-website.shiprocket.in/wp-content/uploads/2023/05/zomato.png",
    logoAlt: "Zomato",
    description:
      "Expanding their logistics services to businesses outside their platforms, India’s leading food search and the delivery company gives your business the advantage of extensive reach.",
    specs: [
      { label: "Serviceability:", value: "—" },
      { label: "Cash on delivery:", value: "—" },
      { label: "Tracking:", value: "—" },
      { label: "International courier facility:", value: "—" },
      { label: "Domestic courier facility:", value: "—" },
    ],
    integrateUrl: "/carrier-integrations/",
  },
  {
    name: "Pidge",
    logo: "https://sr-website.shiprocket.in/wp-content/uploads/2023/05/PidgeLogo.svg",
    logoAlt: "Pidge",
    description:
      "Pidge aims to build the future of city logistics by helping business expand their reach, reduce their RTO, and improve their delivery experience.",
    specs: [
      { label: "Serviceability:", value: "—" },
      { label: "Cash on delivery:", value: "—" },
      { label: "Tracking:", value: "—" },
      { label: "International courier facility:", value: "—" },
      { label: "Domestic courier facility:", value: "—" },
    ],
    integrateUrl: "/carrier-integrations/",
  },
  {
    name: "India Post",
    logo: "https://sr-website.shiprocket.in/wp-content/uploads/2023/05/post.png",
    logoAlt: "India Post",
    description:
      "Deliver with maximum accuracy using Speed Post, a reliable parcel delivery service provided by the largest postal network in the country.",
    specs: [
      { label: "Serviceability:", value: "—" },
      { label: "Cash on delivery:", value: "—" },
      { label: "Tracking:", value: "—" },
      { label: "International courier facility:", value: "—" },
      { label: "Domestic courier facility:", value: "—" },
    ],
    integrateUrl: "/carrier-integrations/india-post/",
  },
  {
    name: "Blitz",
    logo: "https://sr-website.shiprocket.in/wp-content/uploads/2024/03/blitz-1.svg",
    logoAlt: "Blitz",
    description:
      "Blitz is a same-day delivery platform that helps eCommerce businesses and other MSMEs accelerate sales, boost retention, and delight customers at every step of the way.",
    specs: [
      { label: "Serviceability:", value: "27,000 pin codes" },
      { label: "Cash on delivery:", value: "Yes" },
      { label: "Tracking:", value: "Yes" },
      { label: "International courier facility:", value: "No" },
      { label: "Domestic courier facility:", value: "Yes" },
    ],
    integrateUrl: "#",
  },
];

const SELLER_TESTIMONIALS: SellerQuoteSlide[] = [
  {
    name: "Priyanka Gusain",
    company: "Founder, Zubiya",
    quote:
      "With ShipRocket, shipping errors has really reduced. Also, it has become easier to integrate my order, import orders and ship products. Will recommend it for every ecommerce store!",
    quoteIcon:
      "https://sr-website.shiprocket.in/wp-content/uploads/2023/02/quoteLeft.svg",
    sideImage:
      "https://sr-website.shiprocket.in/wp-content/uploads/2023/02/girlImage.png",
  },
  {
    name: "Jyoti Rani",
    company: "GloBox",
    quote:
      "ShipRocket has worked wonder to the delivery of GloBox's subscription every month. The support team is at their best to resolve issues at the quickest.",
    quoteIcon:
      "https://sr-website.shiprocket.in/wp-content/uploads/2023/02/quoteLeft.svg",
    avatar:
      "https://sr-website.shiprocket.in/wp-content/uploads/2016/11/sr1.jpg",
    sideImage:
      "https://sr-website.shiprocket.in/wp-content/uploads/2023/02/girlImage.png",
  },
];

const CARRIER_FAQS: CarrierFaqItem[] = [
  {
    id: "faq-question-1684845744133",
    question: "How many carriers does Shiprocket have?",
    answer:
      "Shiprocket has onboarded 42 courier partners, including Bluedart, and others.",
  },
  {
    id: "faq-question-1684845755423",
    question: "Can I ship each order with a different courier partner?",
    answer:
      "Yes, you can ship your orders with any of the 42 couriers that Shiprocket has onboarded.",
  },
  {
    id: "faq-question-1684845765613",
    question: "How will multiple courier partners be beneficial for my business?",
    answer:
      "With multiple courier partners, you can choose the one as per your requirements – a cost-effective carrier or a faster carrier, improving your delivery performance.",
  },
  {
    id: "faq-question-1684845781628",
    question: "Can I deliver COD orders with Shiprocket?",
    answer:
      "Yes, you can deliver both COD and prepaid orders with Shiprocket.",
  },
];

const CarrierIntegrationsPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [testimonialIdx, setTestimonialIdx] = useState<number>(0);

  const filteredCarriers = CARRIER_CARDS.filter((item) => {
    const q = searchTerm.trim().toLowerCase();
    if (!q) return true;
    return (
      item.name.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q)
    );
  });

  const handleSeeAllIntegrations = () => {
    setSearchTerm("");
    const el = document.getElementById("carrier-partners-grid");
    el?.scrollIntoView({ behavior: "smooth" });
  };

  const activeTestimonial = SELLER_TESTIMONIALS[testimonialIdx];

  return (
    <div id="page" className="ci-page">
      {/* Sticky Navbar while scrolling */}
      <SiteHeader />

      <main className="ci-main">
        {/* Hero Banner with Floating Carrier Logos */}
        <section className="ci-hero" id="caseStudyBanner">
          <div className="ci-hero__logos ci-hero__logos--left" aria-hidden="true">
            {LEFT_BANNER_LOGOS.map((src, idx) => (
              <img key={idx} src={src} alt="" />
            ))}
          </div>

          <div className="ci-hero__logos ci-hero__logos--right" aria-hidden="true">
            {RIGHT_BANNER_LOGOS.map((src, idx) => (
              <img key={idx} src={src} alt="" />
            ))}
          </div>

          <div className="ci-inner ci-hero__content">
            <h1>
              Native courier integrations that{" "}
              <span className="ci-grad-text">redefine</span> reach
            </h1>
            <p>
              With 42 courier partners on board, our AI-enabled courier
              recommendation engine <br />
              assists you in reaching every nook and corner of the world.
            </p>
            <button
              type="button"
              onClick={handleSeeAllIntegrations}
              className="ci-blue-btn"
            >
              See all integrations
            </button>
          </div>
        </section>

        {/* Carrier Integrations Grid */}
        <section className="ci-carriers" id="carrier-partners-grid">
          <div className="ci-inner">
            <div className="ci-carriers__head">
              <h2>Having just one option isn’t an option</h2>
              <p>
                Using multiple courier services, delivering to more than 19000+
                pin codes in India seems like a walk in the park.
              </p>

              <div className="ci-search-wrap">
                <input
                  type="search"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search carrier partners (e.g., Xpressbees, Delhivery, Blue Dart)..."
                  aria-label="Search carrier partners"
                  className="ci-search-input"
                />
              </div>
            </div>

            <div className="ci-carriers__grid">
              {filteredCarriers.map((carrier) => (
                <article key={carrier.name} className="ci-carrier-card">
                  <div className="ci-carrier-card__logo">
                    <img src={carrier.logo} alt={carrier.logoAlt} />
                  </div>
                  <p className="ci-carrier-card__desc">{carrier.description}</p>
                  <div className="ci-carrier-card__specs">
                    {carrier.specs.map((row) => (
                      <div key={row.label} className="ci-spec-row">
                        <span>{row.label}</span>
                        <span>{row.value}</span>
                      </div>
                    ))}
                  </div>
                  <div className="ci-carrier-card__footer">
                    <a href={carrier.integrateUrl} className="ci-integrate-link">
                      Integrate →
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Seller Testimonials */}
        <section className="ci-testimonials">
          <div className="ci-inner">
            <h2>
              Helping <span className="ci-grad-text">4 Lakhs+</span> sellers reach
              their goals
            </h2>

            <div className="ci-testi-card">
              <div className="ci-testi-card__copy">
                <img
                  src={activeTestimonial.quoteIcon}
                  alt=""
                  className="ci-quote-mark"
                />
                {activeTestimonial.avatar && (
                  <img
                    src={activeTestimonial.avatar}
                    alt={activeTestimonial.name}
                    className="ci-testi-avatar"
                  />
                )}
                <p className="ci-testi-name">{activeTestimonial.name}</p>
                <p className="ci-testi-company">{activeTestimonial.company}</p>
                <p className="ci-testi-quote">{activeTestimonial.quote}</p>

                <div className="ci-testi-controls">
                  <button
                    type="button"
                    aria-label="Previous testimonial"
                    onClick={() =>
                      setTestimonialIdx((prev) =>
                        prev === 0
                          ? SELLER_TESTIMONIALS.length - 1
                          : prev - 1
                      )
                    }
                  >
                    ←
                  </button>
                  <button
                    type="button"
                    aria-label="Next testimonial"
                    onClick={() =>
                      setTestimonialIdx((prev) =>
                        prev === SELLER_TESTIMONIALS.length - 1
                          ? 0
                          : prev + 1
                      )
                    }
                  >
                    →
                  </button>
                </div>
              </div>

              <div className="ci-testi-card__media">
                <img
                  src={activeTestimonial.sideImage}
                  alt={activeTestimonial.name}
                />
              </div>
            </div>
          </div>
        </section>

        {/* CTA Banner */}
        <section className="ci-cta">
          <div className="ci-inner">
            <div className="ci-cta__box">
              <h2>Why limit yourself to just one courier partner?</h2>
              <p>
                We can help you expand your business in India &amp; all around
                the world by providing you with multiple courier integrations in a
                single shipping platform.
              </p>
              <a
                href="https://app.shiprocket.in/newlogin"
                target="_blank"
                rel="noopener noreferrer"
                className="ci-white-btn"
              >
                Sign up for free
              </a>
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section className="ci-faqs">
          <div className="ci-inner">
            <h2>
              <span className="ci-grad-text">Frequently</span> asked questions
            </h2>
            <div className="ci-faq-list">
              {CARRIER_FAQS.map((faq) => (
                <div key={faq.id} id={faq.id} className="ci-faq-item">
                  <strong>{faq.question}</strong>
                  <p>{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Mobile Bottom Action Bar */}
      <div className="ci-mobile-bottom-bar" role="contentinfo">
        <a
          href="/track-order"
          className="ci-mobile-btn ci-mobile-btn--light"
        >
          Track Order
        </a>
        <a
          href="https://app.shiprocket.in/newlogin?rel=FooterStrip"
          target="_blank"
          rel="noopener noreferrer"
          className="ci-mobile-btn ci-mobile-btn--purple"
        >
          Sign Up for Free
        </a>
      </div>

      {/* Footer */}
      <SiteFooter />
    </div>
  );
};

export default CarrierIntegrationsPage;
