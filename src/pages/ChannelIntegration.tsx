import SiteFooter from "../components/Layout/SiteFooter";
import SiteHeader from "../components/Layout/SiteHeader";
import React, { useEffect, useState } from "react";
import "../styles/ChannelIntegration.css";

interface SrxSubItem {
  label: string;
  href: string;
  isCurrent?: boolean;
  children?: { label: string; href: string }[];
}

type IntegrationCategory = "All" | "Marketplaces" | "Carriers" | "ShoppingCarts";

interface ChannelIntegrationCard {
  id: string;
  name: string;
  category: Exclude<IntegrationCategory, "All">;
  logoSrc: string;
  logoAlt: string;
  integrateHref: string;
  logoStyle?: React.CSSProperties;
  imgStyle?: React.CSSProperties;
}

const SRX_SUB_ITEMS: SrxSubItem[] = [
  { label: "Overview", href: "/products/shiprocketx" },
  {
    label: "Channel Integrations",
    href: "/shiprocketx/channel-integrations",
    isCurrent: true,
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
        href: "/shiprocketx/india-to-usa",
      },
      {
        label: "India To Australia",
        href: "/shiprocketx/india-to-australia",
      },
      {
        label: "India To Canada",
        href: "/shiprocketx/india-to-canada",
      },
      {
        label: "India To Germany",
        href: "/shiprocketx/india-to-germany",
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

const INTEGRATION_CARDS: ChannelIntegrationCard[] = [
  {
    id: "walmart",
    name: "Walmart",
    category: "Marketplaces",
    logoSrc: "/wp-content/uploads/2024/12/Walmart_logo.png",
    logoAlt: "Walmart",
    integrateHref: "/x/walmart/",
  },
  {
    id: "amazon",
    name: "Amazon Global",
    category: "Marketplaces",
    logoSrc: "/wp-content/uploads/2023/07/srx-channel-logo-1.png",
    logoAlt: "Amazon",
    integrateHref: "/x/amazon-global-shipping/",
  },
  {
    id: "etsy",
    name: "Etsy",
    category: "Marketplaces",
    logoSrc: "/wp-content/uploads/2023/07/srx-channel-logo-3.png",
    logoAlt: "Etsy",
    integrateHref: "/x/etsy-international-shipping/",
  },
  {
    id: "shopify",
    name: "Shopify",
    category: "ShoppingCarts",
    logoSrc: "/wp-content/uploads/2023/07/srx-channel-logo-2.png",
    logoAlt: "Shopify",
    integrateHref: "/x/shopify-shipping-international/",
  },
  {
    id: "ebay",
    name: "eBay",
    category: "Marketplaces",
    logoSrc: "/wp-content/uploads/2023/07/srx-channel-logo-7.png",
    logoAlt: "eBay",
    integrateHref: "/x/ebay-international-shipping/",
  },
  {
    id: "carrier-8",
    name: "Carrier Partner",
    category: "Carriers",
    logoSrc: "/wp-content/uploads/2023/07/srx-channel-logo-8.png",
    logoAlt: "Carrier logo",
    integrateHref: "#connect-call",
    logoStyle: { minHeight: "64px" },
    imgStyle: { maxWidth: "160px" },
  },
  {
    id: "cart-9",
    name: "Shopping Cart",
    category: "ShoppingCarts",
    logoSrc: "/wp-content/uploads/2023/07/srx-channel-logo-9.png",
    logoAlt: "Shopping cart logo",
    integrateHref: "#connect-call",
  },
  {
    id: "cart-5",
    name: "Storefront Platform",
    category: "ShoppingCarts",
    logoSrc: "/wp-content/uploads/2023/07/srx-channel-logo-5.png",
    logoAlt: "Storefront logo",
    integrateHref: "#connect-call",
  },
  {
    id: "srx-premium",
    name: "ShiprocketX Premium",
    category: "Carriers",
    logoSrc: "https://sr-website-01.shiprocket.in/sr-website/Premium-NqYJDa.svg",
    logoAlt: "ShiprocketX Premium",
    integrateHref: "#connect-call",
  },
  {
    id: "srx-priority",
    name: "ShiprocketX Priority",
    category: "Carriers",
    logoSrc: "https://sr-website-01.shiprocket.in/sr-website/Priority-br8g6c.svg",
    logoAlt: "ShiprocketX Priority",
    integrateHref: "#connect-call",
  },
];

const FILTER_TABS: { label: string; value: IntegrationCategory }[] = [
  { label: "All", value: "All" },
  { label: "Marketplaces", value: "Marketplaces" },
  { label: "Carriers", value: "Carriers" },
  { label: "Shopping Carts", value: "ShoppingCarts" },
];

const PICKUP_CITIES: string[] = [
  "Adilabad",
  "Agra",
  "Ahmedabad",
  "Ahmednagar",
  "Aizawl",
  "Ajitgarh (Mohali)",
  "Ajmer",
  "Akola",
  "Alappuzha",
  "Aligarh",
  "Amritsar",
  "Anand",
  "Aurangabad",
  "Bangalore Rural",
  "Bangalore Urban",
  "Bareilly",
  "Bathinda",
  "Belgaum",
  "Bhavnagar",
  "Bhopal",
  "Bhubaneswar",
  "Chandigarh",
  "Chennai",
  "Coimbatore",
  "Cuttack",
  "Dehradun",
  "Dhanbad",
  "Durg",
  "Ernakulam",
  "Faridabad",
  "Gandhinagar",
  "Ghaziabad",
  "Gurgaon",
  "Guwahati",
  "Gwalior",
  "Hubli",
  "Hyderabad",
  "Indore",
  "Jabalpur",
  "Jaipur",
  "Jalandhar",
  "Jammu",
  "Jamnagar",
  "Jamshedpur",
  "Jodhpur",
  "Kannur",
  "Kanpur",
  "Kochi",
  "Kolhapur",
  "Kolkata",
  "Kota",
  "Kozhikode",
  "Lucknow",
  "Ludhiana",
  "Madurai",
  "Mangalore",
  "Meerut",
  "Mumbai City",
  "Mumbai suburban",
  "Mysore",
  "Nagpur",
  "Nashik",
  "Navi Mumbai",
  "New Delhi",
  "Noida",
  "Patna",
  "Pondicherry",
  "Pune",
  "Raipur",
  "Rajkot",
  "Ranchi",
  "Salem",
  "Siliguri",
  "Surat",
  "Thane",
  "Thiruvananthapuram",
  "Thrissur",
  "Tiruchirappalli",
  "Tiruppur",
  "Udaipur",
  "Vadodara",
  "Varanasi",
  "Vellore",
  "Vijayawada",
  "Visakhapatnam",
  "Warangal",
];

const ShiprocketXChannelIntegrationsPage: React.FC = () => {
  const [activeCategory, setActiveCategory] =
    useState<IntegrationCategory>("All");
  const [openSubMenu, setOpenSubMenu] = useState<string | null>(null);

  // Expert call modal state
  const [modalOpen, setModalOpen] = useState<boolean>(false);
  const [fullName, setFullName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [companyName, setCompanyName] = useState<string>("");
  const [monthlyOrders, setMonthlyOrders] = useState<string>("");
  const [shipmentType, setShipmentType] = useState<string>("");
  const [pickupCity, setPickupCity] = useState<string>("");
  const [website, setWebsite] = useState<string>("");
  const [formMessage, setFormMessage] = useState<string>("");

  useEffect(() => {
    document.title =
      "International Shipping Channel Integrations - Shiprocket X";
  }, []);

  const visibleIntegrations =
    activeCategory === "All"
      ? INTEGRATION_CARDS
      : INTEGRATION_CARDS.filter((c) => c.category === activeCategory);

  const handleIntegrationLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (href === "#connect-call") {
      e.preventDefault();
      setFormMessage("");
      setModalOpen(true);
    }
  };

  const handleModalSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (
      !fullName.trim() ||
      !email.trim() ||
      phone.trim().length < 10 ||
      !companyName.trim() ||
      !monthlyOrders ||
      !shipmentType ||
      !pickupCity
    ) {
      setFormMessage(
        "Please fill in all required fields marked with * and enter a valid 10-digit phone number."
      );
      return;
    }
    setFormMessage(
      "Thank you! Our ShiprocketX channel integration specialist will reach out shortly."
    );
  };

  return (
    <div id="page" className="srx-ci-page submenuEnable">
      {/* Sticky Main Header */}
      <SiteHeader />

      {/* ShiprocketX Sub-Navigation Bar */}
      <div className="srx-ci-subbar">
        <div className="sra-inner srx-ci-subbar__inner">
          <a href="/products/shiprocketx" className="srx-ci-subbar__brand">
            <img
              src="https://sr-website.shiprocket.in/wp-content/uploads/2024/05/SRX-1.svg"
              alt="SRX"
              width={1713}
              height={401}
            />
          </a>

          <nav
            className="srx-ci-subbar__nav"
            aria-label="ShiprocketX Navigation"
          >
            {SRX_SUB_ITEMS.map((item) =>
              item.children ? (
                <div
                  key={item.label}
                  className={`srx-ci-subbar__dropdown ${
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
                    <div className="srx-ci-subbar__menu">
                      {item.children.map((sub) => (
                        <a key={sub.href} href={sub.href}>
                          {sub.label}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <a
                  key={item.href + item.label}
                  href={item.href}
                  className={item.isCurrent ? "is-current" : undefined}
                  aria-current={item.isCurrent ? "page" : undefined}
                >
                  {item.label}
                </a>
              )
            )}
          </nav>
        </div>
      </div>

      <main className="srx-ci-main">
        {/* 1. Hero Banner */}
        <section className="srx-ci-hero">
          <div className="sra-inner srx-ci-hero__inner">
            <h1>
              <span>Seamless integrations to</span>
              <br /> make eCommerce exports easier
            </h1>
            <p>
              To help you process international shipments faster &amp; smoother,
              our technology stack lets you integrate multiple marketplaces,
              carriers &amp; carts into one international shipping platform.
            </p>
            <a
              href="/products/shiprocketx"
              className="srx-ci-purple-btn"
            >
              Sign up for free
            </a>
          </div>
        </section>

        {/* 2. Filterable Channel Integrations Grid */}
        <section className="srx-ci-catalog">
          <div className="sra-inner">
            <div className="srx-ci-filters" role="group" aria-label="Filter integrations">
              {FILTER_TABS.map((tab) => {
                const selected = activeCategory === tab.value;
                return (
                  <button
                    key={tab.value}
                    type="button"
                    className={`srx-ci-filter-btn ${
                      selected ? "is-checked" : ""
                    }`}
                    aria-pressed={selected}
                    onClick={() => setActiveCategory(tab.value)}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="srx-ci-grid">
              {visibleIntegrations.map((card) => (
                <article key={card.id} className="srx-ci-card">
                  <div className="srx-ci-card__logo" style={card.logoStyle}>
                    <img
                      src={card.logoSrc}
                      alt={card.logoAlt}
                      style={card.imgStyle}
                    />
                  </div>
                  <div className="srx-ci-card__footer">
                    <span className="srx-ci-card__tag">{card.category}</span>
                    <a
                      href={card.integrateHref}
                      className="srx-ci-integrate-link"
                      onClick={(e) =>
                        handleIntegrationLinkClick(e, card.integrateHref)
                      }
                    >
                      Integrate ↗
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Callout CTA Band */}
        <section className="srx-ci-cta">
          <div className="sra-inner">
            <div className="srx-ci-cta__box">
              <div>
                <h2>
                  Ready to push <br />
                  your boundaries?
                </h2>
              </div>
              <a
                href="/products/shiprocketx"
                target="_blank"
                rel="noopener noreferrer"
                className="srx-ci-grad-btn"
              >
                Sign up for free
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Expert Callback Modal */}
      {modalOpen && (
        <div
          className="srx-ci-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="srxModalTitle"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="srx-ci-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="srx-ci-modal__head">
              <h3 id="srxModalTitle">Schedule A Call With Our Expert</h3>
              <button
                type="button"
                className="srx-ci-modal__close"
                aria-label="Close modal"
                onClick={() => setModalOpen(false)}
              >
                ✕
              </button>
            </div>

            <form className="srx-ci-form" onSubmit={handleModalSubmit}>
              <div className="srx-ci-form__grid">
                <input
                  type="text"
                  placeholder="Full Name*"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                />
                <input
                  type="email"
                  placeholder="Email*"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <input
                  type="tel"
                  placeholder="Phone Number*"
                  maxLength={10}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
                <input
                  type="text"
                  placeholder="Company Name*"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                />
                <select
                  value={monthlyOrders}
                  onChange={(e) => setMonthlyOrders(e.target.value)}
                >
                  <option value="">Monthly International Orders*</option>
                  <option value="I have a few personal shipments">
                    I have a few personal shipments
                  </option>
                  <option value="0-10">0-10</option>
                  <option value="10-300">10-300</option>
                  <option value="Above 300">Above 300</option>
                </select>
                <select
                  value={shipmentType}
                  onChange={(e) => setShipmentType(e.target.value)}
                >
                  <option value="">Type of Shipment*</option>
                  <option value="B2B">B2B</option>
                  <option value="B2C">B2C</option>
                  <option value="Both">Both</option>
                </select>
                <select
                  value={pickupCity}
                  onChange={(e) => setPickupCity(e.target.value)}
                >
                  <option value="">City of Pickup*</option>
                  {PICKUP_CITIES.map((city) => (
                    <option key={city} value={city}>
                      {city}
                    </option>
                  ))}
                </select>
                <input
                  type="text"
                  placeholder="Website"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                />
              </div>

              {formMessage && (
                <p className="srx-ci-form__msg">{formMessage}</p>
              )}

              <button type="submit" className="srx-ci-purple-btn">
                Connect now
              </button>

              <div className="srx-ci-notes">
                <p>
                  <strong>AD code:</strong> A 14-digit numerical code mandatory
                  for exports customs clearance
                </p>
                <p>
                  <strong>GST:</strong> GSTIN number can be obtained from the
                  official GST portal https://www.gst.gov.in/
                </p>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Footer */}
      <SiteFooter />
    </div>
  );
};

export default ShiprocketXChannelIntegrationsPage;
