import SiteFooter from "../../components/Layout/SiteFooter";
import SiteHeader from "../../components/Layout/SiteHeader";
import React, { useState } from "react";
import "./Volumetric.css";

interface PackageBlogItem {
  title: string;
  category: string;
  readTime: string;
  date: string;
  author: string;
  role: string;
  avatar: string;
  image: string;
  url: string;
  authorUrl: string;
}

interface VolFaqItem {
  id: string;
  question: string;
  answerHtml: string;
}

interface FreeToolCard {
  title: string;
  image: string;
  url: string;
}

const CARRIER_RING_LOGOS: string[] = [
  "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/lg2.png",
  "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/lg3.png",
  "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/lg4.png",
  "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/lg5.png",
  "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/lg6.png",
  "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/lg7.png",
  "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/lg8.png",
];

const PACKAGE_WEIGHT_BLOGS: PackageBlogItem[] = [
  {
    title: "How to Reduce Weight Discrepancies – Hacks for 2026",
    category: "eCommerce Shipping",
    readTime: "5 min read",
    date: "December 3, 2025",
    author: "Sanjay Kumar Negi",
    role: "Assoc Dir @ Shiprocket",
    avatar:
      "https://sr-website.shiprocket.in/wp-content/uploads/2022/12/Sanjay-Negi.jpeg",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2021/04/1st-April-2-768x432.jpg",
    url: "https://www.shiprocket.in/blog/reduce-weight-discrepancies/",
    authorUrl: "https://www.shiprocket.in/blog/author/sanjay-negi/",
  },
  {
    title:
      "How Effective Weight Dispute Management Can Save You from Unexpected Costs?",
    category: "eCommerce Shipping",
    readTime: "5 min read",
    date: "May 22, 2019",
    author: "Aarushi Ranjan",
    role: "Content Writer @ Shiprocket",
    avatar:
      "https://sr-website.shiprocket.in/wp-content/uploads/2022/12/Aarushi-Ranjan-150x150.jpg",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2019/05/1-36-1-768x384.jpg",
    url: "https://www.shiprocket.in/blog/effective-weight-dispute-management/",
    authorUrl: "https://www.shiprocket.in/blog/author/aarushi/",
  },
  {
    title:
      "Shipping Woes Sorted – The Meaning & Application Of Volumetric Weight",
    category: "eCommerce Shipping",
    readTime: "4 min read",
    date: "April 29, 2019",
    author: "Srishti Arora",
    role: "Content Writer @ Shiprocket",
    avatar:
      "https://sr-website.shiprocket.in/wp-content/uploads/2022/12/Srishti-arora-content-writer.png",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2019/04/What-is-volumetric-weight-1-768x384.jpg",
    url: "https://www.shiprocket.in/blog/volumetric-weight-ecommerce-shipping/",
    authorUrl: "https://www.shiprocket.in/blog/author/srishti/",
  },
];

const VOL_FAQS: VolFaqItem[] = [
  {
    id: "faq-question-1684137924352",
    question: "How do we calculate volumetric weight?",
    answerHtml:
      "Volumetric weight is calculated by multiplying the length, width and height of a package in centimeters and dividing the result by a volumetric factor, which varies depending on the courier company. The formula is often expressed as (L x W x H) / Volumetric Factor.",
  },
  {
    id: "faq-question-1684137949697",
    question: "What is volumetric and actual weight?",
    answerHtml:
      "<strong>Volumetric weight</strong> is a theoretical weight of a package based on its size and it is used by courier companies to determine shipping costs.<br><br><strong>Actual weight</strong> is the physical weight of the package measured on a scale. The courier charges are based on either the volumetric or actual weight and the higher of the two is used for pricing.",
  },
  {
    id: "faq-question-1684137964768",
    question: "How do we calculate actual weight?",
    answerHtml:
      "Actual weight is calculated by measuring the physical weight of a package using a scale. Simply place the package.",
  },
];

const FREE_TOOLS_CAROUSEL: FreeToolCard[] = [
  {
    title: "Shipping Rate Calculator",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2024/03/shipping-rate-calculator-65f2e1b0d7813.webp",
    url: "/resources/shipping-rate-calculator",
  },
  {
    title: "Shipping Label Generator",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2024/03/toolsImage-1.webp",
    url: "/shipping-label-generator/",
  },
  {
    title: "Barcode Generator",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2024/03/toolsImage-2.webp",
    url: "/free-online-barcode-generator/",
  },
  {
    title: "Online Invoice Generator",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2024/03/invoice.webp",
    url: "/free-invoice-generator/",
  },
  {
    title: "Emi Calculator",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2024/03/toolsImage-4.webp",
    url: "/business-loan-emi-calculator/",
  },
  {
    title: "GST Calculator Online",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2024/04/tools-image-1.webp",
    url: "/gst-calculator/",
  },
  {
    title: "Discount Calculator",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2024/04/tools-image-2.webp",
    url: "/discount-calculator/",
  },
  {
    title: "Profit Margin Calculator",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2024/04/tools-image-3.webp",
    url: "/profit-margin-calculator/",
  },
  {
    title: "Volumetric Weight Calculator",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2024/04/tools-image-4.webp",
    url: "/resources/volumetric-weight-calculator",
  },
  {
    title: "International Shipping Rate Calculator",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2024/04/tools-image-5.webp",
    url: "/x/shipping-rate-calculator/",
  },
  {
    title: "Product Description Generator",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2024/04/tools-image-6.webp",
    url: "/free-product-description-generator/",
  },
  {
    title: "CBM calculator",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2024/06/cm.webp",
    url: "https://www.shiprocket.in/cbm-calculator/",
  },
  {
    title: "Product Title Generator",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2024/09/tools-rv-1.webp",
    url: "https://www.shiprocket.in/free-product-title-generator/",
  },
  {
    title: "Product Name Generator",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2024/09/tools-rv-3.webp",
    url: "https://www.shiprocket.in/free-product-name-generator/",
  },
  {
    title: "Refund and Return Policy Generator",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2024/09/tools-rv-2.webp",
    url: "https://www.shiprocket.in/return-refund-policy-generator/",
  },
];

const VolumetricWeightCalculatorPage: React.FC = () => {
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

  // Volumetric Weight Calculator states: (L * W * H) / 5000
  const [lengthInput, setLengthInput] = useState<string>("");
  const [widthInput, setWidthInput] = useState<string>("");
  const [heightInput, setHeightInput] = useState<string>("");
  const [resultDisplay, setResultDisplay] = useState<string>("0.00");

  const [toolStartIdx, setToolStartIdx] = useState<number>(0);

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
      const nextEl = document.getElementById(`vwc-otp-${index + 1}`);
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

  const handleCalculateVolumetric = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const l = parseFloat(lengthInput);
    const w = parseFloat(widthInput);
    const h = parseFloat(heightInput);
    const calculatedValue = (l * w * h) / 5000;
    if (calculatedValue > 0) {
      setResultDisplay(String(calculatedValue));
    } else {
      setResultDisplay("Invalid Input Or All fields not field");
    }
  };

  const handleResetVolumetric = () => {
    setLengthInput("");
    setWidthInput("");
    setHeightInput("");
    setResultDisplay("0.00");
  };

  const scrollToCalcSection = () => {
    const el = document.getElementById("VolumetricCalc");
    el?.scrollIntoView({ behavior: "smooth" });
  };

  const visibleTools = Array.from({ length: 4 }, (_, idx) => {
    return FREE_TOOLS_CAROUSEL[
      (toolStartIdx + idx) % FREE_TOOLS_CAROUSEL.length
    ];
  });

  return (
    <div id="page" className="vwc-page">
      {/* Main Header */}
      <SiteHeader />

      <main className="vwc-main">
        {/* 1. Hero Banner with Signup & Order Tracking Widget + Volumetric Graphic */}
        <section className="vwc-hero">
          <div className="vwc-inner vwc-hero__grid">
            <div className="vwc-hero__copy">
              <h1>
                Calculate volumetric <br />
                weight <span className="vwc-grad-text">easily</span>
              </h1>
              <p>
                Enter your package dimensions &amp; know the dimensional <br />
                weight of your package in a click.
              </p>

              <div className="vwc-form-card">
                {!otpSent ? (
                  <div>
                    <h3>Sign Up for Exclusive Discounts</h3>
                    <div className="vwc-phone-row">
                      <span className="vwc-phone-code">+91</span>
                      <input
                        type="tel"
                        maxLength={10}
                        placeholder="Enter Your Phone Number"
                        value={phone}
                        onChange={(e) =>
                          setPhone(e.target.value.replace(/\D/g, ""))
                        }
                        className="vwc-phone-input"
                      />
                    </div>

                    <p className="vwc-terms-note">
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
                      className="vwc-primary-btn"
                    >
                      Get Started
                    </button>

                    <div className="vwc-or-divider">
                      <span>OR</span>
                    </div>

                    <div className="vwc-social-row">
                      <button
                        type="button"
                        className="vwc-social-btn"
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
                        className="vwc-social-btn"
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
                    <p className="vwc-otp-sub">
                      Enter the 6 digit OTP sent to <strong>+91 {phone}</strong>{" "}
                      <button
                        type="button"
                        className="vwc-inline-edit"
                        onClick={() => {
                          setOtpSent(false);
                          setFormNotice("");
                        }}
                      >
                        ✏️ Edit
                      </button>
                    </p>
                    <div className="vwc-otp-boxes">
                      {otpDigits.map((digit, idx) => (
                        <input
                          key={idx}
                          id={`vwc-otp-${idx}`}
                          type="text"
                          inputMode="numeric"
                          maxLength={1}
                          value={digit}
                          onChange={(e) =>
                            handleDigitChange(idx, e.target.value)
                          }
                          className="vwc-otp-box"
                        />
                      ))}
                    </div>
                    <button
                      type="button"
                      disabled={combinedOtp.length < 6}
                      onClick={handleVerifyOtp}
                      className="vwc-primary-btn"
                    >
                      Verify Number
                    </button>
                  </div>
                )}

                {formNotice && <p className="vwc-notice">{formNotice}</p>}

                {/* For Order Tracking Widget */}
                <div className="vwc-track-box">
                  <h3>FOR ORDER TRACKING</h3>
                  <h4>Know when your order will arrive</h4>
                  <p className="vwc-track-sub">Enter details to track order</p>

                  <div className="vwc-track-tabs" role="tablist">
                    <button
                      type="button"
                      role="tab"
                      aria-selected={activeTrackTab === "mobileTab"}
                      className={`vwc-track-tab ${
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
                      className={`vwc-track-tab ${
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
                      className={`vwc-track-tab ${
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
                      className="vwc-track-cta"
                    >
                      Track Now
                    </a>
                  )}

                  {activeTrackTab === "menu1" && (
                    <form onSubmit={handleAwbTrack} className="vwc-track-form">
                      <input
                        type="text"
                        placeholder="Enter your Airway Bill Number(AWB)"
                        value={awbInput}
                        onChange={(e) => setAwbInput(e.target.value)}
                        required
                      />
                      <button type="submit" className="vwc-track-submit">
                        Track now
                      </button>
                    </form>
                  )}

                  {activeTrackTab === "home" && (
                    <form
                      onSubmit={handleOrderIdTrack}
                      className="vwc-track-form"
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
                      <button type="submit" className="vwc-track-submit">
                        Track Now
                      </button>
                    </form>
                  )}

                  {trackMessage && <p className="vwc-notice">{trackMessage}</p>}
                </div>
              </div>
            </div>

            <div className="vwc-hero__media">
              <img
                src="https://sr-website.shiprocket.in/wp-content/uploads/2023/07/volumetric.webp"
                alt="volumetric"
                width={1278}
                height={784}
              />
            </div>
          </div>
        </section>

        {/* 2. Volumetric weight calculator Widget */}
        <section className="vwc-calc-section" id="VolumetricCalc">
          <div className="vwc-inner">
            <h2>
              Volumetric <span className="vwc-grad-text">weight calculator</span>
            </h2>

            <div className="vwc-calc-box">
              <form
                id="volumeWeightCalc"
                onSubmit={handleCalculateVolumetric}
                className="vwc-calc-form"
              >
                <label className="vwc-dims-heading">Enter Dimensions</label>
                <div className="vwc-dims-grid">
                  <div className="vwc-dim-input-wrap">
                    <input
                      type="number"
                      id="length"
                      name="length"
                      step="any"
                      placeholder="Length"
                      value={lengthInput}
                      onChange={(e) => setLengthInput(e.target.value)}
                      required
                    />
                    <span className="vwc-dim-unit">cm</span>
                  </div>

                  <div className="vwc-dim-input-wrap">
                    <input
                      type="number"
                      id="width"
                      name="width"
                      step="any"
                      placeholder="Width"
                      value={widthInput}
                      onChange={(e) => setWidthInput(e.target.value)}
                      required
                    />
                    <span className="vwc-dim-unit">cm</span>
                  </div>

                  <div className="vwc-dim-input-wrap">
                    <input
                      type="number"
                      id="height"
                      name="height"
                      step="any"
                      placeholder="Height"
                      value={heightInput}
                      onChange={(e) => setHeightInput(e.target.value)}
                      required
                    />
                    <span className="vwc-dim-unit">cm</span>
                  </div>
                </div>

                <div className="vwc-calc-actions">
                  <button type="submit" className="vwc-calc-submit">
                    Calculate
                  </button>
                  <button
                    type="button"
                    onClick={handleResetVolumetric}
                    className="vwc-reset-link"
                  >
                    Reset
                  </button>
                </div>
              </form>

              <div className="vwc-result-panel">
                <h3>Results will appear below:</h3>
                <p>
                  <span id="total">{resultDisplay}</span> kg
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 3. What is volumetric weight? */}
        <section className="vwc-what-is">
          <div className="vwc-inner vwc-what-is__grid">
            <div>
              <h2>
                <span className="vwc-grad-text">What is</span> volumetric weight?
              </h2>
              <p>
                Volumetric weight or dimensional weight is a weight-measurement
                technique used <br />
                in eCommerce logistics in which the weight of a package is
                calculated as the product <br />
                of its length, breadth &amp; height divided by a
                courier-specific constant.Your courier <br />
                partner charges you based on the higher weight of the package out
                of the true weight &amp; the dimensional weight.
              </p>
            </div>
            <div className="vwc-what-is__media">
              <img
                src="https://sr-website.shiprocket.in/wp-content/uploads/2023/07/weight.webp"
                alt="weight"
              />
            </div>
          </div>
        </section>

        {/* 4. Ship through the top courier partners */}
        <section className="vwc-carriers">
          <div className="vwc-inner">
            <h2>
              Ship through the top{" "}
              <span className="vwc-grad-text">courier partners</span>
            </h2>
            <p className="vwc-section-sub">
              Choose from the top 42 courier companies.
            </p>

            <div className="vwc-carriers__row">
              {CARRIER_RING_LOGOS.map((src, idx) => (
                <div key={idx} className="vwc-carrier-pill">
                  <img src={src} alt="logo" />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. How is volumetric weight calculated? */}
        <section className="vwc-formula">
          <div className="vwc-inner vwc-formula__grid">
            <div>
              <h3>
                <span className="vwc-grad-text">How is</span> volumetric weight
                calculated?
              </h3>
              <p>
                You can determine the volumetric weight of your package using
                Volumetric Weight Formula:{" "}
                <strong>Length (cm) x Width (cm) x Height (cm) / 5000.</strong>{" "}
                <br />
                Let us make it easy for you. Just tell us your package
                dimensions.
              </p>
              <button
                type="button"
                onClick={scrollToCalcSection}
                className="vwc-inline-cta"
              >
                Calculate now →
              </button>
            </div>
            <div className="vwc-formula__media">
              <img
                src="https://sr-website.shiprocket.in/wp-content/uploads/2023/07/calculate.webp"
                alt="calculate"
                width={1208}
                height={749}
              />
            </div>
          </div>
        </section>

        {/* 6. Learn everything about package weight */}
        <section className="vwc-blogs">
          <div className="vwc-inner">
            <h2>
              Learn everything about{" "}
              <span className="vwc-grad-text">package weight</span>
            </h2>

            <div className="vwc-blogs__grid">
              {PACKAGE_WEIGHT_BLOGS.map((b) => (
                <article key={b.title} className="vwc-blog-card">
                  <a href={b.url} className="vwc-blog-card__img">
                    <img src={b.image} alt={b.title} />
                  </a>
                  <div className="vwc-blog-card__body">
                    <div className="vwc-blog-meta">
                      <span>{b.category}</span>
                      <span>• {b.readTime}</span>
                    </div>
                    <h3>
                      <a href={b.url}>{b.title}</a>
                    </h3>
                    <a href={b.url} className="vwc-blog-link">
                      Explore Article →
                    </a>
                    <div className="vwc-blog-author">
                      <a href={b.authorUrl}>
                        <img src={b.avatar} alt={b.author} />
                      </a>
                      <div>
                        <p className="vwc-author-name">{b.author}</p>
                        <p className="vwc-author-role">{b.role}</p>
                        <p className="vwc-author-date">{b.date}</p>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 7. Reduce the load of weight discrepancies CTA */}
        <section className="vwc-cta">
          <div className="vwc-inner">
            <div className="vwc-cta__box">
              <h2>
                Reduce the load of <br />
                weight discrepancies
              </h2>
              <a
                href="https://app.shiprocket.in/newlogin"
                target="_blank"
                rel="noopener noreferrer"
                className="vwc-white-btn"
              >
                Explore now
              </a>
            </div>
          </div>
        </section>

        {/* 8. Free Online Tools Carousel */}
        <section className="vwc-tools">
          <div className="vwc-inner">
            <div className="vwc-tools__head">
              <h2>
                Check out our full range of{" "}
                <span className="vwc-grad-text">Free Online Tools</span>
              </h2>
              <div className="vwc-tools__arrows">
                <button
                  type="button"
                  aria-label="Previous tools"
                  onClick={() =>
                    setToolStartIdx((prev) =>
                      prev === 0 ? FREE_TOOLS_CAROUSEL.length - 1 : prev - 1
                    )
                  }
                >
                  ←
                </button>
                <button
                  type="button"
                  aria-label="Next tools"
                  onClick={() =>
                    setToolStartIdx(
                      (prev) => (prev + 1) % FREE_TOOLS_CAROUSEL.length
                    )
                  }
                >
                  →
                </button>
              </div>
            </div>

            <div className="vwc-tools__grid">
              {visibleTools.map((tool) => (
                <div key={tool.title} className="vwc-tool-card">
                  <img src={tool.image} alt={tool.title} />
                  <h3>{tool.title}</h3>
                  <a href={tool.url} className="vwc-tool-link">
                    Know more →
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 9. FAQs */}
        <section className="vwc-faqs">
          <div className="vwc-inner">
            <h2>
              <span className="vwc-grad-text">Frequently</span> asked questions
            </h2>

            <div className="vwc-faq-list">
              {VOL_FAQS.map((faq) => (
                <div key={faq.id} id={faq.id} className="vwc-faq-item">
                  <strong>{faq.question}</strong>
                  <p dangerouslySetInnerHTML={{ __html: faq.answerHtml }} />
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Mobile Bottom Action Bar */}
      <div className="vwc-mobile-bottom-bar" role="contentinfo">
        <a
          href="/track-order"
          className="vwc-mobile-btn vwc-mobile-btn--light"
        >
          Track Order
        </a>
        <a
          href="https://app.shiprocket.in/newlogin?rel=FooterStrip"
          target="_blank"
          rel="noopener noreferrer"
          className="vwc-mobile-btn vwc-mobile-btn--purple"
        >
          Sign Up for Free
        </a>
      </div>

      {/* Footer */}
      <SiteFooter />
    </div>
  );
};

export default VolumetricWeightCalculatorPage;
