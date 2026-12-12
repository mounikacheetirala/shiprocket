import SiteFooter from "../../components/Layout/SiteFooter";
import SiteHeader from "../../components/Layout/SiteHeader";
import React, { useState } from "react";
import "./EmailSms.css";

interface TrackingStatusItem {
  title: string;
  tickIcon: string;
}

interface ExamplePreviewItem {
  stepLabel: string;
  heading: string;
  image: string;
}

interface AdvantageCardItem {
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

const TRACKING_STATUSES: TrackingStatusItem[] = [
  {
    title: "Order packed",
    tickIcon:
      "https://sr-website.shiprocket.in/wp-content/uploads/2022/09/right-tick@2x.png",
  },
  {
    title: "Order Shipped",
    tickIcon:
      "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/right-tick2x.webp",
  },
  {
    title: "Order Out for Delivery",
    tickIcon:
      "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/right-tick2x.webp",
  },
  {
    title: "Order Delivered",
    tickIcon:
      "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/right-tick2x.webp",
  },
  {
    title: "Order Arriving Early",
    tickIcon:
      "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/right-tick2x.webp",
  },
  {
    title: "Delay in Shipment",
    tickIcon:
      "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/right-tick2x.webp",
  },
];

const EXAMPLE_PREVIEWS: ExamplePreviewItem[] = [
  {
    stepLabel: "Step 1",
    heading: "Example of an email",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/group-254328-64acefb5dea8f.webp",
  },
  {
    stepLabel: "Step 2",
    heading: "Example of an sms",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/mask-group-221820-64acefb84c5b2.webp",
  },
];

const ADVANTAGE_CARDS: AdvantageCardItem[] = [
  {
    title: "Build Customer Trust",
    description:
      "Customers want to order from a reliable source. Sending live notifications brings transparency in the shipping process and helps in building customer trust.",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/Group-260659.svg",
    width: 46,
    height: 45,
  },
  {
    title: "Increase your delivery success rate",
    description:
      "Unavailability of customers at the location is one of the biggest reasons for delivery failure. Reduce this by sending live notifications to your buyers and help them plan accordingly.",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/Group-260658.svg",
    width: 49,
    height: 45,
  },
  {
    title: "Reduce customer support calls",
    description:
      "Update your customers regularly to avoid unnecessary customer support calls.",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/Group-260660.svg",
    width: 45,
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
    active: true,
  },
  { label: "API Integration", href: "/platform/api-integration" },
  { label: "Reliable Support", href: "/features/reliable-support/" },
  {
    label: "Multiple Pickup Locations",
    href: "/platform/multiple-pickup",
  },
  { label: "eCommerce packaging", href: "/features/ecommerce-packaging/" },
];

const EmailSmsNotificationsPage: React.FC = () => {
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
    "/features/email-sms-notification/"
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
      const nextEl = document.getElementById(`ntf-otp-${index + 1}`);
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
    <div id="page" className="ntf-page">
      {/* Top Promo Strip */}
      <div className="ntf-top-strip" role="banner">
        <div className="ntf-inner ntf-top-strip__inner">
          <p className="ntf-top-strip__text">
            <img
              src="https://sr-website.shiprocket.in/wp-content/uploads/2023/11/speaker.png"
              alt="icon"
              className="ntf-speaker-icon"
            />
            Recharge Now for <strong>&nbsp;₹500&nbsp;</strong> &amp; Get
            <strong>&nbsp;₹1000*&nbsp;</strong> In Your Wallet. Use Code:
            <strong>&nbsp;FLAT500&nbsp;</strong> | Limited Period Offer On First
            Recharge
          </p>
          <div className="ntf-top-strip__cta">
            <span className="ntf-tc">*T&amp;C Apply.</span>
            <a
              href="/pages/login"
              target="_blank"
              rel="noopener noreferrer"
              className="ntf-top-strip__link"
            >
              Signup Now
            </a>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <SiteHeader />

      <main className="ntf-main">
        {/* Hero Banner + Signup / Order Tracking Card */}
        <section className="ntf-hero">
          <div className="ntf-inner ntf-hero__grid">
            <div className="ntf-hero__copy">
              <h1>
                Email &amp; SMS <br />
                Notifications
              </h1>
              <p>Improve customer service with real-time shipment updates</p>
            </div>

            <div className="ntf-hero__form-col">
              <div className="ntf-form-card">
                {!otpSent ? (
                  <div>
                    <h3>Grow Your Business with Shiprocket</h3>
                    <div className="ntf-phone-row">
                      <span className="ntf-phone-code">+91</span>
                      <input
                        type="tel"
                        maxLength={10}
                        placeholder="Phone Number"
                        value={phone}
                        onChange={(e) =>
                          setPhone(e.target.value.replace(/\D/g, ""))
                        }
                        className="ntf-phone-input"
                      />
                    </div>

                    <p className="ntf-terms-note">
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
                      className="ntf-primary-btn"
                    >
                      Continue
                    </button>

                    <div className="ntf-or-divider">
                      <span>OR</span>
                    </div>

                    <div className="ntf-social-row">
                      <button
                        type="button"
                        className="ntf-social-btn"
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
                        className="ntf-social-btn"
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
                    <p className="ntf-otp-sub">
                      Enter the 6 digit OTP sent to <strong>+91 {phone}</strong>{" "}
                      <button
                        type="button"
                        className="ntf-inline-edit"
                        onClick={() => {
                          setOtpSent(false);
                          setFormNotice("");
                        }}
                      >
                        ✏️ Edit
                      </button>
                    </p>
                    <div className="ntf-otp-boxes">
                      {otpDigits.map((digit, idx) => (
                        <input
                          key={idx}
                          id={`ntf-otp-${idx}`}
                          type="text"
                          inputMode="numeric"
                          maxLength={1}
                          value={digit}
                          onChange={(e) => handleDigitChange(idx, e.target.value)}
                          className="ntf-otp-box"
                        />
                      ))}
                    </div>
                    <button
                      type="button"
                      disabled={combinedOtp.length < 6}
                      onClick={handleVerifyOtp}
                      className="ntf-primary-btn"
                    >
                      Verify Number
                    </button>
                  </div>
                )}

                {formNotice && <p className="ntf-notice">{formNotice}</p>}

                {/* For Order Tracking Widget */}
                <div className="ntf-track-box">
                  <h3>FOR ORDER TRACKING</h3>
                  <h4>Know when your order will arrive</h4>
                  <p className="ntf-track-sub">Enter details to track order</p>

                  <div className="ntf-track-tabs" role="tablist">
                    <button
                      type="button"
                      role="tab"
                      aria-selected={activeTrackTab === "mobileTab"}
                      className={`ntf-track-tab ${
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
                      className={`ntf-track-tab ${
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
                      className={`ntf-track-tab ${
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
                      className="ntf-track-cta"
                    >
                      Track Now
                    </a>
                  )}

                  {activeTrackTab === "menu1" && (
                    <form onSubmit={handleAwbTrack} className="ntf-track-form">
                      <input
                        type="text"
                        placeholder="Enter your Airway Bill Number(AWB)"
                        value={awbInput}
                        onChange={(e) => setAwbInput(e.target.value)}
                        required
                      />
                      <button type="submit" className="ntf-track-submit">
                        Track now
                      </button>
                    </form>
                  )}

                  {activeTrackTab === "home" && (
                    <form
                      onSubmit={handleOrderIdTrack}
                      className="ntf-track-form"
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
                      <button type="submit" className="ntf-track-submit">
                        Track Now
                      </button>
                    </form>
                  )}

                  {trackMessage && <p className="ntf-notice">{trackMessage}</p>}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Main Split Layout: Notification Details + Right Sticky Sidebar */}
        <section className="ntf-content-shell">
          <div className="ntf-inner ntf-split-layout">
            <div className="ntf-left-col">
              <p className="ntf-lead-copy">
                Enhance the shipment tracking experience of your buyers with the
                help of an automated notification system. Real-Time communication
                via email and SMS not only gives your buyers a sense of relief
                but, helps you meet their delivery expectation too.
              </p>

              <p className="ntf-lead-copy">
                Shiprocket sends shipment notifications as soon as your order gets
                picked up from your location. Below are the multiple tracking
                statuses on which we send both email and SMS to your customers:
              </p>

              {/* Tracking Status Ticks Grid */}
              <div className="ntf-statuses-grid">
                {TRACKING_STATUSES.map((st) => (
                  <div key={st.title} className="ntf-status-item">
                    <img src={st.tickIcon} alt="tick" width={20} height={16} />
                    <h3>{st.title}</h3>
                  </div>
                ))}
              </div>

              {/* Email & SMS Examples */}
              <div className="ntf-examples-section">
                {EXAMPLE_PREVIEWS.map((ex) => (
                  <div key={ex.stepLabel} className="ntf-example-card">
                    <div className="ntf-example-copy">
                      <p className="ntf-step-tag">{ex.stepLabel}</p>
                      <h3>{ex.heading}</h3>
                    </div>
                    <div className="ntf-example-media">
                      <img src={ex.image} alt={ex.heading} />
                    </div>
                  </div>
                ))}
              </div>

              {/* Advantages of sending real-time shipment updates */}
              <div className="ntf-advantages-section">
                <h2>Advantages of sending real-time shipment updates</h2>
                <div className="ntf-advantages-grid">
                  {ADVANTAGE_CARDS.map((card) => (
                    <div key={card.title} className="ntf-advantage-card">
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

            {/* Right Sticky Sidebar */}
            <aside className="ntf-right-col" aria-label="All Shiprocket Features">
              <ul className="ntf-side-menu">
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
        <section className="ntf-bottom-cta">
          <div className="ntf-inner">
            <div className="ntf-bottom-cta__box">
              <h2>Get Started for FREE</h2>
              <p>
                No Fees. No Minimum Sign up Period. No Credit Card Required
              </p>
              <a
                href="https://app.shiprocket.in/newlogin"
                target="_blank"
                rel="noopener noreferrer"
                className="ntf-white-btn"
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

export default EmailSmsNotificationsPage;
