import { useEffect, useState } from "react";
import "../../styles/navbar.css";

interface ProductItem {
  name: string;
  link: string;
  description: string;
  icon: string;
  accent?: string;
}

interface ProductGroup {
  title: string;
  items: ProductItem[];
}

const productGroups: ProductGroup[] = [
  {
    title: "SHIPPING",
    items: [
      {
        name: "Domestic Shipping",
        link: "/shipping/",
        description: "Shipping to 19,000+ unique pin codes",
        icon: "❖",
        accent: "#6366f1",
      },
      {
        name: "Cargo Shipping",
        link: "/products/cargo",
        description: "Nationwide B2B & bulk shipping",
        icon: "◈",
        accent: "#735ae5",
      },
      {
        name: "Quick",
        link: "/products/quick",
        description: "Speedy local deliveries at low costs",
        icon: "⚡",
        accent: "#0ea5e9",
      },
      {
        name: "Fulfillment",
        link: "/products/fulfillment",
        description: "Warehousing, packaging & shipping services",
        icon: "▣",
        accent: "#4f46e5",
      },
    ],
  },
  {
    title: "CROSS-BORDER",
    items: [
      {
        name: "ShipX",
        link: "/products/shiprocketx",
        description: "Shipping to 220+ countries & territories",
        icon: "✈",
        accent: "#6366f1",
      },
      {
        name: "CargoX",
        link: "/products/cargox",
        description: "Cross-border B2B & bulk shipping",
        icon: "▤",
        accent: "#4f46e5",
      },
      {
        name: "OceanX",
        link: "/products/oceanx",
        description: "Seamless FCL & LCL ocean freight",
        icon: "⛵",
        accent: "#0284c7",
      },
      {
        name: "Connect",
        link: "/products/connect",
        description: "Send personal packages worldwide, hassle-free",
        icon: "✦",
        accent: "#735ae5",
      },
    ],
  },
  {
    title: "GROWTH & MARKETING",
    items: [
      {
        name: "fastrr By Shiprocket",
        link: "/products/fastrr",
        description: "India's first AI Native Pre-Order Suite",
        icon: "✦",
        accent: "#6366f1",
      },
      {
        name: "Promise",
        link: "/products/promise",
        description: "EDD and trust badges for eCommerce",
        icon: "✓",
        accent: "#16a34a",
      },
      {
        name: "ONDC",
        link: "/products/ondc",
        description: "Enhanced digital visibility with ONDC",
        icon: "◎",
        accent: "#735ae5",
      },
    ],
  },
  {
    title: "FINANCIAL SERVICES",
    items: [
      {
        name: "Capital",
        link: "/products/capital",
        description: "Financial services support",
        icon: "₹",
        accent: "#735ae5",
      },
      {
        name: "Credit Score",
        link: "https://capital-web.shiprocket.in/check-score/",
        description: "Credit score for free",
        icon: "◔",
        accent: "#10b981",
      },
    ],
  },
  {
    title: "AI ENABLED PRODUCTS",
    items: [
      {
        name: "Sense",
        link: "/products/sense",
        description: "Turning Data into Power with APIs",
        icon: "◈",
        accent: "#6366f1",
      },
      {
        name: "Voice AI",
        link: "/products/voice",
        description: "Build voice into anything you create",
        icon: "🎙",
        accent: "#14b8a6",
      },
      {
        name: "Trends",
        link: "/products/trends",
        description: "Consumer Behaviour and eCommerce Analytics",
        icon: "◔",
        accent: "#4f46e5",
      },
    ],
  },
];

const valueAddedServices: [string, string][] = [
  ["Delivery Boost", "/products/delivery-boost"],
  ["Dark Stores", "/products/darkstore"],
  ["Delight Tracking", "/products/delight-tracking"],
  ["Instant COD", "/products/cod"],
  ["Instant Pick Up", "/products/instant-pickup"],
  ["Shiprocket Prime", "/products/shiprocket-prime"],
  ["Omuni", "/products/omuni"],
  ["Packaging", "/products/packaging"],
  ["Co-Pilot", "/products/copilot"],
  ["Returns Management", "/post-purchase-tracking/"],
];

const platformItems: [string, string, string, string][] = [
  ["Cash on Delivery", "/platform/cash-on-delivery", "₹", "#10b981"],
  ["Serviceable Pincodes", "/platform/serviceable-pincodes", "◎", "#ec4899"],
  ["API Integration", "/platform/api-integration", "▣", "#0ea5e9"],
  ["Multiple Pickup Locations", "/platform/multiple-pickup", "⌘", "#14b8a6"],
  ["Print Shipping Labels", "/platform/print-shipping-labels", "◫", "#3b82f6"],
  ["Email SMS Notification", "/platform/email-sms-notification", "✉", "#10b981"],
  ["Amazon Self-Ship", "/platform/amazon-self-ship", "◈", "#10b981"],
  ["All Features", "/platform/all-features", "✦", "#735ae5"],
];

const partnerIntegrations: [string, string, string, string, string][] = [
  [
    "Carrier Integration",
    "/partners/carrier-integrations",
    "Connect multiple courier partners and automate shipping.",
    "▤",
    "#10b981",
  ],
  [
    "Channel Integration",
    "/partners/channel-integrations",
    "Integrate with your store & OMS for shipping automation.",
    "❖",
    "#10b981",
  ],
];

const partnerProgram: [string, string, string, string, string][] = [
  [
    "Become a Partner",
    "/partners/become-a-partner",
    "Collaborate with Shiprocket and unlock new growth opportunities.",
    "🤝",
    "#735ae5",
  ],
];

const resourceProductHelp: [string, string, string, string][] = [
  ["Shipping Rate Calculator", "/resources/shipping-rate-calculator", "🧮", "#10b981"],
  ["Volumetric Weight Calculator", "/resources/volumetric-weight-calculator", "▥", "#10b981"],
  ["Free eCommerce Tools", "/resources/free-ecommerce-tools", "✳", "#10b981"],
  ["Knowledge Base", "/resources/knowledge-base", "❖", "#10b981"],
  ["Developers", "/resources/developers", "</>", "#64748b"],
];

const resourceLearn: [string, string, string, string][] = [
  ["Blog", "/resources/blog", "✎", "#10b981"],
  ["Ebook", "/resources/ebooks", "▤", "#10b981"],
  ["Encyclopedia", "/resources/encyclopedia", "◫", "#10b981"],
  ["Videos and Podcast", "/resources/videos-and-podcasts", "▶", "#10b981"],
  ["FAQ's", "/resources/faq", "?", "#10b981"],
];

export interface PrimaryHeaderProps {
  /** Pin the header to the top while scrolling (used on inner pages). */
  sticky?: boolean;
  signupHref?: string;
}

/**
 * The one top navigation bar for the whole site. The home page, and every
 * other page (via SiteHeader / CompactHeader), render this same component so
 * the menu, dropdowns, alignment and colours are identical everywhere.
 */
export default function PrimaryHeader({
  sticky = false,
  signupHref = "https://app.shiprocket.in/newlogin?rel=Header",
}: PrimaryHeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 8);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const topGroups = productGroups.slice(0, 3);
  const bottomGroups = productGroups.slice(3);

  return (
    <header
      className={`site-header ${sticky ? "site-header--shared" : ""} ${
        isScrolled ? "is-scrolled" : ""
      }`}
    >
      <div className="navbar-container">
        {/* LOGO */}
        <a href="/" className="navbar-logo">
          <img
            src="https://sr-website-01.shiprocket.in/sr-website/shiprocket_logo-1-TWLqUy.svg"
            alt="Shiprocket"
          />
        </a>

        {/* MOBILE MENU BUTTON */}
        <button
          type="button"
          className="mobile-menu-button"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle navigation"
          aria-expanded={mobileOpen}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        {/* NAVIGATION */}
        <nav className={`main-navigation ${mobileOpen ? "mobile-open" : ""}`}>
          <ul className="nav-menu">
            {/* PRODUCTS MEGA DROPDOWN */}
            <li className="nav-item has-dropdown">
              <a href="#">
                Products <span className="arrow">⌄</span>
              </a>

              <div className="dropdown-menu products-dropdown">
                <div className="products-main-grid">
                  <div className="products-row">
                    {topGroups.map((group) => (
                      <div className="dropdown-column" key={group.title}>
                        <h4>{group.title}</h4>
                        {group.items.map((item) => (
                          <a href={item.link} className="dropdown-link" key={item.name}>
                            <span
                              className="dropdown-icon"
                              style={{ color: item.accent ?? "#735ae5" }}
                              aria-hidden="true"
                            >
                              {item.icon}
                            </span>
                            <span className="dropdown-text">
                              <strong>{item.name}</strong>
                              <small>{item.description}</small>
                            </span>
                          </a>
                        ))}
                      </div>
                    ))}
                  </div>

                  <div className="products-row products-row--bottom">
                    {bottomGroups.map((group) => (
                      <div className="dropdown-column" key={group.title}>
                        <h4>{group.title}</h4>
                        {group.items.map((item) => (
                          <a href={item.link} className="dropdown-link" key={item.name}>
                            <span
                              className="dropdown-icon"
                              style={{ color: item.accent ?? "#735ae5" }}
                              aria-hidden="true"
                            >
                              {item.icon}
                            </span>
                            <span className="dropdown-text">
                              <strong>{item.name}</strong>
                              <small>{item.description}</small>
                            </span>
                          </a>
                        ))}
                      </div>
                    ))}
                  </div>
                </div>

                <aside className="dropdown-vas-column">
                  <h4>VALUE ADDED SERVICES</h4>
                  <ul className="vas-list">
                    {valueAddedServices.map(([name, link]) => (
                      <li key={name}>
                        <a href={link}>{name}</a>
                      </li>
                    ))}
                  </ul>
                </aside>
              </div>
            </li>

            {/* PLATFORM DROPDOWN */}
            <li className="nav-item has-dropdown">
              <a href="#">
                Platform <span className="arrow">⌄</span>
              </a>

              <div className="dropdown-menu platform-dropdown">
                <h4>FEATURES</h4>
                <div className="platform-features-grid">
                  {platformItems.map(([name, link, icon, accent]) => (
                    <a href={link} className="dropdown-link dropdown-link--compact" key={name}>
                      <span
                        className="dropdown-icon dropdown-icon--sm"
                        style={{ color: accent }}
                        aria-hidden="true"
                      >
                        {icon}
                      </span>
                      <span className="dropdown-text">
                        <strong>{name}</strong>
                      </span>
                    </a>
                  ))}
                </div>

                <div className="dropdown-promo-card">
                  <div className="dropdown-promo-avatar" aria-hidden="true">
                    ✦
                  </div>
                  <div className="dropdown-promo-body">
                    <strong>Refer &amp; Earn</strong>
                    <p>Refer sellers to Shiprocket and unlock exciting rewards</p>
                    <a href="/refer-and-earn/" className="dropdown-know-more">
                      Know more
                    </a>
                  </div>
                </div>
              </div>
            </li>

            {/* PRICING */}
            <li className="nav-item">
              <a href="/pricing">Pricing</a>
            </li>

            {/* PARTNERS DROPDOWN */}
            <li className="nav-item has-dropdown">
              <a href="#">
                Partners <span className="arrow">⌄</span>
              </a>

              <div className="dropdown-menu partners-dropdown">
                <div className="partners-grid">
                  <div className="dropdown-column">
                    <h4>INTEGRATIONS</h4>
                    {partnerIntegrations.map(([name, link, desc, icon, accent]) => (
                      <a href={link} className="dropdown-link" key={name}>
                        <span
                          className="dropdown-icon"
                          style={{ color: accent }}
                          aria-hidden="true"
                        >
                          {icon}
                        </span>
                        <span className="dropdown-text">
                          <strong>{name}</strong>
                          <small>{desc}</small>
                        </span>
                      </a>
                    ))}
                  </div>

                  <div className="dropdown-column">
                    <h4>PARTNER PROGRAM</h4>
                    {partnerProgram.map(([name, link, desc, icon, accent]) => (
                      <a href={link} className="dropdown-link" key={name}>
                        <span
                          className="dropdown-icon"
                          style={{ color: accent }}
                          aria-hidden="true"
                        >
                          {icon}
                        </span>
                        <span className="dropdown-text">
                          <strong>{name}</strong>
                          <small>{desc}</small>
                        </span>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </li>

            {/* TRACK ORDER */}
            <li className="nav-item">
              <a href="/track-order">Track Order</a>
            </li>

            {/* RESOURCES DROPDOWN */}
            <li className="nav-item has-dropdown">
              <a href="#">
                Resources <span className="arrow">⌄</span>
              </a>

              <div className="dropdown-menu resources-dropdown">
                <div className="resources-two-col">
                  <div className="dropdown-column">
                    <h4>PRODUCT HELP</h4>
                    {resourceProductHelp.map(([name, link, icon, accent]) => (
                      <a
                        href={link}
                        className="dropdown-link dropdown-link--compact"
                        key={name}
                      >
                        <span
                          className="dropdown-icon dropdown-icon--sm"
                          style={{ color: accent }}
                          aria-hidden="true"
                        >
                          {icon}
                        </span>
                        <span className="dropdown-text">
                          <strong>{name}</strong>
                        </span>
                      </a>
                    ))}
                  </div>

                  <div className="dropdown-column">
                    <h4>LEARN</h4>
                    {resourceLearn.map(([name, link, icon, accent]) => (
                      <a
                        href={link}
                        className="dropdown-link dropdown-link--compact"
                        key={name}
                      >
                        <span
                          className="dropdown-icon dropdown-icon--sm"
                          style={{ color: accent }}
                          aria-hidden="true"
                        >
                          {icon}
                        </span>
                        <span className="dropdown-text">
                          <strong>{name}</strong>
                        </span>
                      </a>
                    ))}
                  </div>
                </div>

                <div className="dropdown-promo-card">
                  <div className="dropdown-promo-avatar" aria-hidden="true">
                    ✦
                  </div>
                  <div className="dropdown-promo-body">
                    <strong>Customer Stories</strong>
                    <p>Discover how Shiprocket enabled sellers to achieve their business goals</p>
                    <a href="/resources/faq" className="dropdown-know-more">
                      Know more
                    </a>
                  </div>
                </div>
              </div>
            </li>

            {/* INVESTORS */}
            <li className="nav-item">
              <a href="/investors">Investors</a>
            </li>

            {/* MOBILE ACTIONS */}
            <li className="mobile-actions">
              <a href="/pages/login" target="_blank" rel="noreferrer">
                Log In
              </a>
              <a
                href={signupHref}
                target="_blank"
                rel="noreferrer"
                className="mobile-signup"
              >
                Sign Up for Free
              </a>
            </li>
          </ul>
        </nav>

        {/* RIGHT ACTION BUTTONS */}
        <div className="navbar-actions">
          <a
            href="/pages/login"
            target="_blank"
            rel="noreferrer"
            className="login-button"
          >
            Log In
          </a>

          <a
            href={"/pages/login"}
            target="_blank"
            rel="noreferrer"
            className="signup-button"
          >
            Try for Free
          </a>
        </div>
      </div>
    </header>
  );
}
