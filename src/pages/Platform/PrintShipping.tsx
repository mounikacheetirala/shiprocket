import SiteFooter from "../../components/Layout/SiteFooter";
import SiteHeader from "../../components/Layout/SiteHeader";
import React, { useState } from "react";
import "./PrintShipping.css";

interface LabelValueCardItem {
  title: string;
  description: string;
  icon: string;
  width: number;
  height: number;
}

interface SidebarFeatureItem {
  label: string;
  href: string;
  active?: boolean;
}

const LABEL_VALUE_CARDS: LabelValueCardItem[] = [
  {
    title: "Specify All The Details",
    description:
      "List all the details like order id, AWB number, buyer’s address and contact number right on the label and ship seamlessly.",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/Group-254286.svg",
    width: 39,
    height: 48,
  },
  {
    title: "Publicize Your Brand",
    description:
      "Display your brand’s name on the label to make sure it stays with your buyer for a long time.",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/Group-254288.svg",
    width: 64,
    height: 45,
  },
  {
    title: "Avoid Confusion",
    description:
      "With an intact label in place, courier companies can easily navigate the product from origin to destination.",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/Group-254289.svg",
    width: 51,
    height: 48,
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
  {
    label: "Print Your Labels",
    href: "/platform/print-shipping-labels",
    active: true,
  },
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
  },
  { label: "eCommerce packaging", href: "/features/ecommerce-packaging/" },
];

const PrintShippingLabelsPage: React.FC = () => {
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
  const [activeSidebarHref, setActiveSidebarHref] = useState<string>(
    "/features/print-courier-labels/"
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
      const nextEl = document.getElementById(`lbl-otp-${index + 1}`);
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

  return (
    <div id="page" className="lbl-page">
      {/* Top Promo Strip */}
      <div className="lbl-top-strip" role="banner">
        <div className="lbl-inner lbl-top-strip__inner">
          <p className="lbl-top-strip__text">
            <img
              src="https://sr-website.shiprocket.in/wp-content/uploads/2023/11/speaker.png"
              alt="icon"
              className="lbl-speaker-icon"
            />
            Recharge Now for <strong>&nbsp;₹500&nbsp;</strong> &amp; Get
            <strong>&nbsp;₹1000*&nbsp;</strong> In Your Wallet. Use Code:
            <strong>&nbsp;FLAT500&nbsp;</strong> | Limited Period Offer On First
            Recharge
          </p>
          <div className="lbl-top-strip__cta">
            <span className="lbl-tc">*T&amp;C Apply.</span>
            <a
              href="/pages/login"
              target="_blank"
              rel="noopener noreferrer"
              className="lbl-top-strip__link"
            >
              Signup Now
            </a>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <SiteHeader />

      <main className="lbl-main">
        {/* Hero Banner + Signup / Order Tracking Card */}
        <section className="lbl-hero">
          <div className="lbl-inner lbl-hero__grid">
            <div className="lbl-hero__copy">
              <h1>Print Shipping labels</h1>
              <p>Communicate The Right Information To Your Buyer</p>
            </div>

            <div className="lbl-hero__form-col">
              <div className="lbl-form-card">
                {!otpSent ? (
                  <div>
                    <h3>Grow Your Business with Shiprocket</h3>
                    <div className="lbl-phone-row">
                      <span className="lbl-phone-code">+91</span>
                      <input
                        type="tel"
                        maxLength={10}
                        placeholder="Phone Number"
                        value={phone}
                        onChange={(e) =>
                          setPhone(e.target.value.replace(/\D/g, ""))
                        }
                        className="lbl-phone-input"
                      />
                    </div>

                    <p className="lbl-terms-note">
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
                      className="lbl-primary-btn"
                    >
                      Continue
                    </button>

                    <div className="lbl-or-divider">
                      <span>OR</span>
                    </div>

                    <div className="lbl-social-row">
                      <button
                        type="button"
                        className="lbl-social-btn"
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
                        className="lbl-social-btn"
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
                    <p className="lbl-otp-sub">
                      Enter the 6 digit OTP sent to <strong>+91 {phone}</strong>{" "}
                      <button
                        type="button"
                        className="lbl-inline-edit"
                        onClick={() => {
                          setOtpSent(false);
                          setFormNotice("");
                        }}
                      >
                        ✏️ Edit
                      </button>
                    </p>
                    <div className="lbl-otp-boxes">
                      {otpDigits.map((digit, idx) => (
                        <input
                          key={idx}
                          id={`lbl-otp-${idx}`}
                          type="text"
                          inputMode="numeric"
                          maxLength={1}
                          value={digit}
                          onChange={(e) => handleDigitChange(idx, e.target.value)}
                          className="lbl-otp-box"
                        />
                      ))}
                    </div>
                    <button
                      type="button"
                      disabled={combinedOtp.length < 6}
                      onClick={handleVerifyOtp}
                      className="lbl-primary-btn"
                    >
                      Verify Number
                    </button>
                  </div>
                )}

                {formNotice && <p className="lbl-notice">{formNotice}</p>}

                {/* For Order Tracking Widget */}
                <div className="lbl-track-box">
                  <h3>FOR ORDER TRACKING</h3>
                  <h4>Know when your order will arrive</h4>
                  <p className="lbl-track-sub">Enter details to track order</p>

                  <div className="lbl-track-tabs" role="tablist">
                    <button
                      type="button"
                      role="tab"
                      aria-selected={activeTrackTab === "mobileTab"}
                      className={`lbl-track-tab ${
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
                      className={`lbl-track-tab ${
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
                      className={`lbl-track-tab ${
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
                      className="lbl-track-cta"
                    >
                      Track Now
                    </a>
                  )}

                  {activeTrackTab === "menu1" && (
                    <form onSubmit={handleAwbTrack} className="lbl-track-form">
                      <input
                        type="text"
                        placeholder="Enter your Airway Bill Number(AWB)"
                        value={awbInput}
                        onChange={(e) => setAwbInput(e.target.value)}
                        required
                      />
                      <button type="submit" className="lbl-track-submit">
                        Track now
                      </button>
                    </form>
                  )}

                  {activeTrackTab === "home" && (
                    <form
                      onSubmit={handleOrderIdTrack}
                      className="lbl-track-form"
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
                      <button type="submit" className="lbl-track-submit">
                        Track Now
                      </button>
                    </form>
                  )}

                  {trackMessage && <p className="lbl-notice">{trackMessage}</p>}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Main Split Layout: Shipping Labels Details + Right Sticky Sidebar */}
        <section className="lbl-content-shell">
          <div className="lbl-inner lbl-split-layout">
            <div className="lbl-left-col">
              <p className="lbl-lead-copy">
                List all relevant details about the order on your shipping labels
                and print them directly from the platform. Specify the order
                details, contact numbers, AWB number, addresses, etc. on the
                shipping label and ensure the shipment reaches the buyer on time.
              </p>

              <p className="lbl-lead-copy">
                Decide what you want to display on the label and customize it
                according to your brand. Print it in the size you prefer and
                attach it to all shipments.
              </p>

              <div className="lbl-value-section">
                <h2>How Do Shipping Labels Add Value?</h2>
                <div className="lbl-value-grid">
                  {LABEL_VALUE_CARDS.map((card) => (
                    <div key={card.title} className="lbl-value-card">
                      <img
                        src={card.icon}
                        alt="img"
                        width={card.width}
                        height={card.height}
                      />
                      <h3>{card.title}</h3>
                      <p>{card.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <aside className="lbl-right-col" aria-label="All Shiprocket Features">
              <ul className="lbl-side-menu">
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
        <section className="lbl-bottom-cta">
          <div className="lbl-inner">
            <div className="lbl-bottom-cta__box">
              <h2>Get Started for FREE</h2>
              <p>
                No Fees. No Minimum Sign up Period. No Credit Card Required
              </p>
              <a
                href="https://app.shiprocket.in/newlogin"
                target="_blank"
                rel="noopener noreferrer"
                className="lbl-white-btn"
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

export default PrintShippingLabelsPage;
