import React, { useEffect, useState } from "react";
import "../styles/Rush.css";

interface NavDropdownItem {
  label: string;
  description?: string;
  href: string;
  icon: string;
  external?: boolean;
}

interface RushFeatureHighlight {
  id: string;
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  bgTint: string;
  reverse?: boolean;
}

interface CustomerStoryItem {
  id: string;
  brandName: string;
  logoSrc: string;
  quote: string;
  author: string;
  company: string;
  bannerSrc: string;
  videoUrl: string;
}

interface RushBlogCardItem {
  title: string;
  category: string;
  categoryHref: string;
  url: string;
  imageSrc: string;
  imageAlt: string;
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

const FULFILLMENT_ITEMS: NavDropdownItem[] = [
  {
    label: "Warehousing",
    description: "35+ warehouses, closest-to-buyer storage",
    href: "/",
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
    external: true,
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
    description: "Revenue-based finance upto ₹5 crore",
    href: "/products/capital",
    icon: "💳",
  },
  {
    label: "Fastrr By Shiprocket",
    description: "India's first AI Native Pre-Order Suite",
    href: "/products/fastrr/",
    icon: "🚀",
  },
  {
    label: "Amplify",
    description: "Influencer marketing for everyone",
    href: "https://www.shiprocket.in/amplify/",
    icon: "📣",
  },
  {
    label: "Delivery Boost",
    description: "AI assistant for undelivered orders",
    href: "/products/delivery-boost",
    icon: "🤖",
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
    icon: "📬",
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
    icon: "📈",
  },
];

const VAS_LINKS: { label: string; href: string }[] = [
  { label: "Delivery Boost", href: "/products/delivery-boost" },
  {
    label: "Dark Stores",
    href: "/products/darkstore",
  },
  {
    label: "Delight Tracking",
    href: "/products/delight-tracking",
  },
  { label: "Instant COD", href: "https://www.shiprocket.in/instant-cod/" },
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
  { label: "All Features", href: "/platform/all-features", icon: "✨" },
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
  { label: "Blog", href: "/resources/blog", icon: "📝" },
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
  { label: "FAQ’s", href: "/resources/faq", icon: "❓" },
];

const FULFILLMENT_SUB_NAV: { label: string; href: string; isCurrent?: boolean }[] = [
  { label: "Overview", href: "/products/fulfillment" },
  { label: "Solutions", href: "/pages/Solutions" },
  { label: "Rush", href: "/pages/Rush", isCurrent: true },
  { label: "Pricing", href: "/pricing" },
  { label: "Network", href: "/fulfillment/network" },
  {
    label: "Channel Integrations",
    href: "/pages/Partners/ChannelIntegration",
  },
  { label: "Blog", href: "/pages/Resources/Blog" },
];

const RUSH_HERO_BENEFITS: string[] = [
  "Add fast shipping tags",
  "Show fulfillment timelines transparently",
  "Offer flexible delivery surcharges",
  "Avail money-back guarantee*",
];

const RUSH_HIGHLIGHTS: RushFeatureHighlight[] = [
  {
    id: "reduce-cod-rejects",
    title: "Reduce COD rejects by 10%",
    description:
      "Improve delivery performance by decreasing COD rejects, cutting down your RTO losses.",
    imageSrc:
      "https://d2lewffsa8rdxy.cloudfront.net/wp-content/uploads/2023/07/rush1.webp",
    imageAlt: "Reduce COD rejects by 10%",
    bgTint: "#ffffff",
    reverse: true,
  },
  {
    id: "boost-conversion",
    title: "Boost conversion rate by 5%",
    description:
      "Add fast delivery badges to your product detail pages & increase your conversions.",
    imageSrc:
      "https://d2lewffsa8rdxy.cloudfront.net/wp-content/uploads/2023/07/rush-image.webp",
    imageAlt: "Boost conversion rate by 5%",
    bgTint: "#fcf3f6",
    reverse: false,
  },
  {
    id: "better-cx",
    title: "Better your customer experience",
    description:
      "Delight your buyers by giving them assured same-day & next-day delivery options.",
    imageSrc:
      "https://d2lewffsa8rdxy.cloudfront.net/wp-content/uploads/2023/07/rush3.webp",
    imageAlt: "Better your customer experience",
    bgTint: "#ffffff",
    reverse: true,
  },
  {
    id: "money-back",
    title: "Get money-back guarantee*",
    description:
      "Avail cashback in case of non-adherence with the assured delivery SLA.",
    imageSrc:
      "https://d2lewffsa8rdxy.cloudfront.net/wp-content/uploads/2023/07/group-223811-64a6534a0a3d9.webp",
    imageAlt: "Get money-back guarantee",
    bgTint: "#fdfbed",
    reverse: false,
  },
];

const CUSTOMER_STORIES: CustomerStoryItem[] = [
  {
    id: "dolfeia",
    brandName: "Dolfeia Skincare",
    logoSrc:
      "https://d2lewffsa8rdxy.cloudfront.net/wp-content/uploads/2023/07/logo-1.png",
    quote:
      "For a business in eCommerce the utmost concern is the timely dispatch and delivery of orders. We trust Shiprocket and insist that businesses use their fulfillment centers. We plan to expand our operations in different cities with them.",
    author: "Raghav Gogia- Business Development Head",
    company: "Dolfeia Skincare",
    bannerSrc:
      "https://d2lewffsa8rdxy.cloudfront.net/wp-content/uploads/2023/06/banner-5.png",
    videoUrl: "https://www.youtube.com/watch?v=Ys6rrGI1dSM",
  },
  {
    id: "phool",
    brandName: "Phool",
    logoSrc:
      "https://d2lewffsa8rdxy.cloudfront.net/wp-content/uploads/2023/07/logo-3.png",
    quote:
      "Coming from a tier 2 city like Kanpur we found it very difficult to deliver orders on time. Shiprocket helped us stock our products in multiple warehouses across the country which helped us in decreasing our delivery timelines.",
    author: "Santosh Kakkirala- Manager, Operations",
    company: "Phool",
    bannerSrc:
      "https://d2lewffsa8rdxy.cloudfront.net/wp-content/uploads/2023/06/banner-4.png",
    videoUrl: "https://www.youtube.com/watch?v=mYKY_CJglE8",
  },
  {
    id: "tasya",
    brandName: "Tasya",
    logoSrc:
      "https://d2lewffsa8rdxy.cloudfront.net/wp-content/uploads/2023/07/logo-2.png",
    quote:
      "From day one, we have been working with Shiprocket. Right from onboarding to integrations, they have been very supportive. Kudos to the Shiprocket team for enabling us to go nationwide.",
    author: "Nakul- Founder",
    company: "Tasya",
    bannerSrc:
      "https://d2lewffsa8rdxy.cloudfront.net/wp-content/uploads/2023/06/banner-3.png",
    videoUrl: "https://www.youtube.com/watch?v=4GiALwNsC6E",
  },
  {
    id: "impulse",
    brandName: "Impulse Coffees",
    logoSrc:
      "https://d2lewffsa8rdxy.cloudfront.net/wp-content/uploads/2023/07/impulseCoffen.webp",
    quote:
      "Because we have glass bottles, there used to be a lot of breakages earlier. With Shiprocket Fulfillment all our problems have been taken care of. They have good quality checks and all the processes are very smooth.",
    author: "Sarah Sarosh – Founder & CEO",
    company: "Impulse Coffees",
    bannerSrc:
      "https://d2lewffsa8rdxy.cloudfront.net/wp-content/uploads/2023/06/banner-1.png",
    videoUrl: "https://www.youtube.com/watch?v=36LHYPiLNzU",
  },
  {
    id: "homemadelove",
    brandName: "Homemade Love",
    logoSrc:
      "https://d2lewffsa8rdxy.cloudfront.net/wp-content/uploads/2023/07/logo-4.png",
    quote:
      "It’s fast, It’s immediate and a lot more cost effective. The beauty of it is that we just need to maintain stock at their warehouse. They take care of which order comes from which channel, how it needs to be packed and how it needs to be clubbed.",
    author: "Vanshaj Kapur",
    company: "Co Founder- Homemade Love",
    bannerSrc:
      "https://d2lewffsa8rdxy.cloudfront.net/wp-content/uploads/2023/06/banner-2.png",
    videoUrl: "https://www.youtube.com/watch?v=qOmyJ0U7c34",
  },
];

const RUSH_BADGES: { title: string; subtitle: string }[] = [
  {
    title: "Same/next day delivery",
    subtitle: "Delivery by tomorrow, if ordered within 2 hrs and 30 mins",
  },
  {
    title: "4 hour delivery",
    subtitle: "Delivery by 2 PM today, if ordered within 30 mins",
  },
];

const RUSH_BLOGS: RushBlogCardItem[] = [
  {
    title: "16 Best Logistics Companies in India (For 2025)",
    category: "Fulfillment Operations",
    categoryHref:
      "https://fulfillment.shiprocket.in/blog/category/fulfillment-operations/",
    url: "https://fulfillment.shiprocket.in/blog/best-logistics-company-in-india/",
    imageSrc:
      "https://d2lewffsa8rdxy.cloudfront.net/wp-content/uploads/2022/11/Best-Logistics-Company-in-India.jpg",
    imageAlt: "logistics company in India",
  },
  {
    title: "How Efficient Logistics Management Can Take Your Business to Next Level",
    category: "Inventory Management",
    categoryHref:
      "https://fulfillment.shiprocket.in/blog/category/inventory-management/",
    url: "https://fulfillment.shiprocket.in/blog/efficient-logistics-management/",
    imageSrc:
      "https://d2lewffsa8rdxy.cloudfront.net/wp-content/uploads/2021/11/3rd-November-SRF-On-Page-Blog-01.jpg",
    imageAlt: "logistics management",
  },
  {
    title:
      "eCommerce Fulfillment Challenges and How to Overcome Them with Shiprocket Fulfillment",
    category: "Fulfillment Operations",
    categoryHref:
      "https://fulfillment.shiprocket.in/blog/category/fulfillment-operations/",
    url: "https://fulfillment.shiprocket.in/blog/ecommerce-fulfillment-challenges/",
    imageSrc:
      "https://d2lewffsa8rdxy.cloudfront.net/wp-content/uploads/2021/08/12th-August-SRF-Blog.jpg",
    imageAlt: "eCommerce Fulfillment Challenges",
  },
];

const WAREHOUSE_LOCATIONS: { label: string; href: string }[] = [
  {
    label: "Warehouse in Ahmedabad",
    href: "https://fulfillment.shiprocket.in/warehouse-in-ahmedabad/",
  },
  {
    label: "Warehouse in Bengaluru",
    href: "https://fulfillment.shiprocket.in/warehouse-in-bengaluru/",
  },
  {
    label: "Warehouse in Chennai",
    href: "https://fulfillment.shiprocket.in/warehouse-in-chennai/",
  },
  {
    label: "Warehouse in Delhi NCR",
    href: "https://fulfillment.shiprocket.in/warehouse-in-delhi/",
  },
  {
    label: "Warehouse in Faridabad",
    href: "https://fulfillment.shiprocket.in/warehouse-in-faridabad/",
  },
  {
    label: "Warehouse in Gurugram",
    href: "https://fulfillment.shiprocket.in/warehouse-in-gurugram/",
  },
  {
    label: "Warehouse in Guwahati",
    href: "https://fulfillment.shiprocket.in/warehouse-in-guwahati/",
  },
  {
    label: "Warehouse in Hyderabad",
    href: "https://fulfillment.shiprocket.in/warehouse-in-hyderabad/",
  },
  {
    label: "Warehouse in Jaipur",
    href: "https://fulfillment.shiprocket.in/warehouse-in-jaipur/",
  },
  {
    label: "Warehouse in Kolkata",
    href: "https://fulfillment.shiprocket.in/warehouse-in-kolkata/",
  },
  {
    label: "Warehouse in Lucknow",
    href: "https://fulfillment.shiprocket.in/warehouse-in-lucknow/",
  },
  {
    label: "Warehouse in Ludhiana",
    href: "https://fulfillment.shiprocket.in/warehouse-in-ludhiana/",
  },
  {
    label: "Warehouse in Mumbai",
    href: "https://fulfillment.shiprocket.in/warehouse-in-mumbai/",
  },
  {
    label: "Warehouse in Sonipat",
    href: "https://fulfillment.shiprocket.in/warehouse-in-sonipat/",
  },
  {
    label: "Warehouse in Surat",
    href: "https://fulfillment.shiprocket.in/warehouse-in-surat/",
  },
];

const SrocketFulfillmentRushPagehip: React.FC = () => {
  const [activeStoryId, setActiveStoryId] = useState<string>("dolfeia");
  const [popupOpen, setPopupOpen] = useState<boolean>(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [isScrolled, setIsScrolled] = useState<boolean>(false);

  // Enquiry modal form state
  const [fullName, setFullName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [contactNo, setContactNo] = useState<string>("");
  const [businessName, setBusinessName] = useState<string>("");
  const [monthlyOrders, setMonthlyOrders] = useState<string>("");
  const [avgWeight, setAvgWeight] = useState<string>("");
  const [websiteUrl, setWebsiteUrl] = useState<string>("");
  const [requirementReason, setRequirementReason] = useState<string>("");
  const [formFeedback, setFormFeedback] = useState<string>("");

  useEffect(() => {
    document.title =
      "Rush For Same Day/Next Day Delivery Services - Shiprocket Fulfillment";
  }, []);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const currentStory =
    CUSTOMER_STORIES.find((story) => story.id === activeStoryId) ||
    CUSTOMER_STORIES[0];

  const handleEnquirySubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (
      !fullName.trim() ||
      !email.trim() ||
      contactNo.replace(/\D/g, "").length < 10
    ) {
      setFormFeedback(
        "Please fill in your name, email, and 10-digit contact number."
      );
      return;
    }
    setFormFeedback(
      "Thank you! Our Rush fulfillment specialist will reach out shortly."
    );
  };

  return (
    <div id="page" className="srf-rush-page submenuEnable">
      {/* Sticky Main Header */}
      <header className={`site-header ${isScrolled ? "is-scrolled" : ""}`}>
        <div className="navbar-container">
          <a href="/" className="navbar-logo">
            <img
              src="https://fulfillment.shiprocket.in/wp-content/uploads/2022/12/shiprocket_logo.svg"
              alt="shiprocket_logo"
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
                        {FULFILLMENT_ITEMS.map((item) => (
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

                      <div className="dropdown-column">
                        <h4>Growth</h4>
                        {GROWTH_ITEMS.map((item) => (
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
                  </div>

                  <div className="dropdown-vas-column">
                    <h4>Delight &amp; Services</h4>
                    <ul className="vas-list">
                      {DELIGHT_ITEMS.map((item) => (
                        <li key={item.label}>
                          <a href={item.href}>{item.label}</a>
                        </li>
                      ))}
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
                          <small>
                            Connect multiple courier partners and automate
                            shipping.
                          </small>
                        </span>
                      </a>
                      <a
                        href="/partners/channel-integrations"
                        className="dropdown-link"
                      >
                        <span className="dropdown-icon">🛒</span>
                        <span className="dropdown-text">
                          <strong>Technology</strong>
                          <small>
                            Integrate with your store &amp; OMS for shipping
                            automation.
                          </small>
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
                        href="#customer-stories"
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
                href="https://app.shiprocket.in/login"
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

      {/* Shiprocket Fulfillment Sub-Navigation Bar */}
      <div className="srf-rush-subbar">
        <div className="sra-inner srf-rush-subbar__inner">
          <a href="/" className="srf-rush-subbar__brand">
            <img
              src="https://fulfillment.shiprocket.in/wp-content/uploads/2023/07/srfLogo-1.svg"
              alt="srfLogo"
              width={3289}
              height={783}
            />
          </a>

          <nav
            className="srf-rush-subbar__nav"
            aria-label="Shiprocket Fulfillment Rush Navigation"
          >
            {FULFILLMENT_SUB_NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={item.isCurrent ? "is-current" : undefined}
                aria-current={item.isCurrent ? "page" : undefined}
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              className="srf-rush-enquire-btn"
              onClick={() => setPopupOpen(true)}
            >
              Enquire Now
            </button>
          </nav>
        </div>
      </div>

      <main className="srf-rush-main">
        {/* 1. Hero Banner */}
        <section className="srf-rush-hero">
          <div className="sra-inner srf-rush-hero__grid">
            <div className="srf-rush-hero__copy">
              <h1>
                <span className="srf-rush-hero-big">
                  Get assured <br />
                  <span className="srf-rush-accent">
                    same/next day delivery
                  </span>
                </span>
                <br />
                Provide a prime-like experience
              </h1>

              <ul className="srf-rush-hero__list">
                {RUSH_HERO_BENEFITS.map((benefit) => (
                  <li key={benefit}>{benefit}</li>
                ))}
              </ul>

              <button
                type="button"
                className="srf-rush-purple-btn"
                onClick={() => setPopupOpen(true)}
              >
                Get started ↗
              </button>
            </div>

            <div className="srf-rush-hero__media">
              <img
                src="https://d2lewffsa8rdxy.cloudfront.net/wp-content/uploads/2023/07/bg-rush.png"
                alt="Shiprocket Rush same/next day delivery"
              />
            </div>
          </div>
        </section>

        {/* 2. Rush Delivery Badges Showcase */}
        <section className="srf-rush-badges-showcase">
          <div className="sra-inner">
            <h2>
              Drive more sales with{" "}
              <span className="srf-rush-accent">Rush delivery badges</span>
            </h2>
            <p className="srf-rush-sec-sub">
              Reassure visitors on your D2C web store by putting{" "}
              <strong>prime-like</strong> fast shipping tags on the product
              detail pages.
            </p>

            <div className="srf-rush-poster-box">
              <img
                src="https://d2lewffsa8rdxy.cloudfront.net/wp-content/uploads/2023/06/Shape-Layer-1-Comp-2_PosterImage.png"
                alt="Rush delivery badges preview"
              />
            </div>
          </div>
        </section>

        {/* 3. Fast-Track Growth & 4 Feature Blocks */}
        <section className="srf-rush-highlights">
          <div className="sra-inner">
            <div className="srf-rush-highlights__header">
              <h2>
                <span className="srf-rush-accent">Fast-track</span> your
                business growth
              </h2>
              <p>
                Scale your order fulfillment operations at speed with quick &amp;
                transparent delivery timelines.
              </p>
            </div>

            <div className="srf-rush-highlights__stack">
              {RUSH_HIGHLIGHTS.map((item) => (
                <div
                  key={item.id}
                  style={{ backgroundColor: item.bgTint }}
                  className={`srf-rush-highlight-row ${
                    item.reverse ? "is-reverse" : ""
                  }`}
                >
                  <div className="srf-rush-highlight-row__copy">
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                  <div className="srf-rush-highlight-row__img">
                    <img src={item.imageSrc} alt={item.imageAlt} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Client Testimonials */}
        <section id="customer-stories" className="srf-rush-stories">
          <div className="sra-inner">
            <h2>
              How our clients are{" "}
              <span className="srf-rush-accent">accelerating</span> <br />
              their order fulfillment
            </h2>
            <p className="srf-rush-sec-sub">
              Take a tour of how our clients are fulfilling their business goals
              using our eCommerce fulfillment solutions.
            </p>

            <div className="srf-rush-brand-tabs">
              {CUSTOMER_STORIES.map((story) => (
                <button
                  key={story.id}
                  type="button"
                  className={`srf-rush-brand-tab ${
                    story.id === activeStoryId ? "is-active" : ""
                  }`}
                  onClick={() => setActiveStoryId(story.id)}
                >
                  <img src={story.logoSrc} alt={story.brandName} />
                </button>
              ))}
            </div>

            <div className="srf-rush-story-card">
              <div className="srf-rush-story-card__copy">
                <p>&ldquo;{currentStory.quote}&rdquo;</p>
                <h3>{currentStory.author}</h3>
                <h4>{currentStory.company}</h4>
              </div>
              <div className="srf-rush-story-card__media">
                <a
                  href={currentStory.videoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <img
                    src={currentStory.bannerSrc}
                    alt={currentStory.company}
                  />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 5. How It Works */}
        <section className="srf-rush-how">
          <div className="sra-inner">
            <div className="srf-rush-how__box">
              <h2>
                How it <span className="srf-rush-accent">works</span>
              </h2>
              <div className="srf-rush-how__media">
                <a
                  href="#enquire"
                  onClick={(e) => {
                    e.preventDefault();
                    setPopupOpen(true);
                  }}
                >
                  <img
                    src="https://d2lewffsa8rdxy.cloudfront.net/wp-content/uploads/2023/07/how-it-works-64a542d5c2daa.webp"
                    alt="How it works"
                  />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 6. Shopify Same/Next Day Delivery */}
        <section className="srf-rush-shopify">
          <div className="sra-inner srf-rush-shopify__grid">
            <div className="srf-rush-shopify__copy">
              <h2>
                Same/next day delivery <br />
                for your <span className="srf-rush-accent">Shopify</span> store
              </h2>
              <button
                type="button"
                className="srf-rush-purple-btn"
                onClick={() => setPopupOpen(true)}
              >
                Integrate now ↗
              </button>
            </div>

            <div className="srf-rush-shopify__media">
              <img
                src="https://d2lewffsa8rdxy.cloudfront.net/wp-content/uploads/2023/06/Same-next-day-delivery.webp"
                alt="Same next day delivery for Shopify"
              />
            </div>
          </div>
        </section>

        {/* 7. Multiple Badges to Choose From */}
        <section className="srf-rush-badge-options">
          <div className="sra-inner srf-rush-badge-options__grid">
            <div className="srf-rush-badge-options__media">
              <img
                src="https://d2lewffsa8rdxy.cloudfront.net/wp-content/uploads/2023/06/Multiple-badges-to-choose-from.webp"
                alt="Multiple badges to choose from"
              />
            </div>

            <div className="srf-rush-badge-options__copy">
              <h2>
                Multiple badges <br />
                to choose from
              </h2>

              <ul className="srf-rush-badge-list">
                {RUSH_BADGES.map((badge) => (
                  <li key={badge.title}>
                    <h3>{badge.title}</h3>
                    <p>{badge.subtitle}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 8. Related Articles */}
        <section className="srf-rush-blogs">
          <div className="sra-inner">
            <h2>Articles you might be interested in</h2>

            <div className="srf-rush-blogs__grid">
              {RUSH_BLOGS.map((post) => (
                <article key={post.url} className="srf-rush-blog-card">
                  <a href={post.url} className="srf-rush-blog-card__img">
                    <img
                      src={post.imageSrc}
                      alt={post.imageAlt}
                      width={1200}
                      height={675}
                    />
                  </a>
                  <div className="srf-rush-blog-card__body">
                    <a
                      href={post.categoryHref}
                      className="srf-rush-blog-category"
                    >
                      {post.category}
                    </a>
                    <h3>
                      <a href={post.url}>{post.title}</a>
                    </h3>
                    <a href={post.url} className="srf-rush-blog-more">
                      Know More ↗
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 9. Bottom CTA Banner */}
        <section className="srf-rush-bottom-cta">
          <div className="sra-inner">
            <div className="srf-rush-bottom-cta__box">
              <div className="srf-rush-bottom-cta__copy">
                <h2>
                  All set to get the <br />
                  Rush advantage?
                </h2>
                <button
                  type="button"
                  className="srf-rush-white-btn"
                  onClick={() => setPopupOpen(true)}
                >
                  Contact us ↗
                </button>
              </div>
              <div className="srf-rush-bottom-cta__media">
                <img
                  src="https://d2lewffsa8rdxy.cloudfront.net/wp-content/uploads/2023/06/All-set-to-get-the-Rush-advantage.webp"
                  alt="All set to get the Rush advantage"
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Enquiry Callback Modal */}
      {popupOpen && (
        <div
          className="srf-rush-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Get a callback from our expert"
        >
          <div className="srf-rush-modal">
            <div className="srf-rush-modal__top">
              <h3>Get a callback from our expert within minutes</h3>
              <button
                type="button"
                className="srf-rush-modal__close"
                aria-label="Close modal"
                onClick={() => setPopupOpen(false)}
              >
                ✕
              </button>
            </div>

            <form className="srf-rush-modal__form" onSubmit={handleEnquirySubmit}>
              <input
                type="text"
                placeholder="Full Name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
              />
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <input
                type="tel"
                maxLength={10}
                placeholder="Contact No. (e.g. 9650XXXXXX)"
                value={contactNo}
                onChange={(e) => setContactNo(e.target.value)}
              />
              <input
                type="text"
                placeholder="Business Name"
                value={businessName}
                onChange={(e) => setBusinessName(e.target.value)}
              />
              <select
                value={monthlyOrders}
                onChange={(e) => setMonthlyOrders(e.target.value)}
              >
                <option value="">Select Monthly Orders/Shipments *</option>
                <option value="Less Than 50">Less Than 50</option>
                <option value="50 - 200">50 - 200</option>
                <option value="200 - 1000">200 - 1000</option>
                <option value="1000 - 5000">1000 - 5000</option>
                <option value="Above 5000">Above 5000</option>
              </select>
              <select
                value={avgWeight}
                onChange={(e) => setAvgWeight(e.target.value)}
              >
                <option value="">Select Average Product Weight *</option>
                <option value="Up to 0.5 Kg">Up to 0.5 Kg</option>
                <option value="0.5 - 1 Kg">0.5 - 1 Kg</option>
                <option value="1 - 2 Kg">1 - 2 Kg</option>
                <option value="2 - 5 Kg">2 - 5 Kg</option>
              </select>
              <input
                type="text"
                placeholder="Website (Optional)"
                value={websiteUrl}
                onChange={(e) => setWebsiteUrl(e.target.value)}
              />
              <select
                value={requirementReason}
                onChange={(e) => setRequirementReason(e.target.value)}
              >
                <option value="">Why do you need warehouse</option>
                <option value="Lower shipping costs">Lower shipping costs</option>
                <option value="Reduce order returns">Reduce order returns</option>
                <option value="Enhance customer experience">
                  Enhance customer experience
                </option>
                <option value="Faster delivery">Faster delivery</option>
              </select>

              <button
                type="submit"
                className="srf-rush-purple-btn srf-rush-full-btn"
              >
                Submit
              </button>

              {formFeedback && (
                <p className="srf-rush-modal__msg" role="status">
                  {formFeedback}
                </p>
              )}
            </form>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="srf-rush-footer" role="contentinfo">
        <div className="sra-inner">
          <div className="srf-rush-footer__top">
            <div className="srf-rush-footer__brand">
              <img
                src="https://d2lewffsa8rdxy.cloudfront.net/wp-content/uploads/2023/11/SRF-white.png"
                alt="Shiprocket Fulfillment logo"
                className="srf-rush-footer__logo"
              />

              <ul className="srf-rush-socials">
                <li>
                  <a
                    href="https://www.facebook.com/Shiprocket/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <img
                      src="https://fulfillment.shiprocket.in/wp-content/uploads/2023/07/icon1.svg"
                      alt="Facebook"
                    />
                  </a>
                </li>
                <li>
                  <a
                    href="https://twitter.com/shiprocketindia"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <img
                      src="https://fulfillment.shiprocket.in/wp-content/uploads/2023/07/icon2.svg"
                      alt="Twitter"
                    />
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.instagram.com/shiprocket.in/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <img
                      src="https://fulfillment.shiprocket.in/wp-content/uploads/2023/07/icon3.svg"
                      alt="Instagram"
                    />
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.youtube.com/c/Shiprocketdotin"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <img
                      src="https://fulfillment.shiprocket.in/wp-content/uploads/2023/07/icon4.svg"
                      alt="YouTube"
                    />
                  </a>
                </li>
                <li>
                  <a
                    href="https://in.linkedin.com/company/shiprocket"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <img
                      src="https://fulfillment.shiprocket.in/wp-content/uploads/2023/07/icon5.svg"
                      alt="LinkedIn"
                    />
                  </a>
                </li>
              </ul>

              <div className="srf-rush-address">
                <h4>reach us at</h4>
                <p>
                  <a href="mailto:fulfillment.sales@shiprocket.com">
                    fulfillment.sales@shiprocket.com
                  </a>
                </p>
                <p>
                  <a
                    href="tel:+919266623006"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    +91-9266623006
                  </a>
                </p>
                <p>
                  <span>Shiprocket</span>{" "}
                  <a
                    href="https://www.google.com/maps/place/Plot+416,+Shiprocket,+Phase+III,+Udyog+Vihar,+Sector+19,+Gurugram,+Haryana+122002/@28.5085443,77.0899286,18z/data=!4m6!3m5!1s0x390d191434daa67b:0x945a7a490b698ea3!8m2!3d28.508648!4d77.089891!16s%2Fg%2F11sdskg1wc"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Shiprocket 416, Udyog Vihar III, Sector 20, Gurugram,
                    Haryana 122008
                  </a>
                </p>
              </div>
            </div>

            <div className="srf-rush-footer__col">
              <h4>Our Locations</h4>
              <ul>
                {WAREHOUSE_LOCATIONS.map((loc) => (
                  <li key={loc.href}>
                    <a href={loc.href}>{loc.label}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="srf-rush-footer__col">
              <h4>Resources</h4>
              <ul>
                <li>
                  <a href="/track-order">
                    Track Order
                  </a>
                </li>
                <li>
                  <a href="https://fulfillment.shiprocket.in/blog/">Blog</a>
                </li>
                <li>
                  <a href="/resources/ebooks">Ebooks</a>
                </li>
                <li>
                  <a href="/pages/Pricing">
                    Pricing
                  </a>
                </li>
                <li>
                  <a href="/resources/encyclopedia">
                    Encyclopedia
                  </a>
                </li>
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
              </ul>

              <h4 className="srf-rush-mt-sub">Quick Guides</h4>
              <ul>
                <li>
                  <a href="https://fulfillment.shiprocket.in/blog/3pl-logistics/">
                    3PL Logistics
                  </a>
                </li>
                <li>
                  <a href="https://fulfillment.shiprocket.in/blog/fulfillment-services/">
                    Fulfillment Services
                  </a>
                </li>
                <li>
                  <a href="https://fulfillment.shiprocket.in/blog/fulfillment-center-vs-distribution-center/">
                    Fulfillment vs Distribution Center
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.shiprocket.in/blog/warehouse-inventory-management/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Warehouse Inventory Management
                  </a>
                </li>
              </ul>
            </div>

            <div className="srf-rush-footer__col">
              <h4>Services</h4>
              <ul>
                <li>
                  <a href="https://fulfillment.shiprocket.in/ecommerce-order-fulfillment/">
                    Order Fulfillment
                  </a>
                </li>
                <li>
                  <a href="https://fulfillment.shiprocket.in/3pl-logistics-services/">
                    3PL Logistics Services
                  </a>
                </li>
                <li>
                  <a href="https://fulfillment.shiprocket.in/next-day-delivery/">
                    Next Day Delivery
                  </a>
                </li>
                <li>
                  <a href="https://fulfillment.shiprocket.in/ecommerce-warehouse-and-logistics/">
                    eCommerce Warehouse Services
                  </a>
                </li>
                <li>
                  <a href="https://fulfillment.shiprocket.in/one-day-delivery/">
                    One Day Delivery
                  </a>
                </li>
              </ul>
            </div>

            <div className="srf-rush-footer__col">
              <h4>Company</h4>
              <ul>
                <li>
                  <a href="https://www.shiprocket.in/about-us/">About Us</a>
                </li>
                <li>
                  <a href="https://www.shiprocket.in/contact/">Contact Us</a>
                </li>
                <li>
                  <a href="#customer-stories">Customers</a>
                </li>
                <li>
                  <a href="https://careers.shiprocket.in/">Careers</a>
                </li>
                <li>
                  <a href="/investors">
                    Company Updates
                  </a>
                </li>
              </ul>

              <h4 className="srf-rush-mt-sub">Support</h4>
              <ul>
                <li>
                  <a href="https://support.shiprocket.in/support/home">
                    Help Center
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="srf-rush-footer__bottom">
            <p>© 2026 Shiprocket Fulfillment. All rights reserved.</p>
            <div className="srf-rush-legal-links">
              <a
                href="https://www.shiprocket.in/privacy-policy/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Privacy Policy
              </a>
              <a
                href="https://www.shiprocket.in/refund-cancellation-policy/"
                target="_blank"
                rel="noopener noreferrer"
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

export default SrocketFulfillmentRushPagehip;
