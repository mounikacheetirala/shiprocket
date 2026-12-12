import SiteFooter from "../components/Layout/SiteFooter";
import SiteHeader from "../components/Layout/SiteHeader";
import React, { useState } from "react";
import "../styles/QuickBlog.css";

interface QuickBlogPost {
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

interface BlogCategoryOption {
  name: string;
  slug: string;
  count: number;
  href: string;
  isAll?: boolean;
}

const BLOG_CATEGORIES: BlogCategoryOption[] = [
  {
    name: "All articles",
    slug: "all",
    count: 2289,
    href: "/resources/blog",
    isAll: true,
  },
  {
    name: "Amazon",
    slug: "amazon",
    count: 36,
    href: "https://www.shiprocket.in/blog/category/amazon/",
  },
  {
    name: "Business",
    slug: "business",
    count: 109,
    href: "https://www.shiprocket.in/blog/category/business/",
  },
  {
    name: "Courier Partners",
    slug: "courier-partners",
    count: 38,
    href: "https://www.shiprocket.in/blog/category/courier-partners/",
  },
  {
    name: "eCommerce",
    slug: "ecommerce",
    count: 539,
    href: "https://www.shiprocket.in/blog/category/ecommerce/",
  },
  {
    name: "eCommerce Marketing",
    slug: "ecommerce-marketing",
    count: 191,
    href: "https://www.shiprocket.in/blog/category/ecommerce-marketing/",
  },
  {
    name: "eCommerce Packaging",
    slug: "ecommerce-packaging",
    count: 26,
    href: "https://www.shiprocket.in/blog/category/ecommerce-packaging/",
  },
  {
    name: "eCommerce Shipping",
    slug: "ecommerce-shipping",
    count: 511,
    href: "https://www.shiprocket.in/blog/category/ecommerce-shipping/",
  },
  {
    name: "eCommerce Trends",
    slug: "ecommerce-trends",
    count: 20,
    href: "https://www.shiprocket.in/blog/category/ecommerce-trends/",
  },
  {
    name: "Latest Updates & News",
    slug: "latest-updates-and-news",
    count: 15,
    href: "https://www.shiprocket.in/blog/category/latest-updates-and-news/",
  },
  {
    name: "Ocean X",
    slug: "ocean-x",
    count: 12,
    href: "https://www.shiprocket.in/blog/category/ocean-x/",
  },
  {
    name: "Product Updates",
    slug: "whats-new-at-shiprocket",
    count: 91,
    href: "https://www.shiprocket.in/blog/category/whats-new-at-shiprocket/",
  },
  {
    name: "Shiprocket",
    slug: "shiprocket",
    count: 111,
    href: "https://www.shiprocket.in/blog/category/shiprocket/",
  },
  {
    name: "Shiprocket Capital",
    slug: "shiprocket-capital",
    count: 9,
    href: "https://www.shiprocket.in/blog/category/shiprocket-capital/",
  },
  {
    name: "Shiprocket CargoX",
    slug: "cargox",
    count: 146,
    href: "https://www.shiprocket.in/blog/category/cargox/",
  },
  {
    name: "Shiprocket Connect",
    slug: "shiprocket-connect",
    count: 6,
    href: "https://www.shiprocket.in/blog/category/shiprocket-connect/",
  },
  {
    name: "Shiprocket Engage 360",
    slug: "shiprocket-engage",
    count: 47,
    href: "https://www.shiprocket.in/blog/category/shiprocket-engage/",
  },
  {
    name: "Shiprocket Fulfillment",
    slug: "warehousing",
    count: 95,
    href: "https://www.shiprocket.in/blog/category/warehousing/",
  },
  {
    name: "Shiprocket Promise",
    slug: "promise",
    count: 5,
    href: "https://www.shiprocket.in/blog/category/promise/",
  },
  {
    name: "Shiprocket Quick",
    slug: "shiprocket-quick",
    count: 137,
    href: "/quick-blog",
  },
  {
    name: "Shiprocket Sense",
    slug: "shiprocket-sense",
    count: 3,
    href: "https://www.shiprocket.in/blog/category/shiprocket-sense/",
  },
  {
    name: "Shiprocket SHIVIR",
    slug: "shivir",
    count: 4,
    href: "https://www.shiprocket.in/blog/category/shivir/",
  },
  {
    name: "Shiprocket X",
    slug: "shiprocket-x",
    count: 402,
    href: "/shiprocketx/blog",
  },
  {
    name: "Shopify",
    slug: "shopify",
    count: 13,
    href: "https://www.shiprocket.in/blog/category/shopify/",
  },
];

const QUICK_POSTS: QuickBlogPost[] = [
  {
    title:
      "Automated Loyalty Programme: Proven Strategies to Retain Customers and Grow Sales",
    category: "Shiprocket Quick",
    categoryHref: "https://www.shiprocket.in/blog/category/shiprocket-quick/",
    readTime: "9 min read",
    date: "December 9, 2026",
    author: "Sanjay Kumar Negi",
    role: "Assoc Dir @ Shiprocket",
    avatar:
      "https://sr-website.shiprocket.in/wp-content/uploads/2022/12/Sanjay-Negi.jpeg",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2026/12/Loyalty-programme.webp",
    url: "https://www.shiprocket.in/blog/automated-loyalty-programme/",
    authorUrl: "https://www.shiprocket.in/blog/author/sanjay-negi/",
  },
  {
    title: "How to Choose a Business Location That Attracts the Right Customers",
    category: "Shiprocket Quick",
    categoryHref: "https://www.shiprocket.in/blog/category/shiprocket-quick/",
    readTime: "7 min read",
    date: "November 29, 2026",
    author: "Sahil Bajaj",
    role: "Senior Specialist @ Shiprocket",
    avatar:
      "https://sr-website.shiprocket.in/wp-content/uploads/2023/09/saahil-150x150.png",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2026/11/Choosing-the-Perfect-Business-Location.webp",
    url: "https://www.shiprocket.in/blog/choose-business-location/",
    authorUrl: "https://www.shiprocket.in/blog/author/sahil-bajaj/",
  },
  {
    title: "Franchise Business in India: A Complete Guide for Entrepreneurs",
    category: "Shiprocket Quick",
    categoryHref: "https://www.shiprocket.in/blog/category/shiprocket-quick/",
    readTime: "9 min read",
    date: "November 23, 2026",
    author: "Sanjay Kumar Negi",
    role: "Assoc Dir @ Shiprocket",
    avatar:
      "https://sr-website.shiprocket.in/wp-content/uploads/2022/12/Sanjay-Negi.jpeg",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2026/11/Franchising.webp",
    url: "https://www.shiprocket.in/blog/franchise-business-in-india/",
    authorUrl: "https://www.shiprocket.in/blog/author/sanjay-negi/",
  },
  {
    title: "Step-by-Step Guide to Starting Organic Farming in India",
    category: "Shiprocket Quick",
    categoryHref: "https://www.shiprocket.in/blog/category/shiprocket-quick/",
    readTime: "6 min read",
    date: "November 13, 2026",
    author: "Sanjay Kumar Negi",
    role: "Assoc Dir @ Shiprocket",
    avatar:
      "https://sr-website.shiprocket.in/wp-content/uploads/2022/12/Sanjay-Negi.jpeg",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2026/11/Organic-Farming.webp",
    url: "https://www.shiprocket.in/blog/step-by-step-guide-to-starting-organic-farming-in-india/",
    authorUrl: "https://www.shiprocket.in/blog/author/sanjay-negi/",
  },
  {
    title:
      "The Gig Economy in Logistics: Trends, Challenges and How it’s Reshaping the Industry",
    category: "Shiprocket Quick",
    categoryHref: "https://www.shiprocket.in/blog/category/shiprocket-quick/",
    readTime: "9 min read",
    date: "November 2, 2026",
    author: "Sahil Bajaj",
    role: "Senior Specialist @ Shiprocket",
    avatar:
      "https://sr-website.shiprocket.in/wp-content/uploads/2023/09/saahil-150x150.png",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2026/11/Gig-Economy.webp",
    url: "https://www.shiprocket.in/blog/the-gig-economy-in-logistics-trends-challenges-and-how-its-reshaping-the-industry/",
    authorUrl: "https://www.shiprocket.in/blog/author/sahil-bajaj/",
  },
  {
    title: "How to Start a Tiffin Service Business from Home",
    category: "Shiprocket Quick",
    categoryHref: "https://www.shiprocket.in/blog/category/shiprocket-quick/",
    readTime: "7 min read",
    date: "November 2, 2026",
    author: "Ruchika Gupta",
    role: "Senior Specialist @ Shiprocket",
    avatar:
      "https://sr-website.shiprocket.in/wp-content/uploads/2025/05/ruchika-150x150.webp",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2026/11/Tiffin-Service.webp",
    url: "https://www.shiprocket.in/blog/how-to-start-a-tiffin-service-business-from-home/",
    authorUrl: "https://www.shiprocket.in/blog/author/ruchika-gupta/",
  },
  {
    title:
      "Understanding On-Demand Delivery: The Complete Guide to Services, Apps & Logistics",
    category: "Shiprocket Quick",
    categoryHref: "https://www.shiprocket.in/blog/category/shiprocket-quick/",
    readTime: "7 min read",
    date: "October 29, 2026",
    author: "Ranjeet Sharma",
    role: "Senior Specialist @ Shiprocket",
    avatar:
      "https://sr-website.shiprocket.in/wp-content/uploads/2024/12/ranjeet-150x150.webp",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2026/10/On-Demand-Delivery.webp",
    url: "https://www.shiprocket.in/blog/understanding-on-demand-delivery-the-complete-guide-to-services-apps-logistics/",
    authorUrl: "https://www.shiprocket.in/blog/author/ranjeet/",
  },
  {
    title:
      "Top 17 Delivery Driver Essentials: Gear & Accessories for a Smoother Shift",
    category: "Shiprocket Quick",
    categoryHref: "https://www.shiprocket.in/blog/category/shiprocket-quick/",
    readTime: "7 min read",
    date: "October 29, 2026",
    author: "Sanjay Kumar Negi",
    role: "Assoc Dir @ Shiprocket",
    avatar:
      "https://sr-website.shiprocket.in/wp-content/uploads/2022/12/Sanjay-Negi.jpeg",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2026/10/Delivery-Driver-Essentials.webp",
    url: "https://www.shiprocket.in/blog/top-17-delivery-driver-essentials-gear-accessories-for-a-smoother-shift/",
    authorUrl: "https://www.shiprocket.in/blog/author/sanjay-negi/",
  },
  {
    title:
      "Wholesale Markets in Delhi: A Complete Guide for Bulk Buyers & Sellers",
    category: "Shiprocket Quick",
    categoryHref: "https://www.shiprocket.in/blog/category/shiprocket-quick/",
    readTime: "8 min read",
    date: "October 29, 2026",
    author: "Ruchika Gupta",
    role: "Senior Specialist @ Shiprocket",
    avatar:
      "https://sr-website.shiprocket.in/wp-content/uploads/2025/05/ruchika-150x150.webp",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2026/10/Delhi-Wholesale-101.webp",
    url: "https://www.shiprocket.in/blog/wholesale-markets-in-delhi-a-complete-guide-for-bulk-buyers-sellers/",
    authorUrl: "https://www.shiprocket.in/blog/author/ruchika-gupta/",
  },
  {
    title:
      "Toy Wholesale Market in Delhi: Best Places to Buy Toys in Bulk",
    category: "Shiprocket Quick",
    categoryHref: "https://www.shiprocket.in/blog/category/shiprocket-quick/",
    readTime: "10 min read",
    date: "October 29, 2026",
    author: "Sahil Bajaj",
    role: "Senior Specialist @ Shiprocket",
    avatar:
      "https://sr-website.shiprocket.in/wp-content/uploads/2023/09/saahil-150x150.png",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2026/10/Delhi-Toy-market.webp",
    url: "https://www.shiprocket.in/blog/toy-wholesale-market-in-delhi-best-places-to-buy-toys-in-bulk/",
    authorUrl: "https://www.shiprocket.in/blog/author/sahil-bajaj/",
  },
  {
    title:
      "Maximise Your Restaurant’s Reach: Fast Food Delivery Apps for Delhi-NCR Businesses",
    category: "Shiprocket Quick",
    categoryHref: "https://www.shiprocket.in/blog/category/shiprocket-quick/",
    readTime: "7 min read",
    date: "October 26, 2026",
    author: "Ranjeet Sharma",
    role: "Senior Specialist @ Shiprocket",
    avatar:
      "https://sr-website.shiprocket.in/wp-content/uploads/2024/12/ranjeet-150x150.webp",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2026/10/Fast-Food-Delivery-Apps.webp",
    url: "https://www.shiprocket.in/blog/maximise-your-restaurants-reach-fast-food-delivery-apps-for-delhi-ncr-businesses/",
    authorUrl: "https://www.shiprocket.in/blog/author/ranjeet/",
  },
  {
    title:
      "Dark Patterns in Quick Commerce: Hidden Tactics That Manipulate Online Shoppers",
    category: "Shiprocket Quick",
    categoryHref: "https://www.shiprocket.in/blog/category/shiprocket-quick/",
    readTime: "9 min read",
    date: "October 23, 2026",
    author: "Sahil Bajaj",
    role: "Senior Specialist @ Shiprocket",
    avatar:
      "https://sr-website.shiprocket.in/wp-content/uploads/2023/09/saahil-150x150.png",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2026/10/Quick-Commerce-Dark-Patterns.webp",
    url: "https://www.shiprocket.in/blog/dark-patterns-in-quick-commerce-hidden-tactics-that-manipulate-online-shoppers/",
    authorUrl: "https://www.shiprocket.in/blog/author/sahil-bajaj/",
  },
];

const QuickBlog: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [catDropdownOpen, setCatDropdownOpen] = useState<boolean>(false);
  const [catFilter, setCatFilter] = useState<string>("");
  const [phoneInput, setPhoneInput] = useState<string>("");
  const [phoneError, setPhoneError] = useState<string>("");
  const [newsletterEmail, setNewsletterEmail] = useState<string>("");
  const [newsletterStatus, setNewsletterStatus] = useState<string>("");

  const filteredCategories = BLOG_CATEGORIES.filter((c) =>
    c.name.toLowerCase().includes(catFilter.trim().toLowerCase())
  );

  const visiblePosts = QUICK_POSTS.filter((p) =>
    !searchTerm.trim()
      ? true
      : p.title.toLowerCase().includes(searchTerm.trim().toLowerCase()) ||
        p.author.toLowerCase().includes(searchTerm.trim().toLowerCase())
  );

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchTerm.trim()) return;
    window.open(
      `https://www.shiprocket.in/?s=${encodeURIComponent(searchTerm.trim())}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const handlePhoneSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[6-9]\d{9}$/.test(phoneInput)) {
      setPhoneError("Please enter a valid 10-digit mobile number.");
      return;
    }
    setPhoneError("");
    window.open(
      `https://app.shiprocket.in/newlogin?mobile=${encodeURIComponent(phoneInput)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim() || !newsletterEmail.includes("@")) {
      setNewsletterStatus("Please enter a valid email address.");
      return;
    }
    setNewsletterStatus(
      "Thanks for subscribing to Shiprocket updates!"
    );
    setNewsletterEmail("");
  };

  return (
    <div id="page" className="srq-page">
      {/* Sticky Main Header */}
      <SiteHeader />

      <main className="srq-main">
        {/* 1. Archive Banner + Search & Category Filter Pill */}
        <section className="srq-banner">
          <div className="sra-inner srq-banner__inner">
            <h1>Shiprocket Quick</h1>

            <div className="srq-pill-bar">
              <form className="srq-search-form" onSubmit={handleSearchSubmit}>
                <input
                  id="searchInput"
                  type="text"
                  placeholder="Search for Blogs..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </form>

              <div className="srq-cat-picker">
                <button
                  type="button"
                  className="srq-cat-btn"
                  aria-expanded={catDropdownOpen}
                  onClick={() => setCatDropdownOpen((prev) => !prev)}
                >
                  <span>Shiprocket Quick</span>
                  <span>▾</span>
                </button>

                {catDropdownOpen && (
                  <div className="srq-cat-panel" role="listbox">
                    <input
                      type="search"
                      className="srq-cat-find"
                      placeholder="Find a category…"
                      value={catFilter}
                      onChange={(e) => setCatFilter(e.target.value)}
                    />
                    <div className="srq-cat-list">
                      {filteredCategories.map((cat) => (
                        <a
                          key={cat.slug}
                          href={cat.href}
                          className={`srq-cat-opt ${
                            cat.slug === "shiprocket-quick" ? "is-current" : ""
                          }`}
                        >
                          <span>{cat.name}</span>
                          <small>{cat.count}</small>
                        </a>
                      ))}
                      {filteredCategories.length === 0 && (
                        <p className="srq-cat-empty">No category matches</p>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* 2. Breadcrumbs + Main Posts Grid + Sticky Sidebar */}
        <section className="srq-content">
          <div className="sra-inner">
            <nav className="srq-breadcrumbs" aria-label="Breadcrumb">
              <a href="/">Home</a>
              <span>/</span>
              <a href="/resources/blog">Blog</a>
              <span>/</span>
              <span>Shiprocket Quick</span>
            </nav>

            <div className="srq-layout">
              <div className="srq-posts-col">
                <div className="srq-posts-grid">
                  {visiblePosts.map((post) => (
                    <article key={post.url} className="srq-post-card">
                      <a href={post.url} className="srq-post-card__img">
                        <img src={post.image} alt={post.title} />
                      </a>

                      <div className="srq-post-card__body">
                        <div className="srq-post-meta">
                          <a
                            href={post.categoryHref}
                            className="srq-post-cat"
                          >
                            {post.category}
                          </a>
                          <span>{post.readTime}</span>
                        </div>

                        <h3>
                          <a href={post.url}>{post.title}</a>
                        </h3>

                        <a href={post.url} className="srq-post-link">
                          Explore Article →
                        </a>

                        <div className="srq-post-author">
                          <a href={post.authorUrl}>
                            <img src={post.avatar} alt={post.author} />
                          </a>
                          <div>
                            <p className="srq-author-name">{post.author}</p>
                            <p className="srq-author-meta">
                              {post.role} • {post.date}
                            </p>
                          </div>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>

                {/* Pagination */}
                <div className="srq-pagination" aria-label="Pagination">
                  <ul>
                    <li className="active">
                      <a href="/quick-blog">
                        1
                      </a>
                    </li>
                    <li>
                      <a href="https://www.shiprocket.in/blog/category/shiprocket-quick/page/2/">
                        2
                      </a>
                    </li>
                    <li>
                      <a href="https://www.shiprocket.in/blog/category/shiprocket-quick/page/3/">
                        3
                      </a>
                    </li>
                    <li className="dots">…</li>
                    <li>
                      <a href="https://www.shiprocket.in/blog/category/shiprocket-quick/page/12/">
                        12
                      </a>
                    </li>
                    <li>
                      <a href="https://www.shiprocket.in/blog/category/shiprocket-quick/page/2/">
                        Next Page »
                      </a>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Sticky Sidebar */}
              <aside className="srq-sidebar" aria-label="Sidebar">
                <div className="srq-side-banner">
                  <a href="https://www.shiprocket.in/quick/?utm_source=SEO&utm_medium=Side_Banner_Lower&utm_campaign=Quick&utm_content=blog">
                    <img
                      src="https://www.shiprocket.in/wp-content/uploads/2026/05/quick-blog-pop-up.webp"
                      alt="Banner 2"
                    />
                  </a>
                </div>

                <div className="srq-side-socials">
                  <p>Follow Us</p>
                  <div className="srq-side-icons">
                    <a
                      href="https://www.facebook.com/shiprocket"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <img
                        src="https://sr-website.shiprocket.in/wp-content/uploads/2023/07/Vector-2.png"
                        alt="img"
                      />
                    </a>
                    <a
                      href="https://twitter.com/shiprocketindia"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <img
                        src="https://sr-website.shiprocket.in/wp-content/uploads/2023/07/Vector-1.png"
                        alt="img"
                      />
                    </a>
                    <a
                      href="https://in.linkedin.com/company/shiprocket"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <img
                        src="https://sr-website.shiprocket.in/wp-content/uploads/2023/07/Group.png"
                        alt="img"
                      />
                    </a>
                    <a
                      href="https://www.instagram.com/shiprocket.in/"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <img
                        src="https://sr-website.shiprocket.in/wp-content/uploads/2023/07/Group-1.png"
                        alt="img"
                      />
                    </a>
                    <a
                      href="https://www.youtube.com/c/Shiprocketdotin"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <img
                        src="https://sr-website.shiprocket.in/wp-content/uploads/2023/07/Vector.png"
                        alt="img"
                      />
                    </a>
                  </div>
                </div>

                <div className="srq-side-signup">
                  <h3>Grow Your Business with Shiprocket</h3>
                  <form onSubmit={handlePhoneSubmit}>
                    <div className="srq-side-phone">
                      <span>+91</span>
                      <input
                        type="tel"
                        inputMode="numeric"
                        maxLength={10}
                        placeholder="Phone Number"
                        value={phoneInput}
                        onChange={(e) =>
                          setPhoneInput(
                            e.target.value.replace(/\D/g, "").slice(0, 10)
                          )
                        }
                      />
                    </div>
                    {phoneError && (
                      <div className="srq-side-err">{phoneError}</div>
                    )}
                    <p className="srq-side-terms">
                      By clicking on Continue, I accept the{" "}
                      <a href="https://www.shiprocket.in/privacy-policy/">
                        Privacy Policy
                      </a>{" "}
                      &amp;{" "}
                      <a href="https://www.shiprocket.in/terms-conditions/">
                        Terms &amp; Conditions
                      </a>
                    </p>
                    <button type="submit" className="srq-side-btn">
                      Continue
                    </button>
                  </form>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* 3. Newsletter Subscription Section */}
        <section className="srq-newsletter">
          <div className="sra-inner">
            <div className="srq-newsletter__box">
              <h3>Subscribe to our newsletter</h3>
              <p>
                Be the first to receive exclusive offers and the latest news on
                our products and services directly in your inbox.
              </p>
              <form
                className="srq-newsletter__form"
                onSubmit={handleNewsletterSubmit}
              >
                <input
                  type="email"
                  placeholder="Enter your e-mail address"
                  required
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                />
                <button type="submit">I’m in</button>
              </form>
              {newsletterStatus && (
                <p className="srq-newsletter__msg" role="status">
                  {newsletterStatus}
                </p>
              )}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <SiteFooter />
    </div>
  );
};

export default QuickBlog;
