import SiteFooter from "../../components/Layout/SiteFooter";
import SiteHeader from "../../components/Layout/SiteHeader";
import React, { useState } from "react";
import "./Drone.css";

interface DroneBenefitItem {
  title: string;
  description: string;
  icon: string;
  side: "left" | "right";
}

interface DroneSystemStep {
  num: string;
  text: string;
  image: string;
  alt: string;
}

interface DroneBlogItem {
  title: string;
  categories: { name: string; href: string }[];
  readTime: string;
  date: string;
  author: string;
  role: string;
  avatar: string;
  image: string;
  url: string;
  authorUrl: string;
}

const DRONE_BENEFITS: DroneBenefitItem[] = [
  {
    title: "Same-day delivery",
    description: "Get the products delivered on the same day of their purchase",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2024/04/delivery.svg",
    side: "left",
  },
  {
    title: "Evening pickup slot",
    description: "Utilise our 3 PM pickup slot for maximum same-day deliveries",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2024/04/pickup.svg",
    side: "left",
  },
  {
    title: "Faster shipping",
    description:
      "Say goodbye to delays caused by traffic, vehicle breakdowns, and bad weather",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2024/04/faster.svg",
    side: "left",
  },
  {
    title: "Grounded costs",
    description: "Lift those packages while ensuring that your shipping costs always stay low",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2024/04/feat-01.svg",
    side: "right",
  },
  {
    title: "Elevated efficiency",
    description: "Use our cutting-edge tech to level up your supply chain’s efficiency",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2024/04/feat-02.svg",
    side: "right",
  },
  {
    title: "Environment friendly",
    description: "Contribute to reducing road traffic and minimising carbon emissions",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2024/04/feat-03.svg",
    side: "right",
  },
];

const DRONE_BRAND_LOGOS = [
  {
    src: "https://sr-website.shiprocket.in/wp-content/uploads/2024/04/drone-brand-logo-1.png",
    maxWidth: 140,
  },
  {
    src: "https://sr-website.shiprocket.in/wp-content/uploads/2024/04/drone-brand-logo-2.png",
    maxWidth: 155,
  },
  {
    src: "https://sr-website.shiprocket.in/wp-content/uploads/2024/04/drone-brand-logo-3.png",
    maxWidth: 132,
  },
  {
    src: "https://sr-website.shiprocket.in/wp-content/uploads/2024/04/drone-brand-logo-1.png",
    maxWidth: 140,
  },
  {
    src: "https://sr-website.shiprocket.in/wp-content/uploads/2024/04/drone-brand-logo-2.png",
    maxWidth: 155,
  },
  {
    src: "https://sr-website.shiprocket.in/wp-content/uploads/2024/04/drone-brand-logo-3.png",
    maxWidth: 132,
  },
];

const DRONE_SYSTEM_STEPS: DroneSystemStep[] = [
  {
    num: "1",
    text: "Contact us and tell us a bit about your business",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2024/04/step-4.webp",
    alt: "Step 1",
  },
  {
    num: "2",
    text: "We’ll check your eligibility and get you on board",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2024/04/step-2.webp",
    alt: "Step 2",
  },
  {
    num: "3",
    text: "Your courier partner for drone shipping will be activated",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2024/04/step-3.webp",
    alt: "Drone Delivery Services in india",
  },
  {
    num: "4",
    text: "Process your shipment and schedule a pickup instantly",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2024/04/step-1.webp",
    alt: "Step 4",
  },
];

const DRONE_BLOGS: DroneBlogItem[] = [
  {
    title: "The Playbook for Selling Productized Services at Scale (2026)",
    categories: [
      {
        name: "eCommerce Shipping",
        href: "https://www.shiprocket.in/blog/category/ecommerce-shipping/",
      },
      {
        name: "Shiprocket",
        href: "https://www.shiprocket.in/blog/category/shiprocket/",
      },
    ],
    readTime: "10 min read",
    date: "July 27, 2026",
    author: "Sahil Bajaj",
    role: "Senior Specialist @ Shiprocket",
    avatar:
      "https://sr-website.shiprocket.in/wp-content/uploads/2023/09/saahil-150x150.png",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2026/07/Turn-Your-Service-Into-a-Ready-to-Sell-Package-768x402.webp",
    url: "https://www.shiprocket.in/blog/productised-services/",
    authorUrl: "https://www.shiprocket.in/blog/author/sahil-bajaj/",
  },
  {
    title: "Dropshipping Legal Requirements in India to Follow [2026]",
    categories: [
      {
        name: "eCommerce Shipping",
        href: "https://www.shiprocket.in/blog/category/ecommerce-shipping/",
      },
    ],
    readTime: "7 min read",
    date: "May 20, 2026",
    author: "Sahil Bajaj",
    role: "Senior Specialist @ Shiprocket",
    avatar:
      "https://sr-website.shiprocket.in/wp-content/uploads/2023/09/saahil-150x150.png",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2026/05/Dropshipping-Legal-Requirement-768x402.webp",
    url: "https://www.shiprocket.in/blog/dropshipping-legal-requirements/",
    authorUrl: "https://www.shiprocket.in/blog/author/sahil-bajaj/",
  },
  {
    title: "Mobile Marketing for eCommerce: Trends, Strategies & Tips",
    categories: [
      {
        name: "eCommerce Shipping",
        href: "https://www.shiprocket.in/blog/category/ecommerce-shipping/",
      },
    ],
    readTime: "6 min read",
    date: "April 3, 2026",
    author: "Sahil Bajaj",
    role: "Senior Specialist @ Shiprocket",
    avatar:
      "https://sr-website.shiprocket.in/wp-content/uploads/2023/09/saahil-150x150.png",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2022/09/9th-Sep-SRpsd-2-768x432.jpg",
    url: "https://www.shiprocket.in/blog/mobile-marketing-for-ecommerce-how-to-capture-more-traffic/",
    authorUrl: "https://www.shiprocket.in/blog/author/sahil-bajaj/",
  },
];

const Drone: React.FC = () => {
  const [activeStepIdx, setActiveStepIdx] = useState<number>(0);
  const [popupOpen, setPopupOpen] = useState<boolean>(false);
  const [companyName, setCompanyName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [contactPhone, setContactPhone] = useState<string>("");
  const [location, setLocation] = useState<string>("");
  const [dailyOrders, setDailyOrders] = useState<string>("");
  const [formSubmitted, setFormSubmitted] = useState<boolean>(false);

  const leftBenefits = DRONE_BENEFITS.filter((item) => item.side === "left");
  const rightBenefits = DRONE_BENEFITS.filter((item) => item.side === "right");
  const currentStep = DRONE_SYSTEM_STEPS[activeStepIdx];

  const openModal = () => {
    setFormSubmitted(false);
    setPopupOpen(true);
  };

  const handlePopupSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email.trim() || contactPhone.trim().length < 10) return;
    setFormSubmitted(true);
  };

  return (
    <div id="page" className="srdd-page">
      {/* Top Promo Strip */}
      <div className="srdd-top-strip" role="banner">
        <div className="srdd-inner srdd-top-strip__inner">
          <p className="srdd-top-strip__text">
            <img
              src="https://sr-website.shiprocket.in/wp-content/uploads/2023/11/speaker.png"
              alt="icon"
              className="srdd-speaker-icon"
            />
            Recharge Now for <strong>&nbsp;₹500&nbsp;</strong> &amp; Get
            <strong>&nbsp;₹1000*&nbsp;</strong> In Your Wallet. Use Code:
            <strong>&nbsp;FLAT500&nbsp;</strong> | Limited Period Offer On First
            Recharge
          </p>
          <div className="srdd-top-strip__cta">
            <span className="srdd-tc">*T&amp;C Apply.</span>
            <a
              href="/pages/login"
              target="_blank"
              rel="noopener noreferrer"
              className="srdd-top-strip__link"
            >
              Signup Now
            </a>
          </div>
        </div>
      </div>

      {/* Sticky Main Header */}
      <SiteHeader />

      <main className="srdd-main">
        {/* 1. Hero Banner */}
        <section className="srdd-hero">
          <div className="srdd-inner srdd-hero__grid">
            <div className="srdd-hero__copy">
              <h1>
                Up your logistics Game with{" "}
                <span className="srdd-grad-text">drone deliveries </span>
              </h1>
              <p>
                Make intra-metro deliveries within the same day, taking your
                customer
                <br />
                experience to the sky.
              </p>
              <button
                type="button"
                className="srdd-blue-btn"
                onClick={openModal}
              >
                Contact us
              </button>
            </div>

            <div className="srdd-hero__media">
              <img
                src="https://sr-website.shiprocket.in/wp-content/uploads/2024/04/bannerDrone.webp"
                alt="banner"
              />
            </div>
          </div>
        </section>

        {/* 2. Three-Column Drone Benefits with Center Drone */}
        <section className="srdd-peaks">
          <div className="srdd-inner">
            <div className="srdd-peaks__head">
              <h2>
                Reach new{" "}
                <span className="srdd-grad-text"> peaks of performance</span>
              </h2>
              <p>
                Our drone delivery services are designed to deliver not just
                orders, but also exceptional results
              </p>
            </div>

            <div className="srdd-peaks__grid">
              <ul className="srdd-benefit-col srdd-benefit-col--left">
                {leftBenefits.map((b) => (
                  <li key={b.title}>
                    <img src={b.icon} alt="" />
                    <div>
                      <h3>{b.title}</h3>
                      <p>{b.description}</p>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="srdd-drone-center">
                <img
                  src="https://sr-website.shiprocket.in/wp-content/uploads/2024/04/drone.webp"
                  alt="Delivery drone"
                />
              </div>

              <ul className="srdd-benefit-col srdd-benefit-col--right">
                {rightBenefits.map((b) => (
                  <li key={b.title}>
                    <img src={b.icon} alt="" />
                    <div>
                      <h3>{b.title}</h3>
                      <p>{b.description}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="srdd-peaks__cta">
              <button
                type="button"
                className="srdd-blue-btn"
                onClick={openModal}
              >
                Ship now
              </button>
            </div>
          </div>
        </section>

        {/* 3. Brands Rising With Us */}
        <section className="srdd-brands">
          <div className="srdd-inner">
            <h2>
              <span className="srdd-grad-text"> Brands </span> rising with us
            </h2>
            <div className="srdd-brands__row">
              {DRONE_BRAND_LOGOS.map((logo, idx) => (
                <div key={`${logo.src}-${idx}`} className="srdd-brand-card">
                  <img
                    src={logo.src}
                    alt="img"
                    style={{ maxWidth: `${logo.maxWidth}px` }}
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. How Our Drone Delivery System Works */}
        <section
          id="how-our-drone-delivery-system-span-class-blueorgangegradient-light-works-span"
          className="srdd-system"
        >
          <div className="srdd-inner">
            <div className="srdd-system__head">
              <h2>
                How our drone delivery system{" "}
                <span className="srdd-grad-text">works</span>
              </h2>
              <p>It only takes four simple steps to get your orders flying</p>
            </div>

            <div className="srdd-system__grid">
              <ul className="srdd-step-tabs">
                {DRONE_SYSTEM_STEPS.map((st, idx) => (
                  <li key={st.num}>
                    <button
                      type="button"
                      className={`srdd-step-tab ${
                        activeStepIdx === idx ? "active" : ""
                      }`}
                      onClick={() => setActiveStepIdx(idx)}
                    >
                      <h4>{st.num}</h4>
                      <p>{st.text}</p>
                    </button>
                  </li>
                ))}
              </ul>

              <div className="srdd-step-preview">
                <img
                  src={currentStep.image}
                  alt={currentStep.alt}
                  width={601}
                  height={444}
                />
              </div>
            </div>
          </div>
        </section>

        {/* 5. Our Coverage Card */}
        <section className="srdd-coverage">
          <div className="srdd-inner">
            <div className="srdd-coverage__box">
              <div className="srdd-coverage__copy">
                <h2>
                  Our <span className="srdd-grad-text"> coverage </span>
                </h2>
                <p>
                  Speed up intra-city deliveries across multiple metros <br />
                  in India, taking your customer experience to new heights.
                </p>
                <ul className="srdd-city-markers">
                  <li>Gurugram</li>
                  <li className="srdd-city-soon">More Coming Soon…</li>
                </ul>
              </div>

              <div className="srdd-coverage__media">
                <img
                  src="https://sr-website.shiprocket.in/wp-content/uploads/2024/04/droneGift.gif"
                  alt="Drone delivery coverage"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 6. Explore Our Blog */}
        <section className="srdd-blogs">
          <div className="srdd-inner">
            <h2>
              Explore our <span className="srdd-grad-text">blog </span>
            </h2>

            <div className="srdd-blogs__grid">
              {DRONE_BLOGS.map((b) => (
                <article key={b.url} className="srdd-blog-card">
                  <a href={b.url} className="srdd-blog-card__img">
                    <img src={b.image} alt={b.title} />
                  </a>
                  <div className="srdd-blog-card__body">
                    <div className="srdd-blog-meta">
                      <div className="srdd-blog-cats">
                        {b.categories.map((cat) => (
                          <a key={cat.href} href={cat.href}>
                            {cat.name}
                          </a>
                        ))}
                      </div>
                      <span>{b.readTime}</span>
                    </div>
                    <h3>
                      <a href={b.url}>{b.title}</a>
                    </h3>
                    <a href={b.url} className="srdd-blog-link">
                      Explore Article →
                    </a>
                    <div className="srdd-blog-author">
                      <a href={b.authorUrl}>
                        <img src={b.avatar} alt={b.author} />
                      </a>
                      <div>
                        <p className="srdd-author-name">{b.author}</p>
                        <p className="srdd-author-role">
                          {b.role} • {b.date}
                        </p>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 7. Dark Bottom CTA */}
        <section className="srdd-dark-cta">
          <div className="srdd-inner">
            <div className="srdd-dark-cta__box">
              <div>
                <h2>
                  Ready to give your business <br />
                  <span className="srdd-grad-text"> some wings? </span>
                </h2>
                <p>
                  We’re building a future of deliveries which is both profitable
                  for your business <br />
                  and convenient for your customers
                </p>
              </div>
              <button
                type="button"
                className="srdd-white-btn"
                onClick={openModal}
              >
                Contact Us
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Callback Form Modal */}
      {popupOpen && (
        <div
          className="srdd-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Schedule a call with our expert"
        >
          <div className="srdd-modal-card">
            <div className="srdd-modal-form">
              <div className="srdd-modal-top">
                <h3>Schedule a call with our expert</h3>
                <button
                  type="button"
                  className="srdd-modal-close"
                  aria-label="Close modal"
                  onClick={() => setPopupOpen(false)}
                >
                  <img
                    src="https://sr-website.shiprocket.in/wp-content/uploads/2023/03/crossSymbol.svg"
                    alt="cross"
                  />
                </button>
              </div>

              {formSubmitted ? (
                <div className="srdd-modal-success">
                  <p>
                    Thank you! Our team will reach out shortly regarding Drone
                    Delivery Services.
                  </p>
                </div>
              ) : (
                <form onSubmit={handlePopupSubmit} className="srdd-form">
                  <input
                    type="text"
                    placeholder="Company Name"
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                  />
                  <input
                    type="email"
                    required
                    placeholder="Email*"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                  <input
                    type="tel"
                    required
                    maxLength={10}
                    minLength={10}
                    placeholder="Contact Number*"
                    value={contactPhone}
                    onChange={(e) =>
                      setContactPhone(e.target.value.replace(/\D/g, ""))
                    }
                  />
                  <input
                    type="text"
                    placeholder="Location"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                  />
                  <select
                    value={dailyOrders}
                    onChange={(e) => setDailyOrders(e.target.value)}
                  >
                    <option value="">Daily average orders</option>
                    <option value="0-20">0-20</option>
                    <option value="20-50">20-50</option>
                    <option value="50-100">50-100</option>
                    <option value="100-500">100-500</option>
                    <option value="Above 500">Above 500</option>
                  </select>
                  <button type="submit" className="srdd-blue-btn">
                    Submit
                  </button>
                </form>
              )}
            </div>

            <div className="srdd-modal-side">
              <img
                src="https://sr-website.shiprocket.in/wp-content/uploads/2023/09/popupbanner-6500296bc555e.webp"
                alt="img"
              />
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <SiteFooter />
    </div>
  );
};

export default Drone;
