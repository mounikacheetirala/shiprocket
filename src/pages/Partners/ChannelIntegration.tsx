import SiteFooter from "../../components/Layout/SiteFooter";
import SiteHeader from "../../components/Layout/SiteHeader";
import React, { useState } from "react";
import "./ChannelIntegration.css";

type ChannelCategory =
  | "All"
  | "Marketplaces"
  | "ShoppingCarts"
  | "PaymentPartners";

interface ChannelCardItem {
  name: string;
  category: Exclude<ChannelCategory, "All">;
  logo: string;
  logoAlt: string;
  description: string;
  inventorySync: string;
  orderSync: string;
  integrateUrl: string;
  tallLogo?: boolean;
}

interface SetupStepItem {
  stepTitle: string;
  descriptionHtml: string;
  image: string;
  ctaLabel: string;
  ctaUrl: string;
}

const LEFT_CHANNEL_LOGOS = [
  "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/cl-top-logo-3.png",
  "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/cl-top-logo-1.png",
  "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/cl-top-logo-2.png",
  "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/cl-top-logo-6.png",
];

const RIGHT_CHANNEL_LOGOS = [
  "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/cl-top-logo-7.png",
  "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/cl-top-logo-8.png",
  "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/cl-top-logo-5.png",
  "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/cl-top-logo-4.png",
];

const CHANNEL_CARDS: ChannelCardItem[] = [
  {
    name: "Amazon",
    category: "Marketplaces",
    logo: "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/channel-logos-1.png",
    logoAlt: "amazon",
    description:
      "Sell on India’s most visited shopping destination & reach millions of buyers using our multi-carrier shipping solution.",
    inventorySync: "Yes",
    orderSync: "Yes",
    integrateUrl: "/channel-integrations/amazon",
  },
  {
    name: "Shopify",
    category: "ShoppingCarts",
    logo: "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/channel-logos-2.png",
    logoAlt: "Shopify",
    description:
      "Integrate your Shopify store smoothly to manage all your orders, shipments, & returns in one shipping platform.",
    inventorySync: "No",
    orderSync: "Yes",
    integrateUrl: "/channel-integrations/shopify",
  },
  {
    name: "WooCommerce",
    category: "ShoppingCarts",
    logo: "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/channel-logos-8.png",
    logoAlt: "WooCommerce",
    description:
      "Connect the flexible eCommerce platform with our flexible shipping solution & scale easily.",
    inventorySync: "No",
    orderSync: "Yes",
    integrateUrl: "/channel-integrations/woo-commerce",
  },
  {
    name: "OpenCart",
    category: "ShoppingCarts",
    logo: "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/channel-logos-6.png",
    logoAlt: "OpenCart",
    description:
      "Grow your business using the leading open-source eCommerce platform & respond faster to the demand.",
    inventorySync: "No",
    orderSync: "Yes",
    integrateUrl: "/channel-integrations/opencart",
  },
  {
    name: "Magento",
    category: "ShoppingCarts",
    logo: "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/channel-logos-5.png",
    logoAlt: "Magento",
    description:
      "Magento, now Adobe Commerce, supports multiple business models & easily integrates with Shiprocket to help you scale your business.",
    inventorySync: "No",
    orderSync: "Yes",
    integrateUrl: "/channel-integrations/magento",
  },
  {
    name: "Unicommerce",
    category: "ShoppingCarts",
    logo: "https://sr-website.shiprocket.in/wp-content/uploads/2023/05/unicommerce.png",
    logoAlt: "Unicommerce",
    description:
      "View all of your operations from a single source & all of your performance in a single dashboard.",
    inventorySync: "Yes",
    orderSync: "Yes",
    integrateUrl: "/channel-integrations/unicommerce",
  },
  {
    name: "BigCommerce",
    category: "ShoppingCarts",
    logo: "https://sr-website.shiprocket.in/wp-content/uploads/2023/05/bc-logo-dark.svg",
    logoAlt: "BigCommerce",
    description:
      "Combine a modern SaaS platform with a new-age shipping solution to experience speed like never before.",
    inventorySync: "Yes",
    orderSync: "Yes",
    integrateUrl: "/channel-integrations/bigcommerce",
    tallLogo: true,
  },
  {
    name: "Zoho Commerce",
    category: "ShoppingCarts",
    logo: "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/zoho-color.png",
    logoAlt: "Zoho Commerce",
    description:
      "Manage orders, track inventory, market your eCommerce store, automate shipping operations & more.",
    inventorySync: "Yes",
    orderSync: "Yes",
    integrateUrl: "/channel-integrations/zoho",
  },
  {
    name: "PrestaShop",
    category: "ShoppingCarts",
    logo: "https://sr-website.shiprocket.in/wp-content/uploads/2023/05/petashop.png",
    logoAlt: "PrestaShop",
    description:
      "Use PrestaShop’s scalable eCommerce platform to expand your business & ship bulk orders easily.",
    inventorySync: "Yes",
    orderSync: "Yes",
    integrateUrl: "/channel-integrations/prestashop",
  },
  {
    name: "StoreHippo",
    category: "ShoppingCarts",
    logo: "https://sr-website.shiprocket.in/wp-content/uploads/2023/05/storeHippo.png",
    logoAlt: "StoreHippo",
    description:
      "Integrate StoreHippo’s diverse & flexible platform & reach 19000+ pin codes across the country.",
    inventorySync: "Yes",
    orderSync: "Yes",
    integrateUrl: "/channel-integrations/storehippo",
  },
  {
    name: "Instamojo",
    category: "ShoppingCarts",
    logo: "https://sr-website.shiprocket.in/wp-content/uploads/2023/05/logo_instamojo.png",
    logoAlt: "Instamojo",
    description:
      "Sell your products easily without having to jump from one platform to another & ship them without manual effort.",
    inventorySync: "Yes",
    orderSync: "Yes",
    integrateUrl: "/channel-integrations/instamojo",
  },
  {
    name: "Bikayi",
    category: "ShoppingCarts",
    logo: "https://sr-website.shiprocket.in/wp-content/uploads/2023/05/bikayi.png",
    logoAlt: "Bikayi",
    description:
      "Leverage Bikayi’s intelligence & Shiprocket’s expertise to expand the reach of your online store.",
    inventorySync: "Yes",
    orderSync: "Yes",
    integrateUrl: "/channel-integrations/bikayi",
  },
  {
    name: "Easyecom",
    category: "ShoppingCarts",
    logo: "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/channel-logos-4.png",
    logoAlt: "Easyecom Logo",
    description:
      "EasyEcom is an omni-channel inventory management solution helping retailers track & manage inventory from a single dashboard. Ship your products faster using EasyEcom’s intelligent inventory management & Shiprocket’s automated shipping workflows.",
    inventorySync: "Yes",
    orderSync: "Yes",
    integrateUrl: "/channel-integrations/easyecom/",
  },
  {
    name: "Vinculum",
    category: "ShoppingCarts",
    logo: "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/vinculum.png",
    logoAlt: "Vinculum Logo",
    description:
      "Vinculum is a leading Global Retail SaaS Solution company enabling high growth eCommerce businesses to scale faster through omnichannel retailing. Combine Vinculum’s software expertise with Shiprocket’s seamless shipping solutions & scale your business globally.",
    inventorySync: "Yes",
    orderSync: "Yes",
    integrateUrl: "/channel-integrations/vinculum/",
  },
  {
    name: "Wix",
    category: "ShoppingCarts",
    logo: "https://sr-website.shiprocket.in/wp-content/uploads/2023/05/Wix-Logo-Black.png",
    logoAlt: "Wix",
    description:
      "Design your web presence freely & scale your business without worrying about shipping.",
    inventorySync: "—",
    orderSync: "—",
    integrateUrl: "/channel-integrations/wix",
  },
  {
    name: "Ecwid",
    category: "ShoppingCarts",
    logo: "https://sr-website.shiprocket.in/wp-content/uploads/2023/05/ecwid.png",
    logoAlt: "Ecwid",
    description:
      "Take your small business to great heights using a trusted eCommerce platform & a trusted shipping solution.",
    inventorySync: "Yes",
    orderSync: "Yes",
    integrateUrl: "/channel-integrations/ecwid",
  },
  {
    name: "IndiaMart",
    category: "ShoppingCarts",
    logo: "https://sr-website.shiprocket.in/wp-content/uploads/2023/05/im-logo-icon.png",
    logoAlt: "IndiaMart",
    description:
      "Increase sales through India’s leading online marketplace & ship your orders easily all over India.",
    inventorySync: "—",
    orderSync: "—",
    integrateUrl: "/channel-integrations/",
  },
  {
    name: "Razorpay",
    category: "PaymentPartners",
    logo: "https://sr-website.shiprocket.in/wp-content/uploads/2023/05/razorpay.png",
    logoAlt: "Razorpay",
    description:
      "Enhance your payment experience with the powerful gateway & your overall buyer experience with Shiprocket.",
    inventorySync: "—",
    orderSync: "—",
    integrateUrl: "/channel-integrations/",
  },
];

const SHOPPING_CART_STEPS: SetupStepItem[] = [
  {
    stepTitle: "Step 1",
    descriptionHtml:
      "Login to your Shiprocket panel &amp; go to <strong>Setup &amp; Manage &gt; Channels.</strong>",
    image: "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/sc2.png",
    ctaLabel: "Integrate Now →",
    ctaUrl: "https://app.shiprocket.in/newlogin",
  },
  {
    stepTitle: "Step 2",
    descriptionHtml:
      "Click on the <strong>Add New Channel</strong> Button.",
    image: "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/sc1.png",
    ctaLabel: "Integrate Now →",
    ctaUrl: "https://app.shiprocket.in/newlogin",
  },
  {
    stepTitle: "Step 3",
    descriptionHtml:
      "Click on <strong>Add</strong> for the shopping cart that you want to integrate &amp; follow the steps.",
    image: "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/sc3.png",
    ctaLabel: "Integrate Now →",
    ctaUrl: "https://app.shiprocket.in/newlogin",
  },
];

const API_INTEGRATION_STEPS: SetupStepItem[] = [
  {
    stepTitle: "Step 1",
    descriptionHtml:
      "Login to your Shiprocket panel &amp; go to <strong>Settings.</strong>",
    image: "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/ai1.png",
    ctaLabel: "Know More →",
    ctaUrl: "https://app.shiprocket.in/newlogin",
  },
  {
    stepTitle: "Step 2",
    descriptionHtml: "Go to the <strong>API</strong> section.",
    image: "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/ai2.png",
    ctaLabel: "Know More →",
    ctaUrl: "https://app.shiprocket.in/newlogin",
  },
  {
    stepTitle: "Step 3",
    descriptionHtml:
      "Click on <strong>Configure</strong> &amp; follow the steps.",
    image: "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/ai3.png",
    ctaLabel: "Know More →",
    ctaUrl: "https://app.shiprocket.in/newlogin",
  },
];

const ChannelIntegrationsPage: React.FC = () => {
  const [selectedFilter, setSelectedFilter] = useState<ChannelCategory>("All");
  const [cartStepIdx, setCartStepIdx] = useState<number>(0);
  const [apiStepIdx, setApiStepIdx] = useState<number>(0);

  const visibleChannels = CHANNEL_CARDS.filter((ch) =>
    selectedFilter === "All" ? true : ch.category === selectedFilter
  );

  const handleSeeAllIntegrations = () => {
    setSelectedFilter("All");
    const el = document.getElementById("channel-integrations-grid");
    el?.scrollIntoView({ behavior: "smooth" });
  };

  const activeCartStep = SHOPPING_CART_STEPS[cartStepIdx];
  const activeApiStep = API_INTEGRATION_STEPS[apiStepIdx];

  return (
    <div id="page" className="ch-page">
      {/* Sticky Navbar while scrolling */}
      <SiteHeader />

      <main className="ch-main">
        {/* 1. Hero Banner with Floating Channel Logos */}
        <section className="ch-hero" id="caseStudyBanner">
          <div className="ch-hero__logos ch-hero__logos--left" aria-hidden="true">
            {LEFT_CHANNEL_LOGOS.map((src, idx) => (
              <img key={idx} src={src} alt="" />
            ))}
          </div>

          <div className="ch-hero__logos ch-hero__logos--right" aria-hidden="true">
            {RIGHT_CHANNEL_LOGOS.map((src, idx) => (
              <img key={idx} src={src} alt="" />
            ))}
          </div>

          <div className="ch-inner ch-hero__content">
            <h1>
              eCommerce channel integrations that{" "}
              <span className="ch-grad-text">simplify growth</span>
            </h1>
            <p>
              No matter which channel you sell through, our eCommerce channel
              integrations allow <br />
              you to auto-sync your orders in one place &amp; ship them all using
              a single platform.
            </p>
            <button
              type="button"
              onClick={handleSeeAllIntegrations}
              className="ch-blue-btn"
            >
              See all integrations
            </button>
          </div>
        </section>

        {/* 2. Filterable Channel Integrations Grid */}
        <section className="ch-channels" id="channel-integrations-grid">
          <div className="ch-inner">
            <div className="ch-filter-bar" role="tablist">
              {(
                [
                  { key: "All", label: "All" },
                  { key: "Marketplaces", label: "Marketplaces" },
                  { key: "ShoppingCarts", label: "Shopping Carts" },
                  { key: "PaymentPartners", label: "Payment Partners" },
                ] as { key: ChannelCategory; label: string }[]
              ).map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={selectedFilter === tab.key}
                  className={`ch-filter-btn ${
                    selectedFilter === tab.key ? "is-checked" : ""
                  }`}
                  onClick={() => setSelectedFilter(tab.key)}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="ch-channels__grid">
              {visibleChannels.map((ch) => (
                <article
                  key={`${ch.name}-${ch.category}`}
                  className={`ch-channel-card ${ch.category}`}
                >
                  <div className="ch-channel-card__logo">
                    <img
                      src={ch.logo}
                      alt={ch.logoAlt}
                      className={ch.tallLogo ? "is-tall" : undefined}
                    />
                  </div>
                  <p className="ch-channel-card__desc">{ch.description}</p>
                  <div className="ch-channel-card__specs">
                    <div className="ch-spec-row">
                      <span>Inventory Sync:</span>
                      <span>{ch.inventorySync}</span>
                    </div>
                    <div className="ch-spec-row">
                      <span>Order Sync:</span>
                      <span>{ch.orderSync}</span>
                    </div>
                  </div>
                  <div className="ch-channel-card__footer">
                    <a href={ch.integrateUrl} className="ch-integrate-link">
                      Integrate →
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 3. How to integrate Shiprocket with my website? (For shopping carts) */}
        <section
          className="ch-steps-section"
          id="how-to-integrate-shiprocket-with-my-website"
        >
          <div className="ch-inner">
            <div className="ch-steps-head">
              <h2>How to integrate Shiprocket with my website?</h2>
              <p>
                To integrate Shiprocket with your website, you can either connect
                the shopping cart on which <br />
                your store is built or use our API for a custom website.
              </p>
            </div>

            <h3 className="ch-steps-subheading">For shopping carts</h3>
            <div className="ch-step-tabs">
              {SHOPPING_CART_STEPS.map((st, idx) => (
                <button
                  key={st.stepTitle}
                  type="button"
                  className={`ch-step-tab ${cartStepIdx === idx ? "current" : ""}`}
                  onClick={() => setCartStepIdx(idx)}
                >
                  {st.stepTitle}
                </button>
              ))}
            </div>

            <div className="ch-step-panel">
              <div className="ch-step-panel__media">
                <img src={activeCartStep.image} alt={activeCartStep.stepTitle} />
              </div>
              <div className="ch-step-panel__copy">
                <p
                  dangerouslySetInnerHTML={{
                    __html: activeCartStep.descriptionHtml,
                  }}
                />
                <a
                  href={activeCartStep.ctaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ch-integrate-link"
                >
                  {activeCartStep.ctaLabel}
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 4. For API integration */}
        <section className="ch-steps-section ch-steps-section--api" id="for-api-integration">
          <div className="ch-inner">
            <h3 className="ch-steps-subheading">For API integration</h3>
            <div className="ch-step-tabs">
              {API_INTEGRATION_STEPS.map((st, idx) => (
                <button
                  key={st.stepTitle}
                  type="button"
                  className={`ch-step-tab ${apiStepIdx === idx ? "current" : ""}`}
                  onClick={() => setApiStepIdx(idx)}
                >
                  {st.stepTitle}
                </button>
              ))}
            </div>

            <div className="ch-step-panel ch-step-panel--reverse">
              <div className="ch-step-panel__media">
                <img src={activeApiStep.image} alt={activeApiStep.stepTitle} />
              </div>
              <div className="ch-step-panel__copy">
                <p
                  dangerouslySetInnerHTML={{
                    __html: activeApiStep.descriptionHtml,
                  }}
                />
                <a
                  href={activeApiStep.ctaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ch-integrate-link"
                >
                  {activeApiStep.ctaLabel}
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 5. CTA Banner */}
        <section className="ch-cta">
          <div className="ch-inner">
            <div className="ch-cta__box">
              <h2>Sell anywhere, ship everywhere</h2>
              <p>
                Shiprocket integrations help your business get recognized on all
                leading sales channels easily, automating your order-processing
                &amp; shipping operations.
              </p>
              <a
                href="https://app.shiprocket.in/newlogin"
                target="_blank"
                rel="noopener noreferrer"
                className="ch-white-btn"
              >
                Get started
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Mobile Bottom Action Bar */}
      <div className="ch-mobile-bottom-bar" role="contentinfo">
        <a
          href="/track-order"
          className="ch-mobile-btn ch-mobile-btn--light"
        >
          Track Order
        </a>
        <a
          href="https://app.shiprocket.in/newlogin?rel=FooterStrip"
          target="_blank"
          rel="noopener noreferrer"
          className="ch-mobile-btn ch-mobile-btn--purple"
        >
          Sign Up for Free
        </a>
      </div>

      {/* Footer */}
      <SiteFooter />
    </div>
  );
};

export default ChannelIntegrationsPage;
