import SiteHeader from "../../components/Layout/SiteHeader";
import React, { useEffect, useState } from "react";
import "./DelightTracking.css";

interface TrackingTabItem {
  id: string;
  title: string;
  description: string;
  image: string;
}

interface DelightFeatureItem {
  title: string;
  description: string;
  image: string;
  reverse?: boolean;
  bgColor: string;
}

interface ExperienceBoxItem {
  titleLines: string[];
  description: string;
  image: string;
}

interface StatItem {
  value: string;
  label: string;
}

const HERO_STATS: StatItem[] = [
  { value: "65%", label: "lesser WISMO queries" },
  { value: "15%", label: "more repeat orders" },
  { value: "10%", label: "higher sales revenue" },
  { value: "2X", label: "better NPS" },
];

const TRACKING_TABS: TrackingTabItem[] = [
  {
    id: "detailed-tracking-information",
    title: "Detailed tracking information",
    description:
      "Provide all order tracking details in one place to build trust and increase repeat purchases.",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/t1-1.webp",
  },
  {
    id: "real-time-order-tracking",
    title: "Real-time order tracking",
    description:
      "Inform buyers as and when their order moves. Make every update available to them from the beginning to the end.",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/t2-1.webp",
  },
  {
    id: "estimated-date-of-delivery",
    title: "Estimated date of delivery",
    description:
      "Give your customers an approximate delivery date with the help of our machine learning-backed technology. Reduce support costs by 45%.",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/t3-1.webp",
  },
  {
    id: "tracking-at-your-fingertips",
    title: "Tracking at your fingertips",
    description:
      "Keep your buyers informed through SMS, email & WhatsApp about every movement of their order.",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/t4-1.webp",
  },
];

const DELIGHT_FEATURES: DelightFeatureItem[] = [
  {
    title: "Product recommendations",
    description:
      "Add product recommendations and bundles on your tracking page to grab customers’ attention & improve website traffic.",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/sd1.png",
    reverse: false,
    bgColor: "#F0F5FC",
  },
  {
    title: "Improve brand recognition",
    description:
      "Sync your Instagram account & videos on the tracking page to make your business known. Amplify your brand awareness.",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/sd2.png",
    reverse: true,
    bgColor: "#FFFFFF",
  },
  {
    title: "Promotional banners",
    description:
      "Add a customised header & footer for promotional or informational purposes to convey your upcoming sales, discounts or other important information.",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/sd3.png",
    reverse: false,
    bgColor: "#F2FBFD",
  },
  {
    title: "Social media links & tracking widget",
    description:
      "Add social media links to your tracking page – redirecting buyers to grow your community with the brand. Add a tracking widget on your website to let buyers track their orders easily.",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/sd4.png",
    reverse: true,
    bgColor: "#FFFFFF",
  },
];

const EXPERIENCE_BOXES: ExperienceBoxItem[] = [
  {
    titleLines: ["Know what", "your buyers say"],
    description: "Gather information about your buyer’s experience through NPS.",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/dt1.webp",
  },
  {
    titleLines: ["Improve your brand", "as it grows"],
    description:
      "Gather delivery feedback from your buyers and know areas of improvement for your brand.",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/dt3.webp",
  },
  {
    titleLines: ["Get actionable analytics"],
    description:
      "View all data points on customer behaviour on the tracking page. See total page views, users, clicks on product recommendations and more.",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/dt2.webp",
  },
  {
    titleLines: ["Multi-brand", "tracking page"],
    description:
      "Got more than one brand? Build multiple tracking pages and customize them as per their own brand identities.",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/dt4.webp",
  },
];

const DelightTracking: React.FC = () => {
  const [activeTabId, setActiveTabId] = useState<string>(TRACKING_TABS[0].id);
  const [subMenuOpen, setSubMenuOpen] = useState<boolean>(false);
  const [isScrolled, setIsScrolled] = useState<boolean>(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const currentTab =
    TRACKING_TABS.find((tab) => tab.id === activeTabId) || TRACKING_TABS[0];

  return (
    <div id="page" className="sr-dt-page">
      {/* ====================================================================
          1. PRIMARY TOP NAVBAR (Exact class structure matching navbar.css)
         ==================================================================== */}
      <SiteHeader />

      {/* ====================================================================
          2. SECONDARY STICKY SUB-NAVBAR
         ==================================================================== */}
      <div
        className={`sub-navbar ${isScrolled ? "is-sticky-active" : ""}`}
        role="navigation"
        aria-label="Delight Tracking Navigation"
      >
        <div className="sub-navbar-container">
          <a
            href="/products/delight-tracking"
            className="sub-navbar-brand"
          >
            <span className="sub-navbar-diamond" aria-hidden="true">
              <span className="diamond-mint" />
              <span className="diamond-indigo" />
            </span>
            <span className="sub-navbar-wordmark">
              <small>Shiprocket</small>
              <strong>Delight Tracking</strong>
            </span>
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
                <a href="#tracking-that-revolves-around-your-brand">Features</a>
              </li>
              <li className="sub-nav-item">
                <a href="#spread-delight">Brand Experience</a>
              </li>
              <li className="sub-nav-item has-sub-dropdown">
                <a href="#analytics" onClick={(e) => e.preventDefault()}>
                  Solutions ▾
                </a>
                <div className="sub-dropdown-panel">
                  <a href="#tracking-that-revolves-around-your-brand">
                    Real-Time Tracking
                  </a>
                  <a href="#spread-delight">Product Recommendations</a>
                  <a href="#experience-boxes">NPS &amp; Analytics</a>
                </div>
              </li>
              <li className="sub-nav-item">
                <a
                  href="https://app.shiprocket.in/newlogin"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sub-cta-button"
                >
                  Get Started Free
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </div>

      {/* ====================================================================
          PRIMARY CONTENT
         ==================================================================== */}
      <main id="primary" className="sr-dt-main">
        {/* Hero Banner + Analytics Grid */}
        <section className="sr-dt-hero">
          <div className="sr-dt-inner sr-dt-hero-grid">
            <div className="sr-dt-hero-copy">
              <h1>
                Earn <span className="sr-dt-gradient">customer trust</span>
                <br />
                <span className="sr-dt-hero-subhead">
                  through an exceptional tracking experience
                </span>
              </h1>
              <p>
                Offer a superior post-purchase experience &amp; let your buyers
                hear your business speak its mind. Showcase your brand personality
                &amp; stand out from the crowd with a customised tracking page
              </p>
              <a
                href="https://app.shiprocket.in/newlogin"
                target="_blank"
                rel="noopener noreferrer"
                className="sr-dt-btn sr-dt-btn-primary sr-dt-btn-lg"
              >
                Get started
              </a>
            </div>

            <div className="sr-dt-hero-image-wrap">
              <img
                src="https://sr-website.shiprocket.in/wp-content/uploads/2023/07/deligh-tracking-top-banner-64b67235c4af5.webp"
                alt="Shiprocket Branded Tracking Experience"
              />
            </div>
          </div>

          <div className="sr-dt-inner sr-dt-analytics-wrap">
            <h3>
              Improve awareness, increase traffic, boost sales &amp; save costs
            </h3>
            <div className="sr-dt-stats-row">
              {HERO_STATS.map((stat) => (
                <div key={stat.label} className="sr-dt-stat-box">
                  <h4>{stat.value}</h4>
                  <p>{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Vertical Tabs Section: Tracking that revolves around your brand */}
        <section
          className="sr-dt-section sr-dt-tabs-section"
          id="tracking-that-revolves-around-your-brand"
        >
          <div className="sr-dt-inner">
            <div className="sr-dt-section-intro">
              <h2>
                <span className="sr-dt-gradient">Tracking</span> that revolves
                around your brand
              </h2>
              <p>
                Highlight your brand, catch your buyer’s attention. Elevate their
                tracking experience.
              </p>
            </div>

            <div className="sr-dt-tabs-layout">
              <ul className="sr-dt-tab-list" role="tablist">
                {TRACKING_TABS.map((tab) => {
                  const isActive = tab.id === activeTabId;
                  return (
                    <li key={tab.id} role="presentation">
                      <button
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        className={`sr-dt-tab-item ${isActive ? "active" : ""}`}
                        onClick={() => setActiveTabId(tab.id)}
                      >
                        <h4>{tab.title}</h4>
                        <p>{tab.description}</p>
                      </button>
                    </li>
                  );
                })}
              </ul>

              <div className="sr-dt-tab-preview" role="tabpanel">
                <img
                  src={currentTab.image}
                  alt={currentTab.title}
                  width={601}
                  height={444}
                />
              </div>
            </div>
          </div>
        </section>

        {/* Spread Delight Alternating Sections */}
        <div className="sr-dt-spread-header" id="spread-delight">
          <div className="sr-dt-inner sr-dt-section-intro">
            <h2>
              <span className="sr-dt-gradient">Spread delight</span> every time,
              all the time
            </h2>
            <p>
              Re-engage with buyers, share your brand, drive sales and do more.
            </p>
          </div>
        </div>

        {DELIGHT_FEATURES.map((feat) => (
          <section
            key={feat.title}
            className={`sr-dt-feature-band ${feat.reverse ? "reverse" : ""}`}
            style={{ backgroundColor: feat.bgColor }}
          >
            <div className="sr-dt-inner sr-dt-feature-row">
              <div className="sr-dt-feature-copy">
                <h3>{feat.title}</h3>
                <p>{feat.description}</p>
              </div>
              <div className="sr-dt-feature-media">
                <img src={feat.image} alt={feat.title} />
              </div>
            </div>
          </section>
        ))}

        {/* Mid-page CTA */}
        <section className="sr-dt-mid-cta">
          <div className="sr-dt-inner sr-dt-center">
            <a
              href="https://app.shiprocket.in/newlogin"
              target="_blank"
              rel="noopener noreferrer"
              className="sr-dt-btn sr-dt-btn-primary sr-dt-btn-lg"
            >
              Try it now
            </a>
          </div>
        </section>

        {/* Grid With Boxes: An experience that speaks for itself */}
        <section
          className="sr-dt-section sr-dt-boxes-section"
          id="experience-boxes"
        >
          <div className="sr-dt-inner">
            <div className="sr-dt-section-intro">
              <h3>
                <span className="sr-dt-gradient">An experience</span> that
                speaks for itself
              </h3>
              <p>
                Give your customers a unique post-order tracking experience &amp;
                grow your business exponentially.
              </p>
            </div>

            <div className="sr-dt-two-col-grid">
              {EXPERIENCE_BOXES.map((box) => (
                <div key={box.description} className="sr-dt-exp-card">
                  <div className="sr-dt-exp-copy">
                    <h2>
                      {box.titleLines.map((line, i) => (
                        <React.Fragment key={line}>
                          {line}
                          {i < box.titleLines.length - 1 && <br />}
                        </React.Fragment>
                      ))}
                    </h2>
                    <p>{box.description}</p>
                  </div>
                  <figure className="sr-dt-exp-figure">
                    <img src={box.image} alt={box.titleLines.join(" ")} />
                  </figure>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="sr-dt-footer" role="contentinfo">
        <div className="sr-dt-inner">
          <div className="sr-dt-footer-top">
            <div className="sr-dt-footer-brand">
              <img
                src="https://sr-website.shiprocket.in/wp-content/uploads/2024/11/Shiprocket-Logo-White.svg"
                alt="Shiprocket"
                width={141}
                height={32}
                className="sr-dt-footer-logo"
              />

              <ul className="sr-dt-socials">
                <li>
                  <a
                    href="https://www.facebook.com/shiprocket"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook"
                  >
                    <img
                      src="https://sr-website.shiprocket.in/wp-content/uploads/2023/07/icon1.svg"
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
                      src="https://sr-website.shiprocket.in/wp-content/uploads/2023/09/twitter-x-logo-black-round-20851.svg"
                      alt=""
                    />
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.instagram.com/shiprocket.in"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                  >
                    <img
                      src="https://sr-website.shiprocket.in/wp-content/uploads/2023/07/icon3.svg"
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
                      src="https://sr-website.shiprocket.in/wp-content/uploads/2023/07/icon4.svg"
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
                      src="https://sr-website.shiprocket.in/wp-content/uploads/2023/07/icon5.svg"
                      alt=""
                    />
                  </a>
                </li>
              </ul>

              <div className="sr-dt-address">
                <h4>Reach us at</h4>
                <p>
                  <a href="mailto:support@shiprocket.com">
                    support@shiprocket.com
                  </a>
                </p>
                <p>
                  <a href="mailto:sales@shiprocket.com">sales@shiprocket.com</a>
                </p>
                <p>
                  <span>Registered Office Address:</span> Plot No. B, Khasra No.
                  360, M.G. Road, Sultanpur, Gadaipur, Mehrauli, South Delhi
                  110030
                </p>
                <p>
                  <span>Corporate Office Address:</span> Shiprocket 416, Udyog
                  Vihar III, Sector 20, Gurugram, Haryana 122008
                </p>
              </div>
            </div>

            <div className="sr-dt-footer-col">
              <h4>Products</h4>
              <ul>
                <li>
                  <a href="/">
                    Shiprocket Shipping
                  </a>
                </li>
                <li>
                  <a href="/products/shiprocketx">ShiprocketX</a>
                </li>
                <li>
                  <a href="/products/cargo">Shiprocket Cargo</a>
                </li>
                <li>
                  <a href="https://www.fastrr.ai/">fastrr By Shiprocket</a>
                </li>
                <li>
                  <a href="/products/quick">
                    Shiprocket Quick
                  </a>
                </li>
                <li>
                  <a href="/products/fulfillment">
                    Shiprocket Fulfillment
                  </a>
                </li>
                <li>
                  <a href="/products/capital">
                    Shiprocket Capital
                  </a>
                </li>
                <li>
                  <a href="/products/delight-tracking">
                    Delight Tracking
                  </a>
                </li>
              </ul>
            </div>

            <div className="sr-dt-footer-col">
              <h4>Features &amp; Partner</h4>
              <ul>
                <li>
                  <a href="/platform/cash-on-delivery">
                    Cash on Delivery
                  </a>
                </li>
                <li>
                  <a href="/platform/serviceable-pincodes">
                    Serviceable Pin Codes
                  </a>
                </li>
                <li>
                  <a href="/platform/api-integration">
                    API Integration
                  </a>
                </li>
                <li>
                  <a href="/partners/carrier-integrations">
                    Carrier Integration
                  </a>
                </li>
                <li>
                  <a href="/partners/channel-integrations">
                    Channel Integration
                  </a>
                </li>
                <li>
                  <a href="/partners/become-a-partner">
                    Become a Partner
                  </a>
                </li>
              </ul>
            </div>

            <div className="sr-dt-footer-col">
              <h4>Resources</h4>
              <ul>
                <li>
                  <a href="/resources/shipping-rate-calculator">
                    Shipping Rate Calculator
                  </a>
                </li>
                <li>
                  <a href="/resources/volumetric-weight-calculator">
                    Volumetric Weight Calculator
                  </a>
                </li>
                <li>
                  <a href="/resources/free-ecommerce-tools">
                    Free eCommerce Tools
                  </a>
                </li>
                <li>
                  <a
                    href="https://support.shiprocket.in/support/home"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Knowledge Base
                  </a>
                </li>
                <li>
                  <a href="/resources/developers">Developers</a>
                </li>
                <li>
                  <a href="/resources/blog">Blog</a>
                </li>
              </ul>
            </div>

            <div className="sr-dt-footer-col">
              <h4>Company</h4>
              <ul>
                <li>
                  <a href="https://www.shiprocket.in/about-us/">About Us</a>
                </li>
                <li>
                  <a href="https://www.shiprocket.in/contact/">Contact Us</a>
                </li>
                <li>
                  <a href="https://www.shiprocket.in/customers/">Customers</a>
                </li>
                <li>
                  <a href="https://careers.shiprocket.in/">Careers</a>
                </li>
                <li>
                  <a href="/investors">
                    Investor Relations
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="sr-dt-footer-bottom">
            <p>© 2026 Shiprocket. All rights reserved.</p>
            <div className="sr-dt-legal-links">
              <a href="https://www.shiprocket.in/terms-conditions/">
                Terms &amp; Conditions
              </a>
              <a href="https://www.shiprocket.in/privacy-policy/">
                Privacy Policy
              </a>
              <a href="https://www.shiprocket.in/policy-compliance/">
                Compliance
              </a>
              <a href="https://www.shiprocket.in/refund-cancellation-policy/">
                Refund &amp; Cancellation Policy
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default DelightTracking;
