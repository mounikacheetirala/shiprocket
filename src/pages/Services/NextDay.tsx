import SiteFooter from "../../components/Layout/SiteFooter";
import SiteHeader from "../../components/Layout/SiteHeader";
import React, { useState } from "react";
import "./NextDay.css";

interface LoyaltyCardItem {
  title: string;
  descriptionHtml: string;
  image: string;
}

interface RouteZoneItem {
  zoneName: string;
  background: string;
  icon: string;
  descriptionLines: string[];
}

interface HowItWorksStep {
  stepLabel: string;
  summary: string;
  icon: string;
  bullets?: string[];
}

interface PresenceCityLink {
  label: string;
  href: string;
}

interface NextDayFaqItem {
  id: string;
  question: string;
  answerHtml: string;
}

const COURIER_PARTNERS = [
  {
    name: "Shadowfax",
    src: "https://sr-website.shiprocket.in/wp-content/uploads/2022/12/shadowfax-logo2x.png",
  },
  {
    name: "India Post",
    src: "https://sr-website.shiprocket.in/wp-content/uploads/2023/09/India_Post_Logo.png",
  },
  {
    name: "Elasticrun",
    textOnly: true,
  },
  {
    name: "Blitz",
    src: "https://sr-website.shiprocket.in/wp-content/uploads/2023/12/brand-logo-8.webp",
  },
  {
    name: "Pikndel",
    src: "https://sr-website.shiprocket.in/wp-content/uploads/2023/12/brand-logo-7.webp",
  },
  {
    name: "Velocity",
    src: "https://sr-website-01.shiprocket.in/sr-website/Velocity-iYif7u.svg",
  },
  {
    name: "Purple Drone",
    src: "https://sr-website-01.shiprocket.in/sr-website/PurpleDrone_LOGO-iVSr4K.png",
  },
  {
    name: "SkyeAir",
    src: "https://sr-website.shiprocket.in/wp-content/uploads/2023/12/brand-logo-5.webp",
  },
  {
    name: "Delhivery",
    src: "https://sr-website.shiprocket.in/wp-content/uploads/2022/07/Delhivery2x.png",
  },
  {
    name: "ST Courier",
    src: "https://sr-website-01.shiprocket.in/sr-website/ST%20Courier%20-ZfOFVw.png",
  },
];

const LOYALTY_CARDS: LoyaltyCardItem[] = [
  {
    title: "Minimised RTOs",
    descriptionHtml:
      "Deliver orders precisely when your customers need them and make RTOs a thing of the past.",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2023/12/brandLoyalty-1-rv.webp",
  },
  {
    title: "Enhanced sales",
    descriptionHtml:
      "Display delivery timelines upfront and stand out with premium delivery tags to skyrocket conversion rates.",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2024/12/card2.webp",
  },
  {
    title: "Improved NPS",
    descriptionHtml:
      "Transform your buyers’ shopping experience and soar your <strong>Net Promoter Score</strong> to new heights!",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2023/12/brandLoyalty-3-rv.webp",
  },
  {
    title: "Cash Flow Uplift",
    descriptionHtml:
      "Quickly deliver orders to shorten your cash flow cycle for faster access to funds",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2024/12/card4.webp",
  },
  {
    title: "Increased Retentions",
    descriptionHtml:
      "Surpass delivery deadlines to elevate customer satisfaction and ensure your customers keep returning.",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2024/12/card5.webp",
  },
  {
    title: "Reduced Shipment Lifecycle",
    descriptionHtml:
      "Swiftly reintegrate likely returns into inventory by delivering faster and cutting down return timelines.",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2023/12/brandLoyalty-6-rv.webp",
  },
];

const ROUTE_ZONES: RouteZoneItem[] = [
  {
    zoneName: "Intracity (Zone A)",
    background: "#fffded",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2024/12/Frame-1261154555.svg",
    descriptionLines: [
      "Delhi NCR, Mumbai, Bangalore, Hyderabad, Kolkata, Jaipur, Pune, Chennai, Ahmedabad",
    ],
  },
  {
    zoneName: "Intercity (Zone B)",
    background: "#f6fff0",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2024/12/Frame-1261154554.svg",
    descriptionLines: [
      "1. Delhi-NCR to Jaipur, Chandigarh, Mohali, Panchkula, Zirakpur, Agra, Meerut",
      "2. Mumbai to Pune",
      "3. Bangalore to Coimbatore, Mysore, Madurai, Salem, Erode, Hubli, Mangalore, Tirupur, Udupi, Pondicherry, Kundapura, Davangere, Tumkur, Hassan",
      "4. Jaipur to Delhi-NCR",
    ],
  },
  {
    zoneName: "Metro-metro (Zone C)",
    background: "#eaf3fa",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2024/12/Frame-1261154556.svg",
    descriptionLines: [
      "1. Delhi-NCR to Mumbai, Bangalore, Hyderabad, Kolkata, Chennai",
      "2. Mumbai to Delhi-NCR, Bangalore, Kolkata",
      "3. Bangalore to Delhi-NCR, Mumbai, Hyderabad, Kolkata, Chennai",
      "4. Hyderabad to Delhi-NCR, Kolkata",
      "5. Kolkata to Bangalore, Chennai",
    ],
  },
  {
    zoneName: "Longtail NDD",
    background: "#fff6ed",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2022/09/shiprocket-X@2x.png",
    descriptionLines: [
      "Delhi-NCR, Mumbai, Bangalore, Hyderabad, Kolkata, Jaipur, Pune, Chennai, Ahmedabad",
      "1. Delhi-NCR to Jaipur, Chandigarh, Mohali, Meerut, Agra",
      "2. Mumbai to Pune",
      "3. Mumbai, Delhi-NCR, Bangalore, Kolkata",
    ],
  },
];

const HOW_IT_WORKS_STEPS: HowItWorksStep[] = [
  {
    stepLabel: "Step 1",
    summary: "Create a new order",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2024/12/Cash-on-delivery.svg",
  },
  {
    stepLabel: "Step 2",
    summary: "Select your courier partner",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2024/12/Frame.svg",
    bullets: [
      "Shiprocket Air (Intracity)",
      "Shiprocket Intercity",
      "Shiprocket Next Day (metro to metro)",
    ],
  },
  {
    stepLabel: "Step 3",
    summary: "Wait for the same-day pickup by 2 PM",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2024/12/Frame-2.svg",
  },
  {
    stepLabel: "Step 4",
    summary: "Deliver your orders the next day",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2024/12/Frame-3.svg",
  },
];

const PRESENCE_CITIES: PresenceCityLink[] = [
  { label: "Next Day Delivery in Chennai", href: "/next-day-delivery-chennai" },
  { label: "Next Day Delivery in Pune", href: "/next-day-delivery-pune" },
  { label: "Next Day Delivery in Delhi", href: "/next-day-delivery-delhi" },
  { label: "Next Day Delivery in Kolkata", href: "/next-day-delivery-kolkata" },
  {
    label: "Next Day Delivery in Ahmedabad",
    href: "/next-day-delivery-ahmedabad",
  },
  { label: "Next Day Delivery in Gurgaon", href: "/next-day-delivery-gurgaon" },
  {
    label: "Next Day Delivery in Hyderabad",
    href: "/next-day-delivery-hyderabad",
  },
  { label: "Next Day Delivery in Jaipur", href: "/next-day-delivery-jaipur" },
  { label: "Next Day Delivery in Noida", href: "/next-day-delivery-noida" },
  {
    label: "Next Day Delivery in Chandigarh",
    href: "/next-day-delivery-chandigarh",
  },
  { label: "Next Day Delivery in Indore", href: "/next-day-delivery-indore" },
  { label: "Next Day Delivery in Surat", href: "/next-day-delivery-surat" },
];

const NEXT_DAY_FAQS: NextDayFaqItem[] = [
  {
    id: "faq-question-1659960477644",
    question: "What is the process of next-day delivery?",
    answerHtml:
      "Next-day delivery ensures that your order is delivered the day after it has been shipped.",
  },
  {
    id: "faq-question-1659960491080",
    question:
      "What is the difference between next-day delivery and same-day delivery?",
    answerHtml:
      "Next-day delivery guarantees that your order will be delivered the day after it is shipped, while same-day delivery ensures that the order arrives on the same day it is shipped.",
  },
  {
    id: "faq-question-1659960492216",
    question:
      "How do I create orders to ensure they get delivered the next day?",
    answerHtml:
      "To ensure next-day delivery, open the Shiprocket app or dashboard, and check if your pickup and delivery locations fall within the specified zones. Then, place orders with courier partners that offer next-day delivery service in those areas.",
  },
  {
    id: "faq-question-1770901874493",
    question:
      "What happens if your next-day delivery order doesn’t get delivered on time?",
    answerHtml:
      "If your next-day delivery order doesn’t get delivered on time, please track the order to see the possible reasons provided by the courier partner. If you need immediate assistance, contact our support team and we will work to resolve the issue as quickly as possible.",
  },
  {
    id: "faq-question-1770979697473",
    question: "Is next-day delivery actually the next day?",
    answerHtml:
      "Yes, next-day delivery means your order will arrive the day after it is shipped, provided it meets the cut-off time and service availability.",
  },
];

const LANE_LANES_BY_PICKUP: Record<string, string[]> = {
  MUMBAI: [
    "Kolkata",
    "Delhi",
    "Mumbai",
    "Bangalore",
    "Chennai",
    "Hyderabad",
    "Pune",
    "Ahmedabad",
    "Surat",
    "Vadodara",
    "Indore",
    "Nashik",
    "Kolhapur",
    "Aurangabad",
    "Ahmed Nagar",
    "Sangli",
    "Satara",
  ],
  DELHI: ["Mumbai", "Bangalore", "Hyderabad", "Kolkata", "Chennai", "Jaipur", "Chandigarh", "Agra", "Meerut"],
  BANGALORE: ["Mumbai", "Delhi", "Hyderabad", "Kolkata", "Chennai", "Mysore", "Coimbatore", "Madurai"],
  HYDERABAD: ["Delhi", "Kolkata", "Bangalore", "Mumbai", "Chennai"],
  CHENNAI: ["Bangalore", "Delhi", "Mumbai", "Hyderabad"],
  KOLKATA: ["Bangalore", "Chennai", "Delhi", "Mumbai"],
  PUNE: ["Mumbai", "Delhi", "Bangalore"],
  AHMEDABAD: ["Mumbai", "Delhi", "Surat", "Vadodara"],
  JAIPUR: ["Delhi", "Mumbai", "Bangalore"],
  SURAT: ["Mumbai", "Ahmedabad", "Delhi"],
  VADODARA: ["Mumbai", "Ahmedabad", "Delhi"],
  LUCKNOW: ["Delhi", "Mumbai", "Bangalore"],
  LUDHIANA: ["Delhi", "Chandigarh", "Mumbai"],
};

const NextDay: React.FC = () => {
  const [pickupCity, setPickupCity] = useState<string>("MUMBAI");
  const [popupOpen, setPopupOpen] = useState<boolean>(false);
  const [companyName, setCompanyName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [contactPhone, setContactPhone] = useState<string>("");
  const [location, setLocation] = useState<string>("");
  const [dailyOrders, setDailyOrders] = useState<string>("");
  const [formSubmitted, setFormSubmitted] = useState<boolean>(false);

  const currentDestinations =
    LANE_LANES_BY_PICKUP[pickupCity] || LANE_LANES_BY_PICKUP.MUMBAI;
  const formattedPickupLabel =
    pickupCity.charAt(0) + pickupCity.slice(1).toLowerCase();

  const handlePopupSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email.trim() || contactPhone.trim().length < 10) return;
    setFormSubmitted(true);
  };

  return (
    <div id="page" className="srnd-page">
      {/* Top Promo Strip */}
      <div className="srnd-top-strip" role="banner">
        <div className="srnd-inner srnd-top-strip__inner">
          <p className="srnd-top-strip__text">
            <img
              src="https://sr-website.shiprocket.in/wp-content/uploads/2023/11/speaker.png"
              alt="icon"
              className="srnd-speaker-icon"
            />
            Recharge Now for <strong>&nbsp;₹500&nbsp;</strong> &amp; Get
            <strong>&nbsp;₹1000*&nbsp;</strong> In Your Wallet. Use Code:
            <strong>&nbsp;FLAT500&nbsp;</strong> | Limited Period Offer On First
            Recharge
          </p>
          <div className="srnd-top-strip__cta">
            <span className="srnd-tc">*T&amp;C Apply.</span>
            <a
              href="/pages/login"
              target="_blank"
              rel="noopener noreferrer"
              className="srnd-top-strip__link"
            >
              Signup Now
            </a>
          </div>
        </div>
      </div>

      {/* Sticky Main Header */}
      <SiteHeader />

      <main className="srnd-main">
        {/* 1. Hero + Interactive Pickup Lane Explorer */}
        <section className="srnd-hero">
          <div className="srnd-inner">
            <div className="srnd-hero__grid">
              <div className="srnd-hero__copy">
                <span className="srnd-live-badge">
                  <i /> Live network · updated daily
                </span>
                <h1>
                  Deliver orders faster with{" "}
                  <span className="srnd-grad-text">next-day deliveries</span>
                </h1>
                <p>
                  Choose from 10+ top courier partners and get your orders
                  delivered in no time with our next-day delivery service—it’s
                  quick, smart and hassle-free!
                </p>
                <div className="srnd-hero__actions">
                  <a
                    href="https://app.shiprocket.in/newlogin"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="srnd-blue-btn"
                  >
                    Get started
                  </a>
                </div>
                <ul className="srnd-hero__stats">
                  <li>
                    <b>54</b>
                    <span>cities, next day</span>
                  </li>
                  <li>
                    <b>13</b>
                    <span>pickup hubs</span>
                  </li>
                  <li>
                    <b>10+</b>
                    <span>courier partners</span>
                  </li>
                </ul>
              </div>

              <div className="srnd-lane-card">
                <div className="srnd-lane-card__left">
                  <label className="srnd-pickup-label" htmlFor="pickupCitySelect">
                    Your pickup city
                  </label>
                  <select
                    id="pickupCitySelect"
                    value={pickupCity}
                    onChange={(e) => setPickupCity(e.target.value)}
                    className="srnd-pickup-select"
                  >
                    {Object.keys(LANE_LANES_BY_PICKUP).map((cityKey) => (
                      <option key={cityKey} value={cityKey}>
                        {cityKey.charAt(0) + cityKey.slice(1).toLowerCase()}
                      </option>
                    ))}
                  </select>

                  <div className="srnd-map-box">
                    <img
                      src="https://sr-website.shiprocket.in/wp-content/themes/shiprocket/assets/rush/india-outline.webp"
                      alt="India next day delivery network"
                    />
                    <span className="srnd-map-pin">
                      {formattedPickupLabel} · pickup
                    </span>
                  </div>

                  <div className="srnd-map-legend">
                    <span>
                      <i className="dot-dest" /> delivery
                    </span>
                    <span>
                      <i className="dot-pickup" /> pickup
                    </span>
                    <span>
                      <i className="dot-new" /> new lane
                    </span>
                  </div>
                </div>

                <div className="srnd-lane-card__right">
                  <span className="srnd-lane-eyebrow">Delivers next day from</span>
                  <div className="srnd-lane-city">{formattedPickupLabel}</div>
                  <div className="srnd-lane-count">
                    <b>{currentDestinations.length}</b>
                    <span>cities</span>
                  </div>
                  <ul className="srnd-dest-list">
                    {currentDestinations.map((dest) => (
                      <li key={dest}>
                        <span className="srnd-dest-dot" />
                        <span>{dest}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <ul className="srnd-pillars">
              <li>
                <span className="srnd-pillar-icon">🕒</span>
                <div>
                  <b>Order today, delivered tomorrow</b>
                  <span>Picked up today, at your customer’s door the next day.</span>
                </div>
              </li>
              <li>
                <span className="srnd-pillar-icon">🚚</span>
                <div>
                  <b>Same-day pickup</b>
                  <span>
                    Pickup SLA in top metros, with no change to your operations.
                  </span>
                </div>
              </li>
              <li>
                <span className="srnd-pillar-icon">📈</span>
                <div>
                  <b>Best courier per lane</b>
                  <span>
                    Auto-allocated on cost, speed and delivery success rate.
                  </span>
                </div>
              </li>
            </ul>
          </div>
        </section>

        {/* 2. Trusted Courier Partners */}
        <section className="srnd-couriers">
          <div className="srnd-inner">
            <h2>
              <span className="srnd-grad-text">Trusted </span>courier partners
            </h2>
            <div className="srnd-couriers__grid">
              {COURIER_PARTNERS.map((partner) => (
                <div key={partner.name} className="srnd-courier-pill">
                  {partner.textOnly || !partner.src ? (
                    <span>{partner.name}</span>
                  ) : (
                    <img src={partner.src} alt={partner.name} />
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Accelerate Growth with Rapid Deliveries */}
        <section className="srnd-accelerate">
          <div className="srnd-inner srnd-accelerate__grid">
            <div>
              <h2>
                Accelerate growth with
                <span className="srnd-grad-text"> rapid deliveries </span>
              </h2>
              <p>
                Don’t let delivery delays slow you down! Ship instantly and
                deliver tomorrow to stay ahead of the curve every time.
              </p>
            </div>
            <div className="srnd-accelerate__img">
              <img
                src="https://sr-website.shiprocket.in/wp-content/uploads/2024/12/Frame-268636.webp"
                alt="img"
              />
            </div>
          </div>
        </section>

        {/* 4. Boost Brand Loyalty & Delight Customers */}
        <section className="srnd-loyalty">
          <div className="srnd-inner">
            <div className="srnd-loyalty__head">
              <h2>
                <span className="srnd-grad-text">Boost brand loyalty </span>and
                delight your customers
              </h2>
              <p>
                Always deliver orders on time with next-day delivery. This builds
                your brand’s reliability and encourages repeat purchases.
              </p>
            </div>

            <div className="srnd-loyalty__grid">
              {LOYALTY_CARDS.map((card) => (
                <article key={card.title} className="srnd-loyalty-card">
                  <div className="srnd-loyalty-card__img">
                    <img src={card.image} alt="img" />
                  </div>
                  <h4>{card.title}</h4>
                  <p
                    dangerouslySetInnerHTML={{ __html: card.descriptionHtml }}
                  />
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Routes We're Live On */}
        <section id="stepFour" className="srnd-routes">
          <div className="srnd-inner srnd-routes__grid">
            <div className="srnd-routes__left">
              <h2>Routes we’re live on</h2>
              <img
                src="https://sr-website.shiprocket.in/wp-content/uploads/2024/12/Frame-1261154549.webp"
                alt="img"
              />
            </div>

            <div className="srnd-routes__stack">
              {ROUTE_ZONES.map((z) => (
                <div
                  key={z.zoneName}
                  className="srnd-zone-card"
                  style={{ backgroundColor: z.background }}
                >
                  <div className="srnd-zone-card__head">
                    <img src={z.icon} alt="" />
                    <h3>{z.zoneName}</h3>
                  </div>
                  <div className="srnd-zone-card__body">
                    {z.descriptionLines.map((line) => (
                      <p key={line}>{line}</p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. How It Works */}
        <section className="srnd-how">
          <div className="srnd-inner">
            <h2>
              How it <span className="srnd-grad-text"> works</span>
            </h2>

            <div className="srnd-how__grid">
              {HOW_IT_WORKS_STEPS.map((st) => (
                <div key={st.stepLabel} className="srnd-step-card">
                  <img src={st.icon} alt={st.stepLabel} />
                  <h4>{st.stepLabel}</h4>
                  <p>{st.summary}</p>
                  {st.bullets && (
                    <ul>
                      {st.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 7. Supercharge CTA Banner */}
        <section className="srnd-cta">
          <div className="srnd-inner">
            <div className="srnd-cta__box">
              <div className="srnd-cta__copy">
                <h2>Ready to supercharge your logistics operations?</h2>
                <p>
                  Rely on next-day deliveries and keep delivery delays at bay.
                </p>
                <button
                  type="button"
                  className="srnd-white-btn"
                  onClick={() => {
                    setFormSubmitted(false);
                    setPopupOpen(true);
                  }}
                >
                  Get Started
                </button>
              </div>
              <div className="srnd-cta__img">
                <img
                  src="https://sr-website.shiprocket.in/wp-content/uploads/2024/12/Frame.webp"
                  alt="Next Day Delivery"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 8. Our Presence (City Links) */}
        <section className="srnd-presence">
          <div className="srnd-inner">
            <h2>Our presence</h2>
            <ul className="srnd-presence__grid">
              {PRESENCE_CITIES.map((city) => (
                <li key={city.href}>
                  <a href={city.href}>
                    <span>{city.label}</span>
                    <span>↗</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 9. Frequently Asked Questions */}
        <section className="srnd-faqs">
          <div className="srnd-inner">
            <h2>
              Frequently Asked <span className="srnd-grad-text">Questions </span>
            </h2>
            <div className="srnd-faq-list">
              {NEXT_DAY_FAQS.map((faq) => (
                <div key={faq.id} id={faq.id} className="srnd-faq-item">
                  <strong>{faq.question}</strong>
                  <p dangerouslySetInnerHTML={{ __html: faq.answerHtml }} />
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Callback Form Modal */}
      {popupOpen && (
        <div
          className="srnd-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Schedule a call with our expert"
        >
          <div className="srnd-modal-card">
            <div className="srnd-modal-form">
              <div className="srnd-modal-top">
                <h3>Schedule a call with our expert</h3>
                <button
                  type="button"
                  className="srnd-modal-close"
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
                <div className="srnd-modal-success">
                  <p>
                    Thank you! Our team will reach out shortly regarding
                    Next-Day Delivery.
                  </p>
                </div>
              ) : (
                <form onSubmit={handlePopupSubmit} className="srnd-form">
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
                  <button type="submit" className="srnd-blue-btn">
                    Submit
                  </button>
                </form>
              )}
            </div>

            <div className="srnd-modal-side">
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

export default NextDay;
