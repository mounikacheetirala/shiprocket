import SiteFooter from "../../components/Layout/SiteFooter";
import SiteHeader from "../../components/Layout/SiteHeader";
import React, { useEffect, useState } from "react";
import "./Integration.css";

interface SrxSubItem {
  label: string;
  href: string;
  isCurrent?: boolean;
  children?: { label: string; href: string }[];
}

interface IntegrationStep {
  id: string;
  stepNumber: string;
  badgeIcon: string;
  title: string;
  descriptionLines: string[];
  screenshotSrc: string;
  screenshotAlt: string;
}

interface GuideFaqItem {
  id: string;
  question: string;
  answer: string;
}

const SRX_SUB_ITEMS: SrxSubItem[] = [
  { label: "Overview", href: "/products/shiprocketx" },
  {
    label: "Channel Integrations",
    href: "/shiprocketx/channel-integrations",
  },
  {
    label: "Resources",
    href: "#",
    children: [
      { label: "Blog", href: "/shiprocketx/blog" },
      { label: "Prohibited Goods", href: "/shiprocketx/prohibited-items" },
      {
        label: "Integrating Marketplace & eCommerce Store",
        href: "/shiprocketx/integration-guide",
        isCurrent: true,
      } as SrxSubItem,
      { label: "Getting Started", href: "/shiprocketx/getting-started" },
      {
        label: "Book and Process Shipments",
        href: "/x/guides/how-to-book-and-process-shipments/",
      },
      {
        label: "Terms & Conditions",
        href: "/shiprocketx/terms",
      },
    ],
  },
  {
    label: "Top Location",
    href: "#",
    children: [
      {
        label: "India To UK",
        href: "/shiprocketx/india-to-uk",
      },
      {
        label: "India To USA",
        href: "https://www.shiprocket.in/shipping-from-india-to-usa/",
      },
      {
        label: "India To Australia",
        href: "https://www.shiprocket.in/shipping-from-india-to-australia/",
      },
      {
        label: "India To Canada",
        href: "/shiprocketx/india-to-canada",
      },
      {
        label: "India To Germany",
        href: "https://www.shiprocket.in/shipping-from-india-to-germany/",
      },
      {
        label: "India To UAE",
        href: "https://www.shiprocket.in/shipping-from-india-to-uae/",
      },
      {
        label: "India To Russia",
        href: "/shiprocketx/india-to-russia",
      },
      {
        label: "India To Singapore",
        href: "https://www.shiprocket.in/shipping-from-india-to-singapore/",
      },
      {
        label: "India To New Zealand",
        href: "https://www.shiprocket.in/shipping-from-india-to-new-zealand/",
      },
    ],
  },
  {
    label: "Shipping Rate Calculator",
    href: "/x/shipping-rate-calculator/",
  },
  { label: "Try for free", href: "/products/shiprocketx" },
];

const INTEGRATION_STEPS: IntegrationStep[] = [
  {
    id: "step1",
    stepNumber: "Step 1",
    badgeIcon:
      "https://sr-website.shiprocket.in/wp-content/uploads/2023/04/Steps-MI-1.png",
    title: "Connect Your Store",
    descriptionLines: [
      "You can connect your eCommerce channel, shopping cart, as well payment gateway to your Shiprocket account by selecting the Connect My Store option.",
    ],
    screenshotSrc:
      "https://sr-website.shiprocket.in/wp-content/uploads/2023/04/MI-Steps-1.png",
    screenshotAlt: "Connect Your Store step",
  },
  {
    id: "step2",
    stepNumber: "Step 2",
    badgeIcon:
      "https://sr-website.shiprocket.in/wp-content/uploads/2023/04/Steps-MI-2.png",
    title: "Select Your Choice Of Marketplace",
    descriptionLines: [
      "Once you’re through, the dashboard is redirected to options of Shopping Carts as outlined below. You can pick your choice of eCommerce shopping cart here.",
    ],
    screenshotSrc:
      "https://sr-website.shiprocket.in/wp-content/uploads/2023/04/MI-Steps-2.png",
    screenshotAlt: "Select Your Choice Of Marketplace step",
  },
  {
    id: "step3",
    stepNumber: "Step 3",
    badgeIcon:
      "https://sr-website.shiprocket.in/wp-content/uploads/2023/04/Steps-MI-3.png",
    title: "Sync Your Cart URL",
    descriptionLines: [
      "a. Enter your store’s URL in the space provided and click on the Connect To [Store Name] button to login to your Shopify account.",
      "b. Post login, the app authorization page will open where you can verify your account integration with Shiprocket by clicking “Install app”.",
    ],
    screenshotSrc:
      "https://sr-website.shiprocket.in/wp-content/uploads/2023/04/MI-Steps-3.png",
    screenshotAlt: "Sync Your Cart URL step",
  },
  {
    id: "step4",
    stepNumber: "Step 4",
    badgeIcon:
      "https://sr-website.shiprocket.in/wp-content/uploads/2023/04/Steps-MI-4.png",
    title: "Add & Connect Your Seller Marketplace",
    descriptionLines: [
      "a. Next, choose and connect the marketplace where you sell your products to your Shiprocket account.",
      "b. After clicking on Connect To [Marketplace Name] as shown above, you will be redirected to your choice of website’s login page.",
      "c. Sign in with your respective “MERCHANT ID” and “Authorisation Code” to proceed.",
    ],
    screenshotSrc:
      "https://sr-website.shiprocket.in/wp-content/uploads/2023/04/MI-Steps-4.png",
    screenshotAlt: "Add & Connect Your Seller Marketplace step",
  },
];

const GUIDE_FAQS: GuideFaqItem[] = [
  {
    id: "faq-question-1668081131164",
    question: "How many website integrations does Shiprocket provide?",
    answer:
      "Shiprocket provides 12+ website integrations, apart from Shiprocket 360 and the provision to sync your customised web page with the channel.",
  },
  {
    id: "faq-question-1668081140994",
    question:
      "Is KYC mandatory to link eCommerce websites to my Shiprocket account?",
    answer:
      "No, you can proceed to linking an eCommerce website without KYC too. Although, you cannot start shipping your order without valid KYC details attached and KYC verification.",
  },
];

const ShiprocketXIntegrateGuidePage: React.FC = () => {
  const [openSubMenu, setOpenSubMenu] = useState<string | null>(null);
  const [openFaqId, setOpenFaqId] = useState<string>(GUIDE_FAQS[0]?.id || "");

  useEffect(() => {
    document.title = "Integrating Marketplace & eCommerce Store - Shiprocket";
  }, []);

  const scrollToSteps = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const el = document.getElementById("srxStepsSection");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div id="page" className="srx-ig-page submenuEnable">
      {/* Sticky Main Header */}
      <SiteHeader />

      {/* ShiprocketX Sub-Navigation Bar */}
      <div className="srx-ig-subbar">
        <div className="sra-inner srx-ig-subbar__inner">
          <a href="/products/shiprocketx" className="srx-ig-subbar__brand">
            <img
              src="https://sr-website.shiprocket.in/wp-content/uploads/2024/05/SRX-1.svg"
              alt="SRX"
              width={1713}
              height={401}
            />
          </a>

          <nav
            className="srx-ig-subbar__nav"
            aria-label="ShiprocketX Guide Navigation"
          >
            {SRX_SUB_ITEMS.map((item) =>
              item.children ? (
                <div
                  key={item.label}
                  className={`srx-ig-subbar__dropdown ${
                    openSubMenu === item.label ? "is-open" : ""
                  }`}
                  onMouseEnter={() => setOpenSubMenu(item.label)}
                  onMouseLeave={() => setOpenSubMenu(null)}
                >
                  <button
                    type="button"
                    aria-expanded={openSubMenu === item.label}
                    onClick={() =>
                      setOpenSubMenu((prev) =>
                        prev === item.label ? null : item.label
                      )
                    }
                  >
                    <span>{item.label}</span>
                    <span>▾</span>
                  </button>
                  {openSubMenu === item.label && (
                    <div className="srx-ig-subbar__menu">
                      {item.children.map((sub) => (
                        <a
                          key={sub.href}
                          href={sub.href}
                          className={
                            (sub as SrxSubItem).isCurrent
                              ? "is-current"
                              : undefined
                          }
                        >
                          {sub.label}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <a key={item.href + item.label} href={item.href}>
                  {item.label}
                </a>
              )
            )}
          </nav>
        </div>
      </div>

      <main className="srx-ig-main">
        {/* 1. Hero Banner */}
        <section className="srx-ig-hero">
          <div className="sra-inner srx-ig-hero__grid">
            <div className="srx-ig-hero__copy">
              <h1>
                <span>Capture Orders </span> From Anywhere In <br />
                The World
              </h1>
              <p>
                Connect your business with leading eCommerce channels and
                <br /> make effortless deliveries anywhere across the world.
              </p>
              <h5>
                Integrate Your Brand With Global Marketplaces In
                <br /> 4 Simple Steps
              </h5>
              <a
                href="#srxStepsSection"
                className="srx-ig-purple-btn"
                onClick={scrollToSteps}
              >
                Explore Steps
              </a>
            </div>
            <div className="srx-ig-hero__media">
              <img
                src="https://sr-website.shiprocket.in/wp-content/uploads/2023/07/order.png"
                alt="Global orders"
                width={517}
                height={476}
              />
            </div>
          </div>
        </section>

        {/* 2. 4-Step Integration Walkthrough */}
        <section id="srxStepsSection" className="srx-ig-steps">
          <div className="sra-inner">
            <div className="srx-ig-steps__list">
              {INTEGRATION_STEPS.map((st) => (
                <article key={st.id} id={st.id} className="srx-ig-step-row">
                  <div className="srx-ig-step-row__copy">
                    <div className="srx-ig-step-badge">
                      <img src={st.badgeIcon} alt="" />
                      <span>{st.stepNumber}</span>
                    </div>
                    <h3>{st.title}</h3>
                    {st.descriptionLines.map((line) => (
                      <p key={line}>{line}</p>
                    ))}
                  </div>
                  <div className="srx-ig-step-row__media">
                    <img
                      src={st.screenshotSrc}
                      alt={st.screenshotAlt}
                      className="srx-ig-step-img"
                    />
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Frequently Asked Questions */}
        <section className="srx-ig-faqs">
          <div className="sra-inner">
            <h2>Frequently asked questions</h2>
            <div className="srx-ig-faq-list">
              {GUIDE_FAQS.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div
                    key={faq.id}
                    id={faq.id}
                    className={`srx-ig-faq-item ${isOpen ? "is-open" : ""}`}
                  >
                    <button
                      type="button"
                      className="srx-ig-faq-trigger"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqId(isOpen ? "" : faq.id)}
                    >
                      <span>{faq.question}</span>
                      <span>{isOpen ? "−" : "+"}</span>
                    </button>
                    {isOpen && <p className="srx-ig-faq-answer">{faq.answer}</p>}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 4. CTA Banner */}
        <section className="srx-ig-cta">
          <div className="sra-inner">
            <div className="srx-ig-cta__box">
              <h2>
                You’re All Set To Start <br />
                Global Shipping!
              </h2>
              <a
                href="/products/shiprocketx"
                target="_blank"
                rel="noopener noreferrer"
                className="srx-ig-grad-btn"
              >
                Sign up for free
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <SiteFooter />
    </div>
  );
};

export default ShiprocketXIntegrateGuidePage;
