import React, { useEffect, useState } from "react";
import "../styles/solutions.css";

interface NavDropdownItem {
  label: string;
  description?: string;
  href: string;
  icon: string;
  external?: boolean;
}

interface EcosystemStat {
  value: string;
  label: string;
}

interface EdgeTabItem {
  id: string;
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
}

interface CoreServiceCard {
  id: string;
  title: string;
  iconSrc: string;
  href: string;
}

interface SpeedFeatureItem {
  id: string;
  title: string;
  comingSoon?: boolean;
  hasCheck: boolean;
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

interface ComparisonRow {
  criteria: string;
  srfStatus: "full" | "one-third";
  tplStatus: "none" | "half" | "two-third" | "one-third";
  warehouseStatus: "none" | "one-third" | "full" | "half";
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
    href: "https://www.fastrr.ai/",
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
  {
    label: "Instant Pick Up",
    href: "/products/instant-pickup",
  },
  { label: "Shiprocket Prime", href: "/products/shiprocket-prime" },
  { label: "Omuni", href: "https://omuni.com/" },
  { label: "Packaging", href: "/products/packaging" },
  { label: "Co-Pilot", href: "/products/copilot" },
  {
    label: "Returns Management",
    href: "https://www.shiprocket.in/post-purchase-tracking/",
  },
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
  {
    label: "Solutions",
    href: "/fulfillment/solutions",
    isCurrent: true,
  },
  { label: "Rush", href: "/fulfillment/rush" },
  { label: "Pricing", href: "/pricing/" },
  { label: "Network", href: "/fulfillment/network" },
  {
    label: "Channel Integrations",
    href: "/partners/channel-integrations",
  },
  { label: "Blog", href: "/resources/blog" },
];

const ECOSYSTEM_STATS: EcosystemStat[] = [
  { value: "Upto 99.9%", label: "Operational accuracy" },
  { value: "1M+ units", label: "Storage capacity" },
  { value: "150K+ orders", label: "Fulfilled monthly" },
  { value: "Upto 50K sq. ft.", label: "Warehouse area" },
  { value: "Upto 89%", label: "Same/next day delivery" },
];

const EDGE_TABS: EdgeTabItem[] = [
  {
    id: "more-efficiency",
    title: "More efficiency",
    description:
      "Leverage our operational expertise to reduce RTO losses by upto 60% and weight discrepancies by 100%",
    imageSrc:
      "https://d2lewffsa8rdxy.cloudfront.net/wp-content/uploads/2023/07/group-223819-64a57384e4743.webp",
    imageAlt: "More efficiency in order fulfillment",
  },
  {
    id: "more-scalability",
    title: "More scalability",
    description:
      "Our expansive storage capacity combined with WMS & OMS ensures you’re able to manage spikes in demand easily.",
    imageSrc:
      "https://d2lewffsa8rdxy.cloudfront.net/wp-content/uploads/2023/07/group-223817-64a57380e5ed0.webp",
    imageAlt: "More scalability with WMS and OMS",
  },
  {
    id: "more-coverage",
    title: "More coverage",
    description:
      "Enjoy omnichannel fulfillment for all your B2C, B2B & marketplace orders across our widespread network.",
    imageSrc:
      "https://d2lewffsa8rdxy.cloudfront.net/wp-content/uploads/2023/07/group-223818-64a573848942b.webp",
    imageAlt: "More coverage across B2C, B2B and marketplaces",
  },
  {
    id: "more-customisation",
    title: "More customisation",
    description:
      "Whether you need temperature-controlled storage or customised packaging, get tailored solutions.",
    imageSrc:
      "https://d2lewffsa8rdxy.cloudfront.net/wp-content/uploads/2023/07/group-223816-64a57380e7aae.webp",
    imageAlt: "More customisation for storage and packaging",
  },
];

const CORE_SERVICE_CARDS: CoreServiceCard[] = [
  {
    id: "d2c",
    title: "D2C fulfillment",
    iconSrc: "https://fulfillment.shiprocket.in/wp-content/uploads/2023/07/s1.svg",
    href: "#d2c-fulfillment",
  },
  {
    id: "b2b",
    title: "B2B fulfillment",
    iconSrc: "https://fulfillment.shiprocket.in/wp-content/uploads/2023/07/s2.svg",
    href: "#b2b-fulfillment",
  },
  {
    id: "marketplace",
    title: "Marketplace fulfillment",
    iconSrc: "https://fulfillment.shiprocket.in/wp-content/uploads/2023/07/s3.svg",
    href: "#marketplace-fulfillment",
  },
  {
    id: "returns",
    title: "Returns management",
    iconSrc: "https://fulfillment.shiprocket.in/wp-content/uploads/2023/07/s4.svg",
    href: "#returns-management",
  },
];

const SPEED_FEATURES: SpeedFeatureItem[] = [
  { id: "f1", title: "B2C fulfillment", hasCheck: true },
  { id: "f2", title: "Inventory preparation for marketplaces", hasCheck: true },
  { id: "f3", title: "Quick commerce – Rush & Rush+", hasCheck: true },
  { id: "f4", title: "B2C shipping", hasCheck: true },
  { id: "f5", title: "Self-fulfillment for prime", hasCheck: true },
  { id: "f6", title: "Quality check", hasCheck: true },
  { id: "f7", title: "B2B fulfillment", hasCheck: true },
  { id: "f8", title: "Temperature-controlled storage", hasCheck: true },
  {
    id: "f9",
    title: "Stock refurbishment",
    comingSoon: true,
    hasCheck: true,
  },
  { id: "f10", title: "B2B & cargo shipping – Rocketbox", hasCheck: true },
  { id: "f11", title: "Inventory kitting", hasCheck: true },
  { id: "f12", title: "", hasCheck: false },
  { id: "f13", title: "Marketplace integration", hasCheck: true },
  { id: "f14", title: "Custom packaging", hasCheck: true },
  { id: "f15", title: "Talk to an expert", hasCheck: false },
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

const COMPARISON_ROWS: ComparisonRow[] = [
  {
    criteria: "4-Hour Delivery",
    srfStatus: "full",
    tplStatus: "none",
    warehouseStatus: "none",
  },
  {
    criteria: "Single Interface",
    srfStatus: "full",
    tplStatus: "half",
    warehouseStatus: "none",
  },
  {
    criteria: "Affordability",
    srfStatus: "full",
    tplStatus: "half",
    warehouseStatus: "one-third",
  },
  {
    criteria: "Scalability",
    srfStatus: "full",
    tplStatus: "two-third",
    warehouseStatus: "one-third",
  },
  {
    criteria: "Real-Time Tracking",
    srfStatus: "full",
    tplStatus: "two-third",
    warehouseStatus: "none",
  },
  {
    criteria: "Courier Integrations",
    srfStatus: "full",
    tplStatus: "two-third",
    warehouseStatus: "none",
  },
  {
    criteria: "Pre-Integrated Channels",
    srfStatus: "full",
    tplStatus: "half",
    warehouseStatus: "none",
  },
  {
    criteria: "Nearness To Customers",
    srfStatus: "full",
    tplStatus: "half",
    warehouseStatus: "one-third",
  },
  {
    criteria: "Inventory Bundling",
    srfStatus: "full",
    tplStatus: "half",
    warehouseStatus: "none",
  },
  {
    criteria: "Custom Packaging",
    srfStatus: "full",
    tplStatus: "half",
    warehouseStatus: "full",
  },
  {
    criteria: "Actionable Analytics",
    srfStatus: "full",
    tplStatus: "none",
    warehouseStatus: "none",
  },
  {
    criteria: "Ease Of Operations",
    srfStatus: "full",
    tplStatus: "half",
    warehouseStatus: "one-third",
  },
  {
    criteria: "Low/No Infrastructure Investment",
    srfStatus: "full",
    tplStatus: "two-third",
    warehouseStatus: "none",
  },
  {
    criteria: "Operational Expertise",
    srfStatus: "full",
    tplStatus: "one-third",
    warehouseStatus: "one-third",
  },
  {
    criteria: "Order-Surge Handling",
    srfStatus: "full",
    tplStatus: "half",
    warehouseStatus: "half",
  },
  {
    criteria: "Time To Onboard",
    srfStatus: "one-third",
    tplStatus: "half",
    warehouseStatus: "half",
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

const ShiprocketFulfillmentSolutionsPage: React.FC = () => {
  const [activeEdgeTab, setActiveEdgeTab] = useState<string>("more-efficiency");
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
      "Ecommerce Fulfillment Solutions for Seamless Order Processing - Shiprocket Fulfillment";
  }, []);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const currentEdgeItem =
    EDGE_TABS.find((tab) => tab.id === activeEdgeTab) || EDGE_TABS[0];

  const currentStory =
    CUSTOMER_STORIES.find((story) => story.id === activeStoryId) ||
    CUSTOMER_STORIES[0];

  const handleEnquirySubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || contactNo.replace(/\D/g, "").length < 10) {
      setFormFeedback("Please fill in your name, email, and 10-digit contact number.");
      return;
    }
    setFormFeedback(
      "Thank you! Your fulfillment callback request has been received."
    );
  };

  return (
    <div id="page" className="srf-sol-page submenuEnable">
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
                      {VAS_LINKS.slice(0, 4).map((vas) => (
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
                href="/pages/login"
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
      <div className="srf-sol-subbar">
        <div className="sra-inner srf-sol-subbar__inner">
          <a href="/" className="srf-sol-subbar__brand">
            <img
              src="https://fulfillment.shiprocket.in/wp-content/uploads/2023/07/srfLogo-1.svg"
              alt="srfLogo"
              width={3289}
              height={783}
            />
          </a>

          <nav
            className="srf-sol-subbar__nav"
            aria-label="Shiprocket Fulfillment Navigation"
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
              className="srf-sol-enquire-btn"
              onClick={() => setPopupOpen(true)}
            >
              Enquire Now
            </button>
          </nav>
        </div>
      </div>

      <main className="srf-sol-main">
        {/* 1. Hero Banner */}
        <section className="srf-sol-hero">
          <div className="sra-inner srf-sol-hero__grid">
            <div className="srf-sol-hero__copy">
              <h1>
                <span className="srf-sol-accent">End-to-end</span> <br />
                fulfillment solutions
              </h1>
              <p>
                B2C, B2B, or marketplace – we fulfill all types of orders for
                every kind of online business with unparalleled efficiency, making
                it easier to offer same-day and next-day delivery at scale.
              </p>
              <button
                type="button"
                className="srf-sol-purple-btn"
                onClick={() => setPopupOpen(true)}
              >
                Contact us
              </button>
            </div>

            <div className="srf-sol-hero__media">
              <img
                src="https://d2lewffsa8rdxy.cloudfront.net/wp-content/uploads/2023/07/Mask-Group-21761.webp"
                alt="Shiprocket Fulfillment Solutions"
                width={1280}
                height={899}
              />
            </div>
          </div>
        </section>

        {/* 2. Our Ecosystem Metrics */}
        <section className="srf-sol-ecosystem">
          <div className="sra-inner srf-sol-ecosystem__grid">
            <div className="srf-sol-ecosystem__copy">
              <h2>
                Our <span className="srf-sol-accent">ecosystem</span>
              </h2>
              <p className="srf-sol-sec-sub">
                Leverage our world-class order fulfillment capabilities.
              </p>

              <div className="srf-sol-stats-grid">
                {ECOSYSTEM_STATS.map((stat) => (
                  <div key={stat.label} className="srf-sol-stat-box">
                    <h4>{stat.value}</h4>
                    <p>{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="srf-sol-ecosystem__media">
              <img
                src="https://d2lewffsa8rdxy.cloudfront.net/wp-content/uploads/2023/07/Group-221808.webp"
                alt="Fulfillment ecosystem overview"
              />
            </div>
          </div>
        </section>

        {/* 3. Fulfill More Than Expected Interactive Tabs */}
        <section className="srf-sol-edge">
          <div className="sra-inner">
            <div className="srf-sol-edge__box">
              <h2>
                Fulfill more than{" "}
                <span className="srf-sol-accent">expected</span>
              </h2>
              <p className="srf-sol-sec-sub">
                Gain and maintain a competitive edge.
              </p>

              <div className="srf-sol-edge__grid">
                <div className="srf-sol-edge__tabs">
                  {EDGE_TABS.map((tab) => {
                    const isSelected = tab.id === activeEdgeTab;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        className={`srf-sol-edge-tab ${
                          isSelected ? "is-active" : ""
                        }`}
                        onClick={() => setActiveEdgeTab(tab.id)}
                      >
                        <h4>{tab.title}</h4>
                        <p>{tab.description}</p>
                      </button>
                    );
                  })}
                </div>

                <div className="srf-sol-edge__preview">
                  <img
                    src={currentEdgeItem.imageSrc}
                    alt={currentEdgeItem.imageAlt}
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Order Fulfillment Services Cards */}
        <section className="srf-sol-services">
          <div className="sra-inner">
            <h2>
              Our order fulfillment{" "}
              <span className="srf-sol-accent">services</span>
            </h2>

            <div className="srf-sol-services__grid">
              {CORE_SERVICE_CARDS.map((card) => (
                <article key={card.id} className="srf-sol-service-card">
                  <div className="srf-sol-service-card__icon">
                    <img src={card.iconSrc} alt={card.title} />
                  </div>
                  <a href={card.href} className="srf-sol-service-card__link">
                    <span>{card.title}</span>
                    <span>↗</span>
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Everything You Need, Fulfilled With Speed */}
        <section className="srf-sol-speed">
          <div className="sra-inner">
            <h2>
              Everything you need,{" "}
              <span className="srf-sol-accent">fulfilled with speed</span>
            </h2>
            <p className="srf-sol-sec-sub">
              Reliable eCommerce fulfillment solutions beyond just picking, packing
              and shipping.
            </p>

            <div className="srf-sol-speed__grid">
              {SPEED_FEATURES.map((feat) => {
                if (feat.title === "Talk to an expert") {
                  return (
                    <div
                      key={feat.id}
                      className="srf-sol-speed-item srf-sol-speed-item--cta"
                    >
                      <button
                        type="button"
                        className="srf-sol-purple-btn"
                        onClick={() => setPopupOpen(true)}
                      >
                        Talk to an expert
                      </button>
                    </div>
                  );
                }

                if (!feat.title) {
                  return (
                    <div
                      key={feat.id}
                      className="srf-sol-speed-item srf-sol-speed-item--empty"
                      aria-hidden="true"
                    />
                  );
                }

                return (
                  <div key={feat.id} className="srf-sol-speed-item">
                    {feat.hasCheck && (
                      <img
                        src="https://d2lewffsa8rdxy.cloudfront.net/wp-content/uploads/2022/09/right-tick@2x.png"
                        alt=""
                        width={26}
                        height={20}
                      />
                    )}
                    <span>
                      {feat.title}
                      {feat.comingSoon && (
                        <em className="srf-sol-coming-soon">coming soon</em>
                      )}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 6. Inside a Shiprocket Fulfillment Center Video Card */}
        <section className="srf-sol-video-section">
          <div className="sra-inner srf-sol-video-section__grid">
            <div>
              <h2>
                <span className="srf-sol-accent">Inside a</span> Shiprocket{" "}
                <br />
                Fulfillment center
              </h2>
            </div>

            <div className="srf-sol-video-card">
              <a
                href="https://www.youtube.com/watch?v=ynFDqXE1J9s"
                target="_blank"
                rel="noopener noreferrer"
              >
                <img
                  src="https://d2lewffsa8rdxy.cloudfront.net/wp-content/uploads/2023/06/videoCover.png"
                  alt="Inside a Shiprocket Fulfillment center"
                  width={610}
                  height={427}
                />
                <span className="srf-sol-play-badge">▶ Watch Overview</span>
              </a>
            </div>
          </div>
        </section>

        {/* 7. Customer Stories */}
        <section id="customer-stories" className="srf-sol-stories">
          <div className="sra-inner">
            <h2>
              Helping 1000+ sellers{" "}
              <span className="srf-sol-accent">grow the extra mile</span>
            </h2>

            <div className="srf-sol-brand-tabs">
              {CUSTOMER_STORIES.map((story) => (
                <button
                  key={story.id}
                  type="button"
                  className={`srf-sol-brand-tab ${
                    story.id === activeStoryId ? "is-active" : ""
                  }`}
                  onClick={() => setActiveStoryId(story.id)}
                >
                  <img src={story.logoSrc} alt={story.brandName} />
                </button>
              ))}
            </div>

            <div className="srf-sol-story-card">
              <div className="srf-sol-story-card__copy">
                <p>&ldquo;{currentStory.quote}&rdquo;</p>
                <h3>{currentStory.author}</h3>
                <h4>{currentStory.company}</h4>
              </div>
              <div className="srf-sol-story-card__media">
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

        {/* 8. Comparison Table */}
        <section className="srf-sol-compare">
          <div className="sra-inner">
            <h2>
              Fulfillment that makes a{" "}
              <span className="srf-sol-accent">difference</span>
            </h2>

            <div className="srf-sol-table-wrap">
              <table className="srf-sol-compare-table">
                <thead>
                  <tr>
                    <th>Criteria</th>
                    <th>Shiprocket Fulfillment</th>
                    <th>Traditional 3PL Provider</th>
                    <th>Rented Warehouse</th>
                  </tr>
                </thead>
                <tbody>
                  {COMPARISON_ROWS.map((row) => (
                    <tr key={row.criteria}>
                      <td>{row.criteria}</td>
                      <td>
                        <span
                          className={`srf-sol-meter srf-sol-meter--${row.srfStatus}`}
                        />
                      </td>
                      <td>
                        <span
                          className={`srf-sol-meter srf-sol-meter--${row.tplStatus}`}
                        />
                      </td>
                      <td>
                        <span
                          className={`srf-sol-meter srf-sol-meter--${row.warehouseStatus}`}
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* 9. Bottom CTA Banner */}
        <section className="srf-sol-bottom-cta">
          <div className="sra-inner">
            <div className="srf-sol-bottom-cta__box">
              <div className="srf-sol-bottom-cta__copy">
                <h2>Ready to streamline your supply chain?</h2>
                <p>
                  Grow your business by optimising your order fulfillment process
                  every step of the way, ultilising our state-of-the-art
                  technology and nationwide network.
                </p>
                <button
                  type="button"
                  className="srf-sol-white-btn"
                  onClick={() => setPopupOpen(true)}
                >
                  Let’s talk
                </button>
              </div>
              <div className="srf-sol-bottom-cta__media">
                <img
                  src="https://d2lewffsa8rdxy.cloudfront.net/wp-content/uploads/2023/07/cta.webp"
                  alt="Streamline supply chain"
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Enquiry Callback Modal */}
      {popupOpen && (
        <div
          className="srf-sol-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Get a callback from our expert"
        >
          <div className="srf-sol-modal">
            <div className="srf-sol-modal__top">
              <h3>Get a callback from our expert within minutes</h3>
              <button
                type="button"
                className="srf-sol-modal__close"
                aria-label="Close modal"
                onClick={() => setPopupOpen(false)}
              >
                ✕
              </button>
            </div>

            <form className="srf-sol-modal__form" onSubmit={handleEnquirySubmit}>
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
                className="srf-sol-purple-btn srf-sol-full-btn"
              >
                Submit
              </button>

              {formFeedback && (
                <p className="srf-sol-modal__msg" role="status">
                  {formFeedback}
                </p>
              )}
            </form>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="srf-sol-footer" role="contentinfo">
        <div className="sra-inner">
          <div className="srf-sol-footer__top">
            <div className="srf-sol-footer__brand">
              <img
                src="https://d2lewffsa8rdxy.cloudfront.net/wp-content/uploads/2023/11/SRF-white.png"
                alt="Shiprocket Fulfillment logo"
                className="srf-sol-footer__logo"
              />

              <ul className="srf-sol-socials">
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

              <div className="srf-sol-address">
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

            <div className="srf-sol-footer__col">
              <h4>Our Locations</h4>
              <ul>
                {WAREHOUSE_LOCATIONS.map((loc) => (
                  <li key={loc.href}>
                    <a href={loc.href}>{loc.label}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="srf-sol-footer__col">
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
                  <a href="https://fulfillment.shiprocket.in/pricing/">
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

              <h4 className="srf-sol-mt-sub">Quick Guides</h4>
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

            <div className="srf-sol-footer__col">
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

            <div className="srf-sol-footer__col">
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

              <h4 className="srf-sol-mt-sub">Support</h4>
              <ul>
                <li>
                  <a href="https://support.shiprocket.in/support/home">
                    Help Center
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="srf-sol-footer__bottom">
            <p>© 2026 Shiprocket Fulfillment. All rights reserved.</p>
            <div className="srf-sol-legal-links">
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

export default ShiprocketFulfillmentSolutionsPage;
