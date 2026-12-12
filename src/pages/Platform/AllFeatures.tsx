import SiteFooter from "../../components/Layout/SiteFooter";
import SiteHeader from "../../components/Layout/SiteHeader";
import React, { useState } from "react";
import "./AllFeatures.css";

interface CoreFeatureItem {
  title: string;
  description: string;
  icon: string;
  width: number;
  height: number;
  linkHref?: string;
}

interface FunctionalitySlideItem {
  title: string;
  description: string;
  image: string;
  linkHref?: string;
}

interface CustomerStepItem {
  stepNumber: string;
  title: string;
  description: string;
  image: string;
  linkHref: string;
}

interface AutomationBoxItem {
  title: string;
  description: string;
  image: string;
  linkHref: string;
}

const CORE_FEATURE_CARDS: CoreFeatureItem[] = [
  {
    title: "42 courier partners",
    description:
      "Ship with multiple courier partners from a single platform without depending on a single courier. Reach more than 19000 pin codes across the country.",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/Group-230173.svg",
    width: 32,
    height: 48,
    linkHref: "/features/multiple-shipping-partners",
  },
  {
    title: "Shipping rate calculator",
    description:
      "Calculate shipping rates instantly based on the origin pin code, destination pin code, approximate weight and dimensions of your shipment.",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/Group-230174.svg",
    width: 48,
    height: 48,
    linkHref: "/shipping-rate-calculator/",
  },
  {
    title: "Discounted shipping rates",
    description:
      "Ship across India with rates starting at just Rs. 20/500 grams. Save big on your shipping costs and increase your profits.",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/Group-230175.svg",
    width: 52,
    height: 48,
    linkHref: "/features/discounted-shipping-rates/",
  },
  {
    title: "Simplified order management",
    description:
      "Manage all your forward and return orders from one platform. Create, process and track your orders in a few clicks.",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/Group-230176.svg",
    width: 61,
    height: 48,
  },
  {
    title: "Affordable global shipping",
    description:
      "Ship to over 220+ countries & territories at the lowest costs. Choose from multiple courier modes based on the delivery speed and price.",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/Group-230177.svg",
    width: 48,
    height: 48,
    linkHref: "/x/",
  },
  {
    title: "Label & buyer communication",
    description:
      "Choose the size of your label and decide the information like address, phone number, etc., you want to mention on the label.",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/Group-230168.svg",
    width: 39,
    height: 48,
    linkHref: "/features/print-courier-labels/",
  },
  {
    title: "No platform or setup fee",
    description:
      "With Shiprocket, you can get started for free without paying any platform or setup fees. Just recharge your account and pay only for shipping your orders.",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/Group-230178.svg",
    width: 50,
    height: 48,
    linkHref: "https://www.shiprocket.in/features/zero-monthly-fees/",
  },
  {
    title: "Shipment security cover",
    description:
      "Avail insurance coverage upto Rs. 25 lakhs for lost or damaged shipments. No need to worry about losses once you’re on board.",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/Group-230179.svg",
    width: 40,
    height: 48,
  },
  {
    title: "Convenient mobile application",
    description:
      "Carry out shipping anytime and anywhere using an easy-to-navigate mobile app equipped with all the necessary features. Available on iOS as well as Android.",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/Group-230180.svg",
    width: 43,
    height: 48,
    linkHref: "https://play.google.com/store/apps/details?id=com.shiprocket.shiprocket",
  },
];

const FUNCTIONALITY_SLIDES: FunctionalitySlideItem[] = [
  {
    title: "Multi-functional dashboard",
    description:
      "Experience a single-view dashboard where you can see analytics for your forward and return orders, shipments, NDR, RTO, and more.",
    image: "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/int1.webp",
    linkHref: "/multi-functional-dashboard/",
  },
  {
    title: "Multiple pickup locations",
    description:
      "Add multiple pickup addresses to get your products picked up faster…",
    image: "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/int2.webp",
    linkHref: "/features/multiple-pick-up-locations/",
  },
  {
    title: "Billing & weight reconciliation",
    description: "Stay up to date with billing & reconciliation…",
    image: "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/int3.webp",
  },
  {
    title: "Quick inventory management",
    description: "Manage your inventory…",
    image: "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/int4.webp",
    linkHref: "/inventory-management/",
  },
  {
    title: "Merchant logs",
    description: "Track key actions…",
    image: "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/int5.webp",
  },
  {
    title: "Early COD",
    description: "Early COD helps improve cash flow…",
    image: "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/int6.webp",
    linkHref: "/early-cod/",
  },
];

const CUSTOMER_EXPERIENCE_STEPS: CustomerStepItem[] = [
  {
    stepNumber: "1",
    title: "Multiple payment options",
    description:
      "Give your buyers the freedom to choose between prepaid and COD (Cash-On-Delivery) modes, processing both efficiently.",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/features1.webp",
    linkHref: "/features/cod-cash-on-delivery-courier-services/",
  },
  {
    stepNumber: "2",
    title: "Real-time tracking updates",
    description:
      "Keep your buyers informed about their orders through live SMS, email and WhatsApp updates. Also, capture delivery preference for undelivered orders.",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/features2.webp",
    linkHref: "/shipment-tracking/",
  },
  {
    stepNumber: "3",
    title: "Customer delight",
    description:
      "Increase revenue by improving your post-ship experience using a custom-branded tracking page and an easy returns and refunds solution.",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/features3.webp",
    linkHref: "/post-purchase-tracking/",
  },
];

const AUTOMATION_BOXES: AutomationBoxItem[] = [
  {
    title: "CORE- Courier Recommendation Engine",
    description:
      "Our AI-powered courier recommendation engine helps you select the best courier partner based on ratings, pricing and performance.",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/feature-main-page-5th-section-64b6723f9a51f.webp",
    linkHref: "/features/recommendation-engine/",
  },
  {
    title: "Effortless NDR management",
    description:
      "Process your undelivered orders easily using an automated non-delivery tab. Maintain a thorough flow so your return orders don’t stay stuck.",
    image: "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/a2.webp",
    linkHref: "/ndr-management/",
  },
  {
    title: "12+ channel integrations",
    description:
      "Automatically fetch orders and sync inventory from various sales channels and marketplaces like Shopify, Woocommerce, Amazon and the like.",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/12-channel-64b61848491cc.webp",
    linkHref: "/channel-integrations/",
  },
  {
    title: "API integration",
    description:
      "Selling on different eCommerce platforms? Our API integration solution will help you manage your shipping operations on one platform.",
    image: "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/a4.webp",
    linkHref: "/features/api-integeration/",
  },
];

const AllFeaturesPage: React.FC = () => {
  const [phone, setPhone] = useState<string>("");
  const [otpSent, setOtpSent] = useState<boolean>(false);
  const [otpDigits, setOtpDigits] = useState<string[]>([
    "",
    "",
    "",
    "",
    "",
    "",
  ]);
  const [formNotice, setFormNotice] = useState<string>("");
  const [activeTrackTab, setActiveTrackTab] = useState<
    "mobileTab" | "menu1" | "home"
  >("mobileTab");
  const [awbInput, setAwbInput] = useState<string>("");
  const [orderIdInput, setOrderIdInput] = useState<string>("");
  const [trackPhoneInput, setTrackPhoneInput] = useState<string>("");
  const [trackMessage, setTrackMessage] = useState<string>("");
  const [activeSlideIdx, setActiveSlideIdx] = useState<number>(0);

  const isPhoneValid = /^\d{10}$/.test(phone.trim());
  const combinedOtp = otpDigits.join("");

  const handleRequestOtp = () => {
    if (!isPhoneValid) return;
    setOtpSent(true);
    setFormNotice(`6-digit OTP sent to +91 ${phone.trim()}.`);
  };

  const handleDigitChange = (index: number, val: string) => {
    const cleaned = val.replace(/\D/g, "").slice(-1);
    setOtpDigits((prev) => {
      const next = [...prev];
      next[index] = cleaned;
      return next;
    });
    if (cleaned && index < 5) {
      const nextEl = document.getElementById(`af-otp-${index + 1}`);
      nextEl?.focus();
    }
  };

  const handleVerifyOtp = () => {
    if (combinedOtp.length < 6) return;
    setFormNotice("Phone number verified! Redirecting to Shiprocket...");
  };

  const handleAwbTrack = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!awbInput.trim()) return;
    setTrackMessage(`Tracking AWB ${awbInput.trim()}...`);
  };

  const handleOrderIdTrack = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!orderIdInput.trim() || !trackPhoneInput.trim()) return;
    setTrackMessage(
      `Tracking Order ID ${orderIdInput.trim()} for ${trackPhoneInput.trim()}...`
    );
  };

  const currentSlide = FUNCTIONALITY_SLIDES[activeSlideIdx];

  return (
    <div id="page" className="af-page">
      {/* Top Promo Strip */}
      <div className="af-top-strip" role="banner">
        <div className="af-inner af-top-strip__inner">
          <p className="af-top-strip__text">
            <img
              src="https://sr-website.shiprocket.in/wp-content/uploads/2023/11/speaker.png"
              alt="icon"
              className="af-speaker-icon"
            />
            Recharge Now for <strong>&nbsp;₹500&nbsp;</strong> &amp; Get
            <strong>&nbsp;₹1000*&nbsp;</strong> In Your Wallet. Use Code:
            <strong>&nbsp;FLAT500&nbsp;</strong> | Limited Period Offer On First
            Recharge
          </p>
          <div className="af-top-strip__cta">
            <span className="af-tc">*T&amp;C Apply.</span>
            <a
              href="/pages/login"
              target="_blank"
              rel="noopener noreferrer"
              className="af-top-strip__link"
            >
              Signup Now
            </a>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <SiteHeader />

      <main className="af-main">
        {/* 1. Centered Hero + Signup / Order Tracking Card */}
        <section className="af-hero">
          <div className="af-inner af-hero__center">
            <h1>
              <span className="af-grad-text">Best-in-Class</span> features <br />
              for a seamless <br />
              customer experience
            </h1>
            <p className="af-hero__sub">
              Work with the best logistics platform and provide your customers
              with timely order deliveries
            </p>

            <div className="af-form-card">
              {!otpSent ? (
                <div>
                  <h3>Sign Up for Exclusive Discounts</h3>
                  <div className="af-phone-row">
                    <span className="af-phone-code">+91</span>
                    <input
                      type="tel"
                      maxLength={10}
                      placeholder="Enter Your Phone Number"
                      value={phone}
                      onChange={(e) =>
                        setPhone(e.target.value.replace(/\D/g, ""))
                      }
                      className="af-phone-input"
                    />
                  </div>

                  <p className="af-terms-note">
                    By signing up, you agree to our{" "}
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
                      T&amp;C
                    </a>
                    . To track your order{" "}
                    <a href="/track-order">
                      click here
                    </a>
                    .
                  </p>

                  <button
                    type="button"
                    disabled={!isPhoneValid}
                    onClick={handleRequestOtp}
                    className="af-primary-btn"
                  >
                    Get Started
                  </button>

                  <div className="af-or-divider">
                    <span>OR</span>
                  </div>

                  <div className="af-social-row">
                    <button
                      type="button"
                      className="af-social-btn"
                      onClick={() =>
                        setFormNotice("Connecting to Google Sign-In...")
                      }
                    >
                      <img
                        src="https://developers.google.com/identity/images/g-logo.png"
                        alt="Google"
                      />
                      Google
                    </button>
                    <button
                      type="button"
                      className="af-social-btn"
                      onClick={() =>
                        setFormNotice("Connecting to Shopify login...")
                      }
                    >
                      <img
                        src="https://app.shiprocket.in/sr_login/assets/images/Shopify-logo.png"
                        alt="Shopify"
                      />
                      Shopify
                    </button>
                  </div>
                </div>
              ) : (
                <div>
                  <h3>Verify Your Phone Number</h3>
                  <p className="af-otp-sub">
                    Enter the 6 digit OTP sent to <strong>+91 {phone}</strong>{" "}
                    <button
                      type="button"
                      className="af-inline-edit"
                      onClick={() => {
                        setOtpSent(false);
                        setFormNotice("");
                      }}
                    >
                      ✏️ Edit
                    </button>
                  </p>
                  <div className="af-otp-boxes">
                    {otpDigits.map((digit, idx) => (
                      <input
                        key={idx}
                        id={`af-otp-${idx}`}
                        type="text"
                        inputMode="numeric"
                        maxLength={1}
                        value={digit}
                        onChange={(e) => handleDigitChange(idx, e.target.value)}
                        className="af-otp-box"
                      />
                    ))}
                  </div>
                  <button
                    type="button"
                    disabled={combinedOtp.length < 6}
                    onClick={handleVerifyOtp}
                    className="af-primary-btn"
                  >
                    Verify Number
                  </button>
                </div>
              )}

              {formNotice && <p className="af-notice">{formNotice}</p>}

              {/* For Order Tracking Widget */}
              <div className="af-track-box">
                <h3>FOR ORDER TRACKING</h3>
                <h4>Know when your order will arrive</h4>
                <p className="af-track-sub">Enter details to track order</p>

                <div className="af-track-tabs" role="tablist">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeTrackTab === "mobileTab"}
                    className={`af-track-tab ${
                      activeTrackTab === "mobileTab" ? "active" : ""
                    }`}
                    onClick={() => {
                      setActiveTrackTab("mobileTab");
                      setTrackMessage("");
                    }}
                  >
                    Mobile Number
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeTrackTab === "menu1"}
                    className={`af-track-tab ${
                      activeTrackTab === "menu1" ? "active" : ""
                    }`}
                    onClick={() => {
                      setActiveTrackTab("menu1");
                      setTrackMessage("");
                    }}
                  >
                    AWB
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeTrackTab === "home"}
                    className={`af-track-tab ${
                      activeTrackTab === "home" ? "active" : ""
                    }`}
                    onClick={() => {
                      setActiveTrackTab("home");
                      setTrackMessage("");
                    }}
                  >
                    Order Id
                  </button>
                </div>

                {activeTrackTab === "mobileTab" && (
                  <a
                    href="https://my.shiprocket.in/t.html?&utm_source=SRTrackOrder&utm_medium=Web&utm_campaign=shipmentTracking"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="af-track-cta"
                  >
                    Track Now
                  </a>
                )}

                {activeTrackTab === "menu1" && (
                  <form onSubmit={handleAwbTrack} className="af-track-form">
                    <input
                      type="text"
                      placeholder="Enter your Airway Bill Number(AWB)"
                      value={awbInput}
                      onChange={(e) => setAwbInput(e.target.value)}
                      required
                    />
                    <button type="submit" className="af-track-submit">
                      Track now
                    </button>
                  </form>
                )}

                {activeTrackTab === "home" && (
                  <form
                    onSubmit={handleOrderIdTrack}
                    className="af-track-form"
                  >
                    <input
                      type="text"
                      placeholder="Order Id"
                      value={orderIdInput}
                      onChange={(e) => setOrderIdInput(e.target.value)}
                      required
                    />
                    <input
                      type="text"
                      placeholder="Phone No."
                      value={trackPhoneInput}
                      onChange={(e) => setTrackPhoneInput(e.target.value)}
                      required
                    />
                    <button type="submit" className="af-track-submit">
                      Track Now
                    </button>
                  </form>
                )}

                {trackMessage && <p className="af-notice">{trackMessage}</p>}
              </div>
            </div>
          </div>
        </section>

        {/* 2. eCommerce shipping made for the new age (9 Cards) */}
        <section className="af-core-grid">
          <div className="af-inner">
            <h2>
              eCommerce shipping made for{" "}
              <span className="af-grad-text">the new age</span>
            </h2>
            <p className="af-section-sub">
              Improve eCommerce shipping using a platform packed with powerful
              features to bring out ease in your shipping process.
            </p>

            <div className="af-cards-grid">
              {CORE_FEATURE_CARDS.map((card) => (
                <div key={card.title} className="af-feature-card">
                  <img
                    src={card.icon}
                    alt="icon"
                    width={card.width}
                    height={card.height}
                  />
                  <h3>{card.title}</h3>
                  <p>{card.description}</p>
                  {card.linkHref && (
                    <a
                      href={card.linkHref}
                      target={
                        card.linkHref.startsWith("http") ? "_blank" : undefined
                      }
                      rel={
                        card.linkHref.startsWith("http")
                          ? "noopener noreferrer"
                          : undefined
                      }
                      className="af-card-link"
                    >
                      Know More →
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Powerful functionalities to boost Shipping (6 Interactive Tabs) */}
        <section className="af-functionalities">
          <div className="af-inner">
            <div className="af-func-head">
              <div>
                <h2>
                  Powerful functionalities <br />
                  to <span className="af-grad-text">boost Shipping</span>
                </h2>
                <p>
                  Perform daily tasks faster than before to stay ahead of time{" "}
                  <br />
                  with increased profits and reduced costs.
                </p>
              </div>
              <a
                href="https://app.shiprocket.in/newlogin"
                target="_blank"
                rel="noopener noreferrer"
                className="af-blue-btn"
              >
                Begin Now
              </a>
            </div>

            <div className="af-func-tabs">
              {FUNCTIONALITY_SLIDES.map((sl, idx) => (
                <button
                  key={sl.title}
                  type="button"
                  className={`af-func-tab ${
                    activeSlideIdx === idx ? "active" : ""
                  }`}
                  onClick={() => setActiveSlideIdx(idx)}
                >
                  {sl.title}
                </button>
              ))}
            </div>

            <div className="af-func-panel">
              <div className="af-func-panel__copy">
                <h3>{currentSlide.title}</h3>
                <p>{currentSlide.description}</p>
                {currentSlide.linkHref && (
                  <a href={currentSlide.linkHref} className="af-card-link">
                    Learn more →
                  </a>
                )}
              </div>
              <div className="af-func-panel__media">
                <img src={currentSlide.image} alt={currentSlide.title} />
              </div>
            </div>
          </div>
        </section>

        {/* 4. An experience that your customers love (3 Steps) */}
        <section className="af-customer-exp">
          <div className="af-inner">
            <div className="af-ce-head">
              <div>
                <h2>
                  An experience that <br />
                  <span className="af-grad-text">your customers love</span>
                </h2>
                <p>
                  Always keep your shipping process in line <br />
                  with the experience your customers want.
                </p>
              </div>
              <a
                href="https://app.shiprocket.in/newlogin"
                target="_blank"
                rel="noopener noreferrer"
                className="af-outline-btn"
              >
                Start Shipping →
              </a>
            </div>

            <div className="af-ce-grid">
              {CUSTOMER_EXPERIENCE_STEPS.map((st) => (
                <div key={st.title} className="af-ce-card">
                  <span className="af-ce-badge">Step {st.stepNumber}</span>
                  <img src={st.image} alt={st.title} width={591} height={390} />
                  <h4>{st.title}</h4>
                  <p>{st.description}</p>
                  <a href={st.linkHref} className="af-card-link">
                    Know More →
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Shipping automation to make your life easy (4 Boxes) */}
        <section className="af-automation">
          <div className="af-inner">
            <h2>
              Shipping automation to{" "}
              <span className="af-grad-text">make your life easy</span>
            </h2>
            <p className="af-section-sub">
              Improve the way your shipping process functions. Reduce the manual
              effort to save your time and money.
            </p>

            <div className="af-auto-grid">
              {AUTOMATION_BOXES.map((box) => (
                <div key={box.title} className="af-auto-card">
                  <div className="af-auto-card__copy">
                    <h3>{box.title}</h3>
                    <p>{box.description}</p>
                    <a href={box.linkHref} className="af-card-link">
                      Learn more →
                    </a>
                  </div>
                  <div className="af-auto-card__media">
                    <img src={box.image} alt={box.title} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. Get a one-stop customer experience solution CTA */}
        <section className="af-bottom-cta">
          <div className="af-inner">
            <div className="af-bottom-cta__box">
              <div className="af-bottom-cta__copy">
                <h2>
                  Get a one-stop customer <br />
                  experience solution
                </h2>
                <p>
                  Experience a platform loaded with everything that allows <br />
                  you to do more than just shipping.
                </p>
              </div>
              <a
                href="https://app.shiprocket.in/newlogin"
                target="_blank"
                rel="noopener noreferrer"
                className="af-white-btn"
              >
                Sign-Up for Free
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

export default AllFeaturesPage;
