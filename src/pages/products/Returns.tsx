import SiteFooter from "../../components/Layout/SiteFooter";
import SiteHeader from "../../components/Layout/SiteHeader";
import React, { useState } from "react";
import "./Returns.css";

interface ExpectationCardItem {
  title: string;
  descriptionLines: string[];
  href: string;
  icon: string;
}

interface TrackingTabItem {
  id: string;
  title: string;
  description: string;
  image: string;
}

interface ReturnsBandItem {
  title: string;
  description: string;
  image: string;
  bgColor: string;
  reverse?: boolean;
  isFirst?: boolean;
}

interface ToolCardItem {
  title: string;
  description: string;
  image: string;
}

interface BlogArticleItem {
  category: string;
  categoryUrl: string;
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

const EXPECTATION_CARDS: ExpectationCardItem[] = [
  {
    title: "Branded tracking page",
    descriptionLines: ["Upsell, cross-sell, collect NPS &", "drive loyalty for your brand."],
    href: "/delight-tracking/",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/d1.svg",
  },
  {
    title: "Returns management solution",
    descriptionLines: [
      "Reduce TAT through automated",
      "processing & multiple refund modes.",
    ],
    href: "/returns-and-refunds/",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/d2.svg",
  },
  {
    title: "Personalised buyer communication",
    descriptionLines: [
      "Invoke recognition & recall and improve",
      "customer experience.",
    ],
    href: "#",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/d3.svg",
  },
];

const TRACKING_TABS: TrackingTabItem[] = [
  {
    id: "comprehensive-information",
    title: "Comprehensive information",
    description:
      "Find all order details like order id, product details, name, and phone number on this tracking page.",
    image: "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/t1.webp",
  },
  {
    id: "branded-tracking-experience",
    title: "Branded tracking experience",
    description:
      "Customize the tracking page with your brand logo, name, and support details.",
    image: "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/t2.webp",
  },
  {
    id: "real-time-tracking-notifications",
    title: "Real-time tracking notifications",
    description:
      "Notify buyers about their order updates in real-time. Make every detail available to them.",
    image: "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/t3.webp",
  },
  {
    id: "regular-email-sms-updates",
    title: "Regular email & SMS updates",
    description:
      "Utilize our API-integrated platform and update your buyer with SMS and email updates about their order.",
    image: "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/t4.webp",
  },
  {
    id: "promote-other-products",
    title: "Promote other products",
    description:
      "Promote different products to buyers on the tracking page with dedicated banners.",
    image: "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/t5.webp",
  },
  {
    id: "links-to-external-pages",
    title: "Links to external pages",
    description:
      "Add more value to your buyer’s experience by linking to other pages in the menu of the tracking page.",
    image: "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/t6.webp",
  },
  {
    id: "learn-about-your-buyer-s-experience",
    title: "Learn about your buyer’s experience",
    description:
      "Gather information about your buyer’s experience by providing them with Net Promoter Score (NPS).",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/group-260549-64a6ee9e1b01a.webp",
  },
];

const RETURNS_BANDS: ReturnsBandItem[] = [
  {
    title: "Returns & exchange",
    description:
      "Allow buyers to initiate the exchange of products directly from the tracking page, easing the process of returns and exchanges.",
    image: "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/p1.webp",
    bgColor: "#FFFDED",
    reverse: true,
    isFirst: true,
  },
  {
    title: "Automated return workflows",
    description:
      "No more processing your return orders manually. Automate them via workflows and remain stress-free.",
    image: "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/p2.webp",
    bgColor: "#F6FFF0",
    reverse: false,
  },
  {
    title: "Multiple refund modules",
    description:
      "Choose how to refund your customers – through store credits, bank transfers or payout links – for faster turnaround times.",
    image: "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/p3.webp",
    bgColor: "#EDF6FC",
    reverse: true,
  },
  {
    title: "QC-enabled returns",
    description:
      "Customise the number and points of quality checks for your return shipments and choose the return carriers of your choice.",
    image: "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/p4.webp",
    bgColor: "#F3F2FF",
    reverse: false,
  },
];

const PREMIUM_TOOLS_ROW_1: ToolCardItem[] = [
  {
    title: "Cross-sell your products",
    description:
      "Add multiple products on your tracking page to grab customers’ attention & improve website traffic.",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/delight-postship-1.webp",
  },
  {
    title: "Better communication",
    description:
      "Sync your Instagram account & videos on the tracking page to improve brand recognition.",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/delight-postship-3.webp",
  },
];

const PREMIUM_TOOLS_ROW_2: ToolCardItem[] = [
  {
    title: "Customised banners",
    description:
      "Add a customised header & footer for promotional or informational purposes to convey your upcoming sales, discounts or any additional information.",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/delight-postship-2.webp",
  },
  {
    title: "Grow your brand socially",
    description:
      "Add social media links to your tracking page – redirecting buyers to grow your community with the brand.",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/delight-postship-4.webp",
  },
];

const BLOG_ARTICLES: BlogArticleItem[] = [
  {
    category: "eCommerce Shipping",
    categoryUrl: "https://www.shiprocket.in/blog/category/ecommerce-shipping/",
    readTime: "9 min read",
    title: "eCommerce Shipping Best Practices for Indian Sellers [2026]",
    url: "https://www.shiprocket.in/blog/ecommerce-shipping-best-practices/",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2019/03/eCommerce-shipping-best-practices-1-768x432.png",
    author: "Sanjay Kumar Negi",
    authorUrl: "https://www.shiprocket.in/blog/author/sanjay-negi/",
    authorAvatar:
      "https://sr-website.shiprocket.in/wp-content/uploads/2022/12/Sanjay-Negi.jpeg",
    authorRole: "Assoc Dir @ Shiprocket",
    date: "February 21, 2025",
  },
  {
    category: "eCommerce Shipping",
    categoryUrl: "https://www.shiprocket.in/blog/category/ecommerce-shipping/",
    readTime: "6 min read",
    title: "10 Ways To Improve Your Customer’s Shipping Experience",
    url: "https://www.shiprocket.in/blog/improve-shipping-experience/",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2019/03/Improve-customers-shipping-experience-1-768x384.jpg",
    author: "Srishti Arora",
    authorUrl: "https://www.shiprocket.in/blog/author/srishti/",
    authorAvatar:
      "https://sr-website.shiprocket.in/wp-content/uploads/2022/12/Srishti-arora-content-writer.png",
    authorRole: "Content Writer @ Shiprocket",
    date: "March 13, 2019",
  },
  {
    category: "Shiprocket Fulfillment",
    categoryUrl: "https://www.shiprocket.in/blog/category/warehousing/",
    readTime: "10 min read",
    title: "What is Order Fulfillment? Key Steps, Process & Strategy",
    url: "https://www.shiprocket.in/blog/order-fulfillment/",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2020/09/18-1-768x432.png",
    author: "Srishti Arora",
    authorUrl: "https://www.shiprocket.in/blog/author/srishti/",
    authorAvatar:
      "https://sr-website.shiprocket.in/wp-content/uploads/2022/12/Srishti-arora-content-writer.png",
    authorRole: "Content Writer @ Shiprocket",
    date: "March 6, 2019",
  },
];

const Returns: React.FC = () => {
  const [activeTabId, setActiveTabId] = useState<string>(TRACKING_TABS[0].id);

  const currentTab =
    TRACKING_TABS.find((t) => t.id === activeTabId) || TRACKING_TABS[0];

  return (
    <div id="page" className="ps-page">
      {/* Top Promo Strip */}
      <div className="ps-top-strip" role="banner">
        <div className="ps-inner ps-top-strip__inner">
          <p className="ps-top-strip__text">
            <img
              src="https://sr-website.shiprocket.in/wp-content/uploads/2023/11/speaker.png"
              alt="icon"
              className="ps-speaker-icon"
            />
            Recharge Now for <strong>&nbsp;₹500&nbsp;</strong> &amp; Get
            <strong>&nbsp;₹1000*&nbsp;</strong> In Your Wallet. Use Code:
            <strong>&nbsp;FLAT500&nbsp;</strong> | Limited Period Offer On First
            Recharge
          </p>
          <div className="ps-top-strip__cta">
            <span className="ps-tc">*T&amp;C Apply.</span>
            <a
              href="/pages/login"
              target="_blank"
              rel="noopener noreferrer"
              className="ps-top-strip__link"
            >
              Signup Now
            </a>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <SiteHeader />

      {/* Main Content */}
      <main id="primary" className="ps-main">
        {/* Hero */}
        <section className="ps-hero">
          <div className="ps-inner ps-hero__grid">
            <div className="ps-hero__copy">
              <h1>
                <span className="ps-gradient">An unparalleled</span>
                <br />
                post-purchase experience
              </h1>
              <p>
                Provide a seamless buyer delivery experience through <br />
                timely notifications, customised tracking pages &amp; <br />
                returns and refund workflows.
              </p>
              <a
                href="https://app.shiprocket.in/newlogin"
                target="_blank"
                rel="noopener noreferrer"
                className="ps-btn ps-btn-primary"
              >
                Sign up for free
              </a>
            </div>

            <div className="ps-hero__media">
              <img
                src="https://sr-website.shiprocket.in/wp-content/uploads/2023/07/delight-postship-top-banner-64b67235d9863.webp"
                alt="Post-purchase tracking experience"
                width={1464}
                height={1200}
              />
            </div>
          </div>
        </section>

        {/* Three Expectation Cards */}
        <section className="ps-section">
          <div className="ps-inner">
            <h2 className="ps-section-heading">
              Deliver a <span className="ps-gradient">customer experience</span>{" "}
              <br />
              that exceeds expectations
            </h2>

            <div className="ps-three-cards">
              {EXPECTATION_CARDS.map((card) => (
                <div key={card.title} className="ps-exp-card">
                  <div className="ps-exp-card__icon">
                    <img src={card.icon} alt="icon" />
                  </div>
                  <h3>{card.title}</h3>
                  <p>
                    {card.descriptionLines.map((line, idx) => (
                      <React.Fragment key={line}>
                        {line}
                        {idx < card.descriptionLines.length - 1 && <br />}
                      </React.Fragment>
                    ))}
                  </p>
                  <a href={card.href} className="ps-text-link">
                    Know More ↗
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Tracking Page Tabs Section */}
        <section className="ps-section ps-tabs-band">
          <div className="ps-inner">
            <div className="ps-tabs-top">
              <h2>
                <span className="ps-gradient">Tracking Page</span> that provides{" "}
                <br />
                more than just tracking
              </h2>
              <div className="ps-tabs-top__sub">
                <p>
                  Additional features that go a long way in re-engaging with
                  buyers.
                </p>
                <a
                  href="/pages/login"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ps-btn ps-btn-primary"
                >
                  Try For Free
                </a>
              </div>
            </div>

            <div className="ps-tabs-layout">
              <ul className="ps-tab-list" role="tablist">
                {TRACKING_TABS.map((tab) => {
                  const isActive = tab.id === activeTabId;
                  return (
                    <li key={tab.id} role="presentation">
                      <button
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        className={`ps-tab-btn ${isActive ? "active" : ""}`}
                        onClick={() => setActiveTabId(tab.id)}
                      >
                        <h4>{tab.title}</h4>
                        <p>{tab.description}</p>
                      </button>
                    </li>
                  );
                })}
              </ul>

              <div className="ps-tab-preview" role="tabpanel">
                <img
                  src={currentTab.image}
                  alt={currentTab.title}
                  width={642}
                  height={432}
                />
              </div>
            </div>
          </div>
        </section>

        {/* Comprehensive Returns Management Suite Bands */}
        {RETURNS_BANDS.map((band) => (
          <section
            key={band.title}
            className={`ps-returns-band ${band.reverse ? "reverse" : ""}`}
            style={{ backgroundColor: band.bgColor }}
          >
            <div className="ps-inner">
              {band.isFirst && (
                <div className="ps-returns-intro">
                  <h2>
                    <span className="ps-gradient">Comprehensive</span> returns
                    management suite
                  </h2>
                  <p>
                    Manage your return orders smartly, and let automated
                    workflows do all the work for you. Offer your <br />
                    buyers a seamless post-purchase experience.
                  </p>
                </div>
              )}

              <div className="ps-returns-row">
                <div className="ps-returns-copy">
                  <h3>{band.title}</h3>
                  <p>{band.description}</p>
                </div>
                <div className="ps-returns-media">
                  <img src={band.image} alt={band.title} />
                </div>
              </div>
            </div>
          </section>
        ))}

        {/* Mid Sign Up CTA */}
        <section className="ps-mid-cta">
          <div className="ps-inner ps-center">
            <a
              href="/pages/login"
              target="_blank"
              rel="noopener noreferrer"
              className="ps-btn ps-btn-primary"
            >
              Sign up now
            </a>
          </div>
        </section>

        {/* Range of Premium Tools (2x2 Grid) */}
        <section className="ps-section ps-tools-band">
          <div className="ps-inner">
            <div className="ps-returns-intro">
              <h2>
                Range of <span className="ps-gradient">premium tools</span> to
                provide an <br />
                exceptional customer experience
              </h2>
            </div>

            <div className="ps-tools-grid">
              {[...PREMIUM_TOOLS_ROW_1, ...PREMIUM_TOOLS_ROW_2].map((tool) => (
                <div key={tool.title} className="ps-tool-card">
                  <div className="ps-tool-card__copy">
                    <h3>{tool.title}</h3>
                    <p>{tool.description}</p>
                  </div>
                  <figure className="ps-tool-card__figure">
                    <img src={tool.image} alt={tool.title} />
                  </figure>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Left Content Right Image CTA */}
        <section className="ps-section ps-enhance-band">
          <div className="ps-inner ps-enhance-grid">
            <div className="ps-enhance-copy">
              <h2>
                Enhance your post-purchase{" "}
                <span className="ps-gradient">experience today</span>
              </h2>
              <p>
                Make your own branded tracking page and delight your customers
                like never before.
              </p>
              <a
                href="https://app.shiprocket.in/newlogin"
                target="_blank"
                rel="noopener noreferrer"
                className="ps-btn ps-btn-primary"
              >
                Let’s get started
              </a>
            </div>

            <div className="ps-enhance-media">
              <img
                src="https://sr-website.shiprocket.in/wp-content/uploads/2023/07/cta.webp"
                alt="Enhance your post-purchase experience"
                className="ps-enhance-img"
              />
            </div>
          </div>
        </section>

        {/* Blog Trends Section */}
        <section className="ps-section ps-blog-band">
          <div className="ps-inner">
            <h2 className="ps-section-heading">Keep up with the latest trends</h2>

            <div className="ps-blog-grid">
              {BLOG_ARTICLES.map((post) => (
                <article key={post.title} className="ps-blog-card">
                  <a href={post.url} className="ps-blog-thumb">
                    <img src={post.image} alt={post.title} />
                  </a>

                  <div className="ps-blog-body">
                    <div className="ps-blog-meta">
                      <a href={post.categoryUrl} className="ps-blog-cat">
                        {post.category}
                      </a>
                      <span className="ps-blog-read">⏱ {post.readTime}</span>
                    </div>

                    <a href={post.url} className="ps-blog-title">
                      <h3>{post.title}</h3>
                    </a>

                    <a href={post.url} className="ps-blog-explore">
                      Explore Article →
                    </a>

                    <div className="ps-blog-foot">
                      <div className="ps-blog-author">
                        <a href={post.authorUrl}>
                          <img src={post.authorAvatar} alt={post.author} />
                        </a>
                        <div>
                          <p className="ps-author-name">{post.author}</p>
                          <p className="ps-author-role">
                            {post.authorRole.split("Shiprocket")[0]}
                            <a href="/">Shiprocket</a>
                          </p>
                        </div>
                      </div>
                      <span className="ps-blog-date">📅 {post.date}</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Footer Gradient CTA Banner */}
        <section className="ps-footer-cta">
          <div className="ps-inner">
            <div className="ps-footer-cta__box">
              <div>
                <h2>
                  Trusted by <br />
                  thousands of online sellers
                </h2>
                <p>An all-in-one eCommerce solution for your shipping needs</p>
              </div>

              <div className="ps-footer-cta__right">
                <a
                  href="https://app.shiprocket.in/newlogin"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ps-white-btn"
                >
                  Start now
                </a>
                <p>
                  Need help?{" "}
                  <a href="https://www.shiprocket.in/contact/">Get in touch</a>{" "}
                  with us.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <SiteFooter />
    </div>
  );
};

export default Returns;
