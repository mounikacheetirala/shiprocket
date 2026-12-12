import React, { useEffect, useState } from "react";
import "./Omuni.css";

interface NavDropdownItem {
  label: string;
  description?: string;
  href: string;
  icon: string;
  external?: boolean;
}

interface CaterTabItem {
  id: string;
  title: string;
  description: string;
  image: string;
}

interface FeatureBandItem {
  highlight: string;
  restTitle: string;
  description: string;
  image: string;
  reverse?: boolean;
  isFirst?: boolean;
}

interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

const SHIPPING_ITEMS: NavDropdownItem[] = [
  {
    label: "Domestic Shipping",
    description: "Automated shipping - faster, cheaper",
    href: "/",
    icon: "🚚",
  },
  {
    label: "International Shipping",
    description: "Reach 220+ countries & territories",
    href: "/products/shiprocketx",
    icon: "🌐",
  },
  {
    label: "B2B & Bulk Shipping",
    description: "Low-cost cargo shipping across India",
    href: "/products/cargo",
    icon: "📦",
  },
  {
    label: "Hyperlocal",
    description: "Speedy intercity deliveries, within hours",
    href: "https://www.shiprocket.in/hyperlocal/",
    icon: "⚡",
  },
];

const FULFILMENT_ITEMS: NavDropdownItem[] = [
  {
    label: "Warehousing",
    description: "35+ warehouses, closest-to-buyer storage",
    href: "/products/fulfillment",
    icon: "🏭",
  },
  {
    label: "1 Day / 2 Day Delivery",
    description: "Assured same/next day order delivery",
    href: "/services/same-day-delivery",
    icon: "⏱️",
  },
  {
    label: "Omnichannel",
    description: "End-to-end unified retail enablement solution",
    href: "/products/omuni/",
    icon: "🏬",
  },
];

const CROSS_BORDER_ITEMS: NavDropdownItem[] = [
  {
    label: "ShipX",
    description: "Shipping to 220+ countries & territories",
    href: "/products/shiprocketx",
    icon: "🌐",
  },
  {
    label: "CargoX",
    description: "Cross-border B2B & bulk shipping",
    href: "/products/cargox",
    icon: "🚢",
  },
  {
    label: "OceanX",
    description: "Seamless FCL & LCL ocean freight",
    href: "https://xborder.shiprocket.in/marine",
    icon: "🌊",
    external: true,
  },
  {
    label: "Connect",
    description: "Send personal packages worldwide, hassle-free",
    href: "/products/connect",
    icon: "✈️",
  },
];

const GROWTH_ITEMS: NavDropdownItem[] = [
  {
    label: "Fastrr Assist",
    description: "WhatsApp-powered communication tool",
    href: "https://www.shiprocket.in/engage360/",
    icon: "💬",
  },
  {
    label: "Promise",
    description: "EDD & Verified Badges For Your Online Store",
    href: "/products/promise",
    icon: "🛡️",
  },
  {
    label: "Capital",
    description: "Revenue-based finance upto ₹2 crore",
    href: "/products/capital",
    icon: "💳",
  },
  {
    label: "Fastrr By Shiprocket",
    description: "India's first AI Native Pre-Order Suite",
    href: "https://www.fastrr.ai/",
    icon: "🚀",
  },
  {
    label: "Delivery Boost",
    description:
      "Improve your Delivery Success Rate With Shiprocket's Delivery Boost",
    href: "/products/delivery-boost",
    icon: "📈",
  },
  {
    label: "Sense",
    description: "API Marketplace for Data Intelligence & Insights",
    href: "/products/sense",
    icon: "🧠",
  },
];

const DELIGHT_ITEMS: NavDropdownItem[] = [
  {
    label: "PostShip",
    description: "Branded post-purchase experience",
    href: "https://www.shiprocket.in/post-purchase-tracking/",
    icon: "✨",
  },
  {
    label: "Returns",
    description: "Painless returns & refunds management",
    href: "/products/returns",
    icon: "↩️",
  },
  {
    label: "Tracking",
    description: "Real-time shipment tracking system",
    href: "/track-order",
    icon: "📍",
  },
  {
    label: "Trends",
    description: "Data platform for Indian ecommerce",
    href: "/products/trends",
    icon: "📊",
  },
];

const VAS_LINKS: { label: string; href: string }[] = [
  { label: "Delivery Boost", href: "/products/delivery-boost" },
  { label: "Dark Stores", href: "/products/darkstore" },
  { label: "Delight Tracking", href: "/products/delight-tracking" },
  { label: "Instant COD", href: "https://www.shiprocket.in/instant-cod/" },
  { label: "Instant Pick Up", href: "/products/instant-pickup" },
  { label: "Shiprocket Prime", href: "/products/shiprocket-prime" },
  { label: "Omuni", href: "https://omuni.com/" },
  { label: "Packaging", href: "/products/packaging" },
  { label: "Co-Pilot", href: "/products/copilot" },
  { label: "Returns Management", href: "https://www.shiprocket.in/post-purchase-tracking/" },
];

const PLATFORM_FEATURES: NavDropdownItem[] = [
  {
    label: "Cash on Delivery",
    href: "/platform/cash-on-delivery",
    icon: "💵",
  },
  {
    label: "Serviceable Pincodes",
    href: "/platform/serviceable-pincodes",
    icon: "📍",
  },
  {
    label: "API Integration",
    href: "/platform/api-integration",
    icon: "🔌",
  },
  {
    label: "Multiple Pickup Locations",
    href: "/platform/multiple-pickup",
    icon: "🏢",
  },
  {
    label: "Print Shipping Labels",
    href: "/platform/print-shipping-labels",
    icon: "🏷️",
  },
  {
    label: "Email SMS Notification",
    href: "/platform/email-sms-notification",
    icon: "✉️",
  },
  {
    label: "Amazon Self-Ship",
    href: "/platform/amazon-self-ship",
    icon: "📦",
  },
  {
    label: "All Features",
    href: "/platform/all-features",
    icon: "⚙️",
  },
];

const RESOURCE_HELP: NavDropdownItem[] = [
  {
    label: "Shipping Rate Calculator",
    href: "/resources/shipping-rate-calculator",
    icon: "🧮",
  },
  {
    label: "Volumetric Weight Calculator",
    href: "/resources/volumetric-weight-calculator",
    icon: "📐",
  },
  {
    label: "Free eCommerce Tools",
    href: "/resources/free-ecommerce-tools",
    icon: "🧰",
  },
  {
    label: "Knowledge Base",
    href: "https://support.shiprocket.in/support/home",
    icon: "📚",
    external: true,
  },
  {
    label: "Developers",
    href: "/resources/developers",
    icon: "💻",
  },
];

const RESOURCE_LEARN: NavDropdownItem[] = [
  {
    label: "Blog",
    href: "https://www.shiprocket.in/blog",
    icon: "📝",
  },
  {
    label: "Ebook",
    href: "/resources/ebooks",
    icon: "📖",
  },
  {
    label: "Encyclopedia",
    href: "/resources/encyclopedia",
    icon: "🗂️",
  },
  {
    label: "Videos and Podcast",
    href: "/resources/videos-and-podcasts",
    icon: "🎧",
  },
  {
    label: "FAQ’s",
    href: "/resources/faq",
    icon: "❓",
  },
];

const BRAND_LOGOS: { src: string; alt: string; maxWidth: string }[] = [
  {
    src: "https://omuni.com/wp-content/uploads/2024/03/brandLogo3.webp",
    alt: "Brand Partner",
    maxWidth: "120px",
  },
  {
    src: "https://omuni.com/wp-content/uploads/2024/03/brandLogo5.webp",
    alt: "Brand Partner",
    maxWidth: "163px",
  },
  {
    src: "https://omuni.com/wp-content/uploads/2024/03/brandLogo4.webp",
    alt: "Brand Partner",
    maxWidth: "125px",
  },
  {
    src: "https://omuni.com/wp-content/uploads/2024/03/brandLogo6.webp",
    alt: "Brand Partner",
    maxWidth: "80px",
  },
  {
    src: "https://omuni.com/wp-content/uploads/2024/03/brandLogo1.webp",
    alt: "Brand Partner",
    maxWidth: "150px",
  },
  {
    src: "https://omuni.com/wp-content/uploads/2024/03/brandLogo2.webp",
    alt: "Brand Partner",
    maxWidth: "130px",
  },
];

const OMS_PILLARS: string[] = [
  "Enhance precision in inventory data",
  "Order fulfillment, every single time",
  "Seamless returns, claims and reconciliations",
];

const CATER_TABS: CaterTabItem[] = [
  {
    id: "ecommerce-entrepreneurs",
    title: "eCommerce Entrepreneurs",
    description:
      "Empowering online retailers, traders and brands with real-time inventory management, streamlined order fulfillment, and an exceptional returns, claims and reconciliation experience",
    image: "https://omuni.com/wp-content/uploads/2024/03/omuniCaters-1.webp",
  },
  {
    id: "multi-channel-support",
    title: "Multi-channel Support",
    description:
      "Enabling businesses selling across 8 major platforms to use a single panel to manage orders, returns and inventory data, ensuring real-time updates and preventing overselling or stockouts.",
    image: "https://omuni.com/wp-content/uploads/2024/03/omuniCaters-3.webp",
  },
];

const FEATURE_BANDS: FeatureBandItem[] = [
  {
    highlight: "Marketplaces",
    restTitle: "Integration",
    description:
      "Sell seamlessly across multiple platforms such as Shopify, Amazon, Flipkart, Myntra, Meesho, Nykaa, Nykaa Fashion, TataCliq, Meesho, and many more to come, without the hassle of managing each channel separately.",
    image: "https://omuni.com/wp-content/uploads/2024/03/featImg-5.webp",
    reverse: true,
    isFirst: true,
  },
  {
    highlight: "Automation",
    restTitle: "With Order Routing Rules",
    description:
      "Easily set up and manage order routing rules with an India map interface which facilitates quick adaptation to changing business needs, ensuring efficient order processing.",
    image: "https://omuni.com/wp-content/uploads/2024/03/featImg-3.webp",
    reverse: false,
  },
  {
    highlight: "PackSnap",
    restTitle: "Integration",
    description:
      "Record video footage of both forward and reverse orders for streamlined claim filing to enhance transparency and accountability in the shipping process and simplify dispute resolution.",
    image:
      "https://omuni.com/wp-content/uploads/2024/03/frame-246192-3-65fbde31c72d0.webp",
    reverse: true,
  },
  {
    highlight: "Reconciliation",
    restTitle: "For Marketplaces",
    description:
      "Automating the reconciliation of settlements from major marketplaces like Amazon, Flipkart, and Myntra to Reduce manual effort and minimise errors.",
    image: "https://omuni.com/wp-content/uploads/2024/03/featImg-1.webp",
    reverse: false,
  },
  {
    highlight: "Inventory",
    restTitle: "Management",
    description:
      "Real-time inventory sync across 8 channels and easy to manage centralised view of inventory, preventing discrepancies, overselling, stockouts and optimising stock levels.",
    image: "https://omuni.com/wp-content/uploads/2024/03/featImg-4.webp",
    reverse: true,
  },
  {
    highlight: "Integration With",
    restTitle: "Shiprocket Products",
    description:
      "Works seamlessly with all Shiprocket products. Offers a unified and cohesive solution, streamlining logistics and order fulfillment processes.",
    image: "https://omuni.com/wp-content/uploads/2024/03/featImg-2.webp",
    reverse: false,
  },
  {
    highlight: "Automatic Claim",
    restTitle: "Filing",
    description:
      "Effortlessly file SPF claims with the market places at the click of a button as soon as returns are processed reducing claim rejection and improving profitability",
    image: "https://omuni.com/wp-content/uploads/2024/06/Frame-246192.png",
    reverse: true,
  },
];

const STARTER_FEATURES: string[] = [
  "Advanced Inventory Control",
  "Priority Order Handling",
  "7 Channels",
  "Extended User Permissions",
  "Automated Settlement Reconciliation",
  "Video Recording for Claim Filing",
  "Order Routing Rules",
  "Priority Email Support",
];

const ENTERPRISE_FEATURES: string[] = [
  "Customised Inventory Solutions",
  "Express Order Management",
  "Unlimited Channels",
  "Tailored User Management",
  "Advanced Financial Tracking",
  "Video Recording for Claim Filing",
  "Custom Automation Setup",
  "12/7 Dedicated Support",
];

const FAQS: FaqItem[] = [
  {
    id: "faq-question-1659956427356",
    question: "Which sales channels can I integrate with Omuni?",
    answer:
      "Easily connect with Shopify, Amazon, Flipkart, Myntra, Nykaa, Nykaa Fashion, TataCliq, and Meesho will be added to the list very soon!",
  },
  {
    id: "faq-question-1659956462319",
    question: "What’s the limit for adding locations in the plan?",
    answer: "No limits! Add as many locations as you need.",
  },
  {
    id: "faq-question-1659956485494",
    question: "How many users can I add to the Plan?",
    answer: "No limits! Add as many users as you need.",
  },
];

const Omuni: React.FC = () => {
  const [activeCaterId, setActiveCaterId] = useState<string>(
    CATER_TABS[0].id
  );
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQS[0].id);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [subMenuOpen, setSubMenuOpen] = useState<boolean>(false);
  const [isScrolled, setIsScrolled] = useState<boolean>(false);
  const [popupOpen, setPopupOpen] = useState<boolean>(false);
  const [formSubmitted, setFormSubmitted] = useState<boolean>(false);

  const [fullName, setFullName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [companyName, setCompanyName] = useState<string>("");
  const [channel, setChannel] = useState<string>("");
  const [orderVolume, setOrderVolume] = useState<string>("");

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const currentCaterTab =
    CATER_TABS.find((t) => t.id === activeCaterId) || CATER_TABS[0];

  const handleOpenPopup = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setFormSubmitted(false);
    setPopupOpen(true);
  };

  const handlePopupSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormSubmitted(true);
  };

  return (
    <div id="page" className="om-page">
      {/* 1. Primary Top Navbar */}
      <header className={`site-header ${isScrolled ? "is-scrolled" : ""}`}>
        <div className="navbar-container">
          <a href="/" className="navbar-logo">
            <img
              src="https://omuni.com/wp-content/uploads/2024/03/shiprocket_logo-1.svg"
              alt="Shiprocket"
            />
          </a>

          <button
            type="button"
            className="mobile-menu-button"
            aria-label="Toggle Menu"
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
          >
            <span />
            <span />
            <span />
          </button>

          <nav
            className={`main-navigation ${mobileMenuOpen ? "mobile-open" : ""}`}
            aria-label="Primary Navigation"
          >
            <ul className="nav-menu">
              <li className="nav-item has-dropdown">
                <a href="#products" onClick={(e) => e.preventDefault()}>
                  <span>Products</span>
                  <span className="arrow">▾</span>
                </a>

                <div className="dropdown-menu products-dropdown">
                  <div className="products-main-grid">
                    <div className="products-row">
                      <div className="dropdown-column">
                        <h4>Shipping</h4>
                        {SHIPPING_ITEMS.map((item) => (
                          <a
                            key={item.label}
                            href={item.href}
                            className="dropdown-link"
                          >
                            <span className="dropdown-icon">{item.icon}</span>
                            <span className="dropdown-text">
                              <strong>{item.label}</strong>
                              {item.description && (
                                <small>{item.description}</small>
                              )}
                            </span>
                          </a>
                        ))}
                      </div>

                      <div className="dropdown-column">
                        <h4>Fulfilment</h4>
                        {FULFILMENT_ITEMS.map((item) => (
                          <a
                            key={item.label}
                            href={item.href}
                            className="dropdown-link"
                          >
                            <span className="dropdown-icon">{item.icon}</span>
                            <span className="dropdown-text">
                              <strong>{item.label}</strong>
                              {item.description && (
                                <small>{item.description}</small>
                              )}
                            </span>
                          </a>
                        ))}
                      </div>

                      <div className="dropdown-column">
                        <h4>Delight</h4>
                        {DELIGHT_ITEMS.map((item) => (
                          <a
                            key={item.label}
                            href={item.href}
                            className="dropdown-link"
                          >
                            <span className="dropdown-icon">{item.icon}</span>
                            <span className="dropdown-text">
                              <strong>{item.label}</strong>
                              {item.description && (
                                <small>{item.description}</small>
                              )}
                            </span>
                          </a>
                        ))}
                      </div>
                    </div>

                    <div className="products-row products-row--bottom">
                      <div className="dropdown-column">
                        <h4>Growth</h4>
                        {GROWTH_ITEMS.slice(0, 3).map((item) => (
                          <a
                            key={item.label}
                            href={item.href}
                            className="dropdown-link"
                          >
                            <span className="dropdown-icon">{item.icon}</span>
                            <span className="dropdown-text">
                              <strong>{item.label}</strong>
                              {item.description && (
                                <small>{item.description}</small>
                              )}
                            </span>
                          </a>
                        ))}
                      </div>

                      <div className="dropdown-column">
                        <h4>Growth Tools</h4>
                        {GROWTH_ITEMS.slice(3).map((item) => (
                          <a
                            key={item.label}
                            href={item.href}
                            className="dropdown-link"
                          >
                            <span className="dropdown-icon">{item.icon}</span>
                            <span className="dropdown-text">
                              <strong>{item.label}</strong>
                              {item.description && (
                                <small>{item.description}</small>
                              )}
                            </span>
                          </a>
                        ))}
                      </div>

                      <div className="dropdown-column">
                        <h4>Cross-Border</h4>
                        {CROSS_BORDER_ITEMS.slice(0, 2).map((item) => (
                          <a
                            key={item.label}
                            href={item.href}
                            target={item.external ? "_blank" : undefined}
                            rel={
                              item.external ? "noopener noreferrer" : undefined
                            }
                            className="dropdown-link"
                          >
                            <span className="dropdown-icon">{item.icon}</span>
                            <span className="dropdown-text">
                              <strong>{item.label}</strong>
                              {item.description && (
                                <small>{item.description}</small>
                              )}
                            </span>
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="dropdown-vas-column">
                    <h4>Value Added Services</h4>
                    <ul className="vas-list">
                      {VAS_LINKS.map((vas) => (
                        <li key={vas.label}>
                          <a href={vas.href}>{vas.label}</a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </li>

              <li className="nav-item has-dropdown">
                <a href="#platform" onClick={(e) => e.preventDefault()}>
                  <span>Platform</span>
                  <span className="arrow">▾</span>
                </a>

                <div className="dropdown-menu platform-dropdown">
                  <h4>Features</h4>
                  <div className="platform-features-grid">
                    {PLATFORM_FEATURES.map((feat) => (
                      <a
                        key={feat.label}
                        href={feat.href}
                        className="dropdown-link dropdown-link--compact"
                      >
                        <span className="dropdown-icon dropdown-icon--sm">
                          {feat.icon}
                        </span>
                        <span className="dropdown-text">
                          <strong>{feat.label}</strong>
                        </span>
                      </a>
                    ))}
                  </div>

                  <div className="dropdown-promo-card">
                    <span className="dropdown-promo-avatar">🎁</span>
                    <div className="dropdown-promo-body">
                      <strong>Refer &amp; Earn</strong>
                      <p>
                        Refer sellers to Shiprocket and unlock exciting rewards
                      </p>
                      <a
                        href="https://www.shiprocket.in/refer-and-earn/"
                        className="dropdown-know-more"
                      >
                        Know more →
                      </a>
                    </div>
                  </div>
                </div>
              </li>

              <li className="nav-item">
                <a href="/pricing">Pricing</a>
              </li>

              <li className="nav-item has-dropdown">
                <a href="#partners" onClick={(e) => e.preventDefault()}>
                  <span>Partners</span>
                  <span className="arrow">▾</span>
                </a>

                <div className="dropdown-menu partners-dropdown">
                  <div className="partners-grid">
                    <div className="dropdown-column">
                      <h4>Our Partners</h4>
                      <a
                        href="/partners/carrier-integrations"
                        className="dropdown-link"
                      >
                        <span className="dropdown-icon">🚛</span>
                        <span className="dropdown-text">
                          <strong>Carrier</strong>
                        </span>
                      </a>
                      <a
                        href="/partners/channel-integrations"
                        className="dropdown-link"
                      >
                        <span className="dropdown-icon">🛒</span>
                        <span className="dropdown-text">
                          <strong>Technology</strong>
                        </span>
                      </a>
                    </div>

                    <div className="dropdown-column">
                      <h4>Partner Program</h4>
                      <div className="dropdown-promo-card">
                        <span className="dropdown-promo-avatar">🤝</span>
                        <div className="dropdown-promo-body">
                          <strong>Partner Program</strong>
                          <p>
                            Partner with us and unlock exclusive growth
                            opportunities
                          </p>
                          <a
                            href="/partners/become-a-partner"
                            className="dropdown-know-more"
                          >
                            Know more →
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </li>

              <li className="nav-item">
                <a href="/track-order">
                  Track Order
                </a>
              </li>

              <li className="nav-item has-dropdown">
                <a href="#resources" onClick={(e) => e.preventDefault()}>
                  <span>Resources</span>
                  <span className="arrow">▾</span>
                </a>

                <div className="dropdown-menu resources-dropdown">
                  <div className="resources-two-col">
                    <div className="dropdown-column">
                      <h4>Product Help</h4>
                      {RESOURCE_HELP.map((item) => (
                        <a
                          key={item.label}
                          href={item.href}
                          target={item.external ? "_blank" : undefined}
                          rel={
                            item.external ? "noopener noreferrer" : undefined
                          }
                          className="dropdown-link dropdown-link--compact"
                        >
                          <span className="dropdown-icon dropdown-icon--sm">
                            {item.icon}
                          </span>
                          <span className="dropdown-text">
                            <strong>{item.label}</strong>
                          </span>
                        </a>
                      ))}
                    </div>

                    <div className="dropdown-column">
                      <h4>Learn</h4>
                      {RESOURCE_LEARN.map((item) => (
                        <a
                          key={item.label}
                          href={item.href}
                          className="dropdown-link dropdown-link--compact"
                        >
                          <span className="dropdown-icon dropdown-icon--sm">
                            {item.icon}
                          </span>
                          <span className="dropdown-text">
                            <strong>{item.label}</strong>
                          </span>
                        </a>
                      ))}
                    </div>
                  </div>

                  <div className="dropdown-promo-card">
                    <span className="dropdown-promo-avatar">⭐</span>
                    <div className="dropdown-promo-body">
                      <strong>Customer Stories</strong>
                      <p>
                        Discover how Shiprocket Fulfillment enabled sellers to
                        achieve their business goals
                      </p>
                      <a
                        href="https://www.shiprocket.in/customers/"
                        className="dropdown-know-more"
                      >
                        Know more →
                      </a>
                    </div>
                  </div>
                </div>
              </li>
            </ul>

            <div className="mobile-actions">
              <a
                href="/pages/login"
                target="_blank"
                rel="noopener noreferrer"
              >
                Log In
              </a>
              <a
                href="/pages/login"
                target="_blank"
                rel="noopener noreferrer"
                className="mobile-signup"
              >
                Try For Free
              </a>
            </div>
          </nav>

          <div className="navbar-actions">
            <a
              href="/pages/login"
              target="_blank"
              rel="noopener noreferrer"
              className="login-button"
            >
              Log In
            </a>
            <a
              href="/pages/login"
              target="_blank"
              rel="noopener noreferrer"
              className="signup-button"
            >
              Try For Free
            </a>
          </div>
        </div>
      </header>

      {/* 2. Secondary Sticky Sub-Navbar (Omuni) */}
      <div
        className={`sub-navbar ${isScrolled ? "is-sticky-active" : ""}`}
        role="navigation"
        aria-label="Omuni Navigation"
      >
        <div className="sub-navbar-container">
          <a href="https://omuni.com/" className="sub-navbar-brand">
            <img
              src="https://omuni.com/wp-content/uploads/2024/03/SR-Omuni-Logo-1.svg"
              alt="Omuni"
              width={182}
              height={59}
              className="om-sub-logo"
            />
          </a>

          <button
            type="button"
            className="sub-mobile-toggle"
            aria-label="Toggle Sub Navigation"
            aria-expanded={subMenuOpen}
            onClick={() => setSubMenuOpen((prev) => !prev)}
          >
            <span />
            <span />
            <span />
          </button>

          <nav className={`sub-navigation ${subMenuOpen ? "is-open" : ""}`}>
            <ul className="sub-nav-menu">
              <li className="sub-nav-item">
                <a href="https://omuni.com/blog/">Blog</a>
              </li>
              <li className="sub-nav-item">
                <a href="https://www.shiprocket.in/contact/">Contact Us</a>
              </li>
              <li className="sub-nav-item">
                <a
                  href="#expert"
                  onClick={handleOpenPopup}
                  className="sub-cta-button"
                >
                  Talk to an Expert
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <main id="primary" className="om-main">
        <section className="om-hero">
          <div className="om-inner om-hero-grid">
            <div className="om-hero-copy">
              <h1>
                Sell Everywhere <br />
                <span className="om-gradient">Manage Here</span>
              </h1>
              <p>
                Sync Inventory in Real-time; Capture Videos and Images &amp; File
                Claims Automatically
              </p>
              <a
                href="#expert"
                onClick={handleOpenPopup}
                className="om-btn om-btn-primary"
              >
                Talk to an Expert
              </a>
            </div>

            <div className="om-hero-media">
              <img
                src="https://omuni.com/wp-content/uploads/2024/03/omuni-banner.webp"
                alt="Sell Everywhere Manage Here"
              />
            </div>
          </div>
        </section>

        <section className="om-section om-brands-band">
          <div className="om-inner">
            <h2>
              <span className="om-gradient">Brands</span> that trust us!
            </h2>

            <div className="om-logos-row">
              {BRAND_LOGOS.map((logo, idx) => (
                <div key={`${logo.src}-${idx}`} className="om-logo-tile">
                  <img
                    src={logo.src}
                    alt={logo.alt}
                    style={{ maxWidth: logo.maxWidth }}
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="om-section">
          <div className="om-inner">
            <div className="om-oms-banner">
              <div className="om-oms-copy">
                <h2>
                  <span className="om-gradient-light">Redefining</span> Order
                  <br />
                  Management System
                </h2>
                <ul className="om-oms-pillars">
                  {OMS_PILLARS.map((pillar) => (
                    <li key={pillar}>{pillar}</li>
                  ))}
                </ul>
                <a
                  href="#expert"
                  onClick={handleOpenPopup}
                  className="om-btn om-btn-white"
                >
                  Get Started
                </a>
              </div>

              <div className="om-oms-media">
                <img
                  src="https://omuni.com/wp-content/uploads/2024/03/ctaFeat.webp"
                  alt="Redefining Order Management System"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="om-section om-cater-band" id="omuni-caters-to">
          <div className="om-inner">
            <div className="om-intro">
              <h2>
                Omuni <span className="om-gradient">Caters</span> To
              </h2>
            </div>

            <div className="om-cater-grid">
              <ul className="om-cater-list" role="tablist">
                {CATER_TABS.map((tab) => {
                  const active = tab.id === activeCaterId;
                  return (
                    <li key={tab.id} role="presentation">
                      <button
                        type="button"
                        role="tab"
                        aria-selected={active}
                        className={`om-cater-btn ${active ? "active" : ""}`}
                        onClick={() => setActiveCaterId(tab.id)}
                      >
                        <h4>{tab.title}</h4>
                        <p>{tab.description}</p>
                      </button>
                    </li>
                  );
                })}
              </ul>

              <div className="om-cater-preview" role="tabpanel">
                <img
                  src={currentCaterTab.image}
                  alt={currentCaterTab.title}
                  width={601}
                  height={444}
                />
              </div>
            </div>
          </div>
        </section>

        {FEATURE_BANDS.map((band) => (
          <section
            key={`${band.highlight}-${band.restTitle}`}
            className={`om-feature-band ${band.reverse ? "reverse" : ""}`}
          >
            <div className="om-inner">
              {band.isFirst && (
                <div className="om-intro">
                  <h2>
                    <span className="om-gradient">Designed to address</span> key
                    e-commerce challenges and deliver tangible benefits
                  </h2>
                </div>
              )}

              <div className="om-feature-row">
                <div className="om-feature-copy">
                  <h3>
                    <span className="om-gradient">{band.highlight}</span>{" "}
                    {band.restTitle}
                  </h3>
                  <p>{band.description}</p>
                </div>
                <div className="om-feature-media">
                  <img
                    src={band.image}
                    alt={`${band.highlight} ${band.restTitle}`}
                  />
                </div>
              </div>
            </div>
          </section>
        ))}

        <section className="om-section om-dashboard-band">
          <div className="om-inner om-center-block">
            <div className="om-intro om-centered-intro">
              <h2>
                <span className="om-gradient">Accelerate</span> Your Business
                Growth with Omuni
              </h2>
              <p>
                From seamless inventory management to efficient order processing
                and multi-channel integration, we empower you to navigate the
                complexities of the modern marketplace. We pave the way for your
                business success!
              </p>
            </div>
            <div className="om-dashboard-media">
              <img
                src="https://omuni.com/wp-content/uploads/2024/03/dashboard-scaled.webp"
                alt="Omuni Dashboard"
              />
            </div>
          </div>
        </section>

        <section className="om-section om-plans-band" id="pricing-plans">
          <div className="om-inner">
            <div className="om-intro om-center">
              <h2>
                <span className="om-gradient">Choose a Plan</span> That Works
                Best for You
              </h2>
            </div>

            <div className="om-plans-grid">
              <div className="om-plan-card">
                <div className="om-plan-title">Starter</div>
                <ul className="om-plan-list">
                  {STARTER_FEATURES.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
              </div>

              <div className="om-plan-card is-popular">
                <span className="om-popular-badge">MOST POPULAR</span>
                <div className="om-plan-title">Enterprise</div>
                <ul className="om-plan-list">
                  {ENTERPRISE_FEATURES.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="om-section om-faq-band" id="omuni-faq">
          <div className="om-inner om-faq-grid">
            <div className="om-faq-left">
              <h2>
                Frequently <br />
                asked <br />
                <span className="om-gradient">questions</span>
              </h2>
            </div>

            <div className="om-faq-right">
              {FAQS.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div key={faq.id} id={faq.id} className="om-faq-item">
                    <button
                      type="button"
                      className="om-faq-trigger"
                      aria-expanded={isOpen}
                      onClick={() =>
                        setOpenFaqId((prev) => (prev === faq.id ? null : faq.id))
                      }
                    >
                      <strong>{faq.question}</strong>
                      <span>{isOpen ? "−" : "+"}</span>
                    </button>
                    {isOpen && <p className="om-faq-answer">{faq.answer}</p>}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      <footer className="om-footer" role="contentinfo">
        <div className="om-inner">
          <div className="om-footer-top">
            <div className="om-footer-brand-col">
              <img
                src="https://omuni.com/wp-content/uploads/2024/03/shiprocket_logo-1.svg"
                alt="Shiprocket"
                className="om-footer-logo"
              />
              <ul className="om-socials">
                <li>
                  <a
                    href="https://www.facebook.com/Shiprocket/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook"
                  >
                    <img
                      src="https://omuni.com/wp-content/uploads/2024/03/icon1.svg"
                      alt=""
                    />
                  </a>
                </li>
                <li>
                  <a
                    href="https://twitter.com/shiprocketindia"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Twitter"
                  >
                    <img
                      src="https://omuni.com/wp-content/uploads/2024/03/twitter-x-logo-black-round-20851.svg"
                      alt=""
                    />
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.instagram.com/shiprocket.in/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                  >
                    <img
                      src="https://omuni.com/wp-content/uploads/2024/03/icon3.svg"
                      alt=""
                    />
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.youtube.com/c/Shiprocketdotin"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="YouTube"
                  >
                    <img
                      src="https://omuni.com/wp-content/uploads/2024/03/icon4.svg"
                      alt=""
                    />
                  </a>
                </li>
                <li>
                  <a
                    href="https://in.linkedin.com/company/shiprocket"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                  >
                    <img
                      src="https://omuni.com/wp-content/uploads/2024/03/icon5.svg"
                      alt=""
                    />
                  </a>
                </li>
              </ul>

              <div className="om-address">
                <h4>reach us at</h4>
                <p>
                  <a href="mailto:support@shiprocket.com">support@shiprocket.com</a>
                </p>
                <p>
                  <a href="mailto:sales@shiprocket.com">sales@shiprocket.com</a>
                </p>
                <p>
                  <span>Shiprocket</span> 416, Udyog Vihar III, Sector 20,
                  Gurugram, Haryana 122008
                </p>
              </div>

              <div className="om-downloads">
                <h4>Download App</h4>
                <div className="om-store-badges">
                  <a
                    href="https://play.google.com/store/apps/details?id=com.shiprocket.shiprocket"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <img
                      src="https://omuni.com/wp-content/uploads/2024/03/play-store.webp"
                      alt="Google Play"
                    />
                  </a>
                  <a
                    href="https://apps.apple.com/in/app/shiprocket/id1444055257?ls=1&mt=8"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <img
                      src="https://omuni.com/wp-content/uploads/2024/03/app-store.webp"
                      alt="App Store"
                    />
                  </a>
                </div>
              </div>
            </div>

            <div className="om-footer-col">
              <h4>Products</h4>
              <ul>
                <li><a href="/">Shiprocket Shipping</a></li>
                <li><a href="/products/shiprocketx">ShiprocketX</a></li>
                <li><a href="/products/fulfillment">Shiprocket Fulfillment</a></li>
                <li><a href="/products/capital">Shiprocket Capital</a></li>
                <li><a href="/products/packaging">Shiprocket Packaging</a></li>
                <li><a href="/products/cargo">Shiprocket Cargo</a></li>
                <li><a href="https://omuni.com/">Shiprocket Omuni</a></li>
                <li><a href="/products/promise">Shiprocket Promise</a></li>
                <li><a href="https://www.shiprocket.in/amplify/">Shiprocket Amplify</a></li>
                <li><a href="https://www.shiprocket.in/hyperlocal/">Shiprocket Quick</a></li>
                <li><a href="/products/delivery-boost">Delivery Boost</a></li>
                <li><a href="/products/sense">Shiprocket Sense</a></li>
              </ul>
            </div>

            <div className="om-footer-col">
              <h4>Features</h4>
              <ul>
                <li><a href="/platform/cash-on-delivery">Cash on Delivery</a></li>
                <li><a href="/platform/serviceable-pincodes">Serviceable Pin Codes</a></li>
                <li><a href="/platform/api-integration">API Integration</a></li>
                <li><a href="/platform/multiple-pickup">Multiple Pickup Locations</a></li>
                <li><a href="/platform/print-shipping-labels">Print Shipping Labels</a></li>
                <li><a href="/platform/email-sms-notification">Email &amp; SMS Notifications</a></li>
                <li><a href="/platform/amazon-self-ship">Amazon Self-Ship</a></li>
                <li><a href="/platform/all-features">All Features</a></li>
              </ul>
              <h4 className="om-mt-sub">Partner</h4>
              <ul>
                <li><a href="/partners/carrier-integrations">Carrier</a></li>
                <li><a href="/partners/channel-integrations">Technology</a></li>
                <li><a href="/partners/become-a-partner">Become a Partner</a></li>
              </ul>
            </div>

            <div className="om-footer-col">
              <h4>Resources</h4>
              <ul>
                <li><a href="/resources/shipping-rate-calculator">Shipping Rate Calculator</a></li>
                <li><a href="/resources/volumetric-weight-calculator">Volumetric Weight Calculator</a></li>
                <li><a href="https://support.shiprocket.in/support/home">Knowledge Base</a></li>
                <li><a href="https://www.shiprocket.in/coupons/">Coupons</a></li>
                <li><a href="/resources/faq">FAQ’s</a></li>
                <li><a href="/resources/developers">Developers</a></li>
                <li><a href="/resources/blog">Blog</a></li>
                <li><a href="/resources/ebooks">Ebook</a></li>
                <li><a href="/resources/encyclopedia">Encyclopedia</a></li>
                <li><a href="/resources/videos-and-podcasts">Videos and Podcast</a></li>
                <li><a href="https://www.shiprocket.in/ecommerce-in-the-new-bharat-and-its-future/">eCommerce Report 2023</a></li>
                <li><a href="https://www.shiprocket.in/india-d2c-report-2022/">India D2C Report</a></li>
                <li><a href="https://www.shiprocket.in/showcase-your-brand/">Showcase Your Brand</a></li>
              </ul>
            </div>

            <div className="om-footer-col">
              <h4>Company</h4>
              <ul>
                <li><a href="https://www.shiprocket.in/about-us/">About Us</a></li>
                <li><a href="https://www.shiprocket.in/contact/">Contact Us</a></li>
                <li><a href="https://www.shiprocket.in/press-release/">Press Release</a></li>
                <li><a href="https://careers.shiprocket.in/">Careers</a></li>
                <li><a href="/investors">Investor Relations</a></li>
                <li><a href="https://www.shiprocket.in/esg/">ESG</a></li>
              </ul>
              <h4 className="om-mt-sub">Support</h4>
              <ul>
                <li><a href="https://support.shiprocket.in/support/home">Help Center</a></li>
              </ul>
            </div>
          </div>

          <div className="om-footer-bottom">
            <p>© 2026 Shiprocket. All rights reserved.</p>
            <div className="om-legal-links">
              <a href="https://omuni.com/privacy-policy">Privacy Policy</a>
              <a href="https://omuni.com/terms-conditions/">Terms Conditions</a>
              <a href="https://www.shiprocket.in/policy-compliance/">Compliance</a>
              <a href="https://www.shiprocket.in/refund-cancellation-policy/">Refund &amp; Cancellation Policy</a>
            </div>
          </div>
        </div>
      </footer>

      {popupOpen && (
        <div className="om-modal-backdrop" role="dialog" aria-modal="true">
          <div className="om-modal-card">
            <div className="om-modal-grid">
              <div className="om-modal-form-col">
                <div className="om-modal-head">
                  <h3>Get a callback from our expert in minutes</h3>
                  <button
                    type="button"
                    className="om-modal-close"
                    aria-label="Close popup"
                    onClick={() => setPopupOpen(false)}
                  >
                    ×
                  </button>
                </div>

                {formSubmitted ? (
                  <p className="om-modal-done">
                    Thank you! Our Omuni expert will reach out shortly.
                  </p>
                ) : (
                  <form className="om-modal-form" onSubmit={handlePopupSubmit}>
                    <input
                      type="text"
                      placeholder="Full Name"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      required
                    />
                    <input
                      type="email"
                      placeholder="Email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                    <input
                      type="tel"
                      placeholder="Contact No. (e.g. 9650XXXXXX)"
                      maxLength={10}
                      minLength={10}
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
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
                      type="text"
                      placeholder="Channel"
                      value={channel}
                      onChange={(e) => setChannel(e.target.value)}
                      required
                    />
                    <select
                      value={orderVolume}
                      onChange={(e) => setOrderVolume(e.target.value)}
                      required
                    >
                      <option value="">Order Volume</option>
                      <option value="Setting up a new business">
                        Setting up a new business
                      </option>
                      <option value="Between 1 - 10 orders">
                        Between 1 - 10 orders
                      </option>
                      <option value="11 - 100 orders">11 - 100 orders</option>
                      <option value="101 - 1000 orders">101 - 1000 orders</option>
                      <option value="1001 - 5000 orders">
                        1001 - 5000 orders
                      </option>
                      <option value="More than 5000 orders">
                        More than 5000 orders
                      </option>
                    </select>
                    <button type="submit" className="om-btn om-btn-primary">
                      Connect Now
                    </button>
                  </form>
                )}
              </div>

              <div className="om-modal-img-col">
                <img
                  src="https://omuni.com/wp-content/uploads/2024/04/popupBanner.png"
                  alt="Omuni Callback"
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Omuni;
