import React, { useEffect, useState } from "react";
import "../styles/Network.css";

interface NavDropdownItem {
  label: string;
  description?: string;
  href: string;
  icon: string;
  external?: boolean;
}

interface RegionTabItem {
  id: "north" | "south" | "east" | "west";
  label: string;
  heading: string;
  bullets: string[];
  posterSrc: string;
  videoSrc?: string;
}

interface NetworkAdvantageItem {
  id: string;
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  bgTint: string;
  reverse?: boolean;
}

interface NetworkBlogCardItem {
  title: string;
  categories: { label: string; href: string }[];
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
  { label: "Solutions", href: "/fulfillment/solutions" },
  { label: "Rush", href: "/fulfillment/rush" },
  { label: "Pricing", href: "/pricing" },
  {
    label: "Network",
    href: "/fulfillment/network",
    isCurrent: true,
  },
  {
    label: "Channel Integrations",
    href: "/partners/channel-integrations",
  },
  { label: "Blog", href: "./pages/Resources/Blog" },
];

const REGION_TABS: RegionTabItem[] = [
  {
    id: "north",
    label: "North",
    heading: "42+ Fulfillment Centers",
    bullets: [
      "PAN India fulfillment network",
      "Same/next day & 4-hour delivery",
      "Strategic inventory distribution",
      "Technology-driven operations",
    ],
    posterSrc:
      "https://fulfillment.shiprocket.in/wp-content/uploads/2023/06/map1.svg",
    videoSrc:
      "https://d2lewffsa8rdxy.cloudfront.net/wp-content/uploads/2023/07/Map_01-new.webm",
  },
  {
    id: "south",
    label: "South",
    heading: "42+ Fulfillment Centers",
    bullets: [
      "PAN India fulfillment network",
      "Same/next day & 4-hour delivery",
      "Strategic inventory distribution",
      "Technology-driven operations",
    ],
    posterSrc:
      "https://fulfillment.shiprocket.in/wp-content/uploads/2023/06/map2.svg",
  },
  {
    id: "east",
    label: "East",
    heading: "42+ Fulfillment Centers",
    bullets: [
      "PAN India fulfillment network",
      "Same/next day & 4-hour delivery",
      "Strategic inventory distribution",
      "Technology-driven operations",
    ],
    posterSrc:
      "https://fulfillment.shiprocket.in/wp-content/uploads/2023/06/map3.svg",
    videoSrc:
      "https://d2lewffsa8rdxy.cloudfront.net/wp-content/uploads/2023/07/Map_04-new.webm",
  },
  {
    id: "west",
    label: "West",
    heading: "42+ Fulfillment Centers",
    bullets: [
      "PAN India fulfillment network",
      "Same/next day & 4-hour delivery",
      "Strategic inventory distribution",
      "Technology-driven operations",
    ],
    posterSrc:
      "https://fulfillment.shiprocket.in/wp-content/uploads/2023/06/map4.svg",
    videoSrc:
      "https://d2lewffsa8rdxy.cloudfront.net/wp-content/uploads/2023/07/Map_03-new.webm",
  },
];

const NETWORK_ADVANTAGES: NetworkAdvantageItem[] = [
  {
    id: "lower-costs",
    title: "Upto 20% Lower Costs",
    description:
      "Save money by reducing the distance between the buyer and your warehouse.",
    imageSrc:
      "https://d2lewffsa8rdxy.cloudfront.net/wp-content/uploads/2023/07/n1.webp",
    imageAlt: "Upto 20% Lower Costs",
    bgTint: "#f0f5fc",
    reverse: false,
  },
  {
    id: "same-next-day",
    title: "Same Day and Next Day Delivery",
    description:
      "Boost your conversion rate by offering express delivery options to your buyers.",
    imageSrc:
      "https://d2lewffsa8rdxy.cloudfront.net/wp-content/uploads/2023/07/n2.webp",
    imageAlt: "Same Day and Next Day Delivery",
    bgTint: "#ffffff",
    reverse: true,
  },
  {
    id: "24-7-fulfillment",
    title: "24/7 Order Fulfillment",
    description:
      "Your orders are prioritized and fulfilled 24/7, so your business never sleeps.",
    imageSrc:
      "https://d2lewffsa8rdxy.cloudfront.net/wp-content/uploads/2023/07/n3.webp",
    imageAlt: "24/7 Order Fulfillment",
    bgTint: "#f2fbfe",
    reverse: false,
  },
  {
    id: "pincode-coverage",
    title: "24000+ Pin Code Coverage",
    description:
      "Ship to remote locations easily and at reasonable rates via multiple carriers.",
    imageSrc:
      "https://d2lewffsa8rdxy.cloudfront.net/wp-content/uploads/2023/07/n4.webp",
    imageAlt: "24000+ Pin Code Coverage",
    bgTint: "#ffffff",
    reverse: true,
  },
  {
    id: "buyer-experience",
    title: "Better Buyer Experience",
    description:
      "Drive repeat purchases by providing a prime-like delivery experience.",
    imageSrc:
      "https://d2lewffsa8rdxy.cloudfront.net/wp-content/uploads/2023/07/n5.webp",
    imageAlt: "Better Buyer Experience",
    bgTint: "#fdfbed",
    reverse: false,
  },
];

const NETWORK_BLOGS: NetworkBlogCardItem[] = [
  {
    title: "16 Best Logistics Companies in India (For 2025)",
    categories: [
      {
        label: "Fulfillment Operations",
        href: "https://fulfillment.shiprocket.in/blog/category/fulfillment-operations/",
      },
    ],
    url: "https://fulfillment.shiprocket.in/blog/best-logistics-company-in-india/",
    imageSrc:
      "https://d2lewffsa8rdxy.cloudfront.net/wp-content/uploads/2022/11/Best-Logistics-Company-in-India.jpg",
    imageAlt: "logistics company in India",
  },
  {
    title: "How A Better Logistics System Can Help Improve Supply Chain",
    categories: [
      {
        label: "Inventory Management",
        href: "https://fulfillment.shiprocket.in/blog/category/inventory-management/",
      },
      {
        label: "Warehousing",
        href: "https://fulfillment.shiprocket.in/blog/category/warehouse-management/",
      },
    ],
    url: "https://fulfillment.shiprocket.in/blog/efficient-logistics-system-for-supply-chain/",
    imageSrc:
      "https://d2lewffsa8rdxy.cloudfront.net/wp-content/uploads/2021/11/Logistics-System.jpg",
    imageAlt: "Logistics System",
  },
  {
    title: "How Can 3PL Fulfillment Providers Improve Last-Mile Delivery?",
    categories: [
      {
        label: "Fulfillment Operations",
        href: "https://fulfillment.shiprocket.in/blog/category/fulfillment-operations/",
      },
    ],
    url: "https://fulfillment.shiprocket.in/blog/improve-last-mile-delivery-3pl-fulfillment/",
    imageSrc:
      "https://d2lewffsa8rdxy.cloudfront.net/wp-content/uploads/2021/09/6th-Sep-SRF-Blog.jpg",
    imageAlt: "Last-Mile Delivery",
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

const ShiprocketFulfillmentNetworkPage: React.FC = () => {
  const [activeRegion, setActiveRegion] = useState<
    "north" | "south" | "east" | "west"
  >("north");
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
      "Robust Network of Fulfillment Centers for Seamless Order Fulfillment - Shiprocket Fulfillment";
  }, []);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const currentRegionItem =
    REGION_TABS.find((tab) => tab.id === activeRegion) || REGION_TABS[0];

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
      "Thank you! Our fulfillment network team will reach out shortly."
    );
  };

  return (
    <div id="page" className="srf-net-page submenuEnable">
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
                        href="https://www.youtube.com/watch?v=qOmyJ0U7c34"
                        target="_blank"
                        rel="noopener noreferrer"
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
                href="pages/login"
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
      <div className="srf-net-subbar">
        <div className="sra-inner srf-net-subbar__inner">
          <a href="/" className="srf-net-subbar__brand">
            <img
              src="https://fulfillment.shiprocket.in/wp-content/uploads/2023/07/srfLogo-1.svg"
              alt="srfLogo"
              width={3289}
              height={783}
            />
          </a>

          <nav
            className="srf-net-subbar__nav"
            aria-label="Shiprocket Fulfillment Network Navigation"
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
              className="srf-net-enquire-btn"
              onClick={() => setPopupOpen(true)}
            >
              Enquire Now
            </button>
          </nav>
        </div>
      </div>

      <main className="srf-net-main">
        {/* 1. Hero & Regional Fulfillment Map Tabs */}
        <section className="srf-net-hero">
          <div className="sra-inner">
            <div className="srf-net-hero__header">
              <h1>
                <span className="srf-net-accent">Get closer than ever</span>{" "}
                <br />
                to your customers
              </h1>
            </div>

            <div
              className="srf-net-region-tabs"
              role="tablist"
              aria-label="Fulfillment Regions"
            >
              {REGION_TABS.map((tab) => {
                const isCurrent = tab.id === activeRegion;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isCurrent}
                    className={`srf-net-region-tab ${
                      isCurrent ? "is-current" : ""
                    }`}
                    onClick={() => setActiveRegion(tab.id)}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="srf-net-map-card">
              <div className="srf-net-map-card__media">
                {currentRegionItem.videoSrc ? (
                  <video
                    key={currentRegionItem.id}
                    poster={currentRegionItem.posterSrc}
                    autoPlay
                    loop
                    muted
                    playsInline
                  >
                    <source
                      src={currentRegionItem.videoSrc}
                      type="video/webm"
                    />
                  </video>
                ) : (
                  <img
                    src={currentRegionItem.posterSrc}
                    alt={`${currentRegionItem.label} fulfillment network map`}
                  />
                )}
              </div>

              <div className="srf-net-map-card__copy">
                <h3>{currentRegionItem.heading}</h3>
                <ul>
                  {currentRegionItem.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
                <button
                  type="button"
                  className="srf-net-purple-btn"
                  onClick={() => setPopupOpen(true)}
                >
                  Get started
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Grow Your Business Faster Than Ever (5 Advantage Blocks) */}
        <section className="srf-net-advantages">
          <div className="sra-inner">
            <div className="srf-net-advantages__header">
              <h2>
                <span className="srf-net-accent">Grow your business</span>{" "}
                faster than ever
              </h2>
              <p>
                Scale profitably using our widespread network of fulfillment
                centers, 24/7 order <br />
                fulfillment operations and multi-carrier shipping solutions.
              </p>
            </div>

            <div className="srf-net-advantages__stack">
              {NETWORK_ADVANTAGES.map((adv) => (
                <div
                  key={adv.id}
                  style={{ backgroundColor: adv.bgTint }}
                  className={`srf-net-adv-row ${
                    adv.reverse ? "is-reverse" : ""
                  }`}
                >
                  <div className="srf-net-adv-row__copy">
                    <h3>{adv.title}</h3>
                    <p>{adv.description}</p>
                  </div>
                  <div className="srf-net-adv-row__img">
                    <img src={adv.imageSrc} alt={adv.imageAlt} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Homemade Love Case Study Video Block */}
        <section className="srf-net-case-video">
          <div className="sra-inner">
            <h2>
              How Shiprocket Fulfillment{" "}
              <span className="srf-net-accent">
                empowered <br />
                Homemade Love
              </span>{" "}
              to scale its operations
            </h2>

            <div className="srf-net-video-frame">
              <a
                href="https://www.youtube.com/watch?v=qOmyJ0U7c34"
                target="_blank"
                rel="noopener noreferrer"
              >
                <img
                  src="https://d2lewffsa8rdxy.cloudfront.net/wp-content/uploads/2023/06/n6.webp"
                  alt="Homemade Love fulfillment case study"
                  width={1914}
                  height={1020}
                />
                <span className="srf-net-play-pill">▶ Watch Case Study</span>
              </a>
            </div>
          </div>
        </section>

        {/* 4. Suggested Readings */}
        <section className="srf-net-blogs">
          <div className="sra-inner">
            <h2>Suggested readings</h2>

            <div className="srf-net-blogs__grid">
              {NETWORK_BLOGS.map((post) => (
                <article key={post.url} className="srf-net-blog-card">
                  <a href={post.url} className="srf-net-blog-card__img">
                    <img
                      src={post.imageSrc}
                      alt={post.imageAlt}
                      width={1200}
                      height={675}
                    />
                  </a>
                  <div className="srf-net-blog-card__body">
                    <div className="srf-net-blog-cats">
                      {post.categories.map((cat) => (
                        <a key={cat.href} href={cat.href}>
                          {cat.label}
                        </a>
                      ))}
                    </div>
                    <h3>
                      <a href={post.url}>{post.title}</a>
                    </h3>
                    <a href={post.url} className="srf-net-blog-more">
                      Know More ↗
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Bottom CTA Banner */}
        <section className="srf-net-bottom-cta">
          <div className="sra-inner">
            <div className="srf-net-bottom-cta__box">
              <div className="srf-net-bottom-cta__copy">
                <h2>
                  Let’s make order fulfillment <br />
                  <span className="srf-net-accent-light">better</span>
                </h2>
                <button
                  type="button"
                  className="srf-net-white-btn"
                  onClick={() => setPopupOpen(true)}
                >
                  Talk to an expert
                </button>
              </div>
              <div className="srf-net-bottom-cta__media">
                <img
                  src="https://d2lewffsa8rdxy.cloudfront.net/wp-content/uploads/2023/06/n7.webp"
                  alt="Let's make order fulfillment better"
                  width={828}
                  height={714}
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Enquiry Callback Modal */}
      {popupOpen && (
        <div
          className="srf-net-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Get a callback from our expert"
        >
          <div className="srf-net-modal">
            <div className="srf-net-modal__top">
              <h3>Get a callback from our expert within minutes</h3>
              <button
                type="button"
                className="srf-net-modal__close"
                aria-label="Close modal"
                onClick={() => setPopupOpen(false)}
              >
                ✕
              </button>
            </div>

            <form className="srf-net-modal__form" onSubmit={handleEnquirySubmit}>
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
                className="srf-net-purple-btn srf-net-full-btn"
              >
                Submit
              </button>

              {formFeedback && (
                <p className="srf-net-modal__msg" role="status">
                  {formFeedback}
                </p>
              )}
            </form>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="srf-net-footer" role="contentinfo">
        <div className="sra-inner">
          <div className="srf-net-footer__top">
            <div className="srf-net-footer__brand">
              <img
                src="https://d2lewffsa8rdxy.cloudfront.net/wp-content/uploads/2023/11/SRF-white.png"
                alt="Shiprocket Fulfillment logo"
                className="srf-net-footer__logo"
              />

              <ul className="srf-net-socials">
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

              <div className="srf-net-address">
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

            <div className="srf-net-footer__col">
              <h4>Our Locations</h4>
              <ul>
                {WAREHOUSE_LOCATIONS.map((loc) => (
                  <li key={loc.href}>
                    <a href={loc.href}>{loc.label}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="srf-net-footer__col">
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

              <h4 className="srf-net-mt-sub">Quick Guides</h4>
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

            <div className="srf-net-footer__col">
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

            <div className="srf-net-footer__col">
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

              <h4 className="srf-net-mt-sub">Support</h4>
              <ul>
                <li>
                  <a href="https://support.shiprocket.in/support/home">
                    Help Center
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="srf-net-footer__bottom">
            <p>© 2026 Shiprocket Fulfillment. All rights reserved.</p>
            <div className="srf-net-legal-links">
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

export default ShiprocketFulfillmentNetworkPage;
