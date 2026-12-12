import SiteFooter from "../../components/Layout/SiteFooter";
import SiteHeader from "../../components/Layout/SiteHeader";
import React, { useState } from "react";
import "./ApiIntegration.css";

interface BoonCardItem {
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

const BOON_CARDS: BoonCardItem[] = [
  {
    title: "Faster Order Processing",
    description:
      "When you get all orders on one single platform, the processing time is bound to reduce.",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/Group-260663.svg",
    width: 42,
    height: 48,
  },
  {
    title: "Organized Operations",
    description:
      "With a regular incoming order flow, follow a particular procedure for every shipment.",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/Group-260662.svg",
    width: 41,
    height: 48,
  },
  {
    title: "Continuous Syncing",
    description:
      "Sync your catalog every 15 minutes and stay on top of every new order that comes to your store.",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/Group-260665.svg",
    width: 47,
    height: 48,
  },
  {
    title: "Automated Process",
    description:
      "With constant syncing, automate your order fulfillment process right from the start.",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/Group-260664.svg",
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
  { label: "Print Your Labels", href: "/platform/print-shipping-labels" },
  { label: "Zero Monthly Fees", href: "/features/zero-monthly-fees/" },
  { label: "No Minimum Shipment", href: "/features/no-minimum-shipment/" },
  {
    label: "Email & SMS Notification",
    href: "/platform/email-sms-notification",
  },
  {
    label: "API Integration",
    href: "/platform/api-integration",
    active: true,
  },
  { label: "Reliable Support", href: "/features/reliable-support/" },
  {
    label: "Multiple Pickup Locations",
    href: "/platform/multiple-pickup",
  },
  { label: "eCommerce packaging", href: "/features/ecommerce-packaging/" },
];

const ApiIntegrationPage: React.FC = () => {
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
    "/features/api-integeration/"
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
      const nextEl = document.getElementById(`api-otp-${index + 1}`);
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
    <div id="page" className="api-page">
      {/* Top Promo Strip */}
      <div className="api-top-strip" role="banner">
        <div className="api-inner api-top-strip__inner">
          <p className="api-top-strip__text">
            <img
              src="https://sr-website.shiprocket.in/wp-content/uploads/2023/11/speaker.png"
              alt="icon"
              className="api-speaker-icon"
            />
            Recharge Now for <strong>&nbsp;₹500&nbsp;</strong> &amp; Get
            <strong>&nbsp;₹1000*&nbsp;</strong> In Your Wallet. Use Code:
            <strong>&nbsp;FLAT500&nbsp;</strong> | Limited Period Offer On First
            Recharge
          </p>
          <div className="api-top-strip__cta">
            <span className="api-tc">*T&amp;C Apply.</span>
            <a
              href="/pages/login"
              target="_blank"
              rel="noopener noreferrer"
              className="api-top-strip__link"
            >
              Signup Now
            </a>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <SiteHeader />

      <main className="api-main">
        {/* Hero Banner + Signup / Order Tracking Card */}
        <section className="api-hero">
          <div className="api-inner api-hero__grid">
            <div className="api-hero__copy">
              <h1>API Integration</h1>
              <p>Now stay connected with your store – at all times!</p>
            </div>

            <div className="api-hero__form-col">
              <div className="api-form-card">
                {!otpSent ? (
                  <div>
                    <h3>Grow Your Business with Shiprocket</h3>
                    <div className="api-phone-row">
                      <span className="api-phone-code">+91</span>
                      <input
                        type="tel"
                        maxLength={10}
                        placeholder="Phone Number"
                        value={phone}
                        onChange={(e) =>
                          setPhone(e.target.value.replace(/\D/g, ""))
                        }
                        className="api-phone-input"
                      />
                    </div>

                    <p className="api-terms-note">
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
                      className="api-primary-btn"
                    >
                      Continue
                    </button>

                    <div className="api-or-divider">
                      <span>OR</span>
                    </div>

                    <div className="api-social-row">
                      <button
                        type="button"
                        className="api-social-btn"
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
                        className="api-social-btn"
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
                    <p className="api-otp-sub">
                      Enter the 6 digit OTP sent to <strong>+91 {phone}</strong>{" "}
                      <button
                        type="button"
                        className="api-inline-edit"
                        onClick={() => {
                          setOtpSent(false);
                          setFormNotice("");
                        }}
                      >
                        ✏️ Edit
                      </button>
                    </p>
                    <div className="api-otp-boxes">
                      {otpDigits.map((digit, idx) => (
                        <input
                          key={idx}
                          id={`api-otp-${idx}`}
                          type="text"
                          inputMode="numeric"
                          maxLength={1}
                          value={digit}
                          onChange={(e) => handleDigitChange(idx, e.target.value)}
                          className="api-otp-box"
                        />
                      ))}
                    </div>
                    <button
                      type="button"
                      disabled={combinedOtp.length < 6}
                      onClick={handleVerifyOtp}
                      className="api-primary-btn"
                    >
                      Verify Number
                    </button>
                  </div>
                )}

                {formNotice && <p className="api-notice">{formNotice}</p>}

                {/* For Order Tracking Widget */}
                <div className="api-track-box">
                  <h3>FOR ORDER TRACKING</h3>
                  <h4>Know when your order will arrive</h4>
                  <p className="api-track-sub">Enter details to track order</p>

                  <div className="api-track-tabs" role="tablist">
                    <button
                      type="button"
                      role="tab"
                      aria-selected={activeTrackTab === "mobileTab"}
                      className={`api-track-tab ${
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
                      className={`api-track-tab ${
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
                      className={`api-track-tab ${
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
                      className="api-track-cta"
                    >
                      Track Now
                    </a>
                  )}

                  {activeTrackTab === "menu1" && (
                    <form onSubmit={handleAwbTrack} className="api-track-form">
                      <input
                        type="text"
                        placeholder="Enter your Airway Bill Number(AWB)"
                        value={awbInput}
                        onChange={(e) => setAwbInput(e.target.value)}
                        required
                      />
                      <button type="submit" className="api-track-submit">
                        Track now
                      </button>
                    </form>
                  )}

                  {activeTrackTab === "home" && (
                    <form
                      onSubmit={handleOrderIdTrack}
                      className="api-track-form"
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
                      <button type="submit" className="api-track-submit">
                        Track Now
                      </button>
                    </form>
                  )}

                  {trackMessage && <p className="api-notice">{trackMessage}</p>}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Main Split Layout: API Integration Details + Right Sticky Sidebar */}
        <section className="api-content-shell">
          <div className="api-inner api-split-layout">
            <div className="api-left-col">
              <p className="api-lead-copy">
                Integrate your eCommerce store with your Shiprocket account and
                process all orders from one single platform. Sync the inventory
                and catalog from your website to receive all incoming orders into
                the panel.
              </p>

              <p className="api-lead-copy">
                Stay in sync with your incoming orders while you process the
                current ones. Make sure that streak never breaks! Never miss out
                on any order ever again! With API integration, stay on track with
                your shipments and organize your operations fittingly.
              </p>

              <div className="api-boon-section">
                <h2>How Is API Integration A Boon?</h2>
                <div className="api-boon-grid">
                  {BOON_CARDS.map((card) => (
                    <div key={card.title} className="api-boon-card">
                      <img
                        src={card.icon}
                        alt="icon"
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

            <aside className="api-right-col" aria-label="All Shiprocket Features">
              <ul className="api-side-menu">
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
        <section className="api-bottom-cta">
          <div className="api-inner">
            <div className="api-bottom-cta__box">
              <h2>Get Started for FREE</h2>
              <p>
                No Fees. No Minimum Sign up Period. No Credit Card Required
              </p>
              <a
                href="https://app.shiprocket.in/newlogin"
                target="_blank"
                rel="noopener noreferrer"
                className="api-white-btn"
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

export default ApiIntegrationPage;
