import CompactFooter from "../../components/Layout/CompactFooter";
import CompactHeader from "../../components/Layout/CompactHeader";
import React, { useState } from 'react';
import './CargoX.css';

interface SubMenuLink {
  label: string;
  href: string;
}

interface SubNavItem {
  label: string;
  href?: string;
  children?: SubMenuLink[];
  isPopupTrigger?: boolean;
}

const SUB_NAV_ITEMS: SubNavItem[] = [
  { label: 'Overview', href: '/products/shiprocketx' },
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
      { label: 'India To UK', href: '/shiprocketx/india-to-uk' },
      { label: 'India To USA', href: 'https://www.shiprocket.in/shipping-from-india-to-usa/' },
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
  { label: 'Try for free', isPopupTrigger: true },
];

const HERO_STATS = [
  { number: '500+', label: 'Exporters' },
  { number: '5000+', label: 'Shipments' },
  { number: 'Reach 220+', label: 'Countries & Territories' },
];

const HOW_IT_WORKS_STEPS = [
  {
    step: 'STEP 1',
    description: 'Place your cargo order by entering your shipping details.',
    icon: 'https://sr-website.shiprocket.in/wp-content/uploads/2025/08/broad-reach.svg',
  },
  {
    step: 'STEP 2',
    description: 'View courier options, compare prices and pick the best service.',
    icon: 'https://sr-website.shiprocket.in/wp-content/uploads/2025/06/choose.svg',
  },
  {
    step: 'STEP 3',
    description: 'Schedule your pickup and let us handle the journey.',
    icon: 'https://sr-website.shiprocket.in/wp-content/uploads/2025/08/shedule-delivery.svg',
  },
];

const ADVANTAGE_CARDS_TOP = [
  {
    title: '24/7 KAM Support & Assistance',
    description:
      'Enjoy round-the-clock access to a dedicated Key Account Manager who helps you resolve issues, optimize shipments, and scale your exports smoothly.',
    image: 'https://sr-website-01.shiprocket.in/sr-website/cargox-KAM%20Support-0EQeNe.webp',
  },
  {
    title: 'Multiple Courier Options',
    description:
      'Choose from a wide range of trusted international courier partners based on your timeline and budget. Get flexibility without compromising on service.',
    image: 'https://sr-website-01.shiprocket.in/sr-website/cargoX-multiple-courier-option-gOAvTh.webp',
  },
];

const ADVANTAGE_CARDS_BOTTOM = [
  {
    title: 'Real-Time Updates',
    description:
      'Stay informed at every step with real-time tracking. Give your buyers visibility and build trust by sharing live shipment status, from pickup to delivery.',
    image: 'https://sr-website-01.shiprocket.in/sr-website/cargoX-real-time-update-Y0XRTW.webp',
  },
  {
    title: 'Less Documentation',
    description:
      'We simplify compliance by minimizing paperwork. Start shipping globally without getting stuck in tedious formalities.',
    image: 'https://sr-website-01.shiprocket.in/sr-website/Cargox-less-documentation-gj6ktv.webp',
  },
  {
    title: 'Vast Serviceable Network',
    description:
      'Ship to 200+ countries and territories with confidence. Expand your global presence and deliver to new markets with ease.',
    image: 'https://sr-website-01.shiprocket.in/sr-website/CargoX--vass-service-network-jhPKso.webp',
  },
];

const DELIVERY_TIERS = [
  {
    title: 'Priority (5–7 Days)',
    description: 'Accelerate urgent deliveries and meet tight deadlines with ease.',
    icon: 'https://sr-website-01.shiprocket.in/sr-website/CargoX-Priority-fCHZQu.svg',
  },
  {
    title: 'CargoX Express (7–9 Days)',
    description: 'A perfect blend of speed and affordability.',
    icon: 'https://sr-website-01.shiprocket.in/sr-website/CargoX%20Express-RLWxnO.svg',
  },
  {
    title: 'Economy (Up to 15 Days)',
    description: 'Ideal for high-volume or planned exports.',
    icon: 'https://sr-website-01.shiprocket.in/sr-website/CargoX-Economy-7PuaSI.svg',
  },
];

const FAQ_ITEMS = [
  {
    question: 'What is the best way to ship cargo internationally from India?',
    answer:
      'The best way to ship cargo internationally from India is by using a reliable cargo shipping platform such as Shiprocket CargoX that offers multiple courier options, real-time tracking, and cost-effective air freight services tailored to your destination and business needs.',
  },
  {
    question: 'What documents are required for international cargo shipping from India?',
    answer:
      'To export cargo from India, you typically need an Import Export Code (IEC), Commercial Invoice, Packing List, Certificate of Origin (if applicable), and an AD Code registered with your port of shipment. Some countries may require additional import permits or tax ID details.',
  },
  {
    question: 'How can I calculate international cargo shipping rates from India?',
    answer:
      'You can calculate shipping rates using free Shiprocket CargoX rate calculator. Simply enter the destination country, cargo weight, and dimensions to get instant rate comparisons from different courier partners.',
  },
  {
    question: 'How long does it take to ship cargo from India internationally?',
    answer:
      'Delivery timelines depend on the destination and shipping mode. Express air cargo may take 5–9 days, while economy and sea freight options can take 10–30 days depending on the location.',
  },
  {
    question: 'Can I export bulk shipments internationally using Shiprocket CargoX?',
    answer:
      'Yes, Shiprocket CargoX is designed to support bulk exports starting from 20 kg, making it ideal for B2B and wholesale businesses. You can choose from multiple courier partners, get real-time rates, and enjoy seamless documentation support—ensuring your high-volume exports are cost-effective and hassle-free.',
  },
];

const BLOG_POSTS = [
  {
    title: 'International Cargo Delivery Planning: How to Meet Export Deadlines',
    category: 'Shiprocket CargoX',
    categoryHref: 'https://www.shiprocket.in/blog/category/cargox/',
    readTime: '11 min read',
    author: 'Ranjeet Sharma',
    role: 'Senior Specialist @ Shiprocket',
    avatar: 'https://sr-website.shiprocket.in/wp-content/uploads/2024/12/ranjeet-150x150.webp',
    date: 'November 19, 2026',
    image:
      'https://sr-website.shiprocket.in/wp-content/uploads/2026/11/international-cargo-delivery-planning-768x402.webp',
    href: 'https://www.shiprocket.in/blog/international-cargo-delivery-planning/',
  },
  {
    title:
      'Commercial Invoice for International Shipping: Format, Requirements and Common Mistakes',
    category: 'Shiprocket CargoX',
    categoryHref: 'https://www.shiprocket.in/blog/category/cargox/',
    readTime: '11 min read',
    author: 'Ranjeet Sharma',
    role: 'Senior Specialist @ Shiprocket',
    avatar: 'https://sr-website.shiprocket.in/wp-content/uploads/2024/12/ranjeet-150x150.webp',
    date: 'November 19, 2026',
    image:
      'https://sr-website.shiprocket.in/wp-content/uploads/2026/11/Commercial-Invoice-for-International-Shipping-768x402.webp',
    href: 'https://www.shiprocket.in/blog/commercial-invoice-international-shipping/',
  },
  {
    title: 'Shipping High Value Goods Internationally: A Guide for Indian Exporters',
    category: 'Shiprocket CargoX',
    categoryHref: 'https://www.shiprocket.in/blog/category/cargox/',
    readTime: '11 min read',
    author: 'Ranjeet Sharma',
    role: 'Senior Specialist @ Shiprocket',
    avatar: 'https://sr-website.shiprocket.in/wp-content/uploads/2024/12/ranjeet-150x150.webp',
    date: 'November 17, 2026',
    image:
      'https://sr-website.shiprocket.in/wp-content/uploads/2026/11/shipping-high-value-goods-internationally-768x402.webp',
    href: 'https://www.shiprocket.in/blog/ship-high-value-goods-internationally/',
  },
];

const COUNTRY_OPTIONS = [
  'US',
  'UK',
  'CANADA',
  'AUSTRALIA',
  'UAE',
  'GERMANY',
  'BRAZIL',
  'KENYA',
  'NIGERIA',
  'SOUTH AFRICA',
  'ETHIOPIA',
  'UGANDA',
  'TANZANIA',
  'OTHERS',
];

const WEIGHT_OPTIONS = ['10-50 KG', '50-100 KG', '>100 KG'];

export const ShiprocketCargoXPage: React.FC = () => {
  const [openSubDropdown, setOpenSubDropdown] = useState<string | null>(null);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  // Hero Floating-Label Lead Form State
  const [heroForm, setHeroForm] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    orders: '',
  });
  const [heroErrors, setHeroErrors] = useState<Record<string, string>>({});
  const [heroSubmitted, setHeroSubmitted] = useState(false);

  // "Get Quote on Call" Modal State
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [callProgressOpen, setCallProgressOpen] = useState(false);
  const [callForm, setCallForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    company: '',
    pickupCity: '',
    countryCode: '',
    weightRange: '',
  });
  const [callErrors, setCallErrors] = useState<Record<string, string>>({});

  const validateHeroForm = () => {
    const errs: Record<string, string> = {};
    if (!/^[A-Za-z][A-Za-z .'-]{1,79}$/.test(heroForm.name.trim())) {
      errs.name = heroForm.name.trim() ? 'Please enter a valid name.' : 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(heroForm.email.trim())) {
      errs.email = heroForm.email.trim()
        ? 'Please enter a valid email address.'
        : 'Please enter your email address.';
    }
    if (!/^[6-9][0-9]{9}$/.test(heroForm.phone) || /^(\d)\1{9}$/.test(heroForm.phone)) {
      errs.phone = heroForm.phone
        ? 'Please enter a valid 10-digit mobile number.'
        : 'Please enter your phone number.';
    }
    if (!heroForm.orders) {
      errs.orders = 'Please select your order volume.';
    }
    setHeroErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleHeroSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateHeroForm()) {
      setHeroSubmitted(true);
    }
  };

  const validateCallForm = () => {
    const errs: Record<string, string> = {};
    if (!callForm.fullName.trim()) errs.fullName = 'Please enter your full name.';
    if (!callForm.company.trim()) errs.company = 'Please enter your company name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(callForm.email.trim())) {
      errs.email = 'Please enter a valid email address.';
    }
    if (!/^[6-9]\d{9}$/.test(callForm.phone.trim())) {
      errs.phone = 'Please enter a valid Indian 10-digit phone number.';
    }
    if (!callForm.pickupCity.trim()) errs.pickupCity = 'Please enter your pickup city.';
    if (!callForm.countryCode) errs.countryCode = 'Please select your country code.';
    if (!callForm.weightRange) errs.weightRange = 'Please select your weight range.';
    setCallErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleCallSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateCallForm()) return;
    setQuoteModalOpen(false);
    setCallProgressOpen(true);
    setCallForm({
      fullName: '',
      email: '',
      phone: '',
      company: '',
      pickupCity: '',
      countryCode: '',
      weightRange: '',
    });
  };

  const scrollToHeroForm = (e: React.MouseEvent) => {
    e.preventDefault();
    document.getElementById('cargox-lead-form')?.scrollIntoView({
      behavior: 'smooth',
      block: 'center',
    });
  };

  return (
    <div id="page" className="cx-site">
      <CompactHeader/>
      {/* SUB-HEADER (SHIPROCKET CARGOX) */}
      <header className="cx-sub-header" role="navigation">
        <div className="cx-container">
          <div className="cx-header-row">
            <a href="/products/cargox" className="cx-logo">
              <img
                src="https://sr-website.shiprocket.in/wp-content/uploads/2023/11/srCargo.svg"
                alt="Shiprocket CargoX"
              />
            </a>

            <nav className="cx-nav" aria-label="CargoX Navigation">
              <ul className="cx-nav-list">
                {SUB_NAV_ITEMS.map((item) => {
                  const hasChildren = Boolean(item.children?.length);
                  const isDropdownOpen = openSubDropdown === item.label;
                  return (
                    <li
                      key={item.label}
                      className={`cx-nav-item ${hasChildren ? 'has-children' : ''}`}
                      onMouseEnter={() => hasChildren && setOpenSubDropdown(item.label)}
                      onMouseLeave={() => hasChildren && setOpenSubDropdown(null)}
                    >
                      {hasChildren ? (
                        <>
                          <button
                            type="button"
                            className="cx-nav-trigger cx-fluid-nav"
                            onClick={() =>
                              setOpenSubDropdown(isDropdownOpen ? null : item.label)
                            }
                            aria-expanded={isDropdownOpen}
                          >
                            <span>{item.label}</span>
                            <span className="cx-caret">▾</span>
                          </button>
                          {isDropdownOpen && (
                            <ul className="cx-dropdown-menu">
                              {item.children?.map((child) => (
                                <li key={child.label}>
                                  <a href={child.href} className="cx-fluid-xs">
                                    {child.label}
                                  </a>
                                </li>
                              ))}
                            </ul>
                          )}
                        </>
                      ) : item.isPopupTrigger ? (
                        <button
                          type="button"
                          onClick={scrollToHeroForm}
                          className="cx-nav-cta cx-fluid-nav"
                        >
                          {item.label}
                        </button>
                      ) : (
                        <a href={item.href} className="cx-nav-link cx-fluid-nav">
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

      {/* HERO SECTION WITH FLOATING-LABEL LEAD FORM */}
      <section className="cx-hero-section">
        <div className="cx-container">
          <div className="cx-hero-grid">
            <div className="cx-hero-left">
              <h1 className="cx-hero-title cx-fluid-h1">
                International Cargo Shipping Services for
                <br />
                Your Business
              </h1>
              <p className="cx-hero-subtitle cx-fluid-body-lg">
                Reliable and affordable international freight tailored for B2B success
              </p>

              <ul className="cx-stats-list">
                {HERO_STATS.map((stat) => (
                  <li key={stat.label} className="cx-stat-item">
                    <p className="cx-stat-number cx-fluid-stat">{stat.number}</p>
                    <p className="cx-stat-label cx-fluid-sm">{stat.label}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="cx-hero-right">
              <div className="cx-lead-card" id="cargox-lead-form">
                {!heroSubmitted ? (
                  <>
                    <h2 className="cx-lead-heading cx-fluid-h4">
                      Unlock Exclusive Shipping Rates for Your Business
                    </h2>
                    <p className="cx-lead-sub cx-fluid-sm">
                      Talk to our experts and get the best quote based on your shipping needs.
                    </p>

                    <form onSubmit={handleHeroSubmit} noValidate>
                      <div className="cx-field">
                        <input
                          type="text"
                          placeholder="Full Name *"
                          className={`cx-input cx-fluid-input ${
                            heroErrors.name ? 'is-invalid' : ''
                          }`}
                          value={heroForm.name}
                          onChange={(e) => setHeroForm({ ...heroForm, name: e.target.value })}
                        />
                        {heroErrors.name && (
                          <span className="cx-field-error cx-fluid-xs">{heroErrors.name}</span>
                        )}
                      </div>

                      <div className="cx-field">
                        <input
                          type="email"
                          placeholder="Email *"
                          className={`cx-input cx-fluid-input ${
                            heroErrors.email ? 'is-invalid' : ''
                          }`}
                          value={heroForm.email}
                          onChange={(e) => setHeroForm({ ...heroForm, email: e.target.value })}
                        />
                        {heroErrors.email && (
                          <span className="cx-field-error cx-fluid-xs">{heroErrors.email}</span>
                        )}
                      </div>

                      <div className="cx-field">
                        <input
                          type="tel"
                          maxLength={10}
                          placeholder="Phone Number *"
                          className={`cx-input cx-fluid-input ${
                            heroErrors.phone ? 'is-invalid' : ''
                          }`}
                          value={heroForm.phone}
                          onChange={(e) =>
                            setHeroForm({
                              ...heroForm,
                              phone: e.target.value.replace(/\D/g, '').slice(0, 10),
                            })
                          }
                        />
                        {heroErrors.phone && (
                          <span className="cx-field-error cx-fluid-xs">{heroErrors.phone}</span>
                        )}
                      </div>

                      <div className="cx-field">
                        <input
                          type="text"
                          placeholder="Company Name"
                          className="cx-input cx-fluid-input"
                          value={heroForm.company}
                          onChange={(e) =>
                            setHeroForm({ ...heroForm, company: e.target.value })
                          }
                        />
                      </div>

                      <div className="cx-field">
                        <select
                          className={`cx-select cx-fluid-input ${
                            heroErrors.orders ? 'is-invalid' : ''
                          }`}
                          value={heroForm.orders}
                          onChange={(e) =>
                            setHeroForm({ ...heroForm, orders: e.target.value })
                          }
                        >
                          <option value="">Select Orders*</option>
                          <option value="I have a few personal shipments">
                            I have a few personal shipments
                          </option>
                          <option value="Less Than 10">Less Than 10</option>
                          <option value="10 - 50">10 - 50</option>
                          <option value="51 - 150">51 - 150</option>
                          <option value="151 - 500">151 - 500</option>
                          <option value="501 - 1000">501 - 1000</option>
                          <option value="Above 1000">Above 1000</option>
                        </select>
                        {heroErrors.orders && (
                          <span className="cx-field-error cx-fluid-xs">{heroErrors.orders}</span>
                        )}
                      </div>

                      <button type="submit" className="cx-primary-submit cx-fluid-btn">
                        Contact us
                      </button>
                    </form>
                  </>
                ) : (
                  <div className="cx-lead-done">
                    <div className="cx-done-check">✓</div>
                    <strong className="cx-fluid-h4">Thank you!</strong>
                    <span className="cx-fluid-sm">
                      We have received your details. Our CargoX specialist will contact you
                      shortly.
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS SECTION */}
      <section className="cx-section cx-bg-gray">
        <div className="cx-container">
          <div className="cx-section-head cx-mb-48">
            <h2 className="cx-section-title cx-fluid-h2">How It Works</h2>
            <p className="cx-section-sub cx-fluid-body">
              Sell beyond borders- Your bulk export journey begins with just 3 simple steps
            </p>
          </div>

          <ul className="cx-steps-grid">
            {HOW_IT_WORKS_STEPS.map((item) => (
              <li key={item.step} className="cx-step-card">
                <div className="cx-step-icon">
                  <img src={item.icon} alt={item.step} />
                </div>
                <span className="cx-step-badge cx-fluid-sm-bold">{item.step}</span>
                <p className="cx-step-desc cx-fluid-body">{item.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* CALCULATE CARGO SHIPPING RATES CTA BANNER */}
      <section className="cx-cta-strip-section cx-bg-gray">
        <div className="cx-container">
          <div className="cx-cta-strip">
            <h3 className="cx-cta-strip-title cx-fluid-h3">
              Calculate Your Cross-Border Cargo Shipping Rates Now
            </h3>
            <a
              href="https://xborder.shiprocket.in/gc/cargo/form"
              target="_blank"
              rel="noreferrer"
              className="cx-white-btn cx-fluid-btn"
            >
              Click here
            </a>
          </div>
        </div>
      </section>

      {/* YOUR CARGO SHIPPING ADVANTAGES START HERE (5-CARD BENTO GRID) */}
      <section className="cx-section cx-bg-gray">
        <div className="cx-container">
          <div className="cx-section-head cx-mb-48">
            <h2 className="cx-section-title cx-fluid-h2">
              Your Cargo Shipping Advantages Start Here
            </h2>
            <p className="cx-section-sub cx-fluid-body">
              Top Reasons Exporters Stick with Us – Reliable Partner for Bulk Shipping
            </p>
          </div>

          <div className="cx-bento-top">
            {ADVANTAGE_CARDS_TOP.map((card) => (
              <div key={card.title} className="cx-bento-card">
                <div className="cx-bento-body">
                  <h3 className="cx-bento-title cx-fluid-h3">{card.title}</h3>
                  <p className="cx-bento-desc cx-fluid-body">{card.description}</p>
                </div>
                <div className="cx-bento-media">
                  <img src={card.image} alt={card.title} />
                </div>
              </div>
            ))}
          </div>

          <div className="cx-bento-bottom">
            {ADVANTAGE_CARDS_BOTTOM.map((card) => (
              <div key={card.title} className="cx-bento-card">
                <div className="cx-bento-body">
                  <h3 className="cx-bento-title cx-fluid-h3">{card.title}</h3>
                  <p className="cx-bento-desc cx-fluid-body">{card.description}</p>
                </div>
                <div className="cx-bento-media">
                  <img src={card.image} alt={card.title} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DELIVER THE WAY YOUR BUSINESS DEMANDS (3 SERVICE TIERS) */}
      <section id="OneWorldManySolutions" className="cx-section cx-bg-white">
        <div className="cx-container">
          <div className="cx-section-head cx-mb-40">
            <h2 className="cx-section-title cx-fluid-h2">Deliver the Way Your Business Demands</h2>
            <p className="cx-section-sub cx-fluid-body">
              Choose the cargo service for your heavy shipments that aligns with your pace,
              priorities, and profit goals.
            </p>
          </div>

          <ul className="cx-tiers-grid">
            {DELIVERY_TIERS.map((tier) => (
              <li key={tier.title} className="cx-tier-card">
                <div className="cx-tier-icon">
                  <img src={tier.icon} alt={tier.title} />
                </div>
                <h5 className="cx-tier-title cx-fluid-h4">{tier.title}</h5>
                <p className="cx-tier-desc cx-fluid-body">{tier.description}</p>
              </li>
            ))}
          </ul>

          <div className="cx-center-cta">
            <button
              type="button"
              onClick={() => setQuoteModalOpen(true)}
              className="cx-blue-btn cx-fluid-btn"
            >
              Get a Quote
            </button>
          </div>
        </div>
      </section>

      {/* FREQUENTLY ASKED QUESTIONS */}
      <section className="cx-section cx-bg-white cx-pt-0">
        <div className="cx-container">
          <h2 className="cx-section-title cx-fluid-h2 cx-mb-36">Frequently asked questions</h2>

          <div className="cx-faq-list">
            {FAQ_ITEMS.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div key={faq.question} className={`cx-faq-item ${isOpen ? 'is-open' : ''}`}>
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="cx-faq-question cx-fluid-sm-bold"
                    aria-expanded={isOpen}
                  >
                    <strong>{faq.question}</strong>
                    <span className="cx-faq-toggle">{isOpen ? '−' : '+'}</span>
                  </button>
                  {isOpen && <p className="cx-faq-answer cx-fluid-sm">{faq.answer}</p>}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* TRANSPARENT PRICING DARK BANNER */}
      <section className="cx-dark-banner-section">
        <div className="cx-container cx-dark-banner-inner">
          <div className="cx-dark-content">
            <h2 className="cx-dark-title cx-fluid-h2">Transparent Pricing. No Surprises.</h2>
            <p className="cx-dark-desc cx-fluid-body">
              Say goodbye to hidden fees and unexpected costs. With real-time quotes, you’ll always
              know exactly what you’re paying—clear, fair, and built for growing businesses.
            </p>
            <p className="cx-dark-desc cx-fluid-body">
              Just share your shipment details, and our team will reach out with the best cargo
              rates—customized to your shipping needs.
            </p>
            <button
              type="button"
              onClick={() => setQuoteModalOpen(true)}
              className="cx-white-btn cx-mt-16 cx-fluid-btn"
            >
              Get a Quote
            </button>
          </div>

          <div className="cx-dark-globe">
            <img
              src="https://sr-website-01.shiprocket.in/sr-website/country-reach-banner-xaKCU1.webp"
              alt="Global cargo coverage"
            />
          </div>
        </div>
      </section>

      {/* EXPERT BLOGS SECTION */}
      <section className="cx-section cx-bg-white">
        <div className="cx-container">
          <h2 className="cx-section-title cx-fluid-h2 cx-mb-40">
            Go Beyond the Basics &amp; Borders – Explore Our Expert Blogs
          </h2>

          <div className="cx-blog-grid">
            {BLOG_POSTS.map((post) => (
              <article key={post.title} className="cx-blog-card">
                <a href={post.href} className="cx-blog-thumb">
                  <img src={post.image} alt={post.title} />
                </a>
                <div className="cx-blog-body">
                  <div className="cx-blog-meta cx-fluid-xs">
                    <a href={post.categoryHref} className="cx-blog-cat">
                      {post.category}
                    </a>
                    <span>🕒 {post.readTime}</span>
                  </div>
                  <a href={post.href} className="cx-blog-title-link">
                    <h3 className="cx-blog-title cx-fluid-h4">{post.title}</h3>
                  </a>
                  <a href={post.href} className="cx-explore-link cx-fluid-sm-bold">
                    <span>Explore Article</span>
                    <img
                      src="https://sr-website-01.shiprocket.in/sr-website/purpelArrow-TnPjFJ.svg"
                      alt=""
                    />
                  </a>

                  <div className="cx-author-row">
                    <div className="cx-author-info">
                      <img src={post.avatar} alt={post.author} className="cx-author-avatar" />
                      <div>
                        <p className="cx-author-name cx-fluid-xs">{post.author}</p>
                        <p className="cx-author-role cx-fluid-xs">{post.role}</p>
                      </div>
                    </div>
                    <span className="cx-post-date cx-fluid-xs">{post.date}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FULL 5-COLUMN FOOTER */}
      <CompactFooter />

      {/* GET QUOTE ON CALL POPUP MODAL */}
      {quoteModalOpen && (
        <div className="cx-modal-overlay" onClick={() => setQuoteModalOpen(false)}>
          <div className="cx-modal-card" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              onClick={() => setQuoteModalOpen(false)}
              className="cx-modal-close"
              aria-label="Close"
            >
              ×
            </button>

            <div className="cx-modal-header">
              <img
                src="https://sr-website.shiprocket.in/wp-content/uploads/2025/08/phone.svg"
                alt=""
              />
              <h2 className="cx-modal-title cx-fluid-h3">Get quote on call</h2>
            </div>

            <form onSubmit={handleCallSubmit} noValidate>
              <div className="cx-modal-grid">
                <div className="cx-modal-group">
                  <label className="cx-fluid-sm-bold">Full Name</label>
                  <input
                    type="text"
                    placeholder="Enter full name"
                    className="cx-fluid-input"
                    value={callForm.fullName}
                    onChange={(e) => setCallForm({ ...callForm, fullName: e.target.value })}
                  />
                  {callErrors.fullName && (
                    <span className="cx-field-error cx-fluid-xs">{callErrors.fullName}</span>
                  )}
                </div>

                <div className="cx-modal-group">
                  <label className="cx-fluid-sm-bold">Email</label>
                  <input
                    type="email"
                    placeholder="Enter email id"
                    className="cx-fluid-input"
                    value={callForm.email}
                    onChange={(e) => setCallForm({ ...callForm, email: e.target.value })}
                  />
                  {callErrors.email && (
                    <span className="cx-field-error cx-fluid-xs">{callErrors.email}</span>
                  )}
                </div>

                <div className="cx-modal-group">
                  <label className="cx-fluid-sm-bold">Phone Number</label>
                  <input
                    type="text"
                    maxLength={10}
                    placeholder="Enter phone number"
                    className="cx-fluid-input"
                    value={callForm.phone}
                    onChange={(e) =>
                      setCallForm({
                        ...callForm,
                        phone: e.target.value.replace(/\D/g, '').slice(0, 10),
                      })
                    }
                  />
                  {callErrors.phone && (
                    <span className="cx-field-error cx-fluid-xs">{callErrors.phone}</span>
                  )}
                </div>

                <div className="cx-modal-group">
                  <label className="cx-fluid-sm-bold">Company Name</label>
                  <input
                    type="text"
                    placeholder="Enter company name"
                    className="cx-fluid-input"
                    value={callForm.company}
                    onChange={(e) => setCallForm({ ...callForm, company: e.target.value })}
                  />
                  {callErrors.company && (
                    <span className="cx-field-error cx-fluid-xs">{callErrors.company}</span>
                  )}
                </div>

                <div className="cx-modal-group">
                  <label className="cx-fluid-sm-bold">Pickup City</label>
                  <input
                    type="text"
                    placeholder="Enter pickup city"
                    className="cx-fluid-input"
                    value={callForm.pickupCity}
                    onChange={(e) => setCallForm({ ...callForm, pickupCity: e.target.value })}
                  />
                  {callErrors.pickupCity && (
                    <span className="cx-field-error cx-fluid-xs">{callErrors.pickupCity}</span>
                  )}
                </div>

                <div className="cx-modal-group">
                  <label className="cx-fluid-sm-bold">Country Code</label>
                  <select
                    className="cx-fluid-input"
                    value={callForm.countryCode}
                    onChange={(e) => setCallForm({ ...callForm, countryCode: e.target.value })}
                  >
                    <option value="">Select Country Code</option>
                    {COUNTRY_OPTIONS.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                  {callErrors.countryCode && (
                    <span className="cx-field-error cx-fluid-xs">{callErrors.countryCode}</span>
                  )}
                </div>

                <div className="cx-modal-group">
                  <label className="cx-fluid-sm-bold">Weight Range</label>
                  <select
                    className="cx-fluid-input"
                    value={callForm.weightRange}
                    onChange={(e) => setCallForm({ ...callForm, weightRange: e.target.value })}
                  >
                    <option value="">Select Weight Range</option>
                    {WEIGHT_OPTIONS.map((w) => (
                      <option key={w} value={w}>
                        {w}
                      </option>
                    ))}
                  </select>
                  {callErrors.weightRange && (
                    <span className="cx-field-error cx-fluid-xs">{callErrors.weightRange}</span>
                  )}
                </div>
              </div>

              <button type="submit" className="cx-primary-submit cx-mt-24 cx-fluid-btn">
                Initiate call
              </button>
            </form>
          </div>
        </div>
      )}

      {/* CALL IN PROGRESS CONFIRMATION MODAL */}
      {callProgressOpen && (
        <div className="cx-modal-overlay" onClick={() => setCallProgressOpen(false)}>
          <div
            className="cx-modal-card cx-modal-success"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src="https://sr-website.shiprocket.in/wp-content/uploads/2025/07/calling-to-customer.svg"
              alt="Calling"
              className="cx-calling-icon"
            />
            <h2 className="cx-success-title cx-fluid-h3">
              Quote Request Submitted Successfully
            </h2>
            <p className="cx-success-desc cx-fluid-body">
              We have received your Quote request. <br />
              Our CargoX Expert will call you to collect the quote details.
            </p>
            <button
              type="button"
              onClick={() => setCallProgressOpen(false)}
              className="cx-blue-btn cx-fluid-btn"
            >
              Got it
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ShiprocketCargoXPage;
