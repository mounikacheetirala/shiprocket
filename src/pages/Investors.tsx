import React, { useState } from 'react';
import '../styles/investors.css';

interface SubMenuLink {
  label: string;
  href: string;
}

interface NavItem {
  label: string;
  href: string;
  children?: SubMenuLink[];
}

interface AnnouncementItem {
  title: string;
  summary: string;
  ctaText: string;
  href: string;
  image?: string;
}

interface SellerVideo {
  id: string;
  title: string;
  embedUrl: string;
}

interface BlogPost {
  title: string;
  category: string;
  categoryHref: string;
  readTime: string;
  author: string;
  role: string;
  avatar: string;
  date: string;
  image: string;
  href: string;
}

const INVESTOR_ROUTES = {
  announcements: '/pages/investors/announcements',
  disclosure: '/pages/investors/disclosure',
  investorContact: '/pages/investors/investor-contact',
  result: '/pages/investors/result',
  ipoDisclosure: '/pages/investors/IPODisclosure',
  sustainability: '/pages/investors/sustainability',
} as const;

const IR_NAV_ITEMS: NavItem[] = [
  {
    label: 'Announcements',
    href: INVESTOR_ROUTES.announcements,
  },
  {
    label: 'Governance',
    href: INVESTOR_ROUTES.disclosure,
    children: [
      { label: 'Sustainability', href: INVESTOR_ROUTES.sustainability },
      { label: 'Contact Us', href: INVESTOR_ROUTES.investorContact },
    ],
  },
  {
    label: 'Disclosures under Regulation 46',
    href: INVESTOR_ROUTES.disclosure,
  },
  {
    label: 'Results',
    href: INVESTOR_ROUTES.result,
  },
  {
    label: 'IPO Disclosures',
    href: INVESTOR_ROUTES.ipoDisclosure,
  },
];

const CORPORATE_ANNOUNCEMENTS: AnnouncementItem[] = [
  {
    title: 'Saahil Goel, MD & CEO, Shiprocket, Podcast: ET Leadership Excellence Awards 2025',
    summary:
      'In this special Podcast, we sit down with Saahil Goel, MD & CEO of Shiprocket to discuss how Shiprocket became a leading logistics and shipping platform in India that empowers businesses, both large and small, to streamline their order fulfillment process.',
    ctaText: 'View',
    href: 'https://www.youtube.com/watch?v=JQwz2xOVs1Q',
  },
  {
    title: 'Shiprocket’s marketing tech business could be its next big delivery ahead of IPO',
    summary:
      'Bengaluru/New Delhi: Logistics aggregator Shiprocket is charting a new course, betting on its marketing technology and automation arm that can serve as a full-stack enabler for e-commerce brands.',
    ctaText: 'Read more',
    href: 'https://www.livemint.com/companies/start-ups/shiprocket-ipo-e-commerce-logistics-marketing-technology-logistics-aggregator-11761741621069.html',
    image: 'https://sr-website.shiprocket.in/wp-content/uploads/2024/12/n6.png',
  },
  {
    title: 'The Big Idea: E-commerce on the move',
    summary:
      'The real eureka moment came when the founders realised shipping and fulfilment were the biggest bottlenecks for small businesses.',
    ctaText: 'Read more',
    href: 'https://www.financialexpress.com/business/the-big-idea-e-commerce-on-the-move-4008348/',
  },
  {
    title:'Republic Business Conclave: Shiprockets Gautam Kapoor & Collegedunias Sahil Chalana On Leadership',
    summary:
      'Shiprockets Gautam Kapoor & Collegedunias Sahil Chalana On Leadership — In a compelling session at the Republic Business Leadership Conclave, Gautam Kapoor shared actionable insights on navigating digital transformation in education and commerce, emphasizing agile leadership amid AI-driven disruptions.',
    ctaText: 'View',
    href: 'https://www.youtube.com/watch?v=ptMogulOOvc',
  },
  {
    title:
      'Shiprocket Files ₹2,500 Cr IPO; Q-Comm Boosting Orders & Revenue; What’s For FY25? | Startup Central',
    summary:
      'Sumita Kareer of ET Now: Shiprocket has filed for a ₹2,500 crore IPO, with its Q-Comm segment driving strong growth in orders and revenue, setting the stage for ambitious expansion plans in FY25.',
    ctaText: 'Read more',
    href: 'https://www.youtube.com/watch?v=bRLN1TnFghU',
    image: 'https://sr-website.shiprocket.in/wp-content/uploads/2024/12/n1.png',
  },
];

const SELLER_VIDEOS: SellerVideo[] = [
  {
    id: 'wltHVOZSIt4',
    title: 'Seller Story 1',
    embedUrl: 'https://www.youtube.com/embed/wltHVOZSIt4?si=uTxoZYqWagx7rfPE',
  },
  {
    id: 'MI5jZe2S5zE',
    title: 'Seller Story 2',
    embedUrl: 'https://www.youtube.com/embed/MI5jZe2S5zE?si=8dfbCKeAQFpB6tWD',
  },
  {
    id: 'BBh42B85VVc',
    title: 'Seller Story 3',
    embedUrl: 'https://www.youtube.com/embed/BBh42B85VVc?si=yerNOuX-2UsPVuFM',
  },
  {
    id: 'ZUv57NlBJ2E',
    title: 'Seller Story 4',
    embedUrl: 'https://www.youtube.com/embed/ZUv57NlBJ2E?si=fkHvEMWKCnjv_O2h',
  },
  {
    id: 'OSJ2weC8I70',
    title: 'Seller Story 5',
    embedUrl: 'https://www.youtube.com/embed/OSJ2weC8I70?si=IeRiWtEB1LI_T617',
  },
  {
    id: 'c5kjeRX2iSs',
    title: 'Seller Story 6',
    embedUrl: 'https://www.youtube.com/embed/c5kjeRX2iSs?si=uRpn1T6Gh6urK_Ru',
  },
  {
    id: 'Im6Q65fv9QI',
    title: 'Seller Story 7',
    embedUrl: 'https://www.youtube.com/embed/Im6Q65fv9QI?si=QYn-driE59nM9GDm',
  },
  {
    id: 'tQ_cTOCZY78',
    title: 'Seller Story 8',
    embedUrl: 'https://www.youtube.com/embed/tQ_cTOCZY78?si=xZnNOvbSsecAA6G2',
  },
  {
    id: 'XYoGWKEvR_Q',
    title: 'Seller Story 9',
    embedUrl: 'https://www.youtube.com/embed/XYoGWKEvR_Q?si=iY7XCt_zZChHqPcp',
  },
  {
    id: 'QnXqPhsA12g',
    title: 'Seller Story 10',
    embedUrl: 'https://www.youtube.com/embed/QnXqPhsA12g?si=tys2LRbG3RMVNUAt',
  },
];

const LATEST_BLOGS: BlogPost[] = [
  {
    title: 'The Role of Data in eCommerce: How to Use Insights to Drive Growth',
    category: 'Latest Updates & News',
    categoryHref: 'https://www.shiprocket.in/blog/category/latest-updates-and-news/',
    readTime: '4 min read',
    author: 'Ruchika Gupta',
    role: 'Senior Specialist @ Shiprocket',
    avatar: 'https://sr-website.shiprocket.in/wp-content/uploads/2025/05/ruchika-150x150.webp',
    date: 'May 5, 2025',
    image: 'https://sr-website.shiprocket.in/wp-content/uploads/2025/05/Role-of-Data-in-eCommerce-768x432.webp',
    href: 'https://www.shiprocket.in/blog/role-of-data-in-ecommerce/',
  },
  {
    title: 'Future-Proofing eCommerce: Shiprocket’s Vision and Strategic Roadmap',
    category: 'Latest Updates & News',
    categoryHref: 'https://www.shiprocket.in/blog/category/latest-updates-and-news/',
    readTime: '3 min read',
    author: 'Sahil Bajaj',
    role: 'Senior Specialist @ Shiprocket',
    avatar: 'https://sr-website.shiprocket.in/wp-content/uploads/2023/09/saahil-150x150.png',
    date: 'April 29, 2025',
    image:
      'https://sr-website.shiprocket.in/wp-content/uploads/2025/04/Future-Proofing-eCommerce-Shiprockets-Vision-and-Strategic-Roadmap-768x432.webp',
    href: 'https://www.shiprocket.in/blog/future-proofing-ecommerce/',
  },
  {
    title: 'Shiprocket’s Platform: Powering India’s eCommerce Ecosystem',
    category: 'Latest Updates & News',
    categoryHref: 'https://www.shiprocket.in/blog/category/latest-updates-and-news/',
    readTime: '4 min read',
    author: 'Sanjay Negi',
    role: 'Assoc Dir – Marketing @ Shiprocket',
    avatar: 'https://sr-website.shiprocket.in/wp-content/uploads/2023/11/dummy-user-150x150.webp',
    date: 'April 24, 2025',
    image:
      'https://sr-website.shiprocket.in/wp-content/uploads/2025/04/Fueling-Indias-eCommerce-Growth-768x432.png',
    href: 'https://www.shiprocket.in/blog/shiprockets-platform-powering-ecommerce-ecosystem/',
  },
];

const FOOTER_COMPANY_LINKS = [
  {
    label: 'Announcements',
    href: INVESTOR_ROUTES.announcements,
  },
  {
    label: 'Governance',
    href: INVESTOR_ROUTES.disclosure,
  },
  {
    label: 'Sustainability',
    href: INVESTOR_ROUTES.sustainability,
  },
  {
    label: 'IPO Disclosures',
    href: INVESTOR_ROUTES.ipoDisclosure,
  },
  {
    label: 'Contact Us',
    href: INVESTOR_ROUTES.investorContact,
  },
  {
    label: 'Results',
    href: INVESTOR_ROUTES.result,
  },
];

const PurpleArrow: React.FC = () => (
  <img
    src="https://sr-website.shiprocket.in/wp-content/uploads/2024/11/purpelArrow.svg"
    alt=""
    className="ir-arrow-icon"
  />
);

export const InvestorRelationsPage: React.FC = () => {
  const [governanceOpen, setGovernanceOpen] = useState(false);
  const [sellerSlideIndex, setSellerSlideIndex] = useState(0);

  const visibleCount = 3;
  const maxSlideIndex = Math.max(0, SELLER_VIDEOS.length - visibleCount);
  const visibleSellerVideos = SELLER_VIDEOS.slice(
    sellerSlideIndex,
    sellerSlideIndex + visibleCount
  );

  const handlePrevSlides = () => {
    setSellerSlideIndex((prev) => Math.max(0, prev - 1));
  };

  const handleNextSlides = () => {
    setSellerSlideIndex((prev) => Math.min(maxSlideIndex, prev + 1));
  };

  return (
    <div id="page" className="ir-site">
      {/* INVESTOR RELATIONS HEADER */}
      <header className="ir-header" role="navigation">
        <div className="ir-container">
          <div className="ir-header-row">
            <a href="/investors" className="ir-logo">
              <img
                src="https://sr-website.shiprocket.in/wp-content/uploads/2025/01/investor-relations-logo.svg"
                alt="Shiprocket Investor Relations"
              />
            </a>

            <nav className="ir-nav" aria-label="Investor Relations Navigation">
              <ul className="ir-nav-list">
                {IR_NAV_ITEMS.map((item, idx) => {
                  const isLast = idx === IR_NAV_ITEMS.length - 1;
                  const hasDropdown = Boolean(item.children?.length);
                  return (
                    <li
                      key={item.label}
                      className={`ir-nav-item ${hasDropdown ? 'has-dropdown' : ''} ${
                        isLast ? 'is-ipo-link' : ''
                      }`}
                      onMouseEnter={() => hasDropdown && setGovernanceOpen(true)}
                      onMouseLeave={() => hasDropdown && setGovernanceOpen(false)}
                    >
                      {hasDropdown ? (
                        <>
                          <div className="ir-dropdown-trigger-group">
                            <a href={item.href} className="ir-nav-link ir-fluid-nav">
                              {item.label}
                            </a>
                            <button
                              type="button"
                              aria-label={`${item.label} submenu`}
                              aria-expanded={governanceOpen}
                              onClick={() => setGovernanceOpen((prev) => !prev)}
                              className="ir-chevron-btn"
                            >
                              <svg
                                width="12"
                                height="12"
                                viewBox="0 0 12 12"
                                fill="none"
                                className={governanceOpen ? 'is-rotated' : ''}
                              >
                                <path
                                  d="M1.50002 4L6.00002 8L10.5 4"
                                  stroke="currentColor"
                                  strokeWidth="1.5"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                              </svg>
                            </button>
                          </div>

                          {governanceOpen && (
                            <ul className="ir-dropdown-panel">
                              {item.children?.map((child) => (
                                <li key={child.label}>
                                  <a href={child.href} className="ir-fluid-subnav">
                                    {child.label}
                                  </a>
                                </li>
                              ))}
                            </ul>
                          )}
                        </>
                      ) : (
                        <a href={item.href} className="ir-nav-link ir-fluid-nav">
                          {item.label}
                        </a>
                      )}
                    </li>
                  );
                })}
              </ul>
            </nav>
          </div>
        </div>
      </header>

      {/* HERO SECTION */}
      <section
        className="ir-hero-section"
        style={{
          backgroundImage:
            'url(https://sr-website.shiprocket.in/wp-content/uploads/2024/12/gradientBg.png)',
        }}
      >
        <div className="ir-container">
          <div className="ir-hero-grid">
            <div className="ir-hero-text">
              <h1 className="ir-hero-title ir-fluid-h1">Shiprocket Simplifying Commerce</h1>
              <p className="ir-hero-desc ir-fluid-body-lg">
                It is an end to end, new age, merchant-first, and API-led technology platform
                designed to enable e-commerce transactions for India’s MSMEs and Large Retailers.
                Our Shiprocket platform simplifies logistics, checkout, payments, fulfilment, and
                cross-border trade, enabling Merchants to sell online and offline efficiently and
                at scale. Our platform is purpose-built to simplify e-commerce for Merchants who
                sell directly to end consumers through their own websites, apps or social media
                channels
              </p>
            </div>

            <div className="ir-hero-media">
              <div className="ir-video-box">
                <iframe
                  src="https://www.youtube.com/embed/wF-pTcXJrZA?si=lWltCJc95uXUwgu5"
                  title="Shiprocket Simplifying Commerce"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SELLERS OF INDIA / SELLERS OF SHIPROCKET */}
      <section className="ir-section ir-bg-white">
        <div className="ir-container">
          <div className="ir-two-col">
            <div className="ir-col-text">
              <h2 className="ir-display-heading ir-fluid-display">Sellers of India</h2>
              <h2 className="ir-sub-heading ir-fluid-h2">Sellers of Shiprocket</h2>
            </div>
            <div className="ir-col-media">
              <div className="ir-video-box">
                <iframe
                  src="https://www.youtube.com/embed/qBEqm3LCMbY?si=4xcrNT5HHsQnQdAD"
                  title="Sellers of India, Sellers of Shiprocket"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SHIPROCKET PLATFORM DEMYSTIFIED */}
      <section className="ir-section ir-bg-gray">
        <div className="ir-container">
          <div className="ir-two-col">
            <div className="ir-col-media">
              <div className="ir-video-box">
                <iframe
                  src="https://www.youtube.com/embed/D_u4N1cmuIg?si=N_ximlrlWbXxo6iu"
                  title="Shiprocket Platform Demystified"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>
            </div>
            <div className="ir-col-text ir-pl-24">
              <h2 className="ir-display-heading ir-fluid-display">Shiprocket</h2>
              <h2 className="ir-sub-heading ir-fluid-h2">Platform Demystified</h2>
            </div>
          </div>
        </div>
      </section>

      {/* CORPORATE ANNOUNCEMENTS */}
      <section className="ir-section ir-bg-white">
        <div className="ir-container">
          <h2 className="ir-section-title ir-fluid-h2 ir-mb-48">
            Corporate <br />
            Announcements
          </h2>

          <div className="ir-announcements-list">
            {CORPORATE_ANNOUNCEMENTS.map((item) => (
              <article key={item.title} className="ir-announcement-card">
                <div className="ir-announcement-thumb">
                  {item.image && <img src={item.image} alt={item.title} />}
                </div>
                <div className="ir-announcement-body">
                  <h3 className="ir-announcement-title ir-fluid-h4">{item.title}</h3>
                  <p className="ir-announcement-summary ir-fluid-sm">{item.summary}</p>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className="ir-inline-link ir-fluid-sm-bold"
                  >
                    <span>{item.ctaText}</span>
                    <PurpleArrow />
                  </a>
                </div>
              </article>
            ))}
          </div>

          <div className="ir-center-cta">
            <a href={INVESTOR_ROUTES.announcements} className="ir-blue-btn ir-fluid-btn">
              See all announcements
            </a>
          </div>
        </div>
      </section>

      {/* HEAR WHAT OUR CEO HAS TO SAY */}
      <section className="ir-section ir-bg-gray">
        <div className="ir-container">
          <div className="ir-ceo-grid">
            <div className="ir-ceo-image">
              <img
                src="https://sr-website.shiprocket.in/wp-content/uploads/2024/12/CEO.png"
                alt="Saahil Goel, MD & CEO, Shiprocket"
              />
            </div>

            <div className="ir-ceo-content">
              <h2 className="ir-section-title ir-fluid-h2">
                Hear what our <br />
                CEO has to say!
              </h2>
              <p className="ir-ceo-text ir-fluid-body-lg">
                The story of Shiprocket began with a simple yet ambitious vision: to help merchants
                go online and build their own websites. Back in 2012, we launched Kartrocket to
                enable small businesses to create their digital storefronts. As we worked closely
                with these merchants, we realized that the majority of them were operating in a
                mobile-first world—a shift that led us to pivot and focus on solutions designed for
                mobile-first commerce. This journey gave us a front-row seat to the entire
                e-commerce lifecycle in India—from cataloging to payments, conversion, ads, and
                shipping.
              </p>
              <a
                href="https://sr-website-01.shiprocket.in/sr-website/Letter-from-the-CEO-58WYIw.pdf"
                target="_blank"
                rel="noreferrer"
                className="ir-inline-link ir-fluid-sm-bold"
              >
                <span>Read more</span>
                <PurpleArrow />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* VOICES OF OUR SELLERS VIDEO CAROUSEL */}
      <section className="ir-section ir-bg-white ir-pb-24">
        <div className="ir-container">
          <div className="ir-carousel-header">
            <h2 className="ir-section-title ir-fluid-h2">Voices of Our Sellers</h2>
            <div className="ir-slider-controls">
              <button
                type="button"
                onClick={handlePrevSlides}
                disabled={sellerSlideIndex === 0}
                aria-label="Previous seller videos"
                className="ir-arrow-btn"
              >
                ←
              </button>
              <button
                type="button"
                onClick={handleNextSlides}
                disabled={sellerSlideIndex >= maxSlideIndex}
                aria-label="Next seller videos"
                className="ir-arrow-btn"
              >
                →
              </button>
            </div>
          </div>

          <div className="ir-voices-grid">
            {visibleSellerVideos.map((vid) => (
              <div key={vid.id} className="ir-voice-card">
                <iframe
                  src={vid.embedUrl}
                  title={vid.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LATEST FROM OUR BLOGS */}
      <section className="ir-section ir-bg-white">
        <div className="ir-container">
          <h2 className="ir-section-title ir-fluid-h2 ir-mb-40">Latest from our Blogs</h2>

          <div className="ir-blog-grid">
            {LATEST_BLOGS.map((post) => (
              <article key={post.title} className="ir-blog-card">
                <a href={post.href} className="ir-blog-thumb">
                  <img src={post.image} alt={post.title} />
                </a>
                <div className="ir-blog-body">
                  <div className="ir-blog-meta ir-fluid-xs">
                    <a
                      href={post.categoryHref}
                      target="_blank"
                      rel="noreferrer"
                      className="ir-blog-cat"
                    >
                      {post.category}
                    </a>
                    <span>🕒 {post.readTime}</span>
                  </div>

                  <a href={post.href} className="ir-blog-title-link">
                    <h3 className="ir-blog-title ir-fluid-h4">{post.title}</h3>
                  </a>

                  <a href={post.href} className="ir-inline-link ir-fluid-sm-bold">
                    <span>Explore Article</span>
                    <PurpleArrow />
                  </a>

                  <div className="ir-author-row">
                    <div className="ir-author-info">
                      <img src={post.avatar} alt={post.author} className="ir-author-avatar" />
                      <div>
                        <p className="ir-author-name ir-fluid-xs">{post.author}</p>
                        <p className="ir-author-role ir-fluid-xs">{post.role}</p>
                      </div>
                    </div>
                    <span className="ir-post-date ir-fluid-xs">{post.date}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="ir-center-cta">
            <a
              href="https://www.shiprocket.in/blog/category/latest-updates-and-news/"
              target="_blank"
              rel="noreferrer"
              className="ir-blue-btn ir-fluid-btn"
            >
              View all
            </a>
          </div>
        </div>
      </section>

      {/* INVESTOR RELATIONS FOOTER */}
      <footer className="ir-footer" role="contentinfo">
        <div className="ir-container">
          <div className="ir-footer-grid">
            {/* Column 1: Logo & Socials */}
            <div>
              <img
                src="https://sr-website.shiprocket.in/wp-content/uploads/2024/11/Shiprocket-Logo-White.svg"
                alt="Shiprocket"
                className="ir-footer-logo"
              />
              <ul className="ir-social-list">
                <li>
                  <a href="https://www.facebook.com/shiprocket" target="_blank" rel="noreferrer">
                    <img
                      src="https://sr-website.shiprocket.in/wp-content/uploads/2023/07/icon1.svg"
                      alt="Facebook"
                    />
                  </a>
                </li>
                <li>
                  <a href="https://twitter.com/shiprocketindia" target="_blank" rel="noreferrer">
                    <img
                      src="https://sr-website.shiprocket.in/wp-content/uploads/2023/09/twitter-x-logo-black-round-20851.svg"
                      alt="X"
                    />
                  </a>
                </li>
                <li>
                  <a href="https://www.instagram.com/shiprocket.in" target="_blank" rel="noreferrer">
                    <img
                      src="https://sr-website.shiprocket.in/wp-content/uploads/2023/07/icon3.svg"
                      alt="Instagram"
                    />
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.youtube.com/c/Shiprocketdotin"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <img
                      src="https://sr-website.shiprocket.in/wp-content/uploads/2023/07/icon4.svg"
                      alt="YouTube"
                    />
                  </a>
                </li>
                <li>
                  <a
                    href="https://in.linkedin.com/company/shiprocket"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <img
                      src="https://sr-website.shiprocket.in/wp-content/uploads/2023/07/icon5.svg"
                      alt="LinkedIn"
                    />
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 2: Reach Us At */}
            <div>
              <h3 className="ir-footer-heading ir-fluid-footer-head">reach us at</h3>
              <div className="ir-contact-row">
                <img
                  src="https://sr-website.shiprocket.in/wp-content/uploads/2022/09/email.png"
                  alt=""
                />
                <a href="mailto:Investors@shiprocket.com" className="ir-fluid-footer-link">
                  Investors@shiprocket.com
                </a>
              </div>
              <div className="ir-contact-row">
                <img
                  src="https://sr-website.shiprocket.in/wp-content/uploads/2022/09/email2.png"
                  alt=""
                />
                <a href="mailto:sales@shiprocket.com" className="ir-fluid-footer-link">
                  sales@shiprocket.com
                </a>
              </div>
              <div className="ir-contact-row">
                <img
                  src="https://sr-website.shiprocket.in/wp-content/uploads/2022/09/location.png"
                  alt=""
                />
                <p className="ir-fluid-footer-link">
                  <strong>Registered Office Address:</strong> Plot No. B, Khasra No. 360, M.G. Road,
                  Sultanpur, Gadaipur, Mehrauli, South Delhi 110030
                </p>
              </div>
              <div className="ir-contact-row">
                <img
                  src="https://sr-website.shiprocket.in/wp-content/uploads/2022/09/location.png"
                  alt=""
                />
                <p className="ir-fluid-footer-link">
                  <strong>Corporate Office Address:</strong> Shiprocket 416, Udyog Vihar III, Sector
                  20, Gurugram, Haryana 122008
                </p>
              </div>
            </div>

            {/* Column 3: Download App */}
            <div>
              <h3 className="ir-footer-heading ir-fluid-footer-head">Download App</h3>
              <div className="ir-app-badges">
                <a
                  href="https://play.google.com/store/apps/details?id=com.shiprocket.shiprocket"
                  target="_blank"
                  rel="noreferrer"
                >
                  <img
                    src="https://shiprocket.in/wp-content/uploads/2024/11/android.png"
                    alt="Google Play"
                  />
                </a>
                <a
                  href="https://apps.apple.com/in/app/shiprocket/id1444055257?ls=1&mt=8"
                  target="_blank"
                  rel="noreferrer"
                >
                  <img
                    src="https://shiprocket.in/wp-content/uploads/2024/11/IOS.png"
                    alt="App Store"
                  />
                </a>
              </div>
            </div>

            {/* Column 4: Company */}
            <div>
              <h3 className="ir-footer-heading ir-fluid-footer-head">Company</h3>
              <ul className="ir-footer-links">
                {FOOTER_COMPANY_LINKS.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className="ir-fluid-footer-link">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="ir-copyright-row">
            <p className="ir-fluid-xs">© 2025 Shiprocket. All rights reserved.</p>
            <div className="ir-legal-links">
              <a
                href="https://www.shiprocket.in/terms-conditions/"
                className="ir-fluid-xs"
              >
                Terms &amp; Conditions
              </a>
              <a
                href="/shiprocketx/terms/"
                className="ir-fluid-xs"
              >
                Privacy Policy
              </a>
              <a
                href="https://www.shiprocket.in/policy-compliance/"
                className="ir-fluid-xs"
              >
                Compliance
              </a>
              <a
                href="https://www.shiprocket.in/refund-cancellation-policy/"
                className="ir-fluid-xs"
              >
                Refund &amp; Cancellation Policy
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default InvestorRelationsPage;