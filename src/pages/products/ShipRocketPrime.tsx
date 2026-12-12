import SiteHeader from "../../components/Layout/SiteHeader";
import React, { useEffect, useState } from "react";
import "./ShipRocketPrime.css";

interface ExpertCardItem {
  title: string;
  icon: string;
}

interface BenefitFeatureItem {
  title: string;
  description: string;
  image: string;
  reverse?: boolean;
  isFirst?: boolean;
}

interface TopNotchCardItem {
  title: string;
  bullets: string[];
}

interface HoldFeatureItem {
  title: string;
  subtitle: string;
}

const EXPERT_CARDS: ExpertCardItem[] = [
  {
    title: "Prioritised assistance",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2024/05/Group-353.svg",
  },
  {
    title: "Faster delivery",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2024/05/Frame-268690.svg",
  },
  {
    title: "Delighted customers",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2024/05/Frame-268689.svg",
  },
];

const BENEFIT_FEATURES: BenefitFeatureItem[] = [
  {
    title: "Single point of contact",
    description:
      "Have a dedicated contact person for streamlined communication and quick query resolution.",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2024/05/g-1.webp",
    reverse: true,
    isFirst: true,
  },
  {
    title: "Strategic guidance",
    description:
      "Get expert advice to optimise shipping processes and reduce costs based on industry insights.",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2024/05/g-2-rv.webp",
    reverse: false,
  },
  {
    title: "Customised shipping",
    description:
      "Get shipping solutions tuned to your business needs, including packaging and delivery options.",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2024/05/g-3.webp",
    reverse: true,
  },
  {
    title: "Smart courier selection",
    description:
      "Get the best courier partner for every shipment and consistently deliver excellence.",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2024/05/g-4.webp",
    reverse: false,
  },
  {
    title: "Single price across couriers",
    description:
      "Access unified pricing across multiple couriers for better cost management.",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2025/06/image-8.webp",
    reverse: true,
  },
  {
    title: "Special requests",
    description:
      "Have your unique shipping needs fulfilled seamlessly, including specific packaging, delivery schedules and more.",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2024/05/g-6-1.webp",
    reverse: false,
  },
];

const TOP_NOTCH_ITEMS: TopNotchCardItem[] = [
  {
    title: "Money-back guarantee",
    bullets: [
      "90%+ delivery attempt success rate*",
      "Money back if the threshold is not met",
      "Minimum return-to-origin cases",
    ],
  },
  {
    title: "Streamlined operations",
    bullets: [
      "Smoother and error-free workflows",
      "Optimised adherence to SOPs",
      "Consistently up-and-running processes",
    ],
  },
  {
    title: "Lowest shipping rates",
    bullets: [
      "Practical and efficient transport modes",
      "Direct routing to avoid unnecessary stops and detours",
      "Lower weight discrepancies and dimensional charges",
    ],
  },
  {
    title: "Maximum profitability",
    bullets: [
      "Data-driven revenue insights",
      "Tailored guidance for scalability",
      "Reduced risk of delay, damage or disruption",
    ],
  },
];

const HOLD_FEATURES: HoldFeatureItem[] = [
  { title: "Streamlined", subtitle: "returns" },
  { title: "Prompt", subtitle: "query resolution" },
  { title: "Proactive", subtitle: "communication" },
];

const WITHOUT_PRIME_POINTS: string[] = [
  "Self-analysis of courier parameters",
  "Non-specific courier selection",
  "Varied shipping costs among couriers",
  "No guarantee Delivery SLAs",
  "Limited disruption management scope",
];

const WITH_PRIME_POINTS: string[] = [
  "Expert-led courier parameter analysis",
  "Tailored courier selection",
  "Uniform shipping costs across couriers",
  "Guaranteed delivery SLAs",
  "Effective disruption management and mitigation",
];

const ShiprocketPrime: React.FC = () => {
  const [subMenuOpen, setSubMenuOpen] = useState<boolean>(false);
  const [isScrolled, setIsScrolled] = useState<boolean>(false);
  const [waitlistOpen, setWaitlistOpen] = useState<boolean>(false);
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [fullName, setFullName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [website, setWebsite] = useState<string>("");
  const [volume, setVolume] = useState<string>("");

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const openModal = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setSubmitted(false);
    setWaitlistOpen(true);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div id="page" className="sr-dt-page sp-theme">
      <SiteHeader />

      <div
        className={`sub-navbar ${isScrolled ? "is-sticky-active" : ""}`}
        role="navigation"
        aria-label="Shiprocket Prime Navigation"
      >
        <div className="sub-navbar-container">
          <a href="/products/shiprocket-prime" className="sub-navbar-brand">
            <img
              src="https://sr-website.shiprocket.in/wp-content/uploads/2024/05/Prime-Logo.svg"
              alt="Shiprocket Prime"
              width={190}
              height={35}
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
                <a href="#prime-benefits">Benefits</a>
              </li>
              <li className="sub-nav-item">
                <a href="#prime-compare">With vs Without</a>
              </li>
              <li className="sub-nav-item">
                <a
                  href="#waitlist"
                  onClick={openModal}
                  className="sub-cta-button"
                >
                  Request an invite
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </div>

      <main id="primary" className="sr-dt-main">
        <section className="sp-hero">
          <div className="sr-dt-inner sr-dt-hero-grid">
            <div className="sr-dt-hero-copy">
              <h1>
                90%+ delivery
                <br />
                attempt rate or
                <br />
                <span className="sp-gradient">your money back*</span>
              </h1>
              <p>
                Upgrade to our exclusive and{" "}
                <strong>invite-only shipping solution</strong> for a next-level
                shipping experience. Stay ahead of delivery deadlines, enjoy the
                best shipping rates, access free tools and much more.
              </p>
              <a
                href="#waitlist"
                onClick={openModal}
                className="sr-dt-btn sr-dt-btn-primary sr-dt-btn-lg"
              >
                Request an invite
              </a>
            </div>

            <div className="sr-dt-hero-image-wrap">
              <img
                src="https://sr-website.shiprocket.in/wp-content/uploads/2024/05/prime-2.webp"
                alt="Shiprocket Prime Hero"
              />
            </div>
          </div>
        </section>

        <section className="sp-expert-band">
          <div className="sr-dt-inner">
            <h2>
              Have our <span className="sp-gradient">expert</span> by your side
            </h2>

            <div className="sp-three-grid">
              {EXPERT_CARDS.map((card) => (
                <div key={card.title} className="sp-expert-card">
                  <img src={card.icon} alt="" width={67} height={66} />
                  <h3>{card.title}</h3>
                </div>
              ))}
            </div>
          </div>
        </section>

        {BENEFIT_FEATURES.map((item) => (
          <section
            key={item.title}
            id={item.isFirst ? "prime-benefits" : undefined}
            className={`sr-dt-feature-band sp-benefit-band ${
              item.reverse ? "reverse" : ""
            }`}
          >
            <div className="sr-dt-inner">
              {item.isFirst && (
                <div className="sr-dt-section-intro">
                  <h2>
                    <span className="sp-gradient">Save</span> money, time and
                    effort
                  </h2>
                  <p>
                    Receive end-to-end assistance, access next-gen tools and
                    everything you need for limitless eCommerce growth.
                  </p>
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

        <section className="sp-expert-band">
          <div className="sr-dt-inner">
            <h2>
              Pair your business with all things{" "}
              <span className="sp-gradient">top-notch</span>
            </h2>

            <div className="sr-dt-two-col-grid">
              {TOP_NOTCH_ITEMS.map((box) => (
                <div key={box.title} className="sp-topnotch-card">
                  <h3>{box.title}</h3>
                  <ul>
                    {box.bullets.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="sp-benefit-band">
          <div className="sr-dt-inner sr-dt-hero-grid">
            <div className="sr-dt-hero-copy">
              <h2>
                <span className="sp-gradient">Never wait</span> on hold again
              </h2>
              <div className="sp-three-grid sp-hold-grid">
                {HOLD_FEATURES.map((hf) => (
                  <div key={hf.title} className="sp-hold-item">
                    <h3>{hf.title}</h3>
                    <p>{hf.subtitle}</p>
                  </div>
                ))}
              </div>
              <a
                href="#waitlist"
                onClick={openModal}
                className="sp-white-btn"
              >
                Request an invite
              </a>
            </div>

            <div className="sr-dt-hero-image-wrap">
              <img
                src="https://sr-website.shiprocket.in/wp-content/uploads/2024/05/ctaFooter.webp"
                alt="Never wait on hold again"
              />
            </div>
          </div>
        </section>

        <section className="sp-expert-band" id="prime-compare">
          <div className="sr-dt-inner">
            <h2>
              <span className="sp-gradient">Transform</span> the way you deliver
            </h2>

            <div className="sr-dt-two-col-grid">
              <div className="sp-compare-card">
                <img
                  src="https://sr-website.shiprocket.in/wp-content/uploads/2024/05/imageGrid-1.webp"
                  alt="Without Shiprocket Prime"
                  className="sp-compare-img"
                />
                <h3 className="sp-compare-title">
                  <span>Without</span>
                  <img
                    src="https://sr-website.shiprocket.in/wp-content/uploads/2024/05/Prime-Logo.svg"
                    alt="Shiprocket Prime"
                  />
                </h3>
                <ul className="sp-compare-ul">
                  {WITHOUT_PRIME_POINTS.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </div>

              <div className="sp-compare-card is-dark">
                <img
                  src="https://sr-website.shiprocket.in/wp-content/uploads/2024/05/imageGrid-2.webp"
                  alt="With Shiprocket Prime"
                  className="sp-compare-img"
                />
                <h3 className="sp-compare-title">
                  <span>With</span>
                  <img
                    src="https://sr-website.shiprocket.in/wp-content/uploads/2024/05/Prime-Logo.svg"
                    alt="Shiprocket Prime"
                  />
                </h3>
                <ul className="sp-compare-ul is-tick">
                  {WITH_PRIME_POINTS.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="sp-footer-cta-band">
          <div className="sr-dt-inner">
            <div className="sp-revamp-box">
              <div>
                <h2>
                  <span className="sp-gradient">Ready to revamp</span> your
                  <br />
                  shipping experience?
                </h2>
                <a
                  href="#waitlist"
                  onClick={openModal}
                  className="sp-white-btn"
                >
                  Request an invite
                </a>
              </div>
              <img
                src="https://sr-website.shiprocket.in/wp-content/uploads/2024/05/footerImg.webp"
                alt="Ready to revamp your shipping experience"
                className="sp-revamp-img"
              />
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
                <li><a href="/products/shiprocket-prime">Shiprocket Prime</a></li>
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

      {waitlistOpen && (
        <div className="sp-modal-backdrop" role="dialog" aria-modal="true">
          <div className="sp-modal-card">
            <div className="sp-modal-head">
              <h3>
                <span className="sp-gradient">Join the waitlist</span> for
                next-level shipping
              </h3>
              <button
                type="button"
                className="sp-modal-close"
                onClick={() => setWaitlistOpen(false)}
              >
                ×
              </button>
            </div>
            {submitted ? (
              <p className="sp-modal-done">
                Thank you! Your Shiprocket Prime invitation request has been
                submitted.
              </p>
            ) : (
              <form className="sp-modal-form" onSubmit={handleSubmit}>
                <input
                  type="text"
                  placeholder="Full Name*"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  required
                />
                <input
                  type="email"
                  placeholder="Email Address*"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <input
                  type="tel"
                  placeholder="Phone Number*"
                  maxLength={10}
                  minLength={10}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                />
                <input
                  type="url"
                  placeholder="Website Link*"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                  required
                />
                <select value={volume} onChange={(e) => setVolume(e.target.value)}>
                  <option value="">Monthly Order Volume</option>
                  <option value="Less than 50">Less than 50</option>
                  <option value="50-200">50-200</option>
                  <option value="200-1000">200-1000</option>
                  <option value="1000-5000">1000-5000</option>
                  <option value="Above 5000">Above 5000</option>
                </select>
                <button
                  type="submit"
                  className="sr-dt-btn sr-dt-btn-primary sr-dt-btn-lg"
                >
                  Submit for an invitation
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default ShiprocketPrime;
