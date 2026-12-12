import SiteFooter from "../../components/Layout/SiteFooter";
import SiteHeader from "../../components/Layout/SiteHeader";
import React, { useState } from "react";
import "./MultiplePickup.css";

interface StepSlideItem {
  stepNumber: string;
  descriptionLines: string[];
  image: string;
}

interface BenefitCardItem {
  title: string;
  descriptionLines: string[];
  icon: string;
  width: number;
  height: number;
}

interface FaqEntryItem {
  id: string;
  question: string;
  answerHtml: string;
}

interface SidebarFeatureItem {
  label: string;
  href: string;
  active?: boolean;
}

const ADDING_STEPS: StepSlideItem[] = [
  {
    stepNumber: "STEP 1",
    descriptionLines: ["Go to Settings> Menu."],
    image: "https://sr-website.shiprocket.in/wp-content/uploads/2023/02/cs2-1.png",
  },
  {
    stepNumber: "STEP 2",
    descriptionLines: ["Click on the Pickup address option."],
    image: "https://sr-website.shiprocket.in/wp-content/uploads/2023/02/cs2-2.png",
  },
  {
    stepNumber: "STEP 3",
    descriptionLines: [
      "Next, click on the Add new pickup address option on the right & fill in your details",
    ],
    image: "https://sr-website.shiprocket.in/wp-content/uploads/2023/02/cs2-2.png",
  },
];

const EDITING_STEPS: StepSlideItem[] = [
  {
    stepNumber: "STEP 1",
    descriptionLines: [
      "Go to Settings> Pickup Address> Manage Pickup Addresses.",
    ],
    image: "https://sr-website.shiprocket.in/wp-content/uploads/2023/02/cs2-1.png",
  },
  {
    stepNumber: "STEP 2",
    descriptionLines: ["Click on the Pickup address option."],
    image: "https://sr-website.shiprocket.in/wp-content/uploads/2023/02/cs2-2.png",
  },
  {
    stepNumber: "STEP 3",
    descriptionLines: [
      "Next, click on the Edit icon beside a pickup address to change the pickup name & contact details.",
    ],
    image: "https://sr-website.shiprocket.in/wp-content/uploads/2023/02/cs2-2.png",
  },
];

const BENEFIT_CARDS: BenefitCardItem[] = [
  {
    title: "Faster Delivery Time",
    descriptionLines: [
      "Get your product delivered at your customers’ doorstep by selecting the nearest pickup location to your buyer’s address. It helps in faster delivery by eliminating the extra in-transit time.",
    ],
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/Group-260761.svg",
    width: 60,
    height: 48,
  },
  {
    title: "Lower Shipping Cost",
    descriptionLines: [
      "By selecting the nearest pickup location to the delivery location, you also reduce the overall shipping cost.",
    ],
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/Group-260762.svg",
    width: 48,
    height: 48,
  },
  {
    title: "Highly Convenient",
    descriptionLines: [
      "At Shiprocket, we let you add all your pickup locations by uploading a bulk pickup sheet. Now, add as many pickup locations as you want!",
      "This feature is available in all our plans.",
    ],
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/Group-260763.svg",
    width: 58,
    height: 48,
  },
];

const PICKUP_FAQS: FaqEntryItem[] = [
  {
    id: "faq-question-1659960477644",
    question: "How are Multiple Pickup Locations beneficial for my business?",
    answerHtml:
      'If you have multiple warehouses or branches from where you sell your products, you don’t need to ship separately from each. You can just schedule pickups and ship your orders from every location while sitting anywhere in the world.&nbsp;<a href="https://www.shiprocket.in/blog/ecommerce-multi-pickup-locations-facility/">Learn More</a>',
  },
  {
    id: "faq-question-1659960491080",
    question: "How to Get Started with Adding Multiple Addresses?",
    answerHtml:
      "You need to Go to Settings → Menu → Pickup Address → Add Pickup Addresses",
  },
  {
    id: "faq-question-1659960492216",
    question: "Can I Edit The Addresses I Add?",
    answerHtml:
      "Yes. To do so, you have to Go to Settings → Pickup Address → Manage Pickup Addresses.",
  },
  {
    id: "faq-question-1770901874493",
    question: "Are There Any Additional Steps to Get Started?",
    answerHtml:
      'No. You just need to go to the settings in your Shiprocket account and add your addresses there.&nbsp;<a href="http://app.shiprocket.in/newlogin/" target="_blank" rel="noreferrer noopener">Get Started</a>',
  },
  {
    id: "faq-question-1770969610839",
    question: "Will I Be Charged for Adding Multiple Addresses?",
    answerHtml:
      "No, you can add multiple addresses without paying anything extra.",
  },
];

const SIDEBAR_FEATURES: SidebarFeatureItem[] = [
  { label: "Recommendation Engine", href: "/features/recommendation-engine/" },
  { label: "International Shipping", href: "/features/international-shipping/" },
  {
    label: "Automated Shipping Solution",
    href: "/features/automated-shipping-solutions/",
  },
  {
    label: "Prepaid & Cash On Delivery",
    href: "/platform/cash-on-delivery",
  },
  {
    label: "Multiple Shipping Partners",
    href: "/features/multiple-shipping-partners/",
  },
  {
    label: "Lowest Shipping Rates",
    href: "/features/discounted-shipping-rates/",
  },
  { label: "Serviceable Pin Codes", href: "/platform/serviceable-pincodes" },
  { label: "Sync & Import Orders", href: "/features/sync-import-orders/" },
  { label: "Track Your Order", href: "/features/track-your-orders/" },
  { label: "Print Your Labels", href: "/platform/print-shipping-labels" },
  { label: "Zero Monthly Fees", href: "/features/zero-monthly-fees/" },
  { label: "No Minimum Shipment", href: "/features/no-minimum-shipment/" },
  {
    label: "Email & SMS Notification",
    href: "/platform/email-sms-notification",
  },
  { label: "API Integration", href: "/platform/api-integration" },
  { label: "Reliable Support", href: "/features/reliable-support/" },
  {
    label: "Multiple Pickup Locations",
    href: "/platform/multiple-pickup",
    active: true,
  },
  { label: "eCommerce packaging", href: "/features/ecommerce-packaging/" },
];

const MultiplePickupLocationsPage: React.FC = () => {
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
  const [addStepIndex, setAddStepIndex] = useState<number>(0);
  const [editStepIndex, setEditStepIndex] = useState<number>(0);
  const [activeSidebarHref, setActiveSidebarHref] = useState<string>(
    "/features/multiple-pick-up-locations/"
  );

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
      const nextEl = document.getElementById(`mp-otp-${index + 1}`);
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

  const currentAddStep = ADDING_STEPS[addStepIndex];
  const currentEditStep = EDITING_STEPS[editStepIndex];

  return (
    <div id="page" className="mp-page">
      {/* Top Promo Strip */}
      <div className="mp-top-strip" role="banner">
        <div className="mp-inner mp-top-strip__inner">
          <p className="mp-top-strip__text">
            <img
              src="https://sr-website.shiprocket.in/wp-content/uploads/2023/11/speaker.png"
              alt="icon"
              className="mp-speaker-icon"
            />
            Recharge Now for <strong>&nbsp;₹500&nbsp;</strong> &amp; Get
            <strong>&nbsp;₹1000*&nbsp;</strong> In Your Wallet. Use Code:
            <strong>&nbsp;FLAT500&nbsp;</strong> | Limited Period Offer On First
            Recharge
          </p>
          <div className="mp-top-strip__cta">
            <span className="mp-tc">*T&amp;C Apply.</span>
            <a
              href="/pages/login"
              target="_blank"
              rel="noopener noreferrer"
              className="mp-top-strip__link"
            >
              Signup Now
            </a>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <SiteHeader />

      <main className="mp-main">
        {/* Hero Banner + Signup / Order Tracking Card */}
        <section className="mp-hero">
          <div className="mp-inner mp-hero__grid">
            <div className="mp-hero__copy">
              <h1>
                Multiple <br />
                Pickup Locations
              </h1>
              <p>
                Add unlimited warehouses to simplify your logistics operations
              </p>
            </div>

            <div className="mp-hero__form-col">
              <div className="mp-form-card">
                {!otpSent ? (
                  <div>
                    <h3>Grow Your Business with Shiprocket</h3>
                    <div className="mp-phone-row">
                      <span className="mp-phone-code">+91</span>
                      <input
                        type="tel"
                        maxLength={10}
                        placeholder="Phone Number"
                        value={phone}
                        onChange={(e) =>
                          setPhone(e.target.value.replace(/\D/g, ""))
                        }
                        className="mp-phone-input"
                      />
                    </div>

                    <p className="mp-terms-note">
                      By clicking on Continue, I accept the{" "}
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
                        Terms &amp; Conditions
                      </a>
                    </p>

                    <button
                      type="button"
                      disabled={!isPhoneValid}
                      onClick={handleRequestOtp}
                      className="mp-primary-btn"
                    >
                      Continue
                    </button>

                    <div className="mp-or-divider">
                      <span>OR</span>
                    </div>

                    <div className="mp-social-row">
                      <button
                        type="button"
                        className="mp-social-btn"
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
                        className="mp-social-btn"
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
                    <p className="mp-otp-sub">
                      Enter the 6 digit OTP sent to <strong>+91 {phone}</strong>{" "}
                      <button
                        type="button"
                        className="mp-inline-edit"
                        onClick={() => {
                          setOtpSent(false);
                          setFormNotice("");
                        }}
                      >
                        ✏️ Edit
                      </button>
                    </p>
                    <div className="mp-otp-boxes">
                      {otpDigits.map((digit, idx) => (
                        <input
                          key={idx}
                          id={`mp-otp-${idx}`}
                          type="text"
                          inputMode="numeric"
                          maxLength={1}
                          value={digit}
                          onChange={(e) => handleDigitChange(idx, e.target.value)}
                          className="mp-otp-box"
                        />
                      ))}
                    </div>
                    <button
                      type="button"
                      disabled={combinedOtp.length < 6}
                      onClick={handleVerifyOtp}
                      className="mp-primary-btn"
                    >
                      Verify Number
                    </button>
                  </div>
                )}

                {formNotice && <p className="mp-notice">{formNotice}</p>}

                {/* For Order Tracking Widget */}
                <div className="mp-track-box">
                  <h3>FOR ORDER TRACKING</h3>
                  <h4>Know when your order will arrive</h4>
                  <p className="mp-track-sub">Enter details to track order</p>

                  <div className="mp-track-tabs" role="tablist">
                    <button
                      type="button"
                      role="tab"
                      aria-selected={activeTrackTab === "mobileTab"}
                      className={`mp-track-tab ${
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
                      className={`mp-track-tab ${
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
                      className={`mp-track-tab ${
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
                      className="mp-track-cta"
                    >
                      Track Now
                    </a>
                  )}

                  {activeTrackTab === "menu1" && (
                    <form onSubmit={handleAwbTrack} className="mp-track-form">
                      <input
                        type="text"
                        placeholder="Enter your Airway Bill Number(AWB)"
                        value={awbInput}
                        onChange={(e) => setAwbInput(e.target.value)}
                        required
                      />
                      <button type="submit" className="mp-track-submit">
                        Track now
                      </button>
                    </form>
                  )}

                  {activeTrackTab === "home" && (
                    <form
                      onSubmit={handleOrderIdTrack}
                      className="mp-track-form"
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
                      <button type="submit" className="mp-track-submit">
                        Track Now
                      </button>
                    </form>
                  )}

                  {trackMessage && <p className="mp-notice">{trackMessage}</p>}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Main Split Layout: Pickup Feature Details + Right Sticky Sidebar */}
        <section className="mp-content-shell">
          <div className="mp-inner mp-split-layout">
            <div className="mp-left-col">
              <p className="mp-lead-copy">
                Do you have multiple warehouses or sell your products through
                various vendors? Make your order fulfillment easier by adding all
                your pickup locations to your Shiprocket account.
              </p>

              {/* Manage Pickup Addresses Banner */}
              <div className="mp-manage-banner">
                <h2>Manage Pickup Addresses Easily</h2>
                <p>
                  Add &amp; edit multiple pickup addresses in the Shiprocket
                  Panel without a hassle. Here’s how:
                </p>
              </div>

              {/* Adding Pickup Addresses Stepper */}
              <div className="mp-steps-block">
                <div className="mp-steps-head">
                  <div>
                    <h2>Adding Pickup Addresses</h2>
                    <p>
                      <strong>Note :</strong> To upload multiple pick up
                      addresses in bulk, follow the first two steps. Next, click
                      on Upload file, download the sample file, fill in the
                      details, and upload.
                    </p>
                  </div>
                  <div className="mp-step-arrows">
                    <button
                      type="button"
                      aria-label="Previous adding step"
                      onClick={() =>
                        setAddStepIndex((prev) =>
                          prev === 0 ? ADDING_STEPS.length - 1 : prev - 1
                        )
                      }
                    >
                      ←
                    </button>
                    <button
                      type="button"
                      aria-label="Next adding step"
                      onClick={() =>
                        setAddStepIndex((prev) =>
                          prev === ADDING_STEPS.length - 1 ? 0 : prev + 1
                        )
                      }
                    >
                      →
                    </button>
                  </div>
                </div>

                <div className="mp-step-pills">
                  {ADDING_STEPS.map((st, idx) => (
                    <button
                      key={st.stepNumber}
                      type="button"
                      className={`mp-step-pill ${
                        addStepIndex === idx ? "active" : ""
                      }`}
                      onClick={() => setAddStepIndex(idx)}
                    >
                      {st.stepNumber}
                    </button>
                  ))}
                </div>

                <div className="mp-step-panel">
                  <div className="mp-step-copy">
                    <h4>{currentAddStep.stepNumber}</h4>
                    <p>
                      {currentAddStep.descriptionLines.map((line, i) => (
                        <React.Fragment key={line}>
                          {line}
                          {i < currentAddStep.descriptionLines.length - 1 && (
                            <br />
                          )}
                        </React.Fragment>
                      ))}
                    </p>
                  </div>
                  <div className="mp-step-media">
                    <img
                      src={currentAddStep.image}
                      alt={currentAddStep.stepNumber}
                    />
                  </div>
                </div>
              </div>

              {/* Editing Pickup Addresses Stepper */}
              <div className="mp-steps-block">
                <div className="mp-steps-head">
                  <div>
                    <h2>Editing Pickup Addresses</h2>
                  </div>
                  <div className="mp-step-arrows">
                    <button
                      type="button"
                      aria-label="Previous editing step"
                      onClick={() =>
                        setEditStepIndex((prev) =>
                          prev === 0 ? EDITING_STEPS.length - 1 : prev - 1
                        )
                      }
                    >
                      ←
                    </button>
                    <button
                      type="button"
                      aria-label="Next editing step"
                      onClick={() =>
                        setEditStepIndex((prev) =>
                          prev === EDITING_STEPS.length - 1 ? 0 : prev + 1
                        )
                      }
                    >
                      →
                    </button>
                  </div>
                </div>

                <div className="mp-step-pills">
                  {EDITING_STEPS.map((st, idx) => (
                    <button
                      key={st.stepNumber}
                      type="button"
                      className={`mp-step-pill ${
                        editStepIndex === idx ? "active" : ""
                      }`}
                      onClick={() => setEditStepIndex(idx)}
                    >
                      {st.stepNumber}
                    </button>
                  ))}
                </div>

                <div className="mp-step-panel">
                  <div className="mp-step-copy">
                    <h4>{currentEditStep.stepNumber}</h4>
                    <p>
                      {currentEditStep.descriptionLines.map((line, i) => (
                        <React.Fragment key={line}>
                          {line}
                          {i < currentEditStep.descriptionLines.length - 1 && (
                            <br />
                          )}
                        </React.Fragment>
                      ))}
                    </p>
                  </div>
                  <div className="mp-step-media">
                    <img
                      src={currentEditStep.image}
                      alt={currentEditStep.stepNumber}
                    />
                  </div>
                </div>
              </div>

              {/* How is it beneficial for you? */}
              <div className="mp-benefits-section">
                <h2>How is it beneficial for you?</h2>
                <div className="mp-benefits-grid">
                  {BENEFIT_CARDS.map((card) => (
                    <div key={card.title} className="mp-benefit-card">
                      <img
                        src={card.icon}
                        alt="icon"
                        width={card.width}
                        height={card.height}
                      />
                      <h3>{card.title}</h3>
                      <p>
                        {card.descriptionLines.map((line, i) => (
                          <React.Fragment key={line}>
                            {line}
                            {i < card.descriptionLines.length - 1 && <br />}
                          </React.Fragment>
                        ))}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* FAQs about Multiple pickup locations */}
              <div className="mp-faq-section">
                <h2>
                  FAQs about{" "}
                  <span className="mp-grad-text">Multiple pickup locations</span>
                </h2>
                <div className="mp-faq-list">
                  {PICKUP_FAQS.map((faq) => (
                    <div key={faq.id} id={faq.id} className="mp-faq-item">
                      <strong>{faq.question}</strong>
                      <p dangerouslySetInnerHTML={{ __html: faq.answerHtml }} />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Sticky Sidebar */}
            <aside className="mp-right-col" aria-label="All Shiprocket Features">
              <ul className="mp-side-menu">
                {SIDEBAR_FEATURES.map((item) => {
                  const isActive = item.href === activeSidebarHref;
                  return (
                    <li
                      key={item.label}
                      className={isActive ? "active" : undefined}
                    >
                      <a
                        href={item.href}
                        onClick={(e) => {
                          e.preventDefault();
                          setActiveSidebarHref(item.href);
                        }}
                      >
                        {item.label}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </aside>
          </div>
        </section>

        {/* Get Started for FREE CTA */}
        <section className="mp-bottom-cta">
          <div className="mp-inner">
            <div className="mp-bottom-cta__box">
              <h2>Get Started for FREE</h2>
              <p>
                No Fees. No Minimum Sign up Period. No Credit Card Required
              </p>
              <a
                href="https://app.shiprocket.in/newlogin/"
                target="_blank"
                rel="noopener noreferrer"
                className="mp-white-btn"
              >
                Create an Account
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

export default MultiplePickupLocationsPage;
