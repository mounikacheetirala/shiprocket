import SiteFooter from "../../components/Layout/SiteFooter";
import SiteHeader from "../../components/Layout/SiteHeader";
import React, { useState } from "react";
import "./ServiceablePincode.css";

interface WhyCardItem {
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

const WHY_SERVICEABILITY_CARDS: WhyCardItem[] = [
  {
    title: "Extensive Coverage",
    description:
      "Once you can ship to 19000+ pin codes, you can reach out to every household in the country.",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/Group-246311.svg",
    width: 46,
    height: 48,
  },
  {
    title: "Increased Sales",
    description:
      "Increase your sales by reaching out to a vast majority of customers in the country.",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/Group-246312.svg",
    width: 43,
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
  {
    label: "Serviceable Pin Codes",
    href: "/platform/serviceable-pincodes",
    active: true,
  },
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
  },
  { label: "eCommerce packaging", href: "/features/ecommerce-packaging/" },
];

const ServiceablePinCodesPage: React.FC = () => {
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
    "/features/serviceable-pin-codes/"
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
      const nextEl = document.getElementById(`sp-otp-${index + 1}`);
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
    <div id="page" className="sp-page">
      {/* Top Promo Strip */}
      <div className="sp-top-strip" role="banner">
        <div className="sp-inner sp-top-strip__inner">
          <p className="sp-top-strip__text">
            <img
              src="https://sr-website.shiprocket.in/wp-content/uploads/2023/11/speaker.png"
              alt="icon"
              className="sp-speaker-icon"
            />
            Recharge Now for <strong>&nbsp;₹500&nbsp;</strong> &amp; Get
            <strong>&nbsp;₹1000*&nbsp;</strong> In Your Wallet. Use Code:
            <strong>&nbsp;FLAT500&nbsp;</strong> | Limited Period Offer On First
            Recharge
          </p>
          <div className="sp-top-strip__cta">
            <span className="sp-tc">*T&amp;C Apply.</span>
            <a
              href="/pages/login"
              target="_blank"
              rel="noopener noreferrer"
              className="sp-top-strip__link"
            >
              Signup Now
            </a>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <SiteHeader />

      <main className="sp-main">
        {/* Hero Banner + Signup / Order Tracking Card */}
        <section className="sp-hero">
          <div className="sp-inner sp-hero__grid">
            <div className="sp-hero__copy">
              <h1>
                Serviceable <br />
                Pin Codes
              </h1>
              <p>Ship Across 19000+ Pincodes In A Few Clicks</p>
            </div>

            <div className="sp-hero__form-col">
              <div className="sp-form-card">
                {!otpSent ? (
                  <div>
                    <h3>Grow Your Business with Shiprocket</h3>
                    <div className="sp-phone-row">
                      <span className="sp-phone-code">+91</span>
                      <input
                        type="tel"
                        maxLength={10}
                        placeholder="Phone Number"
                        value={phone}
                        onChange={(e) =>
                          setPhone(e.target.value.replace(/\D/g, ""))
                        }
                        className="sp-phone-input"
                      />
                    </div>

                    <p className="sp-terms-note">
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
                      className="sp-primary-btn"
                    >
                      Continue
                    </button>

                    <div className="sp-or-divider">
                      <span>OR</span>
                    </div>

                    <div className="sp-social-row">
                      <button
                        type="button"
                        className="sp-social-btn"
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
                        className="sp-social-btn"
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
                    <p className="sp-otp-sub">
                      Enter the 6 digit OTP sent to <strong>+91 {phone}</strong>{" "}
                      <button
                        type="button"
                        className="sp-inline-edit"
                        onClick={() => {
                          setOtpSent(false);
                          setFormNotice("");
                        }}
                      >
                        ✏️ Edit
                      </button>
                    </p>
                    <div className="sp-otp-boxes">
                      {otpDigits.map((digit, idx) => (
                        <input
                          key={idx}
                          id={`sp-otp-${idx}`}
                          type="text"
                          inputMode="numeric"
                          maxLength={1}
                          value={digit}
                          onChange={(e) => handleDigitChange(idx, e.target.value)}
                          className="sp-otp-box"
                        />
                      ))}
                    </div>
                    <button
                      type="button"
                      disabled={combinedOtp.length < 6}
                      onClick={handleVerifyOtp}
                      className="sp-primary-btn"
                    >
                      Verify Number
                    </button>
                  </div>
                )}

                {formNotice && <p className="sp-notice">{formNotice}</p>}

                {/* For Order Tracking Widget */}
                <div className="sp-track-box">
                  <h3>FOR ORDER TRACKING</h3>
                  <h4>Know when your order will arrive</h4>
                  <p className="sp-track-sub">Enter details to track order</p>

                  <div className="sp-track-tabs" role="tablist">
                    <button
                      type="button"
                      role="tab"
                      aria-selected={activeTrackTab === "mobileTab"}
                      className={`sp-track-tab ${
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
                      className={`sp-track-tab ${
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
                      className={`sp-track-tab ${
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
                      className="sp-track-cta"
                    >
                      Track Now
                    </a>
                  )}

                  {activeTrackTab === "menu1" && (
                    <form onSubmit={handleAwbTrack} className="sp-track-form">
                      <input
                        type="text"
                        placeholder="Enter your Airway Bill Number(AWB)"
                        value={awbInput}
                        onChange={(e) => setAwbInput(e.target.value)}
                        required
                      />
                      <button type="submit" className="sp-track-submit">
                        Track now
                      </button>
                    </form>
                  )}

                  {activeTrackTab === "home" && (
                    <form
                      onSubmit={handleOrderIdTrack}
                      className="sp-track-form"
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
                      <button type="submit" className="sp-track-submit">
                        Track Now
                      </button>
                    </form>
                  )}

                  {trackMessage && <p className="sp-notice">{trackMessage}</p>}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Main Split Layout: Serviceability Details + Right Sticky Sidebar */}
        <section className="sp-content-shell">
          <div className="sp-inner sp-split-layout">
            <div className="sp-left-col">
              <p className="sp-lead-copy">
                Automate your shipping operations by choosing a{" "}
                <a href="/">
                  shipping platform
                </a>{" "}
                that offers you a number of features to reduce manual shipping
                efforts. With Shiprocket, import all orders without manually
                syncing your websites each time, map order and payment status,
                and manage undelivered orders through an automated panel.
              </p>

              <p className="sp-lead-copy">
                Along with this, send bulk orders, get courier recommendations,
                and pick up orders from multiple locations in the country.
              </p>

              <div className="sp-why-section">
                <h2>Why Does Your Business Need Wide Serviceability?</h2>
                <div className="sp-why-grid">
                  {WHY_SERVICEABILITY_CARDS.map((card) => (
                    <div key={card.title} className="sp-why-card">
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

            <aside className="sp-right-col" aria-label="All Shiprocket Features">
              <ul className="sp-side-menu">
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
        <section className="sp-bottom-cta">
          <div className="sp-inner">
            <div className="sp-bottom-cta__box">
              <h2>Get Started for FREE</h2>
              <p>
                No Fees. No Minimum Sign up Period. No Credit Card Required
              </p>
              <a
                href="https://app.shiprocket.in/newlogin"
                target="_blank"
                rel="noopener noreferrer"
                className="sp-white-btn"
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

export default ServiceablePinCodesPage;
