import SiteHeader from "../../components/Layout/SiteHeader";
import React, { useEffect, useState } from "react";
import "./InstantPickup.css";

interface FeatureSectionItem {
  title: string;
  description: string;
  image: string;
  reverse?: boolean;
  isFirst?: boolean;
}

interface StepCardItem {
  step: string;
  title: string;
  icon: string;
}

interface BlogPostItem {
  categories: { name: string; url: string }[];
  readTime: string;
  title: string;
  url: string;
  image: string;
  author: string;
  authorUrl: string;
  authorAvatar: string;
  authorRole: string;
  date: string;
}

const CITIES: string[] = [
  "Delhi NCR",
  "Mumbai",
  "Bengaluru",
  "Kolkata",
  "Ahmedabad",
  "Surat",
  "Jaipur",
];

const WHY_FEATURES: FeatureSectionItem[] = [
  {
    title: "Pick-ups in Just 2 Hours",
    description:
      "Speed is key! Your orders are collected quickly to ensure timely deliveries",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2024/11/graphic-6-6731f8f80d1e0.webp",
    reverse: false,
    isFirst: true,
  },
  {
    title: "Same-Day Pickup for Orders Placed Till 4 PM",
    description: "Get your packages shipped on the same day without any delay",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2024/10/instant-pickup-2.webp",
    reverse: true,
  },
  {
    title: "Convenient Scheduling",
    description:
      "You decide when to schedule the pickup, ensuring a hassle-free experience.",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2024/10/instant-pickup-3.webp",
    reverse: false,
  },
  {
    title: "Improved Efficiency",
    description:
      "Faster pickups mean faster deliveries, helping your business stay on track.",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2024/10/instant-pickup-1.webp",
    reverse: true,
  },
];

const FOUR_STEPS: StepCardItem[] = [
  {
    step: "STEP 1",
    title: "Create a New Order.",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2024/10/instant-icons-4.svg",
  },
  {
    step: "STEP 2",
    title: "Select ‘Instant Pickup – Shadowfax’ or etc.",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2024/10/instant-icons-3.svg",
  },
  {
    step: "STEP 3",
    title: "Schedule Same-Day Pickup (Available till 4 PM).",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2024/10/instant-icons-2.svg",
  },
  {
    step: "STEP 4",
    title: "Get Your Shipment Picked Up in 2 Hours.",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2024/10/instant-2.svg",
  },
];

const BLOG_POSTS: BlogPostItem[] = [
  {
    categories: [
      { name: "Business", url: "https://www.shiprocket.in/blog/category/business/" },
      { name: "eCommerce", url: "https://www.shiprocket.in/blog/category/ecommerce/" },
    ],
    readTime: "8 min read",
    title: "Shiprocket CEO Saahil Goel: Advice on How to Find Your Next Product Idea",
    url: "https://www.shiprocket.in/blog/how-to-find-your-next-product-idea/",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2026/10/How-to-Find-Your-Next-Product-Idea-768x402.webp",
    author: "Sahil Bajaj",
    authorUrl: "https://www.shiprocket.in/blog/author/sahil-bajaj/",
    authorAvatar:
      "https://sr-website.shiprocket.in/wp-content/uploads/2023/09/saahil-150x150.png",
    authorRole: "Senior Specialist @ Shiprocket",
    date: "October 28, 2026",
  },
  {
    categories: [
      { name: "Business", url: "https://www.shiprocket.in/blog/category/business/" },
      { name: "eCommerce", url: "https://www.shiprocket.in/blog/category/ecommerce/" },
    ],
    readTime: "9 min read",
    title: "Market Entry Strategy: 10 Proven Steps & Examples to Succeed",
    url: "https://www.shiprocket.in/blog/market-entry-strategy/",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2026/10/Market-Entry-Strategy-768x402.webp",
    author: "Sahil Bajaj",
    authorUrl: "https://www.shiprocket.in/blog/author/sahil-bajaj/",
    authorAvatar:
      "https://sr-website.shiprocket.in/wp-content/uploads/2023/09/saahil-150x150.png",
    authorRole: "Senior Specialist @ Shiprocket",
    date: "October 26, 2026",
  },
  {
    categories: [
      { name: "Business", url: "https://www.shiprocket.in/blog/category/business/" },
      { name: "eCommerce", url: "https://www.shiprocket.in/blog/category/ecommerce/" },
    ],
    readTime: "8 min read",
    title: "21 New Year Marketing Campaign Ideas to Drive Sales",
    url: "https://www.shiprocket.in/blog/new-year-marketing-campaigns/",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2026/10/New-Year-marketing-campaigns-768x402.webp",
    author: "Sahil Bajaj",
    authorUrl: "https://www.shiprocket.in/blog/author/sahil-bajaj/",
    authorAvatar:
      "https://sr-website.shiprocket.in/wp-content/uploads/2023/09/saahil-150x150.png",
    authorRole: "Senior Specialist @ Shiprocket",
    date: "October 15, 2026",
  },
];

const InstantPickup: React.FC = () => {
  const [subMenuOpen, setSubMenuOpen] = useState<boolean>(false);
  const [isScrolled, setIsScrolled] = useState<boolean>(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div id="page" className="sr-dt-page">
      <SiteHeader />

      <div
        className={`sub-navbar ${isScrolled ? "is-sticky-active" : ""}`}
        role="navigation"
        aria-label="Instant Pickup Navigation"
      >
        <div className="sub-navbar-container">
          <a href="/products/instant-pickup" className="sub-navbar-brand">
            <span className="sub-navbar-diamond" aria-hidden="true">
              <span className="diamond-mint" />
              <span className="diamond-indigo" />
            </span>
            <span className="sub-navbar-wordmark">
              <small>Shiprocket</small>
              <strong>Instant Pickup</strong>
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
                <a href="#why-instant-pickup">Why Instant Pickup</a>
              </li>
              <li className="sub-nav-item">
                <a href="#live-cities">Live Cities</a>
              </li>
              <li className="sub-nav-item has-sub-dropdown">
                <a href="#pickup-steps" onClick={(e) => e.preventDefault()}>
                  Process ▾
                </a>
                <div className="sub-dropdown-panel">
                  <a href="#why-instant-pickup">2-Hour Pickups</a>
                  <a href="#pickup-steps">4 Easy Steps</a>
                  <a href="#instant-pickup-blog">Blog</a>
                </div>
              </li>
              <li className="sub-nav-item">
                <a
                  href="https://app.shiprocket.in/newlogin"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sub-cta-button"
                >
                  Book Instant Pickup
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </div>

      <main id="primary" className="sr-dt-main">
        <section className="sr-dt-hero">
          <div className="sr-dt-inner sr-dt-hero-grid">
            <div className="sr-dt-hero-copy">
              <h1>
                Instant <span className="sr-dt-gradient">Pickup Services</span>
              </h1>
              <p>
                Get Shipments Collected in Just 2 Hours Fast, Convenient, and
                Reliable – Same-Day Pickup for Your Orders
              </p>
              <a
                href="https://app.shiprocket.in/newlogin"
                target="_blank"
                rel="noopener noreferrer"
                className="sr-dt-btn sr-dt-btn-primary sr-dt-btn-lg"
              >
                Book Your Instant Pickup Now!
              </a>
              <p className="sr-dt-subnote">
                *Schedule your shipment for immediate collection.
              </p>
            </div>

            <div className="sr-dt-hero-image-wrap">
              <img
                src="https://sr-website.shiprocket.in/wp-content/uploads/2024/11/group-1597883112-2-6731f8f3700dc.webp"
                alt="Instant Pickup Services Banner"
              />
            </div>
          </div>
        </section>

        {WHY_FEATURES.map((item) => (
          <section
            key={item.title}
            id={item.isFirst ? "why-instant-pickup" : undefined}
            className={`sr-dt-feature-band ${item.reverse ? "reverse" : ""}`}
            style={{ backgroundColor: item.reverse ? "#FFFFFF" : "#F8FAFF" }}
          >
            <div className="sr-dt-inner">
              {item.isFirst && (
                <div className="sr-dt-section-intro">
                  <h2>
                    Why Choose Our{" "}
                    <span className="sr-dt-gradient">Instant Pickup?</span>
                  </h2>
                </div>
              )}

              <div className="sr-dt-feature-row">
                <div className="sr-dt-feature-copy">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
                <div className="sr-dt-feature-media">
                  <img src={item.image} alt={item.title} />
                </div>
              </div>
            </div>
          </section>
        ))}

        <section className="sr-dt-section" id="live-cities">
          <div className="sr-dt-inner">
            <div className="sr-cities-dark-box">
              <h2>
                Cities Where Our{" "}
                <span className="sr-dt-gradient">Services Are Live</span>
              </h2>
              <p>
                We are offering our Instant Pickup services in the following
                cities:
              </p>
              <ul className="sr-cities-pills">
                {CITIES.map((city) => (
                  <li key={city}>{city}</li>
                ))}
              </ul>
              <p className="sr-cities-note">
                Check if your city is covered, and enjoy fast and reliable pickup
                services.
              </p>
            </div>
          </div>
        </section>

        <section className="sr-dt-section sr-dt-boxes-section" id="pickup-steps">
          <div className="sr-dt-inner">
            <div className="sr-dt-section-intro">
              <h2>
                <span className="sr-dt-gradient">4 Easy Steps</span> to Schedule
                an Instant Pickup
              </h2>
            </div>

            <div className="sr-dt-stats-row">
              {FOUR_STEPS.map((s) => (
                <div key={s.step} className="sr-dt-stat-box">
                  <img src={s.icon} alt={s.step} className="sr-step-icon-img" />
                  <span className="sr-step-pill">{s.step}</span>
                  <h4>{s.title}</h4>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="sr-dt-section">
          <div className="sr-dt-inner">
            <div className="sr-instant-banner">
              <div className="sr-dt-hero-copy">
                <h2>
                  Schedule Your
                  <br />
                  Instant Pickup Today!
                </h2>
                <p>Get started with our reliable instant pickup services.</p>
                <a
                  href="https://app.shiprocket.in/newlogin"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sr-dt-btn sr-dt-btn-primary sr-dt-btn-lg"
                >
                  Sign up for free
                </a>
              </div>
              <div className="sr-dt-hero-image-wrap">
                <img
                  src="https://sr-website.shiprocket.in/wp-content/uploads/2024/10/cta-img.webp"
                  alt="Schedule Instant Pickup"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="sr-dt-section" id="instant-pickup-blog">
          <div className="sr-dt-inner">
            <div className="sr-dt-section-intro sr-dt-center">
              <h2>
                Explore our <span className="sr-dt-gradient">blog</span>
              </h2>
            </div>

            <div className="sr-blog-grid">
              {BLOG_POSTS.map((post) => (
                <article key={post.title} className="sr-blog-card">
                  <a href={post.url} className="sr-blog-thumb">
                    <img src={post.image} alt={post.title} />
                  </a>
                  <div className="sr-blog-body">
                    <div className="sr-blog-meta">
                      <div className="sr-blog-cats">
                        {post.categories.map((c) => (
                          <a key={c.name} href={c.url} className="sr-blog-cat">
                            {c.name}
                          </a>
                        ))}
                      </div>
                      <span>{post.readTime}</span>
                    </div>
                    <a href={post.url} className="sr-blog-title">
                      <h3>{post.title}</h3>
                    </a>
                    <a href={post.url} className="sr-blog-explore">
                      Explore Article →
                    </a>
                    <div className="sr-blog-foot">
                      <div className="sr-blog-author">
                        <img src={post.authorAvatar} alt={post.author} />
                        <div>
                          <p className="sr-author-name">{post.author}</p>
                          <p className="sr-author-role">{post.authorRole}</p>
                        </div>
                      </div>
                      <span className="sr-blog-date">{post.date}</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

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
                <li><a href="https://www.facebook.com/shiprocket" target="_blank" rel="noopener noreferrer" aria-label="Facebook"><img src="https://sr-website.shiprocket.in/wp-content/uploads/2023/07/icon1.svg" alt="" /></a></li>
                <li><a href="https://twitter.com/shiprocketindia" target="_blank" rel="noopener noreferrer" aria-label="Twitter"><img src="https://sr-website.shiprocket.in/wp-content/uploads/2023/09/twitter-x-logo-black-round-20851.svg" alt="" /></a></li>
                <li><a href="https://www.instagram.com/shiprocket.in" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><img src="https://sr-website.shiprocket.in/wp-content/uploads/2023/07/icon3.svg" alt="" /></a></li>
                <li><a href="https://www.youtube.com/c/Shiprocketdotin" target="_blank" rel="noopener noreferrer" aria-label="YouTube"><img src="https://sr-website.shiprocket.in/wp-content/uploads/2023/07/icon4.svg" alt="" /></a></li>
                <li><a href="https://in.linkedin.com/company/shiprocket" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><img src="https://sr-website.shiprocket.in/wp-content/uploads/2023/07/icon5.svg" alt="" /></a></li>
              </ul>
              <div className="sr-dt-address">
                <h4>Reach us at</h4>
                <p><a href="mailto:support@shiprocket.com">support@shiprocket.com</a></p>
                <p><a href="mailto:sales@shiprocket.com">sales@shiprocket.com</a></p>
                <p><span>Registered Office Address:</span> Plot No. B, Khasra No. 360, M.G. Road, Sultanpur, Gadaipur, Mehrauli, South Delhi 110030</p>
                <p><span>Corporate Office Address:</span> Shiprocket 416, Udyog Vihar III, Sector 20, Gurugram, Haryana 122008</p>
              </div>
            </div>

            <div className="sr-dt-footer-col">
              <h4>Products</h4>
              <ul>
                <li><a href="/">Shiprocket Shipping</a></li>
                <li><a href="/products/shiprocketx">ShiprocketX</a></li>
                <li><a href="/products/cargo">Shiprocket Cargo</a></li>
                <li><a href="https://www.fastrr.ai/">fastrr By Shiprocket</a></li>
                <li><a href="/products/quick">Shiprocket Quick</a></li>
                <li><a href="/products/fulfillment">Shiprocket Fulfillment</a></li>
                <li><a href="/products/capital">Shiprocket Capital</a></li>
              </ul>
            </div>

            <div className="sr-dt-footer-col">
              <h4>Features &amp; Partner</h4>
              <ul>
                <li><a href="/platform/cash-on-delivery">Cash on Delivery</a></li>
                <li><a href="/platform/serviceable-pincodes">Serviceable Pin Codes</a></li>
                <li><a href="/platform/api-integration">API Integration</a></li>
                <li><a href="/partners/carrier-integrations">Carrier Integration</a></li>
                <li><a href="/partners/channel-integrations">Channel Integration</a></li>
                <li><a href="/partners/become-a-partner">Become a Partner</a></li>
              </ul>
            </div>

            <div className="sr-dt-footer-col">
              <h4>Resources</h4>
              <ul>
                <li><a href="/resources/shipping-rate-calculator">Shipping Rate Calculator</a></li>
                <li><a href="/resources/volumetric-weight-calculator">Volumetric Weight Calculator</a></li>
                <li><a href="/resources/free-ecommerce-tools">Free eCommerce Tools</a></li>
                <li><a href="https://support.shiprocket.in/support/home" target="_blank" rel="noopener noreferrer">Knowledge Base</a></li>
                <li><a href="/resources/developers">Developers</a></li>
                <li><a href="/resources/blog">Blog</a></li>
              </ul>
            </div>

            <div className="sr-dt-footer-col">
              <h4>Company</h4>
              <ul>
                <li><a href="https://www.shiprocket.in/about-us/">About Us</a></li>
                <li><a href="https://www.shiprocket.in/contact/">Contact Us</a></li>
                <li><a href="https://www.shiprocket.in/customers/">Customers</a></li>
                <li><a href="https://careers.shiprocket.in/">Careers</a></li>
                <li><a href="/investors">Investor Relations</a></li>
              </ul>
            </div>
          </div>

          <div className="sr-dt-footer-bottom">
            <p>© 2026 Shiprocket. All rights reserved.</p>
            <div className="sr-dt-legal-links">
              <a href="https://www.shiprocket.in/terms-conditions/">Terms &amp; Conditions</a>
              <a href="https://www.shiprocket.in/privacy-policy/">Privacy Policy</a>
              <a href="https://www.shiprocket.in/policy-compliance/">Compliance</a>
              <a href="https://www.shiprocket.in/refund-cancellation-policy/">Refund &amp; Cancellation Policy</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default InstantPickup;
