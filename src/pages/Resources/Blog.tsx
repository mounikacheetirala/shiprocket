import SiteFooter from "../../components/Layout/SiteFooter";
import SiteHeader from "../../components/Layout/SiteHeader";
import React, { useState } from "react";
import "./Blog.css";

interface BlogCategoryOption {
  slug: string;
  name: string;
  count: number;
  url: string;
}

interface BlogPostItem {
  title: string;
  excerpt?: string;
  categoryName: string;
  categoryUrl: string;
  readTime: string;
  date: string;
  author: string;
  role: string;
  avatar: string;
  image: string;
  url: string;
  authorUrl: string;
}

const CATEGORIES: BlogCategoryOption[] = [
  { slug: "all", name: "All articles", count: 2289, url: "/resources/blog" },
  { slug: "amazon", name: "Amazon", count: 36, url: "https://www.shiprocket.in/blog/category/amazon/" },
  { slug: "business", name: "Business", count: 109, url: "https://www.shiprocket.in/blog/category/business/" },
  { slug: "courier-partners", name: "Courier Partners", count: 38, url: "https://www.shiprocket.in/blog/category/courier-partners/" },
  { slug: "ecommerce", name: "eCommerce", count: 539, url: "https://www.shiprocket.in/blog/category/ecommerce/" },
  { slug: "ecommerce-marketing", name: "eCommerce Marketing", count: 191, url: "https://www.shiprocket.in/blog/category/ecommerce-marketing/" },
  { slug: "ecommerce-packaging", name: "eCommerce Packaging", count: 26, url: "https://www.shiprocket.in/blog/category/ecommerce-packaging/" },
  { slug: "ecommerce-shipping", name: "eCommerce Shipping", count: 511, url: "https://www.shiprocket.in/blog/category/ecommerce-shipping/" },
  { slug: "ecommerce-trends", name: "eCommerce Trends", count: 20, url: "https://www.shiprocket.in/blog/category/ecommerce-trends/" },
  { slug: "latest-updates-and-news", name: "Latest Updates & News", count: 15, url: "https://www.shiprocket.in/blog/category/latest-updates-and-news/" },
  { slug: "ocean-x", name: "Ocean X", count: 12, url: "https://www.shiprocket.in/blog/category/ocean-x/" },
  { slug: "whats-new-at-shiprocket", name: "Product Updates", count: 91, url: "https://www.shiprocket.in/blog/category/whats-new-at-shiprocket/" },
  { slug: "shiprocket", name: "Shiprocket", count: 111, url: "https://www.shiprocket.in/blog/category/shiprocket/" },
  { slug: "shiprocket-capital", name: "Shiprocket Capital", count: 9, url: "https://www.shiprocket.in/blog/category/shiprocket-capital/" },
  { slug: "cargox", name: "Shiprocket CargoX", count: 146, url: "https://www.shiprocket.in/blog/category/cargox/" },
  { slug: "shiprocket-connect", name: "Shiprocket Connect", count: 6, url: "https://www.shiprocket.in/blog/category/shiprocket-connect/" },
  { slug: "shiprocket-engage", name: "Shiprocket Engage 360", count: 47, url: "https://www.shiprocket.in/blog/category/shiprocket-engage/" },
  { slug: "warehousing", name: "Shiprocket Fulfillment", count: 95, url: "https://www.shiprocket.in/blog/category/warehousing/" },
  { slug: "promise", name: "Shiprocket Promise", count: 5, url: "https://www.shiprocket.in/blog/category/promise/" },
  { slug: "shiprocket-quick", name: "Shiprocket Quick", count: 137, url: "/quick-blog" },
  { slug: "shiprocket-sense", name: "Shiprocket Sense", count: 3, url: "https://www.shiprocket.in/blog/category/shiprocket-sense/" },
  { slug: "shivir", name: "Shiprocket SHIVIR", count: 4, url: "https://www.shiprocket.in/blog/category/shivir/" },
  { slug: "shiprocket-x", name: "Shiprocket X", count: 402, url: "/shiprocketx/blog" },
  { slug: "shopify", name: "Shopify", count: 13, url: "https://www.shiprocket.in/blog/category/shopify/" },
];

const PILL_CATEGORIES: { slug: string; label: string; href: string }[] = [
  { slug: "all", label: "All", href: "/resources/blog" },
  { slug: "amazon", label: "Amazon", href: "https://www.shiprocket.in/blog/category/amazon/" },
  { slug: "business", label: "Business", href: "https://www.shiprocket.in/blog/category/business/" },
  { slug: "ecommerce", label: "eCommerce", href: "https://www.shiprocket.in/blog/category/ecommerce/" },
  { slug: "ecommerce-shipping", label: "eCommerce Shipping", href: "https://www.shiprocket.in/blog/category/ecommerce-shipping/" },
  { slug: "cargox", label: "Shiprocket CargoX", href: "https://www.shiprocket.in/blog/category/cargox/" },
  { slug: "shiprocket-quick", label: "Shiprocket Quick", href: "/quick-blog" },
  { slug: "shiprocket-x", label: "Shiprocket X", href: "/shiprocketx/blog" },
];

const HERO_HIGHLIGHT_POST: BlogPostItem = {
  title: "What is a Channel Strategy? A Complete Beginner’s Guide",
  excerpt:
    "If you run an eCommerce business from a growing city or town, you already know the challenges. Orders can come...",
  categoryName: "Shiprocket",
  categoryUrl: "https://www.shiprocket.in/blog/category/shiprocket/",
  readTime: "8 min read",
  date: "December 9, 2026",
  author: "Abhijeet",
  role: "Shiprocket",
  avatar: "",
  image:
    "https://sr-website.shiprocket.in/wp-content/uploads/2026/12/What-is-a-Channel-Strategy-1-1024x536.webp",
  url: "https://www.shiprocket.in/blog/what-is-a-channel-strategy-a-complete-beginners-guide/",
  authorUrl: "https://www.shiprocket.in/blog/author/abhijeet/",
};

const SIDEBAR_RECENT_POSTS: BlogPostItem[] = [
  {
    title: "DTG Printing Explained: Process, Benefits and Common Uses",
    categoryName: "Shiprocket",
    categoryUrl: "https://www.shiprocket.in/blog/category/shiprocket/",
    readTime: "8 min read",
    date: "December 9, 2026",
    author: "Sahil Bajaj",
    role: "Senior Specialist @ Shiprocket",
    avatar:
      "https://sr-website.shiprocket.in/wp-content/uploads/2023/09/saahil-150x150.png",
    image: "",
    url: "https://www.shiprocket.in/blog/dtg-printing-explained-process-benefits-and-common-uses/",
    authorUrl: "https://www.shiprocket.in/blog/author/sahil-bajaj/",
  },
  {
    title:
      "Automated Loyalty Programme: Proven Strategies to Retain Customers and Grow Sales",
    categoryName: "Shiprocket Quick",
    categoryUrl: "https://www.shiprocket.in/blog/category/shiprocket-quick/",
    readTime: "9 min read",
    date: "December 9, 2026",
    author: "Sanjay Kumar Negi",
    role: "Assoc Dir @ Shiprocket",
    avatar:
      "https://sr-website.shiprocket.in/wp-content/uploads/2022/12/Sanjay-Negi.jpeg",
    image: "",
    url: "https://www.shiprocket.in/blog/automated-loyalty-programme/",
    authorUrl: "https://www.shiprocket.in/blog/author/sanjay-negi/",
  },
  {
    title:
      "Best WooCommerce Checkout Plugins to Boost Conversions and Reduce COD Returns in 2026",
    categoryName: "Shiprocket",
    categoryUrl: "https://www.shiprocket.in/blog/category/shiprocket/",
    readTime: "23 min read",
    date: "December 8, 2026",
    author: "Ranjeet Sharma",
    role: "Senior Specialist @ Shiprocket",
    avatar:
      "https://sr-website.shiprocket.in/wp-content/uploads/2024/12/ranjeet-150x150.webp",
    image: "",
    url: "https://www.shiprocket.in/blog/best-woocommerce-checkout-plugins/",
    authorUrl: "https://www.shiprocket.in/blog/author/ranjeet/",
  },
];

const TOP_BLOG_LARGE: BlogPostItem = {
  title: "15 Most Selling Products on Amazon in 2026",
  excerpt:
    "The eCommerce giant, Amazon, is one of the most popular online marketplaces in India. According to Similarweb, Amazon’s India website...",
  categoryName: "Amazon",
  categoryUrl: "https://www.shiprocket.in/blog/category/amazon/",
  readTime: "13 min read",
  date: "December 4, 2025",
  author: "Sahil Bajaj",
  role: "Senior Specialist @ Shiprocket",
  avatar:
    "https://sr-website.shiprocket.in/wp-content/uploads/2023/09/saahil-150x150.png",
  image:
    "https://sr-website.shiprocket.in/wp-content/uploads/2023/04/image-39-1024x576.png",
  url: "https://www.shiprocket.in/blog/most-selling-products-on-amazon/",
  authorUrl: "https://www.shiprocket.in/blog/author/sahil-bajaj/",
};

const TOP_BLOG_SMALLS: BlogPostItem[] = [
  {
    title: "Top 10 Products Exported From India",
    categoryName: "Shiprocket X",
    categoryUrl: "https://www.shiprocket.in/blog/category/shiprocket-x/",
    readTime: "6 min read",
    date: "August 28, 2025",
    author: "Sumana Sarmah",
    role: "Specialist - Marketing @ Shiprocket",
    avatar:
      "https://sr-website.shiprocket.in/wp-content/uploads/2022/12/sumana-150x150.jpeg",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2022/07/20th-July-SRX-Blog-2-768x432.jpg",
    url: "https://www.shiprocket.in/blog/top-10-products-export-from-india/",
    authorUrl: "https://www.shiprocket.in/blog/author/sumana-sarmah/",
  },
  {
    title: "Air Freight Charges: India to Global Rates & Cost Guide",
    categoryName: "Shiprocket CargoX",
    categoryUrl: "https://www.shiprocket.in/blog/category/cargox/",
    readTime: "7 min read",
    date: "April 15, 2024",
    author: "Sahil Bajaj",
    role: "Senior Specialist @ Shiprocket",
    avatar:
      "https://sr-website.shiprocket.in/wp-content/uploads/2023/09/saahil-150x150.png",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2024/04/International-Air-Cargo-Rates-from-India-768x432.webp",
    url: "https://www.shiprocket.in/blog/air-freight-charges-india-guide/",
    authorUrl: "https://www.shiprocket.in/blog/author/sahil-bajaj/",
  },
  {
    title: "20 Most Demanded Online Products in India [2026]",
    categoryName: "eCommerce Shipping",
    categoryUrl: "https://www.shiprocket.in/blog/category/ecommerce-shipping/",
    readTime: "9 min read",
    date: "September 30, 2022",
    author: "Sahil Bajaj",
    role: "Senior Specialist @ Shiprocket",
    avatar:
      "https://sr-website.shiprocket.in/wp-content/uploads/2023/09/saahil-150x150.png",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2017/08/2-4-1-768x432.jpg",
    url: "https://www.shiprocket.in/blog/most-demanded-products-india-online/",
    authorUrl: "https://www.shiprocket.in/blog/author/sahil-bajaj/",
  },
];

const FEED_POSTS: BlogPostItem[] = [
  {
    title: "What is a Channel Strategy? A Complete Beginner’s Guide",
    categoryName: "Shiprocket",
    categoryUrl: "https://www.shiprocket.in/blog/category/shiprocket/",
    readTime: "8 min read",
    date: "December 9, 2026",
    author: "Abhijeet",
    role: "Shiprocket",
    avatar: "",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2026/12/What-is-a-Channel-Strategy-1-768x402.webp",
    url: "https://www.shiprocket.in/blog/what-is-a-channel-strategy-a-complete-beginners-guide/",
    authorUrl: "https://www.shiprocket.in/blog/author/abhijeet/",
  },
  {
    title: "DTG Printing Explained: Process, Benefits and Common Uses",
    categoryName: "Shiprocket",
    categoryUrl: "https://www.shiprocket.in/blog/category/shiprocket/",
    readTime: "8 min read",
    date: "December 9, 2026",
    author: "Sahil Bajaj",
    role: "Senior Specialist @ Shiprocket",
    avatar:
      "https://sr-website.shiprocket.in/wp-content/uploads/2023/09/saahil-150x150.png",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2026/12/DTG-Printing-Explained-768x402.webp",
    url: "https://www.shiprocket.in/blog/dtg-printing-explained-process-benefits-and-common-uses/",
    authorUrl: "https://www.shiprocket.in/blog/author/sahil-bajaj/",
  },
  {
    title:
      "Automated Loyalty Programme: Proven Strategies to Retain Customers and Grow Sales",
    categoryName: "Shiprocket Quick",
    categoryUrl: "https://www.shiprocket.in/blog/category/shiprocket-quick/",
    readTime: "9 min read",
    date: "December 9, 2026",
    author: "Sanjay Kumar Negi",
    role: "Assoc Dir @ Shiprocket",
    avatar:
      "https://sr-website.shiprocket.in/wp-content/uploads/2022/12/Sanjay-Negi.jpeg",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2026/12/Loyalty-programme-768x402.webp",
    url: "https://www.shiprocket.in/blog/automated-loyalty-programme/",
    authorUrl: "https://www.shiprocket.in/blog/author/sanjay-negi/",
  },
  {
    title:
      "Best WooCommerce Checkout Plugins to Boost Conversions and Reduce COD Returns in 2026",
    categoryName: "Shiprocket",
    categoryUrl: "https://www.shiprocket.in/blog/category/shiprocket/",
    readTime: "23 min read",
    date: "December 8, 2026",
    author: "Ranjeet Sharma",
    role: "Senior Specialist @ Shiprocket",
    avatar:
      "https://sr-website.shiprocket.in/wp-content/uploads/2024/12/ranjeet-150x150.webp",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2026/12/WooCommerce-Checkout-Plugins-768x402.webp",
    url: "https://www.shiprocket.in/blog/best-woocommerce-checkout-plugins/",
    authorUrl: "https://www.shiprocket.in/blog/author/ranjeet/",
  },
  {
    title:
      "Attention Marketing in 2026: 5 Proven Strategies to Capture Intent",
    categoryName: "Shiprocket",
    categoryUrl: "https://www.shiprocket.in/blog/category/shiprocket/",
    readTime: "7 min read",
    date: "December 6, 2026",
    author: "Sahil Bajaj",
    role: "Senior Specialist @ Shiprocket",
    avatar:
      "https://sr-website.shiprocket.in/wp-content/uploads/2023/09/saahil-150x150.png",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2026/12/Attention-marketing-768x402.webp",
    url: "https://www.shiprocket.in/blog/attention-marketing/",
    authorUrl: "https://www.shiprocket.in/blog/author/sahil-bajaj/",
  },
  {
    title:
      "Sea Freight Forwarding Companies: Services, Costs & How to Choose the Right Partner",
    categoryName: "Ocean X",
    categoryUrl: "https://www.shiprocket.in/blog/category/ocean-x/",
    readTime: "9 min read",
    date: "December 8, 2026",
    author: "Ranjeet Sharma",
    role: "Senior Specialist @ Shiprocket",
    avatar:
      "https://sr-website.shiprocket.in/wp-content/uploads/2024/12/ranjeet-150x150.webp",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2026/12/Sea-Freight-Forwarding-Companies-768x402.webp",
    url: "https://www.shiprocket.in/blog/sea-freight-forwarding-companies/",
    authorUrl: "https://www.shiprocket.in/blog/author/ranjeet/",
  },
  {
    title:
      "How to Create Personalised Landing Pages: What Every Seller Should Know",
    categoryName: "Shiprocket",
    categoryUrl: "https://www.shiprocket.in/blog/category/shiprocket/",
    readTime: "8 min read",
    date: "December 6, 2026",
    author: "Sahil Bajaj",
    role: "Senior Specialist @ Shiprocket",
    avatar:
      "https://sr-website.shiprocket.in/wp-content/uploads/2023/09/saahil-150x150.png",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2026/12/Landing-pages-768x402.webp",
    url: "https://www.shiprocket.in/blog/create-personalised-landing-pages/",
    authorUrl: "https://www.shiprocket.in/blog/author/sahil-bajaj/",
  },
  {
    title:
      "Product Development vs Product Management: Key Differences Explained",
    categoryName: "Shiprocket",
    categoryUrl: "https://www.shiprocket.in/blog/category/shiprocket/",
    readTime: "8 min read",
    date: "December 6, 2026",
    author: "Sahil Bajaj",
    role: "Senior Specialist @ Shiprocket",
    avatar:
      "https://sr-website.shiprocket.in/wp-content/uploads/2023/09/saahil-150x150.png",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2026/12/Product-development-vs-product-management-768x402.webp",
    url: "https://www.shiprocket.in/blog/product-development-vs-product-management/",
    authorUrl: "https://www.shiprocket.in/blog/author/sahil-bajaj/",
  },
  {
    title:
      "Small Business Marketing Budget 101: Expenditure and Strategies Explained",
    categoryName: "Shiprocket",
    categoryUrl: "https://www.shiprocket.in/blog/category/shiprocket/",
    readTime: "9 min read",
    date: "December 4, 2026",
    author: "Sahil Bajaj",
    role: "Senior Specialist @ Shiprocket",
    avatar:
      "https://sr-website.shiprocket.in/wp-content/uploads/2023/09/saahil-150x150.png",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2026/12/Small-business-marketing-budget-768x402.webp",
    url: "https://www.shiprocket.in/blog/small-business-marketing-budget/",
    authorUrl: "https://www.shiprocket.in/blog/author/sahil-bajaj/",
  },
  {
    title:
      "What Is a Use Case? How to Write One with Examples and Templates",
    categoryName: "Shiprocket",
    categoryUrl: "https://www.shiprocket.in/blog/category/shiprocket/",
    readTime: "10 min read",
    date: "December 4, 2026",
    author: "Sahil Bajaj",
    role: "Senior Specialist @ Shiprocket",
    avatar:
      "https://sr-website.shiprocket.in/wp-content/uploads/2023/09/saahil-150x150.png",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2026/12/Use-case-768x402.webp",
    url: "https://www.shiprocket.in/blog/use-case-examples-and-templates/",
    authorUrl: "https://www.shiprocket.in/blog/author/sahil-bajaj/",
  },
];

const Blog: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [categoryDropdownOpen, setCategoryDropdownOpen] = useState<boolean>(false);
  const [categoryFilterText, setCategoryFilterText] = useState<string>("");
  const [sidebarTrackTab, setSidebarTrackTab] = useState<
    "mobileTab" | "menu1" | "home"
  >("mobileTab");
  const [sidebarPhone, setSidebarPhone] = useState<string>("");
  const [newsletterEmail, setNewsletterEmail] = useState<string>("");
  const [newsletterStatus, setNewsletterStatus] = useState<string>("");

  const filteredDropdownCategories = CATEGORIES.filter((cat) =>
    cat.name.toLowerCase().includes(categoryFilterText.trim().toLowerCase())
  );

  const visibleFeedPosts = FEED_POSTS.filter((post) => {
    const matchesSearch =
      !searchQuery.trim() ||
      post.title.toLowerCase().includes(searchQuery.trim().toLowerCase()) ||
      post.categoryName.toLowerCase().includes(searchQuery.trim().toLowerCase());

    if (selectedCategory === "all") return matchesSearch;

    const selectedObj = CATEGORIES.find((c) => c.slug === selectedCategory);
    const matchesCat = selectedObj
      ? post.categoryName.toLowerCase() === selectedObj.name.toLowerCase()
      : true;

    return matchesSearch && matchesCat;
  });

  const handleNewsletterSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setNewsletterStatus(
      `Subscribed ${newsletterEmail.trim()} to Shiprocket updates.`
    );
    setNewsletterEmail("");
  };

  const activeCategoryLabel =
    selectedCategory === "all"
      ? "Select Category"
      : CATEGORIES.find((c) => c.slug === selectedCategory)?.name ||
        "Select Category";

  return (
    <div id="page" className="srbl-page">
      {/* Top Promo Strip */}
      <div className="srbl-top-strip" role="banner">
        <div className="srbl-inner srbl-top-strip__inner">
          <p className="srbl-top-strip__text">
            <img
              src="https://sr-website.shiprocket.in/wp-content/uploads/2023/11/speaker.png"
              alt="icon"
              className="srbl-speaker-icon"
            />
            Recharge Now for <strong>&nbsp;₹500&nbsp;</strong> &amp; Get
            <strong>&nbsp;₹1000*&nbsp;</strong> In Your Wallet. Use Code:
            <strong>&nbsp;FLAT500&nbsp;</strong> | Limited Period Offer On First
            Recharge
          </p>
          <div className="srbl-top-strip__cta">
            <span className="srbl-tc">*T&amp;C Apply.</span>
            <a
              href="/pages/login"
              target="_blank"
              rel="noopener noreferrer"
              className="srbl-top-strip__link"
            >
              Signup Now
            </a>
          </div>
        </div>
      </div>

      {/* Sticky Main Header */}
      <SiteHeader />

      <main className="srbl-main">
        {/* 1. Blog Banner with Search & Category Selector */}
        <section className="srbl-banner" role="region">
          <div className="srbl-inner srbl-banner__inner">
            <h1 className="srbl-banner__heading">
              Learn everything about <br />
              eCommerce, logistics &amp; beyond
            </h1>
            <p className="srbl-banner__sub">
              Explore expert perspectives, success stories, <br />
              and shipping strategies shaping the future of commerce.
            </p>

            <div className="srbl-search-pill">
              <form
                onSubmit={(e) => e.preventDefault()}
                className="srbl-search-form"
              >
                <input
                  type="text"
                  placeholder="Search for Blogs..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="srbl-search-input"
                  aria-label="Search for Blogs"
                />
              </form>

              <div className="srbl-cat-picker">
                <button
                  type="button"
                  className="srbl-cat-btn"
                  onClick={() => setCategoryDropdownOpen((prev) => !prev)}
                >
                  <span>{activeCategoryLabel}</span>
                  <span>▾</span>
                </button>

                {categoryDropdownOpen && (
                  <div className="srbl-cat-panel">
                    <input
                      type="search"
                      placeholder="Find a category…"
                      value={categoryFilterText}
                      onChange={(e) => setCategoryFilterText(e.target.value)}
                      className="srbl-cat-find"
                    />
                    <div className="srbl-cat-list">
                      {filteredDropdownCategories.map((cat) => (
                        <button
                          key={cat.slug}
                          type="button"
                          className={`srbl-cat-opt ${
                            selectedCategory === cat.slug ? "is-current" : ""
                          }`}
                          onClick={() => {
                            setSelectedCategory(cat.slug);
                            setCategoryDropdownOpen(false);
                          }}
                        >
                          <span>{cat.name}</span>
                          <span className="srbl-cat-count">{cat.count}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* 2. Recent Highlights (Lead Post + 3 Sidebar Recent Posts) */}
        <section className="srbl-highlights" role="region">
          <div className="srbl-inner">
            <h2 className="srbl-sec-title">Recent highlights</h2>

            <div className="srbl-highlights__grid">
              <article className="srbl-lead-card">
                <a
                  href={HERO_HIGHLIGHT_POST.url}
                  className="srbl-lead-card__img"
                >
                  <img
                    src={HERO_HIGHLIGHT_POST.image}
                    alt="What is a Channel Strategy"
                  />
                </a>
                <div className="srbl-lead-card__body">
                  <a
                    href={HERO_HIGHLIGHT_POST.categoryUrl}
                    className="srbl-cat-tag"
                  >
                    {HERO_HIGHLIGHT_POST.categoryName}
                  </a>
                  <h3>
                    <a href={HERO_HIGHLIGHT_POST.url}>
                      {HERO_HIGHLIGHT_POST.title}
                    </a>
                  </h3>
                  <p className="srbl-excerpt">{HERO_HIGHLIGHT_POST.excerpt}</p>
                  <a href={HERO_HIGHLIGHT_POST.url} className="srbl-read-link">
                    Explore Article →
                  </a>
                  <div className="srbl-meta-row">
                    <span>{HERO_HIGHLIGHT_POST.readTime}</span>
                    <span>• {HERO_HIGHLIGHT_POST.date}</span>
                  </div>
                </div>
              </article>

              <div className="srbl-recent-stack">
                {SIDEBAR_RECENT_POSTS.map((post) => (
                  <article key={post.url} className="srbl-side-card">
                    <div className="srbl-side-card__top">
                      <a href={post.categoryUrl} className="srbl-cat-tag">
                        {post.categoryName}
                      </a>
                      <span className="srbl-read-time">{post.readTime}</span>
                    </div>
                    <h3>
                      <a href={post.url}>{post.title}</a>
                    </h3>
                    <a href={post.url} className="srbl-read-link">
                      Explore Article →
                    </a>
                    <div className="srbl-author-strip">
                      {post.avatar && <img src={post.avatar} alt={post.author} />}
                      <div>
                        <p className="srbl-author-name">{post.author}</p>
                        <p className="srbl-author-role">
                          {post.role} • {post.date}
                        </p>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 3. Dive into Our Top Blogs */}
        <section className="srbl-top-blogs" role="region">
          <div className="srbl-inner">
            <h2 className="srbl-sec-title">Dive into Our Top Blogs</h2>
            <p className="srbl-sec-sub">
              Explore our curated selection of top blogs
            </p>

            <div className="srbl-top-blogs__grid">
              <article className="srbl-top-large">
                <a href={TOP_BLOG_LARGE.url} className="srbl-top-large__img">
                  <img
                    src={TOP_BLOG_LARGE.image}
                    alt="most selling products on amazon"
                  />
                </a>
                <div className="srbl-top-large__body">
                  <a href={TOP_BLOG_LARGE.categoryUrl} className="srbl-cat-tag">
                    {TOP_BLOG_LARGE.categoryName}
                  </a>
                  <h3>
                    <a href={TOP_BLOG_LARGE.url}>{TOP_BLOG_LARGE.title}</a>
                  </h3>
                  <p className="srbl-excerpt">{TOP_BLOG_LARGE.excerpt}</p>
                  <a href={TOP_BLOG_LARGE.url} className="srbl-read-link">
                    Explore Article →
                  </a>
                  <div className="srbl-author-strip">
                    {TOP_BLOG_LARGE.avatar && (
                      <img
                        src={TOP_BLOG_LARGE.avatar}
                        alt={TOP_BLOG_LARGE.author}
                      />
                    )}
                    <div>
                      <p className="srbl-author-name">
                        {TOP_BLOG_LARGE.author}
                      </p>
                      <p className="srbl-author-role">
                        {TOP_BLOG_LARGE.readTime} • {TOP_BLOG_LARGE.date}
                      </p>
                    </div>
                  </div>
                </div>
              </article>

              <div className="srbl-top-small-stack">
                {TOP_BLOG_SMALLS.map((sm) => (
                  <article key={sm.url} className="srbl-top-small">
                    <a href={sm.url} className="srbl-top-small__img">
                      <img src={sm.image} alt={sm.title} />
                    </a>
                    <div className="srbl-top-small__body">
                      <a href={sm.categoryUrl} className="srbl-cat-tag">
                        {sm.categoryName}
                      </a>
                      <h4>
                        <a href={sm.url}>{sm.title}</a>
                      </h4>
                      <a href={sm.url} className="srbl-read-link">
                        Explore Article →
                      </a>
                      <div className="srbl-author-strip">
                        {sm.avatar && <img src={sm.avatar} alt={sm.author} />}
                        <div>
                          <p className="srbl-author-name">{sm.author}</p>
                          <p className="srbl-author-role">
                            {sm.readTime} • {sm.date}
                          </p>
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 4. Category Filter Pills */}
        <section className="srbl-pills-sec" role="region">
          <div className="srbl-inner">
            <div className="srbl-pills-row">
              {PILL_CATEGORIES.map((pill) => (
                <button
                  key={pill.slug}
                  type="button"
                  className={`srbl-pill-btn ${
                    selectedCategory === pill.slug ? "is-checked" : ""
                  }`}
                  onClick={() => setSelectedCategory(pill.slug)}
                >
                  {pill.label}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Main Blog Feed (9 Cols) + Sticky Sidebar (3 Cols) */}
        <section className="srbl-feed-sec" role="region">
          <div className="srbl-inner srbl-feed__layout">
            <div className="srbl-feed__main">
              <div className="srbl-feed__grid">
                {visibleFeedPosts.map((post) => (
                  <article key={post.url} className="srbl-feed-card">
                    <a href={post.url} className="srbl-feed-card__img">
                      <img src={post.image} alt={post.title} />
                    </a>
                    <div className="srbl-feed-card__body">
                      <div className="srbl-feed-card__top">
                        <a href={post.categoryUrl} className="srbl-cat-tag">
                          {post.categoryName}
                        </a>
                        <span className="srbl-read-time">{post.readTime}</span>
                      </div>
                      <h3>
                        <a href={post.url}>{post.title}</a>
                      </h3>
                      <a href={post.url} className="srbl-read-link">
                        Explore Article →
                      </a>
                      <div className="srbl-author-strip">
                        {post.avatar && (
                          <img src={post.avatar} alt={post.author} />
                        )}
                        <div>
                          <p className="srbl-author-name">{post.author}</p>
                          <p className="srbl-author-role">
                            {post.role} • {post.date}
                          </p>
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>

              <div className="srbl-pagination">
                <a
                  href="/resources/blog"
                  className="is-active"
                >
                  1
                </a>
                <a href="https://www.shiprocket.in/blog/page/2/">2</a>
                <a href="https://www.shiprocket.in/blog/page/3/">3</a>
                <span>…</span>
                <a href="https://www.shiprocket.in/blog/page/191/">191</a>
                <a href="https://www.shiprocket.in/blog/page/2/">Next Page »</a>
              </div>
            </div>

            {/* Sidebar */}
            <aside className="srbl-sidebar" id="secondary">
              <div className="srbl-side-panel">
                <a
                  href="https://app.shiprocket.in/newlogin?utm_source=SEO&utm_medium=Side_Banner_Lower&utm_campaign=lastmile&utm_content=blog"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <img
                    src="https://sr-website-01.shiprocket.in/sr-website/SR-Website-penel-F93prm.webp"
                    alt="img"
                    className="srbl-side-banner"
                  />
                </a>
              </div>

              <div className="srbl-side-panel">
                <p className="srbl-follow-label">Follow Us</p>
                <div className="srbl-side-socials">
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

              <div className="srbl-side-panel">
                <h3>Grow Your Business with Shiprocket</h3>
                <div className="srbl-side-phone">
                  <span>+91</span>
                  <input
                    type="tel"
                    maxLength={10}
                    placeholder="Phone Number"
                    value={sidebarPhone}
                    onChange={(e) =>
                      setSidebarPhone(e.target.value.replace(/\D/g, ""))
                    }
                  />
                </div>
                <p className="srbl-side-terms">
                  By clicking on Continue, I accept the{" "}
                  <a
                    href="https://www.shiprocket.in/privacy-policy/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Privacy Policy
                  </a>{" "}
                  &amp;{" "}
                  <a
                    href="https://www.shiprocket.in/terms-conditions/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Terms &amp; Conditions
                  </a>
                </p>
                <button
                  type="button"
                  disabled={sidebarPhone.length !== 10}
                  className="srbl-side-continue"
                >
                  Continue
                </button>

                <div className="srbl-side-track">
                  <h4>FOR ORDER TRACKING</h4>
                  <p className="srbl-side-track-sub">
                    Know when your order will arrive
                  </p>
                  <div className="srbl-side-track-tabs">
                    <button
                      type="button"
                      className={
                        sidebarTrackTab === "mobileTab" ? "active" : ""
                      }
                      onClick={() => setSidebarTrackTab("mobileTab")}
                    >
                      Mobile Number
                    </button>
                    <button
                      type="button"
                      className={sidebarTrackTab === "menu1" ? "active" : ""}
                      onClick={() => setSidebarTrackTab("menu1")}
                    >
                      AWB
                    </button>
                    <button
                      type="button"
                      className={sidebarTrackTab === "home" ? "active" : ""}
                      onClick={() => setSidebarTrackTab("home")}
                    >
                      Order Id
                    </button>
                  </div>
                  <a
                    href="https://my.shiprocket.in/t.html?&utm_source=SRTrackOrder&utm_medium=Web&utm_campaign=shipmentTracking"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="srbl-side-track-btn"
                  >
                    Track Now
                  </a>
                </div>
              </div>
            </aside>
          </div>
        </section>

        {/* 6. Newsletter Subscription Section */}
        <section className="srbl-newsletter" role="region">
          <div className="srbl-inner">
            <div className="srbl-newsletter__box">
              <h3>Subscribe to our newsletter</h3>
              <p>
                Be the first to receive exclusive offers and the latest news on
                our products and services directly in your inbox.
              </p>
              <form
                onSubmit={handleNewsletterSubmit}
                className="srbl-newsletter__form"
              >
                <input
                  type="email"
                  required
                  placeholder="Enter your e-mail address"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                />
                <button type="submit">I’m in</button>
              </form>
              {newsletterStatus && (
                <p className="srbl-newsletter__msg">{newsletterStatus}</p>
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

export default Blog;
