import SiteFooter from "../../components/Layout/SiteFooter";
import SiteHeader from "../../components/Layout/SiteHeader";
import React, { useState } from "react";
import "./FreeEcommerce.css";

interface ToolkitItem {
  title: string;
  description: string;
  image: string;
  ctaLabel: string;
  url: string;
  external?: boolean;
}

interface CourierCalcItem {
  title: string;
  image: string;
  url: string;
}

const ALL_TOOLS: ToolkitItem[] = [
  {
    title: "EMI calculator",
    description: "Calculate your business loan’s monthly expenditure in a snap.",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2025/02/tool-cover-1.webp",
    ctaLabel: "Calculate EMI Now",
    url: "https://www.shiprocket.in/business-loan-emi-calculator/",
  },
  {
    title: "Discount calculator",
    description:
      "Easily determine your discount amount in just a matter of a few clicks.",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2024/09/tool-cover-2.webp",
    ctaLabel: "Calculate discount",
    url: "https://www.shiprocket.in/discount-calculator/",
  },
  {
    title: "Product description generator",
    description:
      "Create compelling product descriptions that encourage buying decisions.",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2024/09/tool-cover-3.webp",
    ctaLabel: "Generate a description",
    url: "https://www.shiprocket.in/free-product-description-generator/",
  },
  {
    title: "Profit margin calculator",
    description:
      "Quickly calculate your product’s profit margins and selling prices.",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2024/09/tool-cover-15.webp",
    ctaLabel: "Calculate margin",
    url: "https://www.shiprocket.in/profit-margin-calculator/",
  },
  {
    title: "GST calculator",
    description: "Accurately compute your GST amount and total selling price.",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2024/09/tool-cover-4.webp",
    ctaLabel: "Compute GST",
    url: "https://www.shiprocket.in/gst-calculator/",
  },
  {
    title: "Invoice generator",
    description:
      "Streamline billing with professional invoices created in minutes.",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2024/09/tool-cover-5.webp",
    ctaLabel: "Create an invoice",
    url: "https://www.shiprocket.in/free-invoice-generator/",
  },
  {
    title: "Label maker",
    description:
      "Get your packages shipping-ready with custom labels generated in seconds.",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2024/09/tool-cover-14.webp",
    ctaLabel: "Generate a label",
    url: "https://www.shiprocket.in/shipping-label-generator/",
  },
  {
    title: "Shipping rate calculator",
    description:
      "Estimate domestic as well as international shipping rates for better planning.",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2024/09/tool-cover-6.webp",
    ctaLabel: "Estimate shipping rates",
    url: "/resources/shipping-rate-calculator",
  },
  {
    title: "Volumetric weight calculator",
    description:
      "Enter your package dimensions to instantly calculate its dimensional weight.",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2024/09/tool-cover-7.webp",
    ctaLabel: "Calculate weight",
    url: "/resources/volumetric-weight-calculator",
  },
  {
    title: "Barcode generator",
    description:
      "Enter your package dimensions to instantly calculate its dimensional weight.",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2024/09/tool-cover-13.webp",
    ctaLabel: "Generate a barcode",
    url: "https://www.shiprocket.in/free-online-barcode-generator/",
  },
  {
    title: "CBM calculator",
    description:
      "Easily ascertain your cargo volume for optimum shipping efficiency.",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2024/09/tool-cover-8.webp",
    ctaLabel: "Calculate CBM",
    url: "https://www.shiprocket.in/cbm-calculator/",
  },
  {
    title: "Product Title Generator",
    description:
      "Craft catchy product titles that grab attention and boost sales instantly",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2024/09/tool-cover-9.webp",
    ctaLabel: "Generate a Title",
    url: "https://www.shiprocket.in/free-product-title-generator/",
  },
  {
    title: "Product Name Generator",
    description:
      "Easily ascertain your cargo volume for optimum shipping efficiency.",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2024/09/tool-cover-12.webp",
    ctaLabel: "Generate a Name",
    url: "https://www.shiprocket.in/free-product-name-generator/",
  },
  {
    title: "Refund and Return Policy Generator",
    description:
      "Create clear, customer-friendly refund and return policies to enhance trust and satisfaction",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2024/09/tool-cover-10.webp",
    ctaLabel: "Generate Return & Refund Policy",
    url: "https://www.shiprocket.in/return-refund-policy-generator/",
  },
  {
    title: "International Shipping Rate Calculator",
    description:
      "Quickly calculate international shipping rates to streamline your global logistics process",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2024/09/tool-cover-11.webp",
    ctaLabel: "Estimate shipping rates",
    url: "https://www.shiprocket.in/x/shipping-rate-calculator/",
  },
  {
    title: "Proforma Invoice Generator",
    description:
      "Create export-ready proforma invoices instantly with our simple online Proforma Invoice Generator.",
    image:
      "https://sr-website-01.shiprocket.in/sr-website/proforma-tool-img-wB2s1l.png",
    ctaLabel: "Generate Proforma Invoice",
    url: "https://www.shiprocket.in/x/proforma-invoice-generator/",
    external: true,
  },
  {
    title: "Shipper’s Letter of Instruction Generator",
    description:
      "Generate a Shipper’s Letter of Instruction easily with our SLI generator. Fill required details & get accurate export documents in minutes.",
    image:
      "https://sr-website-01.shiprocket.in/sr-website/shipper-letter-T4VU6H.webp",
    ctaLabel: "Generate Shipper’s Letter of Instruction",
    url: "https://www.shiprocket.in/x/shippers-letter-of-instruction/",
    external: true,
  },
];

const COURIER_RATE_CALCULATORS: CourierCalcItem[] = [
  {
    title: "Speed Post courier rate calculator",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2024/09/tool-calc-3.webp",
    url: "https://www.shiprocket.in/speed-post-courier-rate-calculator/",
  },
  {
    title: "Blue Dart courier rate calculator",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2024/09/tool-calc-10.webp",
    url: "https://www.shiprocket.in/bluedart-courier-rate-calculator/",
  },
  {
    title: "Delhivery courier rate calculator",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2024/09/tool-calc-9.webp",
    url: "https://www.shiprocket.in/delhivery-courier-rate-calculator/",
  },
  {
    title: "Ecom Express courier rate calculator",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2024/09/tool-calc-8.webp",
    url: "https://www.shiprocket.in/ecomexpress-courier-rate-calculator/",
  },
  {
    title: "Ekart courier rate calculator",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2024/09/tool-calc-7.webp",
    url: "https://www.shiprocket.in/ekart-courier-rate-calculator/",
  },
  {
    title: "Xpressbees courier rate calculator",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2024/09/tool-calc-6.webp",
    url: "https://www.shiprocket.in/xpressbees-courier-rate-calculator/",
  },
  {
    title: "Amazon shipping rate calculator",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2024/09/tool-calc-5.webp",
    url: "/resources/shipping-rate-calculator",
  },
  {
    title: "Shadowfax courier rate calculator",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2024/09/tool-calc-4.webp",
    url: "https://www.shiprocket.in/shadowfax-courier-rate-calculator/",
  },
  {
    title: "India Post international shipping rate Calculator",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2024/09/tool-calc-3.webp",
    url: "https://www.shiprocket.in/x/india-post-international-courier-rate-calculator/",
  },
  {
    title: "Aramex international shipping rate Calculator",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2024/09/tool-calc-2.webp",
    url: "https://www.shiprocket.in/x/aramex-international-courier-rate-calculator/",
  },
  {
    title: "DTDC shipping rate Calculator",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2024/09/tool-calc-1.webp",
    url: "https://www.shiprocket.in/dtdc-courier-rate-calculator/",
  },
];

const  FreeEcommerceTools: React.FC = () => {
  const [courierStartIdx, setCourierStartIdx] = useState<number>(0);

  const scrollToTools = () => {
    const el = document.getElementById("allTools");
    el?.scrollIntoView({ behavior: "smooth" });
  };

  const visibleCourierCalcs = Array.from({ length: 4 }, (_, idx) => {
    return COURIER_RATE_CALCULATORS[
      (courierStartIdx + idx) % COURIER_RATE_CALCULATORS.length
    ];
  });

  return (
    <div id="page" className="ft-page">
      {/* Main Header */}
      <SiteHeader />

      <main className="ft-main">
        {/* 1. Hero Section */}
        <section className="ft-hero">
          <div className="ft-inner ft-hero__grid">
            <div className="ft-hero__copy">
              <h1>
                <span className="ft-grad-text">Free tools</span> to <br />
                make eCommerce <br />
                easier
              </h1>
              <p>Just starting out? Join Shiprocket today.</p>
              <div className="ft-hero__actions">
                <a
                  href="https://app.shiprocket.in/newlogin"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ft-blue-btn"
                >
                  Sign up for free
                </a>
                <button
                  type="button"
                  onClick={scrollToTools}
                  className="ft-explore-link"
                >
                  Explore tools
                </button>
              </div>
            </div>

            <div className="ft-hero__media">
              <img
                src="https://sr-website.shiprocket.in/wp-content/uploads/2025/02/mainBannerTools.webp"
                alt="Free eCommerce Tools"
              />
            </div>
          </div>
        </section>

        {/* 2. Grow effortlessly using our toolkit (17 Tools Grid) */}
        <section className="ft-toolkit" id="allTools">
          <div className="ft-inner">
            <h2>
              Grow effortlessly{" "}
              <span className="ft-grad-text">using our toolkit</span>
            </h2>
            <p className="ft-section-sub">
              Simplify your day-to-day tasks and achieve your business goals
              faster.
            </p>

            <div className="ft-toolkit__grid">
              {ALL_TOOLS.map((tool) => (
                <article key={tool.title} className="ft-tool-card">
                  <div className="ft-tool-card__img">
                    <img src={tool.image} alt={tool.title} />
                  </div>
                  <div className="ft-tool-card__body">
                    <h3>{tool.title}</h3>
                    <p>{tool.description}</p>
                    <a
                      href={tool.url}
                      target={tool.external ? "_blank" : undefined}
                      rel={tool.external ? "noopener noreferrer" : undefined}
                      className="ft-tool-card__cta"
                    >
                      {tool.ctaLabel} →
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Explore Courier Rate Calculators Carousel */}
        <section className="ft-couriers">
          <div className="ft-inner">
            <div className="ft-couriers__head">
              <h2>
                Explore Courier Rate{" "}
                <span className="ft-grad-text">Calculators</span>
              </h2>
              <div className="ft-couriers__arrows">
                <button
                  type="button"
                  aria-label="Previous courier calculators"
                  onClick={() =>
                    setCourierStartIdx((prev) =>
                      prev === 0
                        ? COURIER_RATE_CALCULATORS.length - 1
                        : prev - 1
                    )
                  }
                >
                  ←
                </button>
                <button
                  type="button"
                  aria-label="Next courier calculators"
                  onClick={() =>
                    setCourierStartIdx(
                      (prev) => (prev + 1) % COURIER_RATE_CALCULATORS.length
                    )
                  }
                >
                  →
                </button>
              </div>
            </div>

            <div className="ft-couriers__grid">
              {visibleCourierCalcs.map((calc) => (
                <div key={calc.title} className="ft-courier-card">
                  <img src={calc.image} alt={calc.title} />
                  <h3>{calc.title}</h3>
                  <a href={calc.url} className="ft-courier-link">
                    Know more →
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Dark Feature-Rich Platform CTA Banner */}
        <section className="ft-platform-cta">
          <div className="ft-inner">
            <div className="ft-platform-cta__box">
              <div className="ft-platform-cta__copy">
                <h2>
                  Access our <span className="ft-grad-text">feature-rich</span>{" "}
                  <br />
                  eCommerce platform
                </h2>
                <p>
                  Join over 250,000 online businesses benefiting from our
                  AI-powered solutions, <br />
                  ensuring a profitable buyer journey
                </p>
                <a
                  href="https://app.shiprocket.in/newlogin"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ft-white-btn"
                >
                  Sign up for free
                </a>
              </div>
              <div className="ft-platform-cta__media">
                <img
                  src="https://sr-website.shiprocket.in/wp-content/uploads/2024/05/fotterImage.webp"
                  alt=""
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Mobile Bottom Action Bar */}
      <div className="ft-mobile-bottom-bar" role="contentinfo">
        <a
          href="/track-order"
          className="ft-mobile-btn ft-mobile-btn--light"
        >
          Track Order
        </a>
        <a
          href="https://app.shiprocket.in/newlogin?rel=FooterStrip"
          target="_blank"
          rel="noopener noreferrer"
          className="ft-mobile-btn ft-mobile-btn--purple"
        >
          Sign Up for Free
        </a>
      </div>

      {/* Footer */}
      <SiteFooter />
    </div>
  );
};

export default FreeEcommerceTools;
