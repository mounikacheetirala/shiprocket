import SiteFooter from "../components/Layout/SiteFooter";
import SiteHeader from "../components/Layout/SiteHeader";
import React, { useState } from "react";
import "../styles/TrackCargo.css";

interface SellProductTile {
  title: string;
  description: string;
  href?: string;
  icon?: string;
  isCurrent?: boolean;
}

type SellCategoryKey =
  | "shipping"
  | "crossborder"
  | "growth"
  | "financial"
  | "ai"
  | "vas";

interface TrackingStepItem {
  title: string;
  description: string;
  icon: string;
}

interface CargoBlogItem {
  title: string;
  categories: { name: string; href: string }[];
  image: string;
  url: string;
}

interface FreeToolSlide {
  id?: string;
  title: string;
  image: string;
  href: string;
}

interface CargoFaqItem {
  id: string;
  question: string;
  answer: string;
}

interface TrackingLookupResult {
  awb: string;
  status: string;
  currentStageIndex: number;
  estimatedDelivery: string;
  lastUpdate: string;
}

const SELL_TABS: { key: SellCategoryKey; label: string }[] = [
  { key: "shipping", label: "Shipping" },
  { key: "crossborder", label: "Cross-border" },
  { key: "growth", label: "Growth & mktg" },
  { key: "financial", label: "Financial" },
  { key: "ai", label: "AI enabled" },
  { key: "vas", label: "Value added" },
];

const SELL_PRODUCTS: Record<SellCategoryKey, SellProductTile[]> = {
  shipping: [
    {
      title: "Cargo",
      description: "B2B & bulk shipping",
      icon: "https://www.shiprocket.in/wp-content/uploads/2024/11/h4.svg",
      isCurrent: true,
    },
    {
      title: "Domestic Shipping",
      description: "19,000+ pin codes nationwide",
      href: "/",
      icon: "https://www.shiprocket.in/wp-content/uploads/2023/07/h1.svg",
    },
    {
      title: "Quick",
      description: "Speedy local deliveries",
      href: "/products/quick",
      icon: "https://www.shiprocket.in/wp-content/uploads/2023/07/h6.svg",
    },
    {
      title: "Fulfillment",
      description: "Warehousing & packaging",
      href: "/products/fulfillment",
      icon: "https://www.shiprocket.in/wp-content/uploads/2024/11/h11.svg",
    },
    {
      title: "ShiprocketX",
      description: "Cross-border B2B & bulk shipping",
      href: "/products/shiprocketx",
      icon: "https://www.shiprocket.in/wp-content/uploads/2024/11/ShipX.svg",
    },
  ],
  crossborder: [
    {
      title: "ShipX",
      description: "220+ countries & territories",
      href: "/products/shiprocketx",
      icon: "https://www.shiprocket.in/wp-content/uploads/2024/11/ShipX.svg",
    },
    {
      title: "CargoX",
      description: "Cross-border bulk shipping",
      href: "/products/cargox",
      icon: "https://www.shiprocket.in/wp-content/uploads/2024/11/cargox.svg",
    },
    {
      title: "LaunchX",
      description: "Global trade enablement",
      href: "https://www.shiprocket.in/x/launchx/",
      icon: "https://shiprocket2stg.wpengine.com/wp-content/uploads/2024/11/launchx.svg",
    },
    {
      title: "Duty Calculator",
      description: "International duty estimator",
      href: "https://xborder.shiprocket.in/",
      icon: "https://www.shiprocket.in/wp-content/uploads/2025/09/hsnC.svg",
    },
  ],
  growth: [
    {
      title: "fastrr By Shiprocket",
      description: "India first AI Native Pre-Order Suite",
      href: "https://fastrrai.shiprocket.in/",
      icon: "https://www.shiprocket.in/wp-content/uploads/2026/07/favicon.png",
    },
    {
      title: "Promise",
      description: "EDD & trust badges",
      href: "/products/promise",
      icon: "https://www.shiprocket.in/wp-content/uploads/2024/05/promise-02-svg.svg",
    },
    {
      title: "ONDC",
      description: "Open network selling",
      href: "https://sell.shiprocket.in/",
      icon: "https://www.shiprocket.in/wp-content/uploads/2024/11/SR-Quick-Icon.svg",
    },
  ],
  financial: [
    {
      title: "Capital",
      description: "Financial services support",
      href: "/products/capital",
      icon: "https://www.shiprocket.in/wp-content/uploads/2023/07/h3.svg",
    },
    {
      title: "Credit Score",
      description: "Free score check",
      href: "https://capital-web.shiprocket.in/check-score/",
      icon: "https://www.shiprocket.in/wp-content/uploads/2024/11/CREDIT-SCORE-1.svg",
    },
  ],
  ai: [
    {
      title: "Sense",
      description: "Data intelligence APIs",
      href: "/products/sense",
      icon: "https://www.shiprocket.in/wp-content/uploads/2024/11/sense-.svg",
    },
    {
      title: "Voice AI",
      description: "Voice-enabled experiences",
      href: "/products/voice",
      icon: "https://www.shiprocket.in/wp-content/uploads/2025/11/ai-voice-icon.svg",
    },
    {
      title: "Trends",
      description: "Consumer behaviour analytics",
      href: "/products/trends",
      icon: "https://www.shiprocket.in/wp-content/uploads/2024/11/SR-Trends-Icon.svg",
    },
  ],
  vas: [
    {
      title: "Delivery Boost",
      description: "Better delivery performance",
      href: "/products/delivery-boost",
    },
    {
      title: "Dark Stores",
      description: "Quick-commerce micro-fulfillment",
      href: "/products/darkstore",
    },
    {
      title: "Delight Tracking",
      description: "Branded tracking page",
      href: "/products/delight-tracking",
    },
    {
      title: "Instant COD",
      description: "Faster COD payouts",
      href: "https://www.shiprocket.in/instant-cod/",
    },
  ],
};

const TRACKING_STEPS: TrackingStepItem[] = [
  {
    title: "Shipment Created",
    description:
      "Your shipment has been created and is ready to begin its journey.",
    icon: "https://www.shiprocket.in/wp-content/uploads/2025/06/upload-do.svg",
  },
  {
    title: "Picked Up",
    description:
      "Your shipment has been picked up by our courier partner and is on its way.",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/t2.svg",
  },
  {
    title: "In Transit",
    description:
      "Your shipment is currently in transit and moving toward its destination.",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/t3.svg",
  },
  {
    title: "Reached At Destination",
    description:
      "Your shipment has reached the destination city and is ready for the final delivery.",
    icon: "https://www.shiprocket.in/wp-content/uploads/2025/06/multi-order-delivery.svg",
  },
  {
    title: "Out For Delivery",
    description:
      "Your shipment is out for delivery and is on its way to your doorstep.",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/t4.svg",
  },
  {
    title: "Delivered",
    description:
      "Your shipment has been successfully delivered to the destination.",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/t4.svg",
  },
];

const CARGO_BLOGS: CargoBlogItem[] = [
  {
    title: "5 Best Sites to Ship Bulk Orders",
    categories: [
      {
        name: "B2B Bulk Shipping",
        href: "https://cargo.shiprocket.in/blog/category/b2b-bulk-shipping/",
      },
    ],
    image: "https://cargo.shiprocket.in/wp-content/uploads/2023/05/2.webp",
    url: "https://cargo.shiprocket.in/blog/best-sites-to-ship-bulk-orders-strong/",
  },
  {
    title: "5 Common B2B Shipping Mistakes That Businesses Must Avoid",
    categories: [
      {
        name: "B2B Shipping",
        href: "https://cargo.shiprocket.in/blog/category/b2b-shipping/",
      },
      {
        name: "Cargo Shipping",
        href: "https://cargo.shiprocket.in/blog/category/cargo-shipping/",
      },
    ],
    image: "https://cargo.shiprocket.in/wp-content/uploads/2022/12/23.webp",
    url: "https://cargo.shiprocket.in/blog/b2b-shipping-mistakes/",
  },
  {
    title: "5 B2B Logistics Technology Trends to Lookout for in 2026 [UPDATED]",
    categories: [
      {
        name: "B2B Logistics",
        href: "https://cargo.shiprocket.in/blog/category/b2b-logistics/",
      },
      {
        name: "B2B Trends",
        href: "https://cargo.shiprocket.in/blog/category/b2b-trends/",
      },
    ],
    image:
      "https://cargo.shiprocket.in/wp-content/uploads/2022/11/B2B-Logistics-Technology-Trends.webp",
    url: "https://cargo.shiprocket.in/blog/b2b-logistics-technology/",
  },
];

const FREE_TOOL_SLIDES: FreeToolSlide[] = [
  {
    id: "toolsPage-1",
    title: "Shipping Rate Calculator",
    image:
      "https://www.shiprocket.in/wp-content/uploads/2024/03/shipping-rate-calculator-65f2e1b0d7813.webp",
    href: "https://shiprocket.in/shipping-rate-calculator/",
  },
  {
    title: "Shipping Label Generator",
    image:
      "https://www.shiprocket.in/wp-content/uploads/2024/03/toolsImage-1.webp",
    href: "https://shiprocket.in/shipping-label-generator/",
  },
  {
    title: "Barcode Generator",
    image:
      "https://www.shiprocket.in/wp-content/uploads/2024/03/toolsImage-2.webp",
    href: "https://shiprocket.in/free-online-barcode-generator/",
  },
  {
    title: "Online Invoice Generator",
    image:
      "https://www.shiprocket.in/wp-content/uploads/2024/03/invoice.webp",
    href: "https://shiprocket.in/free-invoice-generator/",
  },
  {
    id: "toolsPage-2",
    title: "EMI Calculator",
    image:
      "https://www.shiprocket.in/wp-content/uploads/2024/03/toolsImage-4.webp",
    href: "https://shiprocket.in/business-loan-emi-calculator/",
  },
  {
    title: "Product Name Generator",
    image:
      "https://www.shiprocket.in/wp-content/uploads/2024/09/tools-rv-3.webp",
    href: "https://shiprocket.in/free-product-name-generator/",
  },
  {
    title: "Refund and Return Policy Generator",
    image:
      "https://www.shiprocket.in/wp-content/uploads/2024/09/tools-rv-2.webp",
    href: "https://shiprocket.in/return-refund-policy-generator/",
  },
];

const CARGO_FAQS: CargoFaqItem[] = [
  {
    id: "faq-question-1772174308136",
    question: "How can I know the status of my cargo shipment?",
    answer:
      "Enter your AWB number, LR number above to track your bulk shipment in real time.",
  },
  {
    id: "faq-question-1772174346023",
    question: "Where can I find my AWB or LR number?",
    answer:
      "It’s sent to you via email and SMS once your Shiprocket Cargo booking is confirmed.",
  },
  {
    id: "faq-question-1772174365382",
    question: "Can I track part truckload (PTL) shipments here?",
    answer:
      "Yes, only PTL cargo shipments can be tracked from this page using your AWB or LR number.",
  },
  {
    id: "faq-question-1772174385822",
    question: "Whom should I contact for cargo shipment concerns?",
    answer:
      "Reach out to Shiprocket Cargo support at cargosupport@shiprocket.com for tracking or delivery issues. And the helpline number is 9211040202.",
  },
  {
    id: "faq-question-1772174404590",
    question: "Can I track cross-border cargo shipments too?",
    answer:
      "Yes. Shiprocket ships bulk freight to 220+ countries via CargoX, trackable the same way as domestic cargo.",
  },
  {
    id: "faq-question-1787657303903",
    question: "Why hasn’t my cargo tracking status updated?",
    answer:
      "Freight status updates once the shipment is scanned at a carrier checkpoint this can take longer than parcel shipments, especially for PTL loads. If there’s no update in 24 hours, contact support.",
  },
  {
    id: "faq-question-1787657322718",
    question: "Still have questions about your cargo shipment?",
    answer:
      "Visit the Shiprocket FAQ page for more on cargo shipping, freight rates, and documentation.",
  },
];

function sanitizeAwb(raw: string): string {
  return raw
    .trim()
    .toUpperCase()
    .replace(/[^A-Z0-9-]/g, "")
    .slice(0, 40);
}

const CargoTracking: React.FC = () => {
  const [trackingId, setTrackingId] = useState<string>("");
  const [errorMsg, setErrorMsg] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [lookupResult, setLookupResult] = useState<TrackingLookupResult | null>(
    null
  );
  const [activeSellTab, setActiveSellTab] =
    useState<SellCategoryKey>("shipping");
  const [openFaqId, setOpenFaqId] = useState<string>(CARGO_FAQS[0].id);

  const handleTrackSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const cleaned = sanitizeAwb(trackingId);
    setTrackingId(cleaned);

    if (cleaned.length < 6) {
      setErrorMsg(
        "Enter the AWB or tracking ID from your shipping confirmation."
      );
      setLookupResult(null);
      return;
    }

    setErrorMsg("");
    setIsLoading(true);

    window.setTimeout(() => {
      setIsLoading(false);
      setLookupResult({
        awb: cleaned,
        status: "In Transit — Hub Scan Completed",
        currentStageIndex: 2,
        estimatedDelivery: "2–4 Business Days",
        lastUpdate: "Scanned at regional cargo hub",
      });
    }, 350);
  };

  const handleReset = () => {
    setTrackingId("");
    setErrorMsg("");
    setIsLoading(false);
    setLookupResult(null);
  };

  const activeStageIdx = lookupResult ? lookupResult.currentStageIndex : 2;

  return (
    <div id="page" className="srt-page submenuEnable">
      {/* Primary Top Header */}
      <SiteHeader />

      {/* Cargo Sub-Navigation Bar */}
      <div className="srt-subbar">
        <div className="sra-inner srt-subbar__inner">
          <a href="/products/cargo" className="srt-subbar__brand">
            <img
              src="https://cargo.shiprocket.in/wp-content/uploads/2023/11/sr-cargo.svg"
              alt="sr-cargo"
              width={146}
              height={62}
            />
          </a>
          <nav className="srt-subbar__nav" aria-label="Cargo Navigation">
            <a href="https://cargo.shiprocket.in/blog/">Blog</a>
            <a href="/cargo-rate-calculator">
              Rate Calculator
            </a>
            <a
              href="/track-cargo"
              className="is-active"
              aria-current="page"
            >
              Track Cargo
            </a>
            <a
              href="https://app.shiprocket.in/login?source=rb"
              target="_blank"
              rel="noopener noreferrer"
            >
              Login
            </a>
          </nav>
        </div>
      </div>

      <main id="primary" className="srt-main">
        {/* 1. Hero + AWB/LR Tracking Card */}
        <section className="srt-hero">
          <div className="sra-inner srt-hero__inner">
            <h1>Track Your Cargo Shipment Easily</h1>
            <p className="srt-hero__sub">
              Enter your AWB/LR Number to get started. That’s it!
            </p>

            <form className="srt-track-card" onSubmit={handleTrackSubmit}>
              <label htmlFor="sr-awb-1" className="srt-label">
                Tracking ID <span>*</span>
              </label>
              <input
                id="sr-awb-1"
                type="text"
                className={`srt-input ${errorMsg ? "is-invalid" : ""}`}
                placeholder="Enter tracking ID"
                value={trackingId}
                inputMode="numeric"
                autoComplete="off"
                autoCapitalize="characters"
                spellCheck={false}
                maxLength={40}
                onChange={(e) => {
                  setTrackingId(e.target.value);
                  if (errorMsg) setErrorMsg("");
                }}
              />

              {errorMsg && (
                <p className="srt-error" role="alert">
                  {errorMsg}
                </p>
              )}

              <p className="srt-hint">
                We have provided you with the AWB/Tracking ID via email and SMS
                for your convenience in tracking.
              </p>

              <div className="srt-cta-row">
                <button
                  type="submit"
                  className="srt-submit-btn"
                  disabled={isLoading}
                >
                  {isLoading ? "Tracking..." : "Track order"}
                </button>
                <button
                  type="button"
                  className="srt-reset-btn"
                  onClick={handleReset}
                >
                  Reset
                </button>
              </div>
            </form>

            {lookupResult && (
              <div className="srt-lookup-note" role="status">
                <strong>Tracking ID: {lookupResult.awb}</strong> —{" "}
                {lookupResult.status} ({lookupResult.lastUpdate} · Est.{" "}
                {lookupResult.estimatedDelivery})
              </div>
            )}
          </div>
        </section>

        {/* 2. Split Section: Sell Online Too? + What's Happening With Your Order? */}
        <section className="srt-sos">
          <div className="sra-inner srt-sos__grid">
            {/* Left Card: Sell online too? */}
            <div className="srt-card">
              <h2>Sell online too?</h2>
              <p className="srt-card__sub">
                From domestic shipping to global expansion, see what else
                Shiprocket can do for your business. Click a tab to browse each
                category.
              </p>

              <div className="srt-tabs" role="tablist">
                {SELL_TABS.map((tab) => (
                  <button
                    key={tab.key}
                    type="button"
                    role="tab"
                    aria-selected={activeSellTab === tab.key}
                    className={`srt-tab ${
                      activeSellTab === tab.key ? "is-active" : ""
                    }`}
                    onClick={() => setActiveSellTab(tab.key)}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <div className="srt-tiles-grid">
                {SELL_PRODUCTS[activeSellTab].map((prod) => (
                  <div
                    key={prod.title}
                    className={`srt-tile ${prod.isCurrent ? "is-current" : ""}`}
                  >
                    {prod.icon && (
                      <span className="srt-tile__badge">
                        <img src={prod.icon} alt="img" />
                      </span>
                    )}
                    <h3>{prod.title}</h3>
                    <p>{prod.description}</p>
                    {prod.isCurrent ? (
                      <span className="srt-tile__here">You’re here</span>
                    ) : (
                      prod.href && (
                        <a href={prod.href} className="srt-tile__link">
                          Explore <span aria-hidden="true">→</span>
                        </a>
                      )
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Right Card: What's happening with your order? */}
            <div className="srt-card">
              <h2>
                What’s happening with your{" "}
                <span className="srt-accent">order?</span>
              </h2>

              <ul className="srt-timeline">
                {TRACKING_STEPS.map((step, idx) => {
                  const done = idx <= activeStageIdx;
                  return (
                    <li
                      key={step.title}
                      className={done ? "is-completed" : undefined}
                    >
                      <span className="srt-tl-icon">
                        <img src={step.icon} alt="img" />
                        <span className="srt-tl-check" aria-hidden="true">
                          ✓
                        </span>
                      </span>
                      <div className="srt-tl-body">
                        <h3>{step.title}</h3>
                        <p>{step.description}</p>
                      </div>
                    </li>
                  );
                })}
              </ul>

              <div className="srt-promo">
                <h3>Like this tracking experience?</h3>
                <p>
                  Give your customers a branded, real-time tracking page with
                  Shiprocket Delight.
                </p>
                <a
                  href="/products/cargo"
                  className="srt-delight-btn"
                >
                  Explore Delight
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Stay Ahead of Every Shipment + Key Metrics */}
        <section className="srt-sae">
          <div className="sra-inner">
            <div className="srt-sae__shell">
              <div className="srt-sae__grid">
                <div className="srt-sae__copy">
                  <span className="srt-eyebrow">Shiprocket Cargo</span>
                  <h2>Stay Ahead of Every Shipment</h2>
                  <p className="srt-sae__desc">
                    No more shipment status guesswork. Keep an eye on every
                    shipment, from pickup to delivery, with the network and
                    visibility you need to ship with confidence.
                  </p>
                  <p className="srt-sae__tagline">
                    One network. Wider reach. Better visibility.
                  </p>
                  <div className="srt-sae__actions">
                    <a
                      href="https://cargo.shiprocket.in"
                      className="srt-sae-primary"
                    >
                      Start Shipping →
                    </a>
                    <a
                      href="https://cargo.shiprocket.in/cargo-rates-calculator"
                      className="srt-sae-ghost"
                    >
                      Check rates
                    </a>
                  </div>
                </div>

                <div className="srt-sae__panel">
                  <ul className="srt-stats">
                    <li>
                      <span className="srt-stat-num">
                        ₹6<small>/kg*</small>
                      </span>
                      <span className="srt-stat-label">Rates starting at</span>
                    </li>
                    <li>
                      <span className="srt-stat-num">
                        14<small>+</small>
                      </span>
                      <span className="srt-stat-label">
                        Cargo &amp; freight partners
                      </span>
                    </li>
                    <li>
                      <span className="srt-stat-num">
                        19,000<small>+</small>
                      </span>
                      <span className="srt-stat-label">Pin codes covered</span>
                    </li>
                  </ul>
                  <p className="srt-disclaimer">
                    *Rates vary by weight, lane and volume. T&amp;C apply.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Your Go-To Guide for Shipping & Logistics */}
        <section className="srt-blogs">
          <div className="sra-inner">
            <h2>Your Go-To Guide for Shipping &amp; Logistics</h2>
            <p className="srt-sec-sub">
              Explore trends, guides, and expert insights designed to help
              businesses ship efficiently and scale with confidence.
            </p>
            <div className="srt-blogs__grid">
              {CARGO_BLOGS.map((blog) => (
                <article key={blog.url} className="srt-blog-card">
                  <a href={blog.url} className="srt-blog-card__img">
                    <img src={blog.image} alt={blog.title} />
                  </a>
                  <div className="srt-blog-card__body">
                    <div className="srt-blog-cats">
                      {blog.categories.map((cat) => (
                        <a key={cat.href} href={cat.href}>
                          {cat.name}
                        </a>
                      ))}
                    </div>
                    <h3>
                      <a href={blog.url}>{blog.title}</a>
                    </h3>
                    <a href={blog.url} className="srt-blog-link">
                      Know more ↗
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Free eCommerce Tools to Grow Your Business */}
        <section className="srt-tools">
          <div className="sra-inner">
            <div className="srt-tools__head">
              <div>
                <h2>Free eCommerce Tools to Grow Your Business</h2>
                <p>
                  Simplify everyday tasks with free tools designed to help you
                  sell, ship, and scale faster.
                </p>
              </div>
              <div className="srt-tools__anchors">
                <a href="#toolsPage-1" aria-label="Previous tools">
                  ←
                </a>
                <a href="#toolsPage-2" aria-label="Next tools">
                  →
                </a>
              </div>
            </div>

            <div className="srt-tools__rail">
              {FREE_TOOL_SLIDES.map((tool) => (
                <div key={tool.title} id={tool.id} className="srt-tool-card">
                  <div className="srt-tool-card__media">
                    <img src={tool.image} alt={tool.title} />
                  </div>
                  <h3>{tool.title}</h3>
                  <a href={tool.href} className="srt-tool-card__link">
                    Know more ↗
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. Frequently Asked Questions */}
        <section className="srt-faqs">
          <div className="sra-inner">
            <h2>Frequently asked questions</h2>
            <div className="srt-faq-list">
              {CARGO_FAQS.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div
                    key={faq.id}
                    id={faq.id}
                    className={`srt-faq-item ${isOpen ? "is-open" : ""}`}
                  >
                    <button
                      type="button"
                      className="srt-faq-trigger"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqId(isOpen ? "" : faq.id)}
                    >
                      <span>{faq.question}</span>
                      <span>{isOpen ? "−" : "+"}</span>
                    </button>
                    {isOpen && <p className="srt-faq-answer">{faq.answer}</p>}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <SiteFooter />
    </div>
  );
};

export default CargoTracking;
