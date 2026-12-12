import SiteHeader from "../../components/Layout/SiteHeader";
import React, { useEffect, useState } from "react";
import "./COD.css";

interface StepItem {
  step: string;
  title: string;
  image: string;
}

interface BlogItem {
  category: string;
  categoryUrl: string;
  readTime: string;
  title: string;
  articleUrl: string;
  image: string;
  author: string;
  authorUrl: string;
  authorAvatar: string;
  authorRole: string;
  date: string;
}

interface FaqItem {
  id: string;
  question: string;
  answer: string;
  linkText?: string;
  linkUrl?: string;
  imageUrl?: string;
}

const STEPS: StepItem[] = [
  {
    step: "STEP 1/4",
    title: "Activate Early COD",
    image: "https://sr-website.shiprocket.in/wp-content/uploads/2023/04/step-1.png",
  },
  {
    step: "STEP 2/4",
    title: "Select your preferred plan",
    image: "https://sr-website.shiprocket.in/wp-content/uploads/2023/04/step-2.png",
  },
  {
    step: "STEP 3/4",
    title: "Order delivered successfully",
    image: "https://sr-website.shiprocket.in/wp-content/uploads/2023/04/step-3.png",
  },
  {
    step: "STEP 4/4",
    title: "Remittance received as per the selected plan",
    image: "https://sr-website.shiprocket.in/wp-content/uploads/2023/04/step-4.png",
  },
];

const BLOGS: BlogItem[] = [
  {
    category: "eCommerce Shipping",
    categoryUrl: "https://www.shiprocket.in/blog/category/ecommerce-shipping/",
    readTime: "5 min read",
    title: "Pay On Delivery – Is It Right For Your Business?",
    articleUrl: "https://www.shiprocket.in/blog/pay-on-delivery/",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2019/02/pay-on-delivery-for-eCommerce-2-768x384.jpg",
    author: "Srishti Arora",
    authorUrl: "https://www.shiprocket.in/blog/author/srishti/",
    authorAvatar:
      "https://sr-website.shiprocket.in/wp-content/uploads/2022/12/Srishti-arora-content-writer.png",
    authorRole: "Content Writer @ Shiprocket",
    date: "February 26, 2019",
  },
  {
    category: "eCommerce Shipping",
    categoryUrl: "https://www.shiprocket.in/blog/category/ecommerce-shipping/",
    readTime: "4 min read",
    title: "Cash On Delivery (COD) Pros & Cons In eCommerce",
    articleUrl: "https://www.shiprocket.in/blog/cash-on-delivery-pros-cons-ecommerce/",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2017/11/7-1-1-768x384.jpg",
    author: "Puneet Bhalla",
    authorUrl: "https://www.shiprocket.in/blog/author/puneet-bhalla/",
    authorAvatar:
      "https://sr-website.shiprocket.in/wp-content/uploads/2022/12/Puneet-Bhalla-150x150.jpg",
    authorRole: "Assoc Dir – Marketing @ Shiprocket",
    date: "November 6, 2017",
  },
  {
    category: "eCommerce Shipping",
    categoryUrl: "https://www.shiprocket.in/blog/category/ecommerce-shipping/",
    readTime: "4 min read",
    title: "Cash on Delivery (COD): What Is It and How It Works",
    articleUrl: "https://www.shiprocket.in/blog/cash-on-delivery-cod-working/",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2017/08/2-2-768x384.jpg",
    author: "Puneet Bhalla",
    authorUrl: "https://www.shiprocket.in/blog/author/puneet-bhalla/",
    authorAvatar:
      "https://sr-website.shiprocket.in/wp-content/uploads/2022/12/Puneet-Bhalla-150x150.jpg",
    authorRole: "Assoc Dir – Marketing @ Shiprocket",
    date: "August 22, 2017",
  },
];

const FAQS: FaqItem[] = [
  {
    id: "faq-question-1659958986471",
    question: "What is Early COD by Shiprocket?",
    answer:
      "Early COD is a payout plan by Shiprocket where you receive your COD remittance as early as 2 days after your products are delivered. You only need to pay a small fee.",
    linkText: "Learn More",
    linkUrl: "https://www.shiprocket.in/blog/early-cod-by-shiprocket/",
  },
  {
    id: "faq-question-1659959023230",
    question: "How does this plan work?",
    answer:
      "When you opt for early COD, you get to choose from 3 plans. After you choose your desired plan, once your orders are delivered to your customer, you receive the COD remittance in your account earlier than the usual cycle along with a nominal fee.",
    linkText: "Read More",
    linkUrl:
      "https://support.shiprocket.in/support/solutions/articles/43000538961-what-is-shiprocket-early-cod-should-i-opt-for-it-",
  },
  {
    id: "faq-question-1659959035952",
    question: "How can I get started with Early COD?",
    answer:
      "To activate Early COD, you need to login to your Shiprocket account → Billing tab → Remittance Logs → Activate Early COD in the top right corner.",
    linkText: "Activate Early COD",
    linkUrl: "http://app.shiprocket.in/login",
  },
  {
    id: "faq-question-1659959037358",
    question: "What are the three plans available for Early COD?",
    answer: "The 3 plans available are as follows –",
    imageUrl: "https://sr-website.shiprocket.in/wp-content/uploads/2022/01/yyy.png",
    linkText: "Learn More",
    linkUrl:
      "https://support.shiprocket.in/support/solutions/articles/43000538964-how-to-activate-early-cod-for-my-shiprocket-account-",
  },
  {
    id: "faq-question-1659959038420",
    question: "How will my business benefit from Early COD?",
    answer:
      "With Early COD, you can maintain a continuous cash flow for your business. As you receive remittance sooner, you can plan ahead for your shipments. It will help you ship more orders in a shorter time.",
  },
];

const EarlyCod: React.FC = () => {
  const [stepIndex, setStepIndex] = useState<number>(0);
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQS[0].id);
  const [subMenuOpen, setSubMenuOpen] = useState<boolean>(false);
  const [isScrolled, setIsScrolled] = useState<boolean>(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const maxStepIndex = Math.max(0, STEPS.length - 2);

  return (
    <div id="page" className="sr-dt-page">
      <SiteHeader />

      <div
        className={`sub-navbar ${isScrolled ? "is-sticky-active" : ""}`}
        role="navigation"
        aria-label="Early COD Navigation"
      >
        <div className="sub-navbar-container">
          <a href="https://www.shiprocket.in/early-cod/" className="sub-navbar-brand">
            <span className="sub-navbar-diamond" aria-hidden="true">
              <span className="diamond-mint" />
              <span className="diamond-indigo" />
            </span>
            <span className="sub-navbar-wordmark">
              <small>Shiprocket</small>
              <strong>Early COD</strong>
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
                <a href="#early-cod-overview">Benefits</a>
              </li>
              <li className="sub-nav-item">
                <a href="#how-early-cod-works">How It Works</a>
              </li>
              <li className="sub-nav-item has-sub-dropdown">
                <a href="#cod-plans" onClick={(e) => e.preventDefault()}>
                  Remittance ▾
                </a>
                <div className="sub-dropdown-panel">
                  <a href="#early-cod-overview">2-Day Remittance</a>
                  <a href="#instant-cod-section">Instant COD</a>
                  <a href="#early-cod-faq">FAQs</a>
                </div>
              </li>
              <li className="sub-nav-item">
                <a
                  href="https://app.shiprocket.in/newlogin"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sub-cta-button"
                >
                  Sign Up For Free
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
                Daily <span className="sr-dt-gradient">COD</span>
                <br />
                <span className="sr-dt-hero-subhead">Remittance</span>
              </h1>
              <p>
                Take control of your cash flow and receive payments with no hold
              </p>
              <a
                href="https://app.shiprocket.in/newlogin"
                target="_blank"
                rel="noopener noreferrer"
                className="sr-dt-btn sr-dt-btn-primary sr-dt-btn-lg"
              >
                Sign Up For Free
              </a>
            </div>

            <div className="sr-dt-hero-image-wrap">
              <img
                src="https://sr-website.shiprocket.in/wp-content/uploads/2023/04/top-banner-COD.png"
                alt="Daily COD Remittance"
              />
            </div>
          </div>
        </section>

        <section className="sr-dt-section" id="early-cod-overview">
          <div className="sr-dt-inner sr-dt-hero-grid">
            <div className="sr-dt-hero-copy">
              <h2>Shiprocket Early COD</h2>
              <p>
                Sign up for free. No setup charge, no hidden fees. Pay only for
                shipping your orders. Start shipping around the globe today!
              </p>
              <ul className="sr-check-list">
                <li>Unrestricted cash flow</li>
                <li>Guaranteed Remittance in 2 days*</li>
                <li>Improved business cash cycle</li>
              </ul>
              <a
                href="https://app.shiprocket.in/newlogin"
                target="_blank"
                rel="noopener noreferrer"
                className="sr-dt-btn sr-dt-btn-primary sr-dt-btn-lg"
              >
                Apply Now
              </a>
            </div>

            <div className="sr-dt-hero-image-wrap">
              <img
                src="https://sr-website.shiprocket.in/wp-content/uploads/2023/04/earlyCod.png"
                alt="Shiprocket Early COD"
              />
            </div>
          </div>
        </section>

        <section className="sr-dt-section sr-dt-boxes-section" id="how-early-cod-works">
          <div className="sr-dt-inner">
            <div className="sr-steps-head">
              <div>
                <h2>
                  How does <span className="sr-dt-gradient">Early COD work?</span>
                </h2>
                <p>Time to make your business bigger and better</p>
              </div>

              <div className="sr-slider-controls">
                <button
                  type="button"
                  className="sr-arrow-btn"
                  onClick={() => setStepIndex((prev) => Math.max(0, prev - 1))}
                  disabled={stepIndex === 0}
                  aria-label="Previous step"
                >
                  ←
                </button>
                <button
                  type="button"
                  className="sr-arrow-btn"
                  onClick={() =>
                    setStepIndex((prev) => Math.min(maxStepIndex, prev + 1))
                  }
                  disabled={stepIndex >= maxStepIndex}
                  aria-label="Next step"
                >
                  →
                </button>
              </div>
            </div>

            <div className="sr-steps-viewport">
              <ul
                className="sr-steps-track"
                style={{ transform: `translateX(-${stepIndex * 50}%)` }}
              >
                {STEPS.map((item) => (
                  <li key={item.step} className="sr-step-card">
                    <div className="sr-step-inner">
                      <h4>{item.step}</h4>
                      <p>{item.title}</p>
                      <img src={item.image} alt={item.title} />
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="sr-dt-mid-cta">
              <a
                href="https://app.shiprocket.in/newlogin"
                target="_blank"
                rel="noopener noreferrer"
                className="sr-dt-btn sr-dt-btn-primary sr-dt-btn-lg"
              >
                Start Now
              </a>
            </div>
          </div>
        </section>

        <section className="sr-dt-section" id="instant-cod-section">
          <div className="sr-dt-inner">
            <div className="sr-instant-banner">
              <div className="sr-dt-hero-copy">
                <h2>
                  Cash on Delivery Gets Better with{" "}
                  <span className="sr-dt-gradient">Instant COD</span>
                </h2>
                <p>
                  Super accelerate your cash flow with 70% of your COD amount
                  remitted within 24 hours of order shipping.
                </p>
                <a
                  href="https://www.shiprocket.in/instant-cod/"
                  className="sr-dt-btn sr-dt-btn-primary sr-dt-btn-lg"
                >
                  Know more
                </a>
              </div>
              <div className="sr-dt-hero-image-wrap">
                <img
                  src="https://sr-website.shiprocket.in/wp-content/uploads/2023/07/group-246477-64ae210bc8150.webp"
                  alt="Instant COD"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="sr-dt-section">
          <div className="sr-dt-inner">
            <div className="sr-dt-section-intro sr-dt-center">
              <h2>
                <span className="sr-dt-gradient">Interesting Reads</span> For Your
                Business
              </h2>
            </div>

            <div className="sr-blog-grid">
              {BLOGS.map((post) => (
                <article key={post.title} className="sr-blog-card">
                  <a href={post.articleUrl} className="sr-blog-thumb">
                    <img src={post.image} alt={post.title} />
                  </a>
                  <div className="sr-blog-body">
                    <div className="sr-blog-meta">
                      <a href={post.categoryUrl} className="sr-blog-cat">
                        {post.category}
                      </a>
                      <span>{post.readTime}</span>
                    </div>
                    <a href={post.articleUrl} className="sr-blog-title">
                      <h3>{post.title}</h3>
                    </a>
                    <a href={post.articleUrl} className="sr-blog-explore">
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

        <section className="sr-dt-section sr-dt-boxes-section" id="early-cod-faq">
          <div className="sr-dt-inner sr-faq-narrow">
            <div className="sr-dt-section-intro sr-dt-center">
              <h2>Frequently asked questions</h2>
            </div>

            <div className="sr-faq-list">
              {FAQS.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div key={faq.id} className="sr-faq-card">
                    <button
                      type="button"
                      className="sr-faq-btn"
                      aria-expanded={isOpen}
                      onClick={() =>
                        setOpenFaqId((prev) => (prev === faq.id ? null : faq.id))
                      }
                    >
                      <strong>{faq.question}</strong>
                      <span>{isOpen ? "−" : "+"}</span>
                    </button>
                    {isOpen && (
                      <div className="sr-faq-content">
                        <p>{faq.answer}</p>
                        {faq.imageUrl && (
                          <img src={faq.imageUrl} alt="Early COD Plans" />
                        )}
                        {faq.linkUrl && faq.linkText && (
                          <a
                            href={faq.linkUrl}
                            target="_blank"
                            rel="noreferrer noopener"
                          >
                            {faq.linkText}
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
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

export default EarlyCod;
