import SiteFooter from "../../components/Layout/SiteFooter";
import SiteHeader from "../../components/Layout/SiteHeader";
import React, { useEffect, useState } from "react";
import "./IndiatoRussia.css";

interface SrxSubItem {
  label: string;
  href: string;
  isCurrent?: boolean;
  children?: { label: string; href: string }[];
}

interface CourierRateOption {
  id: string;
  name: string;
  chargedWeight: string;
  pickupBy: string;
  tat: string;
  rate: string;
  isBest?: boolean;
}

interface WhyChooseCard {
  title: string;
  description: string;
  iconSrc: string;
}

interface GlobalDestinationLink {
  label: string;
  href: string;
}

interface RussiaFaqItem {
  id: string;
  question: string;
  answer: string;
}

interface RussiaBlogPost {
  title: string;
  category: string;
  categoryHref: string;
  readTime: string;
  date: string;
  author: string;
  role: string;
  avatar: string;
  image: string;
  url: string;
  authorUrl: string;
}

const SRX_SUB_ITEMS: SrxSubItem[] = [
  { label: "Overview", href: "/products/shiprocketx" },
  {
    label: "Channel Integrations",
    href: "/shiprocketx/channel-integrations",
  },
  {
    label: "Resources",
    href: "#",
    children: [
      { label: "Blog", href: "/shiprocketx/blog" },
      { label: "Prohibited Goods", href: "/shiprocketx/prohibited-items" },
      {
        label: "Integrating Marketplace & eCommerce Store",
        href: "/shiprocketx/integration-guide",
      },
      { label: "Getting Started", href: "/shiprocketx/getting-started" },
      {
        label: "Book and Process Shipments",
        href: "/x/guides/how-to-book-and-process-shipments/",
      },
      {
        label: "Terms & Conditions",
        href: "/shiprocketx/terms",
      },
    ],
  },
  {
    label: "Top Location",
    href: "#",
    children: [
      {
        label: "India To UK",
        href: "/shiprocketx/india-to-uk",
      },
      {
        label: "India To USA",
        href: "https://www.shiprocket.in/shipping-from-india-to-usa/",
      },
      {
        label: "India To Australia",
        href: "https://www.shiprocket.in/shipping-from-india-to-australia/",
      },
      {
        label: "India To Canada",
        href: "/shiprocketx/india-to-canada",
      },
      {
        label: "India To Germany",
        href: "https://www.shiprocket.in/shipping-from-india-to-germany/",
      },
      {
        label: "India To UAE",
        href: "https://www.shiprocket.in/shipping-from-india-to-uae/",
      },
      {
        label: "India To Russia",
        href: "/shiprocketx/india-to-russia",
      },
      {
        label: "India To Singapore",
        href: "https://www.shiprocket.in/shipping-from-india-to-singapore/",
      },
      {
        label: "India To New Zealand",
        href: "https://www.shiprocket.in/shipping-from-india-to-new-zealand/",
      },
    ],
  },
  {
    label: "Shipping Rate Calculator",
    href: "/x/shipping-rate-calculator/",
  },
  { label: "Try for free", href: "/products/shiprocketx" },
];

const INITIAL_RUSSIA_RATES: CourierRateOption[] = [
  {
    id: "india-post-tracked",
    name: "India Post Tracked Packet Service",
    chargedWeight: "0.05 kg charged",
    pickupBy: "11 Dec'26",
    tat: "8 - 15",
    rate: "₹290.00",
    isBest: true,
  },
  {
    id: "srx-economy-pro",
    name: "SRX Economy Pro",
    chargedWeight: "0.05 kg charged",
    pickupBy: "11 Dec'26",
    tat: "8 - 15",
    rate: "₹472.00",
  },
  {
    id: "srx-premium-plus-pro",
    name: "SRX Premium Plus Pro",
    chargedWeight: "0.05 kg charged",
    pickupBy: "11 Dec'26",
    tat: "8 - 15",
    rate: "₹1,017.00",
  },
  {
    id: "india-post-ems",
    name: "India Post EMS Merchandise",
    chargedWeight: "0.05 kg charged",
    pickupBy: "11 Dec'26",
    tat: "5 - 9",
    rate: "₹1,227.20",
  },
  {
    id: "india-post-air",
    name: "India Post Air Parcel",
    chargedWeight: "0.05 kg charged",
    pickupBy: "11 Dec'26",
    tat: "8 - 15",
    rate: "₹1,716.90",
  },
  {
    id: "srx-express",
    name: "SRX Express",
    chargedWeight: "0.05 kg charged",
    pickupBy: "11 Dec'26",
    tat: "7 - 9",
    rate: "₹2,857.00",
  },
];

const WHY_CHOOSE_CARDS: WhyChooseCard[] = [
  {
    title: "Minimum documentation",
    description:
      "Onboard and book your international shipments with minimum documentation for a streamlined shipping experience",
    iconSrc: "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/ct1.svg",
  },
  {
    title: "Worldwide reach",
    description:
      "Expand your business outreach and ship anywhere across the Russia with our extensive global courier network",
    iconSrc: "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/ct2.svg",
  },
  {
    title: "Seamless integration",
    description:
      "Manage your international orders across global marketplaces like Amazon, Walmart, eBay, Shopify, Joom and more",
    iconSrc: "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/ct3.svg",
  },
  {
    title: "Unified tracking",
    description:
      "Sending a courier from India to Russia? Track each of your orders using a single tracking code for the entire shipment journey",
    iconSrc: "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/ct4.svg",
  },
  {
    title: "Security cover",
    description:
      "Get a shipment security cover of upto INR 5,000 against the risk of damage or loss during transit with a fair claim compensation",
    iconSrc: "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/ct5.svg",
  },
  {
    title: "Real-time updates",
    description:
      "Always keep your customers informed about their courier to the Russia from India by notifying order status via Email & SMS",
    iconSrc: "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/ct6.svg",
  },
  {
    title: "Multiple shipping modes",
    description:
      "Choose from our 10+ courier solutions and get reliable and customised delivery based on your shipping needs",
    iconSrc: "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/ct7.svg",
  },
  {
    title: "Weight structure",
    description:
      "Ship all your B2C shipments starting from as low as 50gm at competitive rates with reliable courier partners",
    iconSrc: "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/ct8.svg",
  },
];

const GLOBAL_DESTINATIONS: GlobalDestinationLink[] = [
  { label: "Ship from India to Kuwait", href: "/shipping-from-india-to-kuwait/" },
  { label: "Ship from India to Russia", href: "/shipping-from-india-to-russia/" },
  { label: "Ship from India to Qatar", href: "/shipping-from-india-to-qatar/" },
  {
    label: "Ship from India to New Zealand",
    href: "/shipping-from-india-to-new-zealand/",
  },
  {
    label: "Ship from India to Germany",
    href: "/shipping-from-india-to-germany/",
  },
  { label: "Ship from India to Ghana", href: "/shipping-from-india-to-ghana/" },
];

const HEADLINE_LOGOS: { src: string; alt: string; maxWidth: string }[] = [
  {
    src: "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/news-logo-1.webp",
    alt: "Media 1",
    maxWidth: "126px",
  },
  {
    src: "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/news-logo-2.webp",
    alt: "Media 2",
    maxWidth: "105px",
  },
  {
    src: "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/news-logo-3.webp",
    alt: "Media 3",
    maxWidth: "107px",
  },
  {
    src: "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/news-logo-4.webp",
    alt: "Media 4",
    maxWidth: "127px",
  },
  {
    src: "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/news-logo-5.webp",
    alt: "Media 5",
    maxWidth: "66px",
  },
  {
    src: "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/news-logo-6.webp",
    alt: "Media 6",
    maxWidth: "135px",
  },
  {
    src: "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/news-logo-7.webp",
    alt: "Media 7",
    maxWidth: "128px",
  },
  {
    src: "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/news-logo-8.webp",
    alt: "Media 8",
    maxWidth: "128px",
  },
  {
    src: "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/news-logo-9.webp",
    alt: "Media 9",
    maxWidth: "137px",
  },
  {
    src: "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/news-logo-10.webp",
    alt: "Media 10",
    maxWidth: "120px",
  },
  {
    src: "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/news-logo-11.webp",
    alt: "Media 11",
    maxWidth: "102px",
  },
];

const RUSSIA_FAQS: RussiaFaqItem[] = [
  {
    id: "ru-faq-1",
    question: "Which is the best way of shipping from India to the Russia?",
    answer:
      "ShiprocketX offers the best international shipping services from India to the Russia. With a range of features and benefits, including multiple shipping modes, hassle-free customs clearance, real-time updates, and more, we are a top choice for businesses looking to ship their products globally.",
  },
  {
    id: "ru-faq-2",
    question: "How can I correctly calculate India to Russia courier charges?",
    answer:
      "ShiprocketX provides a shipping rate calculator that can help you calculate international shipping charges with a range of courier services based on your shipping needs.",
  },
  {
    id: "ru-faq-3",
    question:
      "What is the IEC number? Is an IEC number required for international shipping from India to Russia?",
    answer:
      "Import Export Code (also known as IEC code) is a 10-digit identification number that is issued by the DGFT (Director General of Foreign Trade), Department of Commerce, Government of India. It is also known as the Importer Exporter Code. An IEC code is required for shipping from India to Russia.",
  },
  {
    id: "ru-faq-4",
    question:
      "What is an AD code? Is an AD code required for international shipping from India to Russia?",
    answer:
      "Authorized Dealer Code, commonly known as AD code, is a 14-digit (sometimes 8-digit) numerical code a seller receives from the bank with which they have an account for their international business. AD code is obtained after IEC code registration and is mandatory for export customs clearance.",
  },
];

const RUSSIA_BLOG_POSTS: RussiaBlogPost[] = [
  {
    title: "How to Export from Tier 2 and Tier 3 Cities in India",
    category: "Shiprocket X",
    categoryHref: "https://www.shiprocket.in/blog/category/shiprocket-x/",
    readTime: "11 min read",
    date: "November 22, 2026",
    author: "Ranjeet Sharma",
    role: "Senior Specialist @ Shiprocket",
    avatar:
      "https://sr-website.shiprocket.in/wp-content/uploads/2024/12/ranjeet-150x150.webp",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2026/11/international-shipping-from-tier-2-cities-in-india.webp",
    url: "https://www.shiprocket.in/blog/export-from-tier-2-cities/",
    authorUrl: "https://www.shiprocket.in/blog/author/ranjeet/",
  },
  {
    title: "Customer Refused to Pay Customs Duty? What Happens Next",
    category: "Shiprocket X",
    categoryHref: "https://www.shiprocket.in/blog/category/shiprocket-x/",
    readTime: "11 min read",
    date: "November 21, 2026",
    author: "Ranjeet Sharma",
    role: "Senior Specialist @ Shiprocket",
    avatar:
      "https://sr-website.shiprocket.in/wp-content/uploads/2024/12/ranjeet-150x150.webp",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2026/11/What-Happens-When-a-Customer-Refuses-to-Pay-Customs-Duty.webp",
    url: "https://www.shiprocket.in/blog/customer-refused-to-pay-customs-duty/",
    authorUrl: "https://www.shiprocket.in/blog/author/ranjeet/",
  },
  {
    title: "Find International Buyers: How to Validate Export Demand",
    category: "Shiprocket X",
    categoryHref: "https://www.shiprocket.in/blog/category/shiprocket-x/",
    readTime: "15 min read",
    date: "November 20, 2026",
    author: "Ranjeet Sharma",
    role: "Senior Specialist @ Shiprocket",
    avatar:
      "https://sr-website.shiprocket.in/wp-content/uploads/2024/12/ranjeet-150x150.webp",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2026/11/find-international-buyers.webp",
    url: "https://www.shiprocket.in/blog/how-to-find-international-buyers/",
    authorUrl: "https://www.shiprocket.in/blog/author/ranjeet/",
  },
];

const ShiprocketXIndiaToRussiaPage: React.FC = () => {
  const [openSubMenu, setOpenSubMenu] = useState<string | null>(null);

  // Hero phone discount signup state
  const [phoneInput, setPhoneInput] = useState<string>("");
  const [phoneMessage, setPhoneMessage] = useState<string>("");

  // Rate calculator state
  const [pickupPincode, setPickupPincode] = useState<string>("");
  const [destinationCountry, setDestinationCountry] =
    useState<string>("Russian Federation");
  const [weightKg, setWeightKg] = useState<string>("0.05");
  const [lengthCm, setLengthCm] = useState<string>("");
  const [widthCm, setWidthCm] = useState<string>("");
  const [heightCm, setHeightCm] = useState<string>("");
  const [sortBy, setSortBy] = useState<"price" | "time">("price");
  const [calcNotice, setCalcNotice] = useState<string>("");

  // FAQ state
  const [openFaqId, setOpenFaqId] = useState<string>(RUSSIA_FAQS[0]?.id || "");

  useEffect(() => {
    document.title =
      "Best Courier/Shipping Services From India To Russia - Shiprocket X";
  }, []);

  const handlePhoneContinue = () => {
    const cleaned = phoneInput.replace(/\D/g, "");
    if (cleaned.length < 10) {
      setPhoneMessage("Please enter a valid 10-digit mobile number.");
      return;
    }
    setPhoneMessage(
      `Discount code & onboarding link ready for +91 ${cleaned}.`
    );
  };

  const handleCalculateRates = () => {
    const pin = pickupPincode.replace(/\D/g, "");
    if (pin.length !== 6) {
      setCalcNotice("Please enter a valid 6-digit Indian pick-up pincode.");
      return;
    }
    const w = parseFloat(weightKg);
    if (isNaN(w) || w <= 0) {
      setCalcNotice("Please enter a shipment weight greater than 0 kg.");
      return;
    }
    setCalcNotice(
      `Showing rates from pincode ${pin} to ${
        destinationCountry || "Russian Federation"
      } for ${w} kg.`
    );
  };

  const displayedRates =
    sortBy === "price"
      ? INITIAL_RUSSIA_RATES
      : [...INITIAL_RUSSIA_RATES].sort((a, b) => a.tat.localeCompare(b.tat));

  return (
    <div id="page" className="srx-ru-page submenuEnable">
      {/* Sticky Main Header */}
      <SiteHeader />

      {/* ShiprocketX Sub-Navigation Bar */}
      <div className="srx-ru-subbar">
        <div className="sra-inner srx-ru-subbar__inner">
          <a href="/products/shiprocketx" className="srx-ru-subbar__brand">
            <img
              src="https://sr-website.shiprocket.in/wp-content/uploads/2024/01/SRX-Logo-Dark.svg"
              alt="SRX"
              width={8290}
              height={1422}
            />
          </a>

          <nav
            className="srx-ru-subbar__nav"
            aria-label="ShiprocketX Russia Navigation"
          >
            {SRX_SUB_ITEMS.map((item) =>
              item.children ? (
                <div
                  key={item.label}
                  className={`srx-ru-subbar__dropdown ${
                    openSubMenu === item.label ? "is-open" : ""
                  }`}
                  onMouseEnter={() => setOpenSubMenu(item.label)}
                  onMouseLeave={() => setOpenSubMenu(null)}
                >
                  <button
                    type="button"
                    aria-expanded={openSubMenu === item.label}
                    onClick={() =>
                      setOpenSubMenu((prev) =>
                        prev === item.label ? null : item.label
                      )
                    }
                  >
                    <span>{item.label}</span>
                    <span>▾</span>
                  </button>
                  {openSubMenu === item.label && (
                    <div className="srx-ru-subbar__menu">
                      {item.children.map((sub) => {
                        const active =
                          sub.href ===
                          "https://www.shiprocket.in/shipping-from-india-to-russia/";
                        return (
                          <a
                            key={sub.href}
                            href={sub.href}
                            className={active ? "is-current" : undefined}
                            aria-current={active ? "page" : undefined}
                          >
                            {sub.label}
                          </a>
                        );
                      })}
                    </div>
                  )}
                </div>
              ) : (
                <a key={item.href + item.label} href={item.href}>
                  {item.label}
                </a>
              )
            )}
          </nav>
        </div>
      </div>

      <main className="srx-ru-main">
        {/* 1. Hero Banner + Phone Discount Signup Card */}
        <section className="srx-ru-hero">
          <div className="sra-inner srx-ru-hero__grid">
            <div className="srx-ru-hero__copy">
              <h1>
                International Shipping Services from India to{" "}
                <span className="srx-ru-accent">Russia</span>
              </h1>
              <p>
                Leverage our global courier network to ship across 220+ countries
                &amp; territories using a powerful international shipping
                platform &amp; track all your eCommerce orders in a single place.
              </p>
            </div>

            <div className="srx-ru-signup-card">
              <h2>Sign Up for Exclusive Discounts</h2>
              <div className="srx-ru-phone-row">
                <span>+91</span>
                <input
                  type="tel"
                  maxLength={10}
                  placeholder="Phone Number"
                  value={phoneInput}
                  onChange={(e) => setPhoneInput(e.target.value)}
                />
              </div>
              <p className="srx-ru-legal-note">
                By clicking on Continue, I accept the{" "}
                <a
                  href="https://www.shiprocket.in/privacy-policy/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Privacy Policy
                </a>{" "}
                &amp;{" "}
                <a
                  href="https://www.shiprocket.in/terms-conditions/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Terms &amp; Conditions
                </a>
              </p>
              <button
                type="button"
                className="srx-ru-purple-btn srx-ru-full-btn"
                onClick={handlePhoneContinue}
              >
                Continue
              </button>
              {phoneMessage && (
                <p className="srx-ru-status-msg" role="status">
                  {phoneMessage}
                </p>
              )}
            </div>
          </div>
        </section>

        {/* 2. Split International Rate Calculator */}
        <section className="srx-ru-calc">
          <div className="sra-inner">
            <h2>
              <span className="srx-ru-accent">Calculate shipping rates</span> from
              India to <span>Russia</span>
            </h2>

            <div className="srx-ru-calc__box">
              <div className="srx-ru-calc__form">
                <p className="srx-ru-calc__sub">
                  Compare courier rates for shipments from India to the world.
                </p>

                <div className="srx-ru-calc__grid">
                  <div className="srx-ru-field">
                    <label htmlFor="ruPickupPin">
                      Pick-up Area Pincode <span>*</span>
                    </label>
                    <input
                      id="ruPickupPin"
                      type="number"
                      placeholder="6-digit pincode"
                      value={pickupPincode}
                      onChange={(e) => setPickupPincode(e.target.value)}
                    />
                  </div>

                  <div className="srx-ru-field">
                    <label htmlFor="ruDestCountry">
                      Destination Country <span>*</span>
                    </label>
                    <input
                      id="ruDestCountry"
                      type="text"
                      value={destinationCountry}
                      onChange={(e) => setDestinationCountry(e.target.value)}
                    />
                  </div>

                  <div className="srx-ru-field">
                    <label htmlFor="ruWeight">
                      Weight <span>*</span>
                    </label>
                    <div className="srx-ru-suffix-input">
                      <input
                        id="ruWeight"
                        type="number"
                        step="0.01"
                        value={weightKg}
                        onChange={(e) => setWeightKg(e.target.value)}
                      />
                      <span>kg</span>
                    </div>
                  </div>

                  <div className="srx-ru-field">
                    <label>
                      Dimensions <small>(optional)</small>
                    </label>
                    <div className="srx-ru-dims">
                      <input
                        type="number"
                        placeholder="L"
                        value={lengthCm}
                        onChange={(e) => setLengthCm(e.target.value)}
                      />
                      <span>×</span>
                      <input
                        type="number"
                        placeholder="W"
                        value={widthCm}
                        onChange={(e) => setWidthCm(e.target.value)}
                      />
                      <span>×</span>
                      <input
                        type="number"
                        placeholder="H"
                        value={heightCm}
                        onChange={(e) => setHeightCm(e.target.value)}
                      />
                      <span>cm</span>
                    </div>
                  </div>
                </div>

                <div className="srx-ru-calc__actions">
                  <button
                    type="button"
                    className="srx-ru-navy-btn"
                    onClick={handleCalculateRates}
                  >
                    Calculate rates
                  </button>
                </div>

                {calcNotice && (
                  <p className="srx-ru-status-msg" role="status">
                    {calcNotice}
                  </p>
                )}
              </div>

              <div className="srx-ru-calc__results">
                <div className="srx-ru-results__head">
                  <span>Courier charges to Russian Federation from India</span>
                </div>

                <div className="srx-ru-results__bar">
                  <strong>Shipping options</strong>
                  <div className="srx-ru-sort-group" role="group" aria-label="Sort rates">
                    <span>Sort</span>
                    <button
                      type="button"
                      className={sortBy === "price" ? "is-active" : ""}
                      onClick={() => setSortBy("price")}
                    >
                      Price
                    </button>
                    <button
                      type="button"
                      className={sortBy === "time" ? "is-active" : ""}
                      onClick={() => setSortBy("time")}
                    >
                      Delivery
                    </button>
                  </div>
                  <span>
                    6 options · <strong>from ₹290.00</strong>
                  </span>
                </div>

                <div className="srx-ru-rates-list">
                  {displayedRates.map((opt) => (
                    <div
                      key={opt.id}
                      className={`srx-ru-rate-card ${
                        opt.isBest ? "is-best" : ""
                      }`}
                    >
                      <div>
                        <div className="srx-ru-rate-name">{opt.name}</div>
                        <div className="srx-ru-rate-sub">
                          {opt.chargedWeight}
                        </div>
                      </div>
                      <div className="srx-ru-rate-meta">
                        <div>
                          <small>Pickup By</small>
                          <strong>{opt.pickupBy}</strong>
                        </div>
                        <div>
                          <small>TAT</small>
                          <strong>{opt.tat}</strong>
                        </div>
                        <div>
                          <small>Rate</small>
                          <strong className="srx-ru-rate-price">
                            {opt.rate}
                          </strong>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="srx-ru-results__foot">
                  <div>
                    <strong>Ready to ship?</strong>
                    <span>Create a free account to book at these rates</span>
                  </div>
                  <a
                    href="/products/shiprocketx"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="srx-ru-purple-btn"
                  >
                    Signup Now
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Why Choose Us Grid */}
        <section className="srx-ru-why">
          <div className="sra-inner">
            <h2>
              Why choose us for{" "}
              <span className="srx-ru-accent">international shipping</span>
            </h2>
            <p className="srx-ru-sec-sub">
              Simplify and expand your eCommerce export business hassle-free
            </p>

            <div className="srx-ru-why__grid">
              {WHY_CHOOSE_CARDS.map((card) => (
                <article key={card.title} className="srx-ru-why-card">
                  <img src={card.iconSrc} alt="" />
                  <h3>{card.title}</h3>
                  <p>{card.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Documents, Fastest Courier & Prohibited Items */}
        <section className="srx-ru-info-blocks">
          <div className="sra-inner srx-ru-info-stack">
            <div className="srx-ru-info-row">
              <div className="srx-ru-info-row__img">
                <img
                  src="https://sr-website.shiprocket.in/wp-content/uploads/2025/01/img3.webp"
                  alt="Export documents"
                />
              </div>
              <div className="srx-ru-info-row__copy">
                <h2>
                  <span className="srx-ru-accent">
                    What documents are required
                  </span>{" "}
                  when shipping from India to the Russia?
                </h2>
                <p>
                  If you are exporting from India, you are required to submit
                  your Import Export Code(IEC), Authorised Dealer(AD) code,
                  Aadhar card number, and PAN numbers. These documents help
                  ensure a hassle-free customs clearance. It also helps build
                  trust and credibility with international buyers. If you have
                  all these documents ready beforehand, it streamlines your
                  shipments and avoids unnecessary delays.
                </p>
              </div>
            </div>

            <div className="srx-ru-info-row srx-ru-info-row--reverse">
              <div className="srx-ru-info-row__img">
                <img
                  src="https://sr-website.shiprocket.in/wp-content/uploads/2025/01/img.webp"
                  alt="Fast air shipping to Russia"
                />
              </div>
              <div className="srx-ru-info-row__copy">
                <h2>
                  Which are{" "}
                  <span className="srx-ru-accent">
                    the fastest courier services
                  </span>{" "}
                  for shipping to the Russia from India?
                </h2>
                <p>
                  Air freight transit times generally range from 2 to 7 days and
                  can even take more depending on the geopolitical situation of
                  the importing and exporting country. If you want to deliver
                  your shipment within 3-5 days you can ship with UPS. Their
                  flexible and agile courier services will ship your products
                  across the Russia with speed. With SRX Premium Assured you can
                  deliver you parcel within 5-7 business days.
                </p>
              </div>
            </div>

            <div className="srx-ru-info-row">
              <div className="srx-ru-info-row__img">
                <img
                  src="https://sr-website.shiprocket.in/wp-content/uploads/2025/01/im2.webp"
                  alt="Prohibited items to Russia"
                />
              </div>
              <div className="srx-ru-info-row__copy">
                <h2>
                  <span className="srx-ru-accent">
                    What items are prohibited
                  </span>{" "}
                  when shipping from India to the Russia?
                </h2>
                <p>
                  A list of prohibited items includes aerosols, alcoholic
                  beverages, explosives, ammunition, exporting, Infectious
                  substances, and pathogens, among many other items. These
                  products and their ingredient-based derivatives are prohibited.
                  Additionally, counterfeit goods, items made in overseas
                  prisons, and fragile products such as ceramics, china, crystal,
                  glass, mirrors, porcelain, and marble cannot be shipped.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 5. Customer Testimonial */}
        <section className="srx-ru-testimonial">
          <div className="sra-inner">
            <h2>
              Hear from our <span className="srx-ru-accent">customers</span>
            </h2>
            <div className="srx-ru-testi-card">
              <div className="srx-ru-testi-card__copy">
                <p>
                  &ldquo;I&apos;ve been selling fashion jewelry for the past 6
                  years. In that time, I&apos;ve tried multiple shipping
                  solutions, but I wasn&apos;t happy. I&apos;m currently using
                  Shiprocket X as my shipping partner, and I&apos;m thrilled
                  with their on-time deliveries and excellent customer service.
                  My buyers are happy too, which has definitely helped increase my
                  repeat purchases.&rdquo;
                </p>
                <h3>Founder</h3>
                <h4>The Platnum</h4>
              </div>
              <div className="srx-ru-testi-card__media">
                <a
                  href="https://www.youtube.com/watch?v=I1oS3LIxSk0"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <img
                    src="https://sr-website.shiprocket.in/wp-content/uploads/2024/03/frame-65f91e560fe56.webp"
                    alt="The Platnum customer story"
                  />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 6. Dark CTA Band */}
        <section className="srx-ru-dark-cta">
          <div className="sra-inner">
            <div className="srx-ru-dark-cta__box">
              <h2>
                <span className="srx-ru-accent">Extend your reach</span> to 220+
                countries &amp; territories
              </h2>
              <p>
                Ship all over the world affordably using our virtual courier
                network. Get the best courier services from India to Russia.
              </p>
              <h3>
                Start International Shipping at{" "}
                <span>just ₹306/50gms</span>
              </h3>
              <a
                href="/products/shiprocketx"
                className="srx-ru-purple-btn"
              >
                Ship now
              </a>
            </div>
          </div>
        </section>

        {/* 7. Go From Local to Global Links */}
        <section className="srx-ru-countries">
          <div className="sra-inner">
            <h2>
              Go from <span className="srx-ru-accent">local</span> to{" "}
              <span className="srx-ru-accent">global</span>
            </h2>
            <ul className="srx-ru-country-list">
              {GLOBAL_DESTINATIONS.map((dest) => (
                <li key={dest.href}>
                  <a href={dest.href}>
                    <span>{dest.label}</span>
                    <span>↗</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 8. Headlines Logos */}
        <section className="srx-ru-headlines">
          <div className="sra-inner">
            <h2>
              How we&apos;re hitting{" "}
              <span className="srx-ru-accent">headlines</span>
            </h2>
            <div className="srx-ru-logos-row">
              {HEADLINE_LOGOS.map((logo) => (
                <img
                  key={logo.src}
                  src={logo.src}
                  alt={logo.alt}
                  style={{ maxWidth: logo.maxWidth }}
                />
              ))}
            </div>
          </div>
        </section>

        {/* 9. FAQs */}
        <section className="srx-ru-faqs">
          <div className="sra-inner">
            <h2>
              Frequently asked{" "}
              <span className="srx-ru-accent">questions</span>
            </h2>
            <div className="srx-ru-faq-list">
              {RUSSIA_FAQS.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div
                    key={faq.id}
                    id={faq.id}
                    className={`srx-ru-faq-item ${isOpen ? "is-open" : ""}`}
                  >
                    <button
                      type="button"
                      className="srx-ru-faq-trigger"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqId(isOpen ? "" : faq.id)}
                    >
                      <span>{faq.question}</span>
                      <span>{isOpen ? "−" : "+"}</span>
                    </button>
                    {isOpen && <p className="srx-ru-faq-answer">{faq.answer}</p>}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 10. Related Blog Articles */}
        <section className="srx-ru-blogs">
          <div className="sra-inner">
            <h2>
              <span className="srx-ru-accent">Explore</span> our blog to learn
              more
            </h2>
            <div className="srx-ru-blogs__grid">
              {RUSSIA_BLOG_POSTS.map((post) => (
                <article key={post.url} className="srx-ru-blog-card">
                  <a href={post.url} className="srx-ru-blog-card__img">
                    <img src={post.image} alt={post.title} />
                  </a>
                  <div className="srx-ru-blog-card__body">
                    <div className="srx-ru-blog-meta">
                      <a href={post.categoryHref}>{post.category}</a>
                      <span>{post.readTime}</span>
                    </div>
                    <h3>
                      <a href={post.url}>{post.title}</a>
                    </h3>
                    <a href={post.url} className="srx-ru-blog-link">
                      Explore Article →
                    </a>
                    <div className="srx-ru-blog-author">
                      <a href={post.authorUrl}>
                        <img src={post.avatar} alt={post.author} />
                      </a>
                      <div>
                        <p className="srx-ru-author-name">{post.author}</p>
                        <p className="srx-ru-author-date">
                          {post.role} • {post.date}
                        </p>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 11. Footer CTA Banner */}
        <section className="srx-ru-footer-cta">
          <div className="sra-inner">
            <div className="srx-ru-footer-cta__box">
              <div>
                <h2>
                  Ready to expand your <br />
                  eCommerce reach from <br />
                  India to Russia?
                </h2>
                <p>Get started with minimum documentation.</p>
              </div>
              <a
                href="/products/shiprocketx"
                className="srx-ru-white-btn"
              >
                Sign up for free
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <SiteFooter />
    </div>
  );
};

export default ShiprocketXIndiaToRussiaPage;
