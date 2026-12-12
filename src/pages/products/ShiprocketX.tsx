import CompactFooter from "../../components/Layout/CompactFooter";
import React, { useState } from 'react';
import './ShiprocketX.css';

interface SubItem {
  title: string;
  description?: string;
  href: string;
  icon?: string;
  external?: boolean;
}

interface NavCategory {
  title: string;
  icon?: string;
  items: SubItem[];
}

interface TopNavItem {
  label: string;
  href?: string;
  categories?: NavCategory[];
}

const MAIN_NAV_ITEMS: TopNavItem[] = [
  {
    label: 'Products',
    categories: [
      {
        title: 'Shipping',
        icon: 'https://sr-website.shiprocket.in/wp-content/uploads/2024/11/h1.svg',
        items: [
          {
            title: 'Domestic Shipping',
            description: 'Shipping to 19,000+ unique pin codes',
            href: '/shipping/',
            icon: 'https://sr-website.shiprocket.in/wp-content/uploads/2023/07/h1.svg',
          },
          {
            title: 'Cargo Shipping',
            description: 'Nationwide B2B & bulk shipping',
            href: '/products/cargo',
            icon: 'https://sr-website.shiprocket.in/wp-content/uploads/2024/11/h4.svg',
          },
          {
            title: 'Quick',
            description: 'Speedy local deliveries at low costs',
            href: '/products/quick',
            icon: 'https://sr-website.shiprocket.in/wp-content/uploads/2023/07/h6.svg',
          },
          {
            title: 'Fulfillment',
            description: 'Warehousing, packaging & shipping services',
            href: '/products/fulfillment',
            icon: 'https://sr-website.shiprocket.in/wp-content/uploads/2024/11/h11.svg',
          },
        ],
      },
      {
        title: 'CROSS-BORDER',
        icon: 'https://sr-website.shiprocket.in/wp-content/uploads/2024/11/menu-icon-product-9.svg',
        items: [
          {
            title: 'ShipX',
            description: 'Shipping to 220+ countries & territories',
            href: '/products/shiprocketx',
            icon: 'https://sr-website.shiprocket.in/wp-content/uploads/2024/11/ShipX.svg',
          },
          {
            title: 'CargoX',
            description: 'Cross-border B2B & bulk shipping',
            href: '/products/cargox',
            icon: 'https://sr-website.shiprocket.in/wp-content/uploads/2024/11/cargox.svg',
          },
          {
            title: 'OceanX',
            description: 'Seamless FCL & LCL ocean freight',
            href: '/products/oceanx',
            icon: 'https://sr-website.shiprocket.in/wp-content/uploads/2026/08/OceanXIcon.svg',
            external: true,
          },
          {
            title: 'Connect',
            description: 'Send personal packages worldwide, hassle-free',
            href: '/products/connect',
            icon: 'https://sr-website.shiprocket.in/wp-content/uploads/2026/08/connectIcon.svg',
          },
        ],
      },
      {
        title: 'GROWTH & MARKETING',
        items: [
          {
            title: 'fastrr By Shiprocket',
            description: "India's first AI Native Pre-Order Suite",
            href: '/products/fastrr',
            icon: 'https://sr-website.shiprocket.in/wp-content/uploads/2026/07/favicon.png',
          },
          {
            title: 'Promise',
            description: 'EDD and trust badges for eCommerce',
            href: '/products/promise',
            icon: 'https://sr-website.shiprocket.in/wp-content/uploads/2024/05/promise-02-svg.svg',
          },
          {
            title: 'ONDC',
            description: 'Enhanced digital visibility with ONDC',
            href: '/products/ondc',
            icon: 'https://sr-website.shiprocket.in/wp-content/uploads/2024/11/SR-Quick-Icon.svg',
          },
        ],
      },
      {
        title: 'FINANCIAL SERVICES',
        items: [
          {
            title: 'Capital',
            description: 'Financial services support',
            href: '/products/capital',
            icon: 'https://sr-website.shiprocket.in/wp-content/uploads/2023/07/h3.svg',
          },
          {
            title: 'Credit Score',
            description: 'Credit score for free',
            href: 'https://capital-web.shiprocket.in/check-score/',
            icon: 'https://sr-website.shiprocket.in/wp-content/uploads/2024/11/CREDIT-SCORE-1.svg',
            external: true,
          },
        ],
      },
      {
        title: 'AI ENABLED PRODUCTS',
        items: [
          {
            title: 'Sense',
            description: 'Turning Data into Power with APIs',
            href: '/products/sense',
            icon: 'https://sr-website.shiprocket.in/wp-content/uploads/2024/11/sense-.svg',
          },
          {
            title: 'Voice AI',
            description: 'Build voice into anything you create',
            href: '/products/voice',
            icon: 'https://sr-website.shiprocket.in/wp-content/uploads/2025/11/ai-voice-icon.svg',
            external: true,
          },
          {
            title: 'Trends',
            description: 'Consumer Behaviour and eCommerce Analytics',
            href: '/products/trends',
            icon: 'https://sr-website.shiprocket.in/wp-content/uploads/2024/11/SR-Trends-Icon.svg',
          },
        ],
      },
      {
        title: 'VALUE ADDED SERVICES',
        items: [
          { title: 'Delivery Boost', href: '/products/delivery-boost' },
          { title: 'Dark Stores', href: '/products/darkstore' },
          { title: 'Delight Tracking', href: '/products/delight-tracking' },
          { title: 'Instant COD', href: '/instant-cod/' },
          { title: 'Instant Pick Up', href: '/products/instant-pickup' },
          { title: 'Shiprocket Prime', href: '/products/shiprocket-prime' },
          { title: 'Omuni', href: 'https://omuni.com/' },
          { title: 'Packaging', href: '/products/packaging' },
          { title: 'Co-Pilot', href: '/products/copilot' },
          { title: 'Returns Management', href: '/post-purchase-tracking/' },
        ],
      },
    ],
  },
  {
    label: 'Platform',
    categories: [
      {
        title: 'Features',
        items: [
          {
            title: 'Cash on Delivery',
            href: '/platform/cash-on-delivery',
            icon: 'https://sr-website.shiprocket.in/wp-content/uploads/2023/03/menuIconPlatform-7.svg',
          },
          {
            title: 'Serviceable Pincodes',
            href: '/platform/serviceable-pincodes',
            icon: 'https://sr-website.shiprocket.in/wp-content/uploads/2023/03/menuIconPlatform-6.svg',
          },
          {
            title: 'API Integration',
            href: '/platform/api-integration',
            icon: 'https://sr-website.shiprocket.in/wp-content/uploads/2023/03/menuIconPlatform-5.svg',
          },
          {
            title: 'Multiple Pickup Locations',
            href: '/platform/multiple-pickup',
            icon: 'https://sr-website.shiprocket.in/wp-content/uploads/2023/03/menuIconPlatform-4.svg',
          },
          {
            title: 'Print Shipping Labels',
            href: '/platform/print-shipping-labels',
            icon: 'https://sr-website.shiprocket.in/wp-content/uploads/2023/03/menuIconPlatform-3.svg',
          },
          {
            title: 'Email SMS Notification',
            href: '/platform/email-sms-notification',
            icon: 'https://sr-website.shiprocket.in/wp-content/uploads/2023/03/menuIconPlatform-2.svg',
          },
          {
            title: 'Amazon Self-Ship',
            href: '/platform/amazon-self-ship',
            icon: 'https://sr-website.shiprocket.in/wp-content/uploads/2023/03/menuIconPlatform-1.svg',
          },
          { title: 'All Features', href: '/platform/all-features' },
        ],
      },
    ],
  },
  {
    label: 'Pricing',
    href: '/pricing',
  },
  {
    label: 'Partners',
    categories: [
      {
        title: 'Integrations',
        items: [
          {
            title: 'Carrier Integration',
            description: 'Connect multiple courier partners and automate shipping.',
            href: '/partners/carrier-integrations',
            icon: 'https://sr-website.shiprocket.in/wp-content/uploads/2026/03/ci.svg',
          },
          {
            title: 'Channel Integration',
            description: 'Integrate with your store & OMS for shipping automation.',
            href: '/partners/channel-integrations',
            icon: 'https://sr-website.shiprocket.in/wp-content/uploads/2026/03/t1.svg',
          },
        ],
      },
      {
        title: 'Partner Program',
        items: [
          {
            title: 'Become a Partner',
            description: 'Collaborate with Shiprocket and unlock new growth opportunities.',
            href: '/partners/become-a-partner',
            icon: 'https://sr-website.shiprocket.in/wp-content/uploads/2026/03/Frame-1707478292.png',
          },
        ],
      },
    ],
  },
  {
    label: 'Track Order',
    href: '/track-order',
  },
  {
    label: 'Resources',
    categories: [
      {
        title: 'Product Help',
        items: [
          {
            title: 'Shipping Rate Calculator',
            href: '/resources/shipping-rate-calculator',
            icon: 'https://sr-website.shiprocket.in/wp-content/uploads/2023/03/menuIocnsResouces-9.svg',
          },
          {
            title: 'Volumetric Weight Calculator',
            href: '/resources/volumetric-weight-calculator',
            icon: 'https://sr-website.shiprocket.in/wp-content/uploads/2023/03/menuIocnsResouces-8.svg',
          },
          {
            title: 'Free eCommerce Tools',
            href: '/resources/free-ecommerce-tools',
            icon: 'https://sr-website.shiprocket.in/wp-content/uploads/2024/06/tools.svg',
          },
          {
            title: 'Knowledge Base',
            href: 'https://support.shiprocket.in/support/home',
            icon: 'https://sr-website.shiprocket.in/wp-content/uploads/2023/03/Group-33086.svg',
            external: true,
          },
          {
            title: 'Developers',
            href: '/resources/developers',
            icon: 'https://sr-website.shiprocket.in/wp-content/uploads/2023/03/menuIocnsResouces-6.svg',
          },
        ],
      },
      {
        title: 'Learn',
        items: [
          {
            title: 'Blog',
            href: '/resources/blog',
            icon: 'https://sr-website.shiprocket.in/wp-content/uploads/2023/03/menuIocnsResouces-5.svg',
          },
          {
            title: 'Ebook',
            href: '/resources/ebooks',
            icon: 'https://sr-website.shiprocket.in/wp-content/uploads/2023/03/menuIocnsResouces-4.svg',
          },
          {
            title: 'Encyclopedia',
            href: '/resources/encyclopedia',
            icon: 'https://sr-website.shiprocket.in/wp-content/uploads/2023/03/menuIocnsResouces-3.svg',
          },
          {
            title: 'Videos and Podcast',
            href: '/resources/videos-and-podcasts',
            icon: 'https://sr-website.shiprocket.in/wp-content/uploads/2023/03/menuIocnsResouces-2.svg',
          },
          {
            title: "FAQ's",
            href: '/resources/faq',
            icon: 'https://sr-website.shiprocket.in/wp-content/uploads/2023/03/menuIocnsResouces-7.svg',
          },
        ],
      },
    ],
  },
  {
    label: 'Investors',
    href: '/investors/',
  },
];

const SUB_NAV_ITEMS = [
  { label: 'Overview', href: '/products/shiprocketx', active: true },
  { label: 'Channel Integrations', href: '/shiprocketx/channel-integrations' },
  {
    label: 'Resources',
    children: [
      { label: 'Blog', href: '/shiprocketx/blog' },
      { label: 'Prohibited Goods', href: '/shiprocketx/prohibited-items' },
      {
        label: 'Integrating Marketplace & eCommerce Store',
        href: '/shiprocketx/integration-guide',
      },
      { label: 'Getting Started', href: '/shiprocketx/getting-started' },
      { label: 'Book and Process Shipments', href: '/x/guides/how-to-book-and-process-shipments/' },
      { label: 'Terms & Conditions', href: '/shiprocketx/terms' },
    ],
  },
  {
    label: 'Top Location',
    children: [
      { label: 'India To UK', href: '/shiprocketx/india-to-uk"' },
      { label: 'India To USA', href: '/shiprocketx/india-to-usa' },
      { label: 'India To Australia', href: 'https://www.shiprocket.in/shipping-from-india-to-australia/' },
      { label: 'India To Canada', href: '/shiprocketx/india-to-canada' },
      { label: 'India To Germany', href: 'https://www.shiprocket.in/shipping-from-india-to-germany/' },
      { label: 'India To UAE', href: 'https://www.shiprocket.in/shipping-from-india-to-uae/' },
      { label: 'India To Russia', href: '/shiprocketx/india-to-russia' },
      { label: 'India To Singapore', href: 'https://www.shiprocket.in/shipping-from-india-to-singapore/' },
      { label: 'India To New Zealand', href: 'https://www.shiprocket.in/shipping-from-india-to-new-zealand/' },
    ],
  },
  { label: 'Shipping Rate Calculator', href: '/x/shipping-rate-calculator/' },
  { label: 'Try for free', href: '/products/shiprocketx' },
];

const SOLUTIONS_CARDS = [
  {
    logo: 'https://sr-website.shiprocket.in/wp-content/uploads/2024/02/shipX.svg',
    description:
      'Ship your international orders to over 220+ countries and territories with India’s leading cross border shipping solution',
    href: '/products/shiprocketx',
    external: false,
  },
  {
    logo: 'https://sr-website.shiprocket.in/wp-content/uploads/2024/02/cargoX.svg',
    description:
      'Access transparent door-to-door B2B deliveries via air from India to anywhere, with no weight restrictions',
    href: '/products/cargox',
    external: false,
  },
  {
    logo: 'https://sr-website-01.shiprocket.in/sr-website/OceanX-MGDSj3.png',
    description:
      'Ship your cargo across the globe with reliable FCL & LCL ocean freight solutions, from door to door, port to port and beyond.',
    href: 'https://xborder.shiprocket.in/marine',
    external: true,
  },
  {
    logo: 'https://sr-website-01.shiprocket.in/sr-website/ConnectSR-aEjQaB.png',
    description:
      'Send personal shipments worldwide with ease — from excess baggage to essentials, all through one simple app.',
    href: '/products/connect',
    external: false,
  },
];

const BLOG_ARTICLES = [
  {
    title: 'How to Export from Tier 2 and Tier 3 Cities in India',
    category: 'Shiprocket X',
    readTime: '11 min read',
    date: 'November 22, 2026',
    author: 'Ranjeet Sharma',
    role: 'Senior Specialist @ Shiprocket',
    image:
      'https://sr-website.shiprocket.in/wp-content/uploads/2026/11/international-shipping-from-tier-2-cities-in-india-768x402.webp',
    avatar: 'https://sr-website.shiprocket.in/wp-content/uploads/2024/12/ranjeet-150x150.webp',
    href: 'https://www.shiprocket.in/blog/export-from-tier-2-cities/',
  },
  {
    title: 'Customer Refused to Pay Customs Duty? What Happens Next',
    category: 'Shiprocket X',
    readTime: '11 min read',
    date: 'November 21, 2026',
    author: 'Ranjeet Sharma',
    role: 'Senior Specialist @ Shiprocket',
    image:
      'https://sr-website.shiprocket.in/wp-content/uploads/2026/11/What-Happens-When-a-Customer-Refuses-to-Pay-Customs-Duty-768x402.webp',
    avatar: 'https://sr-website.shiprocket.in/wp-content/uploads/2024/12/ranjeet-150x150.webp',
    href: 'https://www.shiprocket.in/blog/customer-refused-to-pay-customs-duty/',
  },
  {
    title: 'Find International Buyers: How to Validate Export Demand',
    category: 'Shiprocket X',
    readTime: '15 min read',
    date: 'November 20, 2026',
    author: 'Ranjeet Sharma',
    role: 'Senior Specialist @ Shiprocket',
    image:
      'https://sr-website.shiprocket.in/wp-content/uploads/2026/11/find-international-buyers-768x402.webp',
    avatar: 'https://sr-website.shiprocket.in/wp-content/uploads/2024/12/ranjeet-150x150.webp',
    href: 'https://www.shiprocket.in/blog/how-to-find-international-buyers/',
  },
];

const COUNTRY_ROUTES = [
  { label: 'Ship from India to Australia', href: '/shipping-from-india-to-australia/' },
  { label: 'Ship from India to UAE', href: '/shipping-from-india-to-uae/' },
  { label: 'Ship from India to United Kingdom', href: '/shipping-from-india-to-united-kingdom/' },
  { label: 'Ship from India to Singapore', href: '/shipping-from-india-to-singapore/' },
  { label: 'Ship from India to Canada', href: '/shipping-from-india-to-canada/' },
  { label: 'Ship from India to USA', href: '/shipping-from-india-to-usa/' },
];

const SHIPPING_SOLUTIONS = [
  {
    logo: 'https://sr-website-01.shiprocket.in/sr-website/srxeconomy-H4Lppf.png',
    text: 'Cost-efficient shipping to the US, UK, Canada & ROW in 12–15 business days.',
  },
  {
    logo: 'https://sr-website-01.shiprocket.in/sr-website/srxddp-K7n91T.png',
    text: 'Duty-paid shipping with hassle-free customs clearance — delivers to the US in 10–12 days and Canada in 12–15 days.',
  },
  {
    logo: 'https://sr-website-01.shiprocket.in/sr-website/srxddpplus-8M9sT9.png',
    text: 'Duty-paid shipping with dead-weight-only pricing, delivering to the US in 10–12 business days.',
  },
  {
    logo: 'https://sr-website-01.shiprocket.in/sr-website/srxpremiumpro-gF5EiG.png',
    text: 'Expedited international shipping built for businesses that need faster deliveries.',
  },
  {
    logo: 'https://sr-website-01.shiprocket.in/sr-website/srxpremiumbooks-JKHpQA.png',
    text: 'A dedicated shipping solution for books and printed materials, delivering to the US in 10–12 business days.',
  },
  {
    logo: 'https://sr-website-01.shiprocket.in/sr-website/srxpremiumplus-yIEHNB.png',
    text: 'Premium US shipping with dead-weight-only pricing — ideal for lightweight, high-volume shipments in 10–12 business days.',
  },
];

const FEATURE_BLOCKS = [
  {
    boldTitle: 'Hassle-free',
    gradientTitle: 'customs clearance',
    description:
      'With transparent billing & tax compliance, we ensure you always export your shipments effortlessly. Zero paperwork hassles.',
    image: 'https://sr-website.shiprocket.in/wp-content/uploads/2024/01/2-1.webp',
    imageFirst: false,
  },
  {
    boldTitle: 'Speedy',
    gradientTitle: 'international delivery',
    description:
      'Your orders are processed through automated workflows, helping you deliver your international orders more efficiently.',
    image: 'https://sr-website.shiprocket.in/wp-content/uploads/2024/01/3-1.webp',
    imageFirst: true,
  },
  {
    boldTitle: 'Real-time',
    gradientTitle: 'updates',
    description:
      'Get closer to your customers wherever they are. Keep them informed and assured at every step through Email & WhatsApp*',
    image: 'https://sr-website.shiprocket.in/wp-content/uploads/2024/01/4-1.webp',
    imageFirst: false,
  },
  {
    boldTitle: 'Insightful',
    gradientTitle: 'analytics dashboard',
    description:
      'Take data-backed decisions. View your shipping metrics, courier performance, country-wise distribution, bestsellers & buyer persona in one glance on the ShiprocketX dashboard.',
    image: 'https://sr-website.shiprocket.in/wp-content/uploads/2024/01/Updated-1-1.png',
    imageFirst: true,
  },
  {
    boldTitle: 'Worldwide',
    gradientTitle: 'business reach',
    description:
      'Become a successful global brand real fast. Grow your customer base with our widespread courier network spanning 220+ countries & territories',
    image: 'https://sr-website.shiprocket.in/wp-content/uploads/2024/01/updated2.png',
    imageFirst: false,
  },
  {
    boldTitle: 'Branded',
    gradientTitle: 'tracking page',
    description:
      'Build loyalty through a customisable tracking page. Showcase your logo, recommend products, announce sales & collect customer feedback.',
    image: 'https://sr-website.shiprocket.in/wp-content/uploads/2024/01/7-1.webp',
    imageFirst: true,
  },
  {
    boldTitle: 'Shipment',
    gradientTitle: 'security cover',
    description:
      'Safeguard your shipments against in-transit risks. Claim upto INR 5000* in an unlikely event of damage or loss on the way.',
    image: 'https://sr-website.shiprocket.in/wp-content/uploads/2024/01/8-1.webp',
    imageFirst: false,
    titleFirstGradient: true,
  },
  {
    boldTitle: 'Simplified',
    gradientTitle: 'returns management',
    description:
      'Stay in control of your return shipments. Have them picked up timely & keep them ready nearby for your upcoming orders.',
    image: 'https://sr-website.shiprocket.in/wp-content/uploads/2024/01/9-1.webp',
    imageFirst: true,
  },
  {
    boldTitle: 'Dedicated',
    gradientTitle: 'account manager',
    description:
      'Leave your worries and concerns to our experienced cross-border experts. Get prioritised support & quick resolution.',
    image: 'https://sr-website.shiprocket.in/wp-content/uploads/2024/01/10.webp',
    imageFirst: false,
  },
];

const INTEGRATION_LOGOS = [
  'https://sr-website.shiprocket.in/wp-content/uploads/2023/09/Image-335.webp',
  'https://sr-website.shiprocket.in/wp-content/uploads/2023/07/Amazon-Logo.webp',
  'https://sr-website.shiprocket.in/wp-content/uploads/2023/09/800px-EBay_logo.svg.webp',
  'https://sr-website.shiprocket.in/wp-content/uploads/2023/09/Image-334.webp',
];

const TiltArrow: React.FC = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path
      d="M4.5 11.5L11.5 4.5M11.5 4.5H5.5M11.5 4.5V10.5"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const ShiprocketXPage: React.FC = () => {
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [openSubDropdown, setOpenSubDropdown] = useState<string | null>(null);
  const [activeSolutionTab, setActiveSolutionTab] = useState(0);

  // Hero OTP Signup Widget State
  const [mobile, setMobile] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [otpDigits, setOtpDigits] = useState(['', '', '', '', '', '']);
  const [otpVerifiedMsg, setOtpVerifiedMsg] = useState('');

  // Magazine Popup State
  const [popupOpen, setPopupOpen] = useState(false);
  const [magForm, setMagForm] = useState({ name: '', email: '', phone: '' });
  const [magSubmitted, setMagSubmitted] = useState(false);

  const isValidMobile = /^[6-9]\d{9}$/.test(mobile);

  const handleOtpDigitChange = (index: number, value: string) => {
    const clean = value.replace(/\D/g, '').slice(0, 1);
    const updated = [...otpDigits];
    updated[index] = clean;
    setOtpDigits(updated);
    if (clean && index < 5) {
      const next = document.getElementById(`srx-otp-${index + 1}`);
      next?.focus();
    }
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (otpDigits.join('').length === 6) {
      setOtpVerifiedMsg('Phone number verified! Redirecting to ShiprocketX...');
    }
  };

  const handleMagazineSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setMagSubmitted(true);
    window.open(
      'https://sr-website-01.shiprocket.in/sr-website/SRX-magazine-all-pages-LFwzbg.pdf',
      '_blank'
    );
  };

  return (
    <div id="page" className="srx-site">
      {/* PRIMARY HEADER */}
      <header className="srx-header srx-primary-header" role="navigation">
        <div className="srx-container">
          <div className="srx-header-row">
            <div className="srx-header-left">
              <a href="/" className="srx-brand-logo">
                <img
                  src="https://sr-website-01.shiprocket.in/sr-website/shiprocket_logo-1-TWLqUy.svg"
                  alt="Shiprocket"
                />
              </a>

              <nav className="srx-main-nav">
                <ul className="srx-nav-list">
                  {MAIN_NAV_ITEMS.map((item) => {
                    const hasCategories = Boolean(item.categories?.length);
                    const isOpen = openMenu === item.label;
                    return (
                      <li
                        key={item.label}
                        className={`srx-nav-item ${hasCategories ? 'has-mega' : ''} ${
                          isOpen ? 'is-open' : ''
                        }`}
                        onMouseEnter={() => hasCategories && setOpenMenu(item.label)}
                        onMouseLeave={() => hasCategories && setOpenMenu(null)}
                      >
                        {hasCategories ? (
                          <>
                            <button
                              type="button"
                              className="srx-nav-trigger srx-fluid-nav"
                              onClick={() => setOpenMenu(isOpen ? null : item.label)}
                              aria-expanded={isOpen}
                            >
                              <span>{item.label}</span>
                              <span className="srx-caret">▾</span>
                            </button>

                            {isOpen && (
                              <div
                                className={`srx-mega-dropdown ${
                                  item.label === 'Products' ? 'is-products' : 'is-compact'
                                }`}
                              >
                                <div className="srx-mega-grid">
                                  {item.categories?.map((cat) => (
                                    <div key={cat.title} className="srx-mega-col">
                                      <div className="srx-mega-heading srx-fluid-xs">
                                        {cat.icon && <img src={cat.icon} alt="" />}
                                        <span>{cat.title}</span>
                                      </div>
                                      <ul className="srx-mega-links">
                                        {cat.items.map((sub) => (
                                          <li key={sub.title}>
                                            <a
                                              href={sub.href}
                                              target={sub.external ? '_blank' : undefined}
                                              rel={sub.external ? 'noreferrer' : undefined}
                                            >
                                              {sub.icon && <img src={sub.icon} alt="" />}
                                              <div>
                                                <span className="srx-mega-title srx-fluid-sm-bold">
                                                  {sub.title}
                                                </span>
                                                {sub.description && (
                                                  <p className="srx-mega-desc srx-fluid-xs">
                                                    {sub.description}
                                                  </p>
                                                )}
                                              </div>
                                            </a>
                                          </li>
                                        ))}
                                      </ul>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            )}
                          </>
                        ) : (
                          <a href={item.href} className="srx-nav-link srx-fluid-nav">
                            {item.label}
                          </a>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </nav>
            </div>

            <div className="srx-header-actions">
              <a
                href="https://app.shiprocket.in/newlogin"
                target="_blank"
                rel="noreferrer"
                className="srx-login-btn srx-fluid-nav"
              >
                Log In
              </a>
              <a
                href="/pages/login"
                target="_blank"
                rel="noreferrer"
                className="srx-signup-btn srx-fluid-nav"
              >
                Try for Free
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* SECONDARY SUB-HEADER (SHIPROCKET X) */}
      <header className="srx-header srx-sub-header">
        <div className="srx-container">
          <div className="srx-header-row">
            <a href="/products/shiprocketx" className="srx-sub-logo">
              <img
                src="https://sr-website.shiprocket.in/wp-content/uploads/2024/05/SRX-1.svg"
                alt="Shiprocket X"
              />
            </a>

            <nav className="srx-sub-nav" aria-label="SRX">
              <ul className="srx-sub-list">
                {SUB_NAV_ITEMS.map((sub) => {
                  const isDropdownOpen = openSubDropdown === sub.label;
                  return (
                    <li
                      key={sub.label}
                      className={`srx-sub-item ${sub.active ? 'is-active' : ''} ${
                        sub.children ? 'has-children' : ''
                      }`}
                      onMouseEnter={() => sub.children && setOpenSubDropdown(sub.label)}
                      onMouseLeave={() => sub.children && setOpenSubDropdown(null)}
                    >
                      {sub.children ? (
                        <>
                          <button
                            type="button"
                            className="srx-sub-trigger srx-fluid-subnav"
                            onClick={() =>
                              setOpenSubDropdown(isDropdownOpen ? null : sub.label)
                            }
                          >
                            <span>{sub.label}</span>
                            <span className="srx-caret">▾</span>
                          </button>
                          {isDropdownOpen && (
                            <ul className="srx-sub-dropdown">
                              {sub.children.map((child) => (
                                <li key={child.label}>
                                  <a href={child.href} className="srx-fluid-xs">
                                    {child.label}
                                  </a>
                                </li>
                              ))}
                            </ul>
                          )}
                        </>
                      ) : (
                        <a href={sub.href} className="srx-sub-link srx-fluid-subnav">
                          {sub.label}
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

      {/* HERO SECTION WITH OTP WIDGET */}
      <section
        className="srx-hero-section"
        style={{
          backgroundImage: 'url(https://sr-website-01.shiprocket.in/sr-website/srxBG-DRlRmd.webp)',
        }}
      >
        <div className="srx-container">
          <div className="srx-hero-grid">
            <div className="srx-hero-left">
              <h1 className="srx-hero-title srx-fluid-h1">
                Ship Worldwide.
                <br />
                Grow Beyond Borders.
              </h1>
              <p className="srx-hero-subtitle srx-fluid-body-lg">
                Ship ecommerce orders, parcels and commercial cargo worldwide
                <br />
                starting <strong className="srx-bold-price">₹230/50gm</strong>.
              </p>

              <ul className="srx-hero-highlights srx-fluid-sm">
                <li>
                  Global Air &amp; Marine
                  <br />
                  Network
                </li>
                <li>
                  220+
                  <br />
                  Countries
                </li>
                <li>
                  6+
                  <br />
                  Channel Integration
                </li>
              </ul>
            </div>

            <div className="srx-hero-right">
              <div className="srx-otp-card">
                {!otpSent ? (
                  <div>
                    <h2 className="srx-otp-title srx-fluid-h3">Sign Up for Exclusive Discounts</h2>
                    <div className="srx-phone-box">
                      <span className="srx-phone-prefix srx-fluid-sm-bold">+91</span>
                      <input
                        type="tel"
                        maxLength={10}
                        value={mobile}
                        onChange={(e) => setMobile(e.target.value.replace(/\D/g, ''))}
                        placeholder="Phone Number"
                        className="srx-phone-input srx-fluid-input"
                      />
                    </div>
                    <p className="srx-otp-legal srx-fluid-xs">
                      By clicking on Continue, I accept the{' '}
                      <a
                        href="https://www.shiprocket.in/privacy-policy/"
                        target="_blank"
                        rel="noreferrer"
                      >
                        Privacy Policy
                      </a>{' '}
                      &amp;{' '}
                      <a
                        href="https://www.shiprocket.in/terms-conditions/"
                        target="_blank"
                        rel="noreferrer"
                      >
                        Terms &amp; Conditions
                      </a>
                    </p>
                    <button
                      type="button"
                      disabled={!isValidMobile}
                      onClick={() => setOtpSent(true)}
                      className="srx-otp-submit srx-fluid-btn"
                    >
                      Continue
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleVerifyOtp}>
                    <h2 className="srx-otp-title srx-fluid-h3">Verify Your Phone Number</h2>
                    <p className="srx-otp-sub srx-fluid-xs">
                      Enter the 6 digit OTP sent to +91 {mobile}{' '}
                      <button
                        type="button"
                        onClick={() => setOtpSent(false)}
                        className="srx-edit-phone-btn"
                      >
                        ✏️
                      </button>
                    </p>
                    <div className="srx-otp-digits">
                      {otpDigits.map((digit, idx) => (
                        <input
                          key={idx}
                          id={`srx-otp-${idx}`}
                          type="text"
                          inputMode="numeric"
                          maxLength={1}
                          value={digit}
                          onChange={(e) => handleOtpDigitChange(idx, e.target.value)}
                          className="srx-otp-box srx-fluid-input"
                        />
                      ))}
                    </div>
                    <button
                      type="submit"
                      disabled={otpDigits.join('').length < 6}
                      className="srx-otp-submit srx-fluid-btn"
                    >
                      Verify Number
                    </button>
                    {otpVerifiedMsg && (
                      <p className="srx-otp-success srx-fluid-xs">{otpVerifiedMsg}</p>
                    )}
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ECOMMERCE EXPORTS SIMPLIFIED */}
      <section className="srx-section srx-exports-section">
        <div className="srx-container">
          <div className="srx-two-col">
            <div className="srx-col-text">
              <h3 className="srx-eyebrow srx-fluid-eyebrow">eCommerce exports simplified</h3>
              <h2 className="srx-section-title srx-fluid-h2">
                The easiest <br />
                platform to ship <br />
                <span className="srx-gradient-text">internationally</span>
              </h2>
              <p className="srx-body-text srx-fluid-body">
                Want to discover a whole new world of growth opportunities? ShiprocketX is here to
                help.
              </p>
              <p className="srx-body-text srx-fluid-body">
                Our international shipping platform makes it simpler to serve your international
                customers and make it big in the global arena.
              </p>
            </div>
            <div className="srx-col-media">
              <img
                src="https://sr-website.shiprocket.in/wp-content/uploads/2025/06/srx-scaled.webp"
                alt="ShiprocketX Global Shipping"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ONE WORLD, MANY SOLUTIONS */}
      <section id="OneWorldManySolutions" className="srx-section srx-solutions-section">
        <div className="srx-container">
          <h2 className="srx-section-title srx-fluid-h2 srx-mb-40">
            <span className="srx-gradient-text">One world, many solutions:</span>
            <br />
            Discover the shipping advantage
          </h2>

          <div className="srx-solutions-grid">
            {SOLUTIONS_CARDS.map((card) => (
              <div key={card.href} className="srx-solution-card">
                <div className="srx-solution-logo">
                  <img src={card.logo} alt="Solution logo" />
                </div>
                <p className="srx-solution-desc srx-fluid-body">{card.description}</p>
                <a
                  href={card.href}
                  target={card.external ? '_blank' : undefined}
                  rel={card.external ? 'noreferrer' : undefined}
                  className="srx-card-link srx-fluid-sm-bold"
                >
                  <span>Know more</span>
                  <TiltArrow />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OCEAN FREIGHT BANNER SECTION */}
      <section className="srx-section srx-marine-section">
        <div className="srx-container">
          <div className="srx-two-col">
            <div className="srx-col-text">
              <h2 className="srx-section-title srx-fluid-h2">
                Ready to Ship Globally with Ocean Freight?
              </h2>
              <p className="srx-body-text srx-fluid-body">
                Move heavy and bulk cargo from India to 165+ countries with ShiprocketX’s
                international marine shipping solutions. Discover competitive ocean freight rates,
                automate export documentation, and gain complete visibility into duties, tariffs, and
                shipping costs—all from a single platform.
              </p>
              <p className="srx-body-text srx-fluid-body">
                Explore our expert guides below to learn about ocean freight, shipping routes, export
                documentation, container shipping, and global trade trends.
              </p>
              <a
                href="https://xborder.shiprocket.in/marine"
                target="_blank"
                rel="noreferrer"
                className="srx-primary-btn srx-fluid-btn"
              >
                <span>Start Now</span>
                <TiltArrow />
              </a>
            </div>
            <div className="srx-col-media">
              <img
                src="https://sr-website.shiprocket.in/wp-content/uploads/2026/06/SRX-graphic.webp"
                alt="ShiprocketX Ocean Freight"
              />
            </div>
          </div>
        </div>
      </section>

      {/* BLOG / GLOBAL TRADE GUIDES */}
      <section className="srx-section srx-blog-section">
        <div className="srx-container">
          <div className="srx-section-head srx-mb-40">
            <h2 className="srx-section-title srx-fluid-h2">
              Your Guide to International Shipping &amp; Global Trade
            </h2>
            <p className="srx-body-text srx-fluid-body">
              Discover shipping guides, how-to resources, industry insights, and expert tips covering
              eCommerce exports, B2B cargo, ocean freight, and personal international shipments from
              India.
            </p>
          </div>

          <div className="srx-blog-grid">
            {BLOG_ARTICLES.map((post) => (
              <article key={post.title} className="srx-blog-card">
                <a href={post.href} className="srx-blog-thumb">
                  <img src={post.image} alt={post.title} />
                </a>
                <div className="srx-blog-body">
                  <div className="srx-blog-meta srx-fluid-xs">
                    <span className="srx-blog-cat">{post.category}</span>
                    <span>🕒 {post.readTime}</span>
                  </div>
                  <a href={post.href} className="srx-blog-title-link">
                    <h3 className="srx-blog-title srx-fluid-h4">{post.title}</h3>
                  </a>
                  <a href={post.href} className="srx-card-link srx-fluid-sm-bold">
                    <span>Explore Article</span>
                    <TiltArrow />
                  </a>
                  <div className="srx-author-row">
                    <div className="srx-author-info">
                      <img src={post.avatar} alt={post.author} className="srx-author-avatar" />
                      <div>
                        <p className="srx-author-name srx-fluid-xs">{post.author}</p>
                        <p className="srx-author-role srx-fluid-xs">{post.role}</p>
                      </div>
                    </div>
                    <span className="srx-post-date srx-fluid-xs">{post.date}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA STRIP 1: RATE ESTIMATOR */}
      <section className="srx-cta-strip-section">
        <div className="srx-container">
          <div className="srx-cta-strip">
            <h3 className="srx-cta-strip-title srx-fluid-h3">
              Maximise profits by estimating costs beforehand
            </h3>
            <a
              href="https://xborder.shiprocket.in/gc/cargo/form"
              target="_blank"
              rel="noreferrer"
              className="srx-white-btn srx-fluid-btn"
            >
              Calculate now
            </a>
          </div>
        </div>
      </section>

      {/* LOCAL TO GLOBAL COUNTRY LIST */}
      <section className="srx-section srx-country-section">
        <div className="srx-container">
          <h2 className="srx-section-title srx-fluid-h2 srx-mb-36">
            Go from <span className="srx-gradient-text">local</span> to{' '}
            <span className="srx-gradient-text">global</span>
          </h2>

          <ul className="srx-country-grid">
            {COUNTRY_ROUTES.map((route) => (
              <li key={route.href} className="srx-country-card">
                <a href={route.href} className="srx-fluid-card-link">
                  <span>{route.label}</span>
                  <TiltArrow />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* CTA STRIP 2: MAGAZINE DOWNLOAD POPUP TRIGGER */}
      <section className="srx-cta-strip-section srx-pt-40">
        <div className="srx-container">
          <div className="srx-cta-strip">
            <div>
              <h3 className="srx-cta-strip-title srx-fluid-h3">
                How are Indian brands winning globally?
              </h3>
              <p className="srx-cta-strip-sub srx-fluid-body">
                Discover the strategies driving their global growth
              </p>
            </div>
            <button
              type="button"
              onClick={() => setPopupOpen(true)}
              className="srx-white-btn srx-fluid-btn"
            >
              Download now
            </button>
          </div>
        </div>
      </section>

      {/* INTERNATIONAL SHIPPING SOLUTIONS TAB SWITCH SECTION */}
      <section className="srx-section srx-tab-switch-section">
        <div className="srx-container">
          <div className="srx-section-head srx-mb-40">
            <h2 className="srx-section-title srx-fluid-h2">
              International Shipping Solutions for Every Shipment
            </h2>
            <p className="srx-body-text srx-fluid-body">
              Whether you need express, economy, or specialized shipping, we have a solution for every
              business.
            </p>
          </div>

          <div className="srx-tab-layout">
            <div className="srx-tab-preview">
              <img
                src="https://sr-website.shiprocket.in/wp-content/uploads/2024/05/Premium.webp"
                alt="ShiprocketX Service Tiers"
              />
            </div>

            <div className="srx-solution-tiers">
              {SHIPPING_SOLUTIONS.map((sol, idx) => (
                <div
                  key={sol.logo}
                  onClick={() => setActiveSolutionTab(idx)}
                  className={`srx-tier-card ${activeSolutionTab === idx ? 'is-active' : ''}`}
                >
                  <img src={sol.logo} alt="Service tier" className="srx-tier-logo" />
                  <p className="srx-tier-desc srx-fluid-sm">{sol.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ALTERNATING FEATURE BLOCKS */}
      {FEATURE_BLOCKS.map((feat, idx) => (
        <section
          key={feat.gradientTitle}
          className={`srx-section srx-feature-section ${idx > 0 ? 'srx-pt-0' : ''}`}
        >
          <div className="srx-container">
            <div className="srx-two-col">
              {feat.imageFirst ? (
                <>
                  <div className="srx-col-media">
                    <img src={feat.image} alt={feat.gradientTitle} />
                  </div>
                  <div className="srx-col-text">
                    <h3 className="srx-feature-heading srx-fluid-h2">
                      <strong>{feat.boldTitle}</strong> <br />
                      <span className="srx-gradient-text">{feat.gradientTitle}</span>
                    </h3>
                    <p className="srx-body-text srx-fluid-body">{feat.description}</p>
                    <a
                      href="/products/shiprocketx"
                      className="srx-card-link srx-fluid-sm-bold"
                    >
                      <span>Sign up for free</span>
                      <TiltArrow />
                    </a>
                  </div>
                </>
              ) : (
                <>
                  <div className="srx-col-text">
                    <h3 className="srx-feature-heading srx-fluid-h2">
                      {feat.titleFirstGradient ? (
                        <>
                          <span className="srx-gradient-text">{feat.boldTitle}</span> <br />
                          <strong>{feat.gradientTitle}</strong>
                        </>
                      ) : (
                        <>
                          <strong>{feat.boldTitle}</strong> <br />
                          <span className="srx-gradient-text">{feat.gradientTitle}</span>
                        </>
                      )}
                    </h3>
                    <p className="srx-body-text srx-fluid-body">{feat.description}</p>
                    <a
                      href="/products/shiprocketx"
                      className="srx-card-link srx-fluid-sm-bold"
                    >
                      <span>Sign up for free</span>
                      <TiltArrow />
                    </a>
                  </div>
                  <div className="srx-col-media">
                    <img src={feat.image} alt={feat.gradientTitle} />
                  </div>
                </>
              )}
            </div>
          </div>
        </section>
      ))}

      {/* POWERFUL INTEGRATIONS DARK SECTION */}
      <section className="srx-section srx-integrations-section">
        <div className="srx-container">
          <div className="srx-integrations-head">
            <h2 className="srx-section-title srx-title-white srx-fluid-h2">
              <span className="srx-gradient-text">Powerful integrations</span> <br />
              prebuilt for global shipping
            </h2>
            <p className="srx-integrations-sub srx-fluid-body">
              Whether it’s CSB IV or CSB V, manage all your orders easily across <br />
              multiple global marketplaces with single-click order upload.
            </p>
          </div>

          <ul className="srx-integrations-logos">
            {INTEGRATION_LOGOS.map((logo) => (
              <li key={logo} className="srx-integration-box">
                <img src={logo} alt="Marketplace integration" />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* CLIENT EXPORT TESTIMONIAL VIDEOS */}
      <section className="srx-section srx-video-section">
        <div className="srx-container">
          <h2 className="srx-section-title srx-fluid-h2 srx-mb-36">
            How our clients are{' '}
            <span className="srx-gradient-text">simplifying their exports</span>
          </h2>

          <div className="srx-video-grid">
            <div className="srx-video-frame-wrap">
              <iframe
                src="https://www.youtube.com/embed/I1oS3LIxSk0?si=QC5xKF6MQiMD0TAl"
                title="Client export story 1"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
            <div className="srx-video-frame-wrap">
              <iframe
                src="https://www.youtube.com/embed/zdbnGSuERxI?si=clmUYzJhjICg6pEm"
                title="Client export story 2"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </section>

      {/* 11+ YEARS EXPERIENCE SECTION */}
      <section className="srx-section srx-experience-section">
        <div className="srx-container">
          <div className="srx-two-col">
            <div className="srx-col-text">
              <h2 className="srx-section-title srx-fluid-h2">
                Leverage <span className="srx-gradient-text">11+ years</span> of experience in
                logistics
              </h2>
              <p className="srx-body-text srx-fluid-body">
                ShiprocketX is a product of Shiprocket, a trusted eCommerce growth platform that more
                than <strong>4 lakhs</strong> Indian sellers count on.
              </p>
              <p className="srx-body-text srx-fluid-body">
                With the expertise of handling over <strong>4 lakhs</strong> shipments every day, we
                create a perfect combination of technology and services for your business to achieve
                growth like never before.
              </p>
            </div>
            <div className="srx-col-media">
              <img
                src="https://sr-website.shiprocket.in/wp-content/uploads/2025/12/SRX-graphic-1-scaled.webp"
                alt="11+ years logistics expertise"
              />
            </div>
          </div>
        </div>
      </section>

      {/* BOTTOM CTA BANNER */}
      <section className="srx-bottom-cta-section">
        <div className="srx-container">
          <div className="srx-bottom-cta-box">
            <div>
              <p className="srx-bottom-cta-eyebrow srx-fluid-body">
                Begin expanding your footprint all over the world without any heavy documentation.
              </p>
              <h2 className="srx-bottom-cta-title srx-fluid-h2">
                Ready to become the next big global sucess story?
              </h2>
            </div>
            <a
              href="/products/shiprocketx"
              target="_blank"
              rel="noreferrer"
              className="srx-white-btn srx-fluid-btn"
            >
              Sign up for free
            </a>
          </div>
        </div>
      </section>

      {/* FULL 5-COLUMN FOOTER */}
      <CompactFooter />

      {/* MAGAZINE DOWNLOAD POPUP */}
      {popupOpen && (
        <div className="srx-modal-backdrop" onClick={() => setPopupOpen(false)}>
          <div className="srx-modal-box" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              onClick={() => setPopupOpen(false)}
              className="srx-modal-close"
              aria-label="Close"
            >
              ✕
            </button>
            <div className="srx-modal-grid">
              <div>
                {magSubmitted ? (
                  <p className="srx-mag-thanks srx-fluid-body">
                    Your digital magazine download has started!
                  </p>
                ) : (
                  <form onSubmit={handleMagazineSubmit} className="srx-mag-form">
                    <label className="srx-fluid-xs">
                      Full Name
                      <input
                        type="text"
                        required
                        placeholder="Your name"
                        value={magForm.name}
                        onChange={(e) => setMagForm({ ...magForm, name: e.target.value })}
                        className="srx-fluid-input"
                      />
                    </label>
                    <label className="srx-fluid-xs">
                      Email
                      <input
                        type="email"
                        required
                        placeholder="Your email"
                        value={magForm.email}
                        onChange={(e) => setMagForm({ ...magForm, email: e.target.value })}
                        className="srx-fluid-input"
                      />
                    </label>
                    <label className="srx-fluid-xs">
                      Phone Number
                      <input
                        type="tel"
                        required
                        maxLength={10}
                        placeholder="Your number"
                        value={magForm.phone}
                        onChange={(e) =>
                          setMagForm({ ...magForm, phone: e.target.value.replace(/\D/g, '') })
                        }
                        className="srx-fluid-input"
                      />
                    </label>
                    <button type="submit" className="srx-otp-submit srx-fluid-btn">
                      Access digital magazine
                    </button>
                  </form>
                )}
              </div>
              <div>
                <img
                  src="https://sr-website.shiprocket.in/wp-content/uploads/2023/05/popupBanner.png"
                  alt="ShiprocketX Magazine"
                  className="srx-modal-banner"
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ShiprocketXPage;
