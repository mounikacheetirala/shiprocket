import SiteFooter from "../../components/Layout/SiteFooter";
import SiteHeader from "../../components/Layout/SiteHeader";
import React, { useEffect, useState } from "react";
import "./Blog.css";

interface SrxArchivePost {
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

const SRX_POSTS: SrxArchivePost[] = [
  {
    title: "How to Export from Tier 2 and Tier 3 Cities in India",
    category: "Shiprocket X",
    categoryHref: "https://www.shiprocket.in/blog/category/shiprocket-x/",
    readTime: "11 min read",
    date: "November 22, 2026",
    author: "Ranjeet Sharma",
    role: "Senior Specialist @ Shiprocket",
    avatar:
      "https://sr-website.shiprocket.in/wp-content/uploads/2024/12/ranjeet-150x150.webp",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2026/11/international-shipping-from-tier-2-cities-in-india.webp",
    url: "https://www.shiprocket.in/blog/export-from-tier-2-cities/",
    authorUrl: "https://www.shiprocket.in/blog/author/ranjeet/",
  },
  {
    title: "Customer Refused to Pay Customs Duty? What Happens Next",
    category: "Shiprocket X",
    categoryHref: "https://www.shiprocket.in/blog/category/shiprocket-x/",
    readTime: "11 min read",
    date: "November 21, 2026",
    author: "Ranjeet Sharma",
    role: "Senior Specialist @ Shiprocket",
    avatar:
      "https://sr-website.shiprocket.in/wp-content/uploads/2024/12/ranjeet-150x150.webp",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2026/11/What-Happens-When-a-Customer-Refuses-to-Pay-Customs-Duty.webp",
    url: "https://www.shiprocket.in/blog/customer-refused-to-pay-customs-duty/",
    authorUrl: "https://www.shiprocket.in/blog/author/ranjeet/",
  },
  {
    title: "Find International Buyers: How to Validate Export Demand",
    category: "Shiprocket X",
    categoryHref: "https://www.shiprocket.in/blog/category/shiprocket-x/",
    readTime: "15 min read",
    date: "November 20, 2026",
    author: "Ranjeet Sharma",
    role: "Senior Specialist @ Shiprocket",
    avatar:
      "https://sr-website.shiprocket.in/wp-content/uploads/2024/12/ranjeet-150x150.webp",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2026/11/find-international-buyers.webp",
    url: "https://www.shiprocket.in/blog/how-to-find-international-buyers/",
    authorUrl: "https://www.shiprocket.in/blog/author/ranjeet/",
  },
  {
    title: "Express International Shipping from India: A Seller’s Guide",
    category: "Shiprocket X",
    categoryHref: "https://www.shiprocket.in/blog/category/shiprocket-x/",
    readTime: "10 min read",
    date: "November 19, 2026",
    author: "Ranjeet Sharma",
    role: "Senior Specialist @ Shiprocket",
    avatar:
      "https://sr-website.shiprocket.in/wp-content/uploads/2024/12/ranjeet-150x150.webp",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2026/11/express-international-shipping-from-india.webp",
    url: "https://www.shiprocket.in/blog/express-vs-standard-international-shipping-india/",
    authorUrl: "https://www.shiprocket.in/blog/author/ranjeet/",
  },
  {
    title:
      "International Shipping Charges: How to Reduce Cart Abandonment and Win Global Customers",
    category: "Shiprocket X",
    categoryHref: "https://www.shiprocket.in/blog/category/shiprocket-x/",
    readTime: "13 min read",
    date: "November 18, 2026",
    author: "Ranjeet Sharma",
    role: "Senior Specialist @ Shiprocket",
    avatar:
      "https://sr-website.shiprocket.in/wp-content/uploads/2024/12/ranjeet-150x150.webp",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2026/11/International-Shipping-Charges-1.webp",
    url: "https://www.shiprocket.in/blog/international-shipping-charges/",
    authorUrl: "https://www.shiprocket.in/blog/author/ranjeet/",
  },
  {
    title: "How to Ship Small Products Internationally from India Profitably",
    category: "Shiprocket X",
    categoryHref: "https://www.shiprocket.in/blog/category/shiprocket-x/",
    readTime: "10 min read",
    date: "November 14, 2026",
    author: "Ranjeet Sharma",
    role: "Senior Specialist @ Shiprocket",
    avatar:
      "https://sr-website.shiprocket.in/wp-content/uploads/2024/12/ranjeet-150x150.webp",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2026/11/international-shipping-for-small-products.webp",
    url: "https://www.shiprocket.in/blog/ship-small-products-internationally/",
    authorUrl: "https://www.shiprocket.in/blog/author/ranjeet/",
  },
  {
    title: "International Shipment Stuck in Transit? Here’s What Sellers Should Do",
    category: "Shiprocket X",
    categoryHref: "https://www.shiprocket.in/blog/category/shiprocket-x/",
    readTime: "14 min read",
    date: "November 7, 2026",
    author: "Ranjeet Sharma",
    role: "Senior Specialist @ Shiprocket",
    avatar:
      "https://sr-website.shiprocket.in/wp-content/uploads/2024/12/ranjeet-150x150.webp",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2026/11/international-shipment-stuck-in-transit.webp",
    url: "https://www.shiprocket.in/blog/international-shipment-stuck-in-transit/",
    authorUrl: "https://www.shiprocket.in/blog/author/ranjeet/",
  },
  {
    title: "EPR Requirements for Indian Sellers: A Guide to Selling in Europe",
    category: "Shiprocket X",
    categoryHref: "https://www.shiprocket.in/blog/category/shiprocket-x/",
    readTime: "16 min read",
    date: "November 5, 2026",
    author: "Ranjeet Sharma",
    role: "Senior Specialist @ Shiprocket",
    avatar:
      "https://sr-website.shiprocket.in/wp-content/uploads/2024/12/ranjeet-150x150.webp",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2026/11/EPR-Requirements-for-Indian-Sellers.webp",
    url: "https://www.shiprocket.in/blog/epr-requirements-for-indian-exporters/",
    authorUrl: "https://www.shiprocket.in/blog/author/ranjeet/",
  },
  {
    title: "How to Export Handicrafts from India: A Shipping Guide",
    category: "Shiprocket X",
    categoryHref: "https://www.shiprocket.in/blog/category/shiprocket-x/",
    readTime: "13 min read",
    date: "November 4, 2026",
    author: "Ranjeet Sharma",
    role: "Senior Specialist @ Shiprocket",
    avatar:
      "https://sr-website.shiprocket.in/wp-content/uploads/2024/12/ranjeet-150x150.webp",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2026/11/How-to-Export-Handicrafts-from-India.webp",
    url: "https://www.shiprocket.in/blog/export-handicrafts-from-india/",
    authorUrl: "https://www.shiprocket.in/blog/author/ranjeet/",
  },
  {
    title: "CE Certification in India: Process, Requirements and EU Compliance",
    category: "Shiprocket X",
    categoryHref: "https://www.shiprocket.in/blog/category/shiprocket-x/",
    readTime: "14 min read",
    date: "November 3, 2026",
    author: "Ranjeet Sharma",
    role: "Senior Specialist @ Shiprocket",
    avatar:
      "https://sr-website.shiprocket.in/wp-content/uploads/2024/12/ranjeet-150x150.webp",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2026/11/CE-Certification-in-India.webp",
    url: "https://www.shiprocket.in/blog/ce-ce-certification-guide-for-export-to-europe/",
    authorUrl: "https://www.shiprocket.in/blog/author/ranjeet/",
  },
  {
    title: "How to Send Export Samples From India: A Complete Guide",
    category: "Shiprocket X",
    categoryHref: "https://www.shiprocket.in/blog/category/shiprocket-x/",
    readTime: "12 min read",
    date: "October 30, 2026",
    author: "Ranjeet Sharma",
    role: "Senior Specialist @ Shiprocket",
    avatar:
      "https://sr-website.shiprocket.in/wp-content/uploads/2024/12/ranjeet-150x150.webp",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2026/10/sending-export-samples-from-India.webp",
    url: "https://www.shiprocket.in/blog/send-export-samples-from-india/",
    authorUrl: "https://www.shiprocket.in/blog/author/ranjeet/",
  },
  {
    title: "International Shipping Requirements for Electronics: Guide",
    category: "Shiprocket X",
    categoryHref: "https://www.shiprocket.in/blog/category/shiprocket-x/",
    readTime: "12 min read",
    date: "October 29, 2026",
    author: "Ranjeet Sharma",
    role: "Senior Specialist @ Shiprocket",
    avatar:
      "https://sr-website.shiprocket.in/wp-content/uploads/2024/12/ranjeet-150x150.webp",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2026/10/how-to-ship-electronics-globally-1.webp",
    url: "https://www.shiprocket.in/blog/ship-electronics-internationally/",
    authorUrl: "https://www.shiprocket.in/blog/author/ranjeet/",
  },
];

const ShiprocketXArchivesPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [catDropdownOpen, setCatDropdownOpen] = useState<boolean>(false);
  const [catFilter, setCatFilter] = useState<string>("");
  const [newsletterEmail, setNewsletterEmail] = useState<string>("");
  const [newsletterStatus, setNewsletterStatus] = useState<string>("");

  useEffect(() => {
    document.title = "Shiprocket X Archives - Shiprocket";
  }, []);

  const filteredCategories = BLOG_CATEGORIES.filter((c) =>
    c.name.toLowerCase().includes(catFilter.trim().toLowerCase())
  );

  const visiblePosts = SRX_POSTS.filter((p) =>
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

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim() || !newsletterEmail.includes("@")) {
      setNewsletterStatus("Please enter a valid email address.");
      return;
    }
    setNewsletterStatus("Thanks for subscribing to Shiprocket updates!");
    setNewsletterEmail("");
  };

  return (
    <div id="page" className="srxa-page">
      {/* Top Promo Strip */}
      <div className="srxa-top-strip">
        <div className="sra-inner srxa-top-strip__inner">
          <p>
            <img
              src="https://sr-website.shiprocket.in/wp-content/uploads/2023/11/speaker.png"
              alt="icon"
            />
            <span>
              Recharge Now for <strong>₹500</strong> &amp; Get{" "}
              <strong>₹1000*</strong> In Your Wallet. Use Code:{" "}
              <strong>FLAT500</strong> | Limited Period Offer On First Recharge
            </span>
          </p>
          <div className="srxa-top-strip__cta">
            <span>*T&amp;C Apply.</span>
            <a
              href="/pages/login"
              target="_blank"
              rel="noopener noreferrer"
            >
              Signup Now
            </a>
          </div>
        </div>
      </div>

      {/* Sticky Main Header */}
      <SiteHeader signupHref="https://www.shiprocket.in/x/" />

      <main className="srxa-main">
        {/* 1. Archive Banner + Search & Category Filter Pill */}
        <section className="srxa-banner">
          <div className="sra-inner srxa-banner__inner">
            <h1>Shiprocket X</h1>

            <div className="srxa-pill-bar">
              <form className="srxa-search-form" onSubmit={handleSearchSubmit}>
                <input
                  id="searchInput"
                  type="text"
                  placeholder="Search for Blogs..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </form>

              <div className="srxa-cat-picker">
                <button
                  type="button"
                  className="srxa-cat-btn"
                  aria-expanded={catDropdownOpen}
                  onClick={() => setCatDropdownOpen((prev) => !prev)}
                >
                  <span>Shiprocket X</span>
                  <span>▾</span>
                </button>

                {catDropdownOpen && (
                  <div className="srxa-cat-panel" role="listbox">
                    <input
                      type="search"
                      className="srxa-cat-find"
                      placeholder="Find a category…"
                      value={catFilter}
                      onChange={(e) => setCatFilter(e.target.value)}
                    />
                    <div className="srxa-cat-list">
                      {filteredCategories.map((cat) => (
                        <a
                          key={cat.slug}
                          href={cat.href}
                          className={`srxa-cat-opt ${
                            cat.slug === "shiprocket-x" ? "is-current" : ""
                          }`}
                        >
                          <span>{cat.name}</span>
                          <small>{cat.count}</small>
                        </a>
                      ))}
                      {filteredCategories.length === 0 && (
                        <p className="srxa-cat-empty">No category matches</p>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* 2. Breadcrumbs + Main Posts Grid + Sticky Sidebar */}
        <section className="srxa-content">
          <div className="sra-inner">
            <nav className="srxa-breadcrumbs" aria-label="Breadcrumb">
              <a href="/">Home</a>
              <span>/</span>
              <a href="/resources/blog">Blog</a>
              <span>/</span>
              <span>Shiprocket X</span>
            </nav>

            <div className="srxa-layout">
              <div className="srxa-posts-col">
                <div className="srxa-posts-grid">
                  {visiblePosts.map((post) => (
                    <article key={post.url} className="srxa-post-card">
                      <a href={post.url} className="srxa-post-card__img">
                        <img src={post.image} alt={post.title} />
                      </a>

                      <div className="srxa-post-card__body">
                        <div className="srxa-post-meta">
                          <a
                            href={post.categoryHref}
                            className="srxa-post-cat"
                          >
                            {post.category}
                          </a>
                          <span>{post.readTime}</span>
                        </div>

                        <h3>
                          <a href={post.url}>{post.title}</a>
                        </h3>

                        <a href={post.url} className="srxa-post-link">
                          Explore Article →
                        </a>

                        <div className="srxa-post-author">
                          <a href={post.authorUrl}>
                            <img src={post.avatar} alt={post.author} />
                          </a>
                          <div>
                            <p className="srxa-author-name">{post.author}</p>
                            <p className="srxa-author-meta">
                              {post.role} • {post.date}
                            </p>
                          </div>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>

                {/* Pagination */}
                <div className="srxa-pagination" aria-label="Pagination">
                  <ul>
                    <li className="active">
                      <a href="/shiprocketx/blog">
                        1
                      </a>
                    </li>
                    <li>
                      <a href="https://www.shiprocket.in/blog/category/shiprocket-x/page/2/">
                        2
                      </a>
                    </li>
                    <li>
                      <a href="https://www.shiprocket.in/blog/category/shiprocket-x/page/3/">
                        3
                      </a>
                    </li>
                    <li className="dots">…</li>
                    <li>
                      <a href="https://www.shiprocket.in/blog/category/shiprocket-x/page/34/">
                        34
                      </a>
                    </li>
                    <li>
                      <a href="https://www.shiprocket.in/blog/category/shiprocket-x/page/2/">
                        Next Page »
                      </a>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Sticky Sidebar */}
              <aside className="srxa-sidebar" aria-label="Sidebar">
                <div className="srxa-side-banner">
                  <a href="https://www.shiprocket.in/x/?utm_source=SEO&utm_medium=Side_Banner_Lower&utm_campaign=srx&utm_content=blog">
                    <img
                      src="https://www.shiprocket.in/wp-content/uploads/2023/09/srxSidebar.webp"
                      alt="Banner 2"
                    />
                  </a>
                </div>

                <div className="srxa-side-socials">
                  <p>Follow Us</p>
                  <div className="srxa-side-icons">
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

                <div className="srxa-side-banner">
                  <a href="https://www.shiprocket.in/x/?utm_source=SEO&utm_medium=Side_Banner_Upper&utm_campaign=srx&utm_content=blog">
                    <img
                      src="https://www.shiprocket.in/wp-content/uploads/2025/03/srxGraphic.webp"
                      alt="Banner 1"
                    />
                  </a>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* 3. Newsletter Subscription Section */}
        <section className="srxa-newsletter">
          <div className="sra-inner">
            <div className="srxa-newsletter__box">
              <h3>Subscribe to our newsletter</h3>
              <p>
                Be the first to receive exclusive offers and the latest news on
                our products and services directly in your inbox.
              </p>
              <form
                className="srxa-newsletter__form"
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
                <p className="srxa-newsletter__msg" role="status">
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

export default ShiprocketXArchivesPage;
