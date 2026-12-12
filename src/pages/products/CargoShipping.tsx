
import CompactHeader from "../../components/Layout/PrimaryHeader";
import React, { useState, useEffect, useRef } from "react";
import "./Cargo.css";

interface BrandLogo {
  src: string;
  alt: string;
  maxWidth: string;
}

interface StepItem {
  number: string;
  title: string;
  desc: string;
  img: string;
}

interface TestimonialItem {
  text: string;
  name: string;
  company: string;
  logo: string;
}

interface BlogItem {
  title: string;
  categories: { name: string; url: string }[];
  url: string;
  img: string;
}

interface FaqItem {
  question: string;
  answer: string;
}

const BRAND_LOGOS: BrandLogo[] = [
  { src: "https://cargo.shiprocket.in/wp-content/uploads/2024/01/brand-logo-1.webp", alt: "Brand Logo 1", maxWidth: "130px" },
  { src: "https://cargo.shiprocket.in/wp-content/uploads/2024/01/brand-logo-7.webp", alt: "Brand Logo 7", maxWidth: "135px" },
  { src: "https://cargo.shiprocket.in/wp-content/uploads/2024/01/brand-logo-2.webp", alt: "Brand Logo 2", maxWidth: "130px" },
  { src: "https://cargo.shiprocket.in/wp-content/uploads/2024/01/brand-logo-3.webp", alt: "Brand Logo 3", maxWidth: "100px" },
  { src: "https://cargo.shiprocket.in/wp-content/uploads/2024/01/brand-logo-4.webp", alt: "Brand Logo 4", maxWidth: "112px" },
  { src: "https://cargo.shiprocket.in/wp-content/uploads/2024/01/brand-logo-5.webp", alt: "Brand Logo 5", maxWidth: "127px" },
  { src: "https://cargo.shiprocket.in/wp-content/uploads/2024/01/brand-logo-6.webp", alt: "Brand Logo 6", maxWidth: "85px" },
  { src: "https://sr-website-01.shiprocket.in/sr-website/bellavita-KMFg7v.svg", alt: "Bella Vita", maxWidth: "150px" },
  { src: "https://sr-website-01.shiprocket.in/sr-website/bewakoof-hleNnO.svg", alt: "Bewakoof", maxWidth: "150px" },
  { src: "https://sr-website-01.shiprocket.in/sr-website/guilt-free-N9cXDd.svg", alt: "Guilt Free", maxWidth: "150px" },
  { src: "https://sr-website-01.shiprocket.in/sr-website/lets-try-7Au6LV.svg", alt: "Lets Try", maxWidth: "150px" },
  { src: "https://sr-website-01.shiprocket.in/sr-website/mama-earth-1DsToe.svg", alt: "Mamaearth", maxWidth: "150px" },
  { src: "https://sr-website-01.shiprocket.in/sr-website/pratap-ogIi8g.svg", alt: "Pratap", maxWidth: "150px" },
  { src: "https://sr-website-01.shiprocket.in/sr-website/proveda-ub24VY.svg", alt: "Proveda", maxWidth: "150px" },
  { src: "https://sr-website-01.shiprocket.in/sr-website/swiss-beuty-sQqjf0.svg", alt: "Swiss Beauty", maxWidth: "150px" },
  { src: "https://sr-website-01.shiprocket.in/sr-website/true-element-AMvlYP.svg", alt: "True Elements", maxWidth: "150px" },
  { src: "https://sr-website-01.shiprocket.in/sr-website/winggreen-09WqAw.svg", alt: "Wingreens", maxWidth: "150px" },
];

const STEPS: StepItem[] = [
  {
    number: "01",
    title: "Create Your Shipment",
    desc: "Upload bulk orders or add them manually using the Shiprocket Cargo dashboard.",
    img: "https://sr-website-01.shiprocket.in/sr-website/Create-your-shipment-ZItpGt.webp",
  },
  {
    number: "02",
    title: "Choose a Courier Partner",
    desc: "Use our smart AI tool to select the most suitable courier based on weight, destination, and timelines.",
    img: "https://sr-website-01.shiprocket.in/sr-website/choose-courier-partner-D3JrPn.webp",
  },
  {
    number: "03",
    title: "Hand Over and Ship",
    desc: "Pack, label, and hand over your cargo for pickup and dispatch.",
    img: "https://sr-website-01.shiprocket.in/sr-website/hanh-ever-partner-0W7TvP.webp",
  },
];

const TESTIMONIALS: TestimonialItem[] = [
  {
    text: "Choosing Shiprocket Cargo for our B2B shipments was the best decision for our business. Their platform offers unbeatable rates, multiple carrier options, and a dedicated support team that is always ready to assist. Shiprocket Cargo ensures our shipments are cost-effective and delivered on time. Their platform’s extensive carrier network and real-time tracking have elevated our logistics experience. I recommend Shiprocket Cargo to other businesses looking to scale their B2B operations",
    name: "RoopKumar Mandal",
    company: "Kerala Ayurveda",
    logo: "https://sr-website-01.shiprocket.in/sr-website/kerala-ayurveda-r1qohZ.svg",
  },
  {
    text: "We look forward to continuing our partnership with Shiprocket Cargo and are confident that with your exceptional logistics services, we can achieve even greater success in the future. Once again, thank you for your exceptional service and commitment to excellence. It is a pleasure to work with a company that consistently goes above and beyond to meet our logistics needs.",
    name: "Vijay Jadav",
    company: "Deodap Wholesale",
    logo: "https://sr-website-01.shiprocket.in/sr-website/Deodap-IhTs6I.svg",
  },
  {
    text: "Shiprocket Cargo ensures our shipments are cost-effective and on time. The platform’s extensive carrier network and real-time tracking have upgraded our logistics experience. With Shiprocket Cargo, we have streamlined our logistics like never before. Affordable rates, a vast carrier network, and on-point deliveries make Shiprocket Cargo our go-to logistics partner.",
    name: "Deepak Saha",
    company: "MyPustak",
    logo: "https://sr-website-01.shiprocket.in/sr-website/mypustak-5ME5dA.svg",
  },
  {
    text: "We are delighted to have you as our logistics partner. Shiprocket Cargo has greatly improved our logistics with its affordable rates, extensive carrier network, and reliable deliveries, making them our top choice.",
    name: "Chirag Patel",
    company: "Plix",
    logo: "https://sr-website-01.shiprocket.in/sr-website/Plix-PGebWf.svg",
  },
  {
    text: "Shiprocket Cargo has transformed our logistics operations. Their platform offers cost-effective rates, a wide range of carriers and timely deliveries, all backed by stellar support.",
    name: "HimaShankar K R",
    company: "Iffco Bazar",
    logo: "https://sr-website-01.shiprocket.in/sr-website/Iffco-bazar-vPkcdP.svg",
  },
];

const BLOGS: BlogItem[] = [
  {
    title: "5 Best Sites to Ship Bulk Orders",
    categories: [
      {
        name: "B2B Bulk Shipping",
        url: "https://cargo.shiprocket.in/blog/category/b2b-bulk-shipping/",
      },
    ],
    url: "https://cargo.shiprocket.in/blog/best-sites-to-ship-bulk-orders-strong/",
    img: "https://cargo.shiprocket.in/wp-content/uploads/2023/05/2.webp",
  },
  {
    title: "5 Common B2B Shipping Mistakes That Businesses Must Avoid",
    categories: [
      {
        name: "B2B Shipping",
        url: "https://cargo.shiprocket.in/blog/category/b2b-shipping/",
      },
      {
        name: "Cargo Shipping",
        url: "https://cargo.shiprocket.in/blog/category/cargo-shipping/",
      },
    ],
    url: "https://cargo.shiprocket.in/blog/b2b-shipping-mistakes/",
    img: "https://cargo.shiprocket.in/wp-content/uploads/2022/12/23.webp",
  },
  {
    title: "5 B2B Logistics Technology Trends to Lookout for in 2026 [UPDATED]",
    categories: [
      {
        name: "B2B Logistics",
        url: "https://cargo.shiprocket.in/blog/category/b2b-logistics/",
      },
      {
        name: "B2B Trends",
        url: "https://cargo.shiprocket.in/blog/category/b2b-trends/",
      },
    ],
    url: "https://cargo.shiprocket.in/blog/b2b-logistics-technology/",
    img: "https://cargo.shiprocket.in/wp-content/uploads/2022/11/B2B-Logistics-Technology-Trends.webp",
  },
];

const FAQS: FaqItem[] = [
  {
    question: "What is Shiprocket Cargo?",
    answer:
      "A product of Shiprocket, Shiprocket Cargo offers bulk and cargo shipping services to eCommerce sellers.",
  },
  {
    question: "How can I start shipping with Shiprocket Cargo?",
    answer:
      "Login on the Shiprocket panel using your phone number and choose Shiprocket Cargo from the app switcher to start shipping with us.",
  },
  {
    question: "Do I have to pay for the Shiprocket panel?",
    answer:
      "No, our panel is free of cost. You will just have to pay for the shipping services that you use.",
  },
  {
    question: "Can I track my shipments with Shiprocket Cargo?",
    answer:
      "Yes, you can track your shipments on our panel. You can also send shipping updates to the receiver.",
  },
  {
    question: "How can I contact customer support of Shiprocket Cargo?",
    answer:
      "You can connect with our customer support team on 9211040202 or via email at cargo@gmail.com.",
  },
];

const PRODUCT_LINKS = [
  { label: "Shiprocket Shipping", href: "/shipping/" },
  { label: "ShiprocketX", href: "/products/shiprocketx" },
  { label: "Shiprocket Fulfillment", href: "/products/fulfillment" },
  { label: "Shiprocket Engage 360", href: "https://www.shiprocket.in/engage360/" },
  { label: "Shiprocket Capital", href: "/products/capital" },
  { label: "Shiprocket Packaging", href: "/products/packaging" },
  { label: "Shiprocket Checkout", href: "https://checkout.shiprocket.in/" },
  { label: "Shiprocket Cargo", href: "/products/cargo" },
  { label: "Shiprocket Omuni", href: "https://omuni.com/" },
  { label: "Shiprocket Promise", href: "/products/promise" },
  { label: "Shiprocket Amplify", href: "https://www.shiprocket.in/amplify/" },
  { label: "Shiprocket Quick", href: "https://www.shiprocket.in/hyperlocal/" },
  { label: "Delivery Boost", href: "/products/delivery-boost" },
  { label: "Shiprocket Sense", href: "/products/sense" },
  { label: "Shiprocket Trends", href: "/products/trends" },
];

const FEATURE_LINKS = [
  { label: "Cash on Delivery", href: "/platform/cash-on-delivery" },
  { label: "Serviceable Pin Codes", href: "/platform/serviceable-pincodes" },
  { label: "API Integration", href: "/platform/api-integration" },
  { label: "Multiple Pickup Locations", href: "/platform/multiple-pickup" },
  { label: "Print Shipping Labels", href: "/platform/print-shipping-labels" },
  { label: "Email & SMS Notifications", href: "/platform/email-sms-notification" },
  { label: "Amazon Self-Ship", href: "/platform/amazon-self-ship" },
  { label: "All Features", href: "/platform/all-features" },
];

const PARTNER_LINKS = [
  { label: "Carrier", href: "/partners/carrier-integrations" },
  { label: "Technology", href: "/partners/channel-integrations" },
  { label: "Become a Partner", href: "/partners/become-a-partner" },
];

const RESOURCE_LINKS = [
  { label: "Shipping Rate Calculator", href: "/resources/shipping-rate-calculator" },
  { label: "Volumetric Weight Calculator", href: "/resources/volumetric-weight-calculator" },
  { label: "Knowledge Base", href: "https://support.shiprocket.in/support/home" },
  { label: "Coupons", href: "https://www.shiprocket.in/coupons/" },
  { label: "FAQ's", href: "/resources/faq" },
  { label: "Developers", href: "/resources/developers" },
  { label: "Blog", href: "/resources/blog" },
  { label: "Ebook", href: "/resources/ebooks" },
  { label: "Encyclopedia", href: "/resources/encyclopedia" },
  { label: "Videos and Podcast", href: "/resources/videos-and-podcasts" },
  {
    label: "eCommerce Report 2023",
    href: "https://www.shiprocket.in/ecommerce-in-the-new-bharat-and-its-future/",
  },
  {
    label: "India D2C Report",
    href: "https://www.shiprocket.in/india-d2c-report-2022/",
  },
  { label: "Customer Stories", href: "https://www.shiprocket.in/customers/" },
  {
    label: "Showcase Your Brand",
    href: "https://www.shiprocket.in/showcase-your-brand/",
  },
];

const COMPANY_LINKS = [
  { label: "About Us", href: "https://www.shiprocket.in/about-us/" },
  { label: "Contact Us", href: "https://www.shiprocket.in/contact/" },
  { label: "Customers", href: "https://www.shiprocket.in/customers/" },
  { label: "Press Release", href: "https://www.shiprocket.in/press-release/" },
  { label: "Careers", href: "https://careers.shiprocket.in/" },
  { label: "Investor Relations", href: "/investors/" },
  { label: "ESG", href: "https://www.shiprocket.in/esg/" },
];

export default function CargoPage() {
  const [isSubNavSticky, setIsSubNavSticky] = useState(false);
  const [mobileSubOpen, setMobileSubOpen] = useState(false);

  // Form and OTP state
  const [step, setStep] = useState<"mobile" | "otp" | "profile">("mobile");
  const [mobile, setMobile] = useState("");
  const [mobileError, setMobileError] = useState("");
  const [otp, setOtp] = useState<string[]>(["", "", "", "", "", ""]);
  const [otpError, setOtpError] = useState("");
  const [timer, setTimer] = useState(20);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [updateMsg, setUpdateMsg] = useState("");
  const otpRefs = useRef<(HTMLInputElement | null)[]>([]);

  // How It Works stepper state
  const [activeStep, setActiveStep] = useState(0);
  const [isMobileView, setIsMobileView] = useState(false);

  // Testimonial slider state
  const [testimonialIndex, setTestimonialIndex] = useState(0);

  // Cargo sub-navbar sticky behavior
  useEffect(() => {
    const handleScroll = () => {
      setIsSubNavSticky(window.scrollY > 75);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Responsive view detection
  useEffect(() => {
    const handleResize = () => {
      setIsMobileView(window.innerWidth <= 767);
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Automatic How It Works step change
  useEffect(() => {
    if (isMobileView) return;

    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % STEPS.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [isMobileView]);

  // OTP countdown
  useEffect(() => {
    if (step !== "otp" || timer <= 0) return;

    const countdown = setInterval(() => {
      setTimer((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(countdown);
  }, [step, timer]);

  const handleScrollToSignup = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();

    const target = document.getElementById("otp-form");

    if (target) {
      const headerOffset = 140;
      const elementPosition =
        target.getBoundingClientRect().top + window.pageYOffset;

      window.scrollTo({
        top: elementPosition - headerOffset,
        behavior: "smooth",
      });
    }
  };

  const handleRequestOtp = () => {
    if (!/^[6-9]\d{9}$/.test(mobile)) {
      setMobileError("Please enter a valid 10-digit mobile number.");
      return;
    }

    setMobileError("");
    setTimer(20);
    setOtp(["", "", "", "", "", ""]);
    setOtpError("");
    setStep("otp");
  };

  const handleOtpChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;

    const nextOtp = [...otp];
    nextOtp[index] = value.slice(-1);
    setOtp(nextOtp);

    if (value && index < 5) {
      otpRefs.current[index + 1]?.focus();
    }
  };

  const handleOtpKeyDown = (
    index: number,
    e: React.KeyboardEvent<HTMLInputElement>
  ) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      otpRefs.current[index - 1]?.focus();
    }
  };

  const handleVerifyOtp = () => {
    if (otp.join("").length < 6) {
      setOtpError("Please enter the 6-digit OTP.");
      return;
    }

    setOtpError("");
    setStep("profile");
  };

  const handleProfileUpdate = () => {
    if (!name.trim()) {
      setUpdateMsg("Please enter your full name.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setUpdateMsg("Please enter a valid email address.");
      return;
    }

    setUpdateMsg("Profile updated successfully! Redirecting...");
  };

  const visibleCards = isMobileView ? 1 : 3;
  const maxTestimonialIndex = Math.max(
    0,
    TESTIMONIALS.length - visibleCards
  );

  const handlePrevTestimonial = (
    e: React.MouseEvent<HTMLAnchorElement>
  ) => {
    e.preventDefault();
    setTestimonialIndex((prev) => Math.max(0, prev - 1));
  };

  const handleNextTestimonial = (
    e: React.MouseEvent<HTMLAnchorElement>
  ) => {
    e.preventDefault();
    setTestimonialIndex((prev) =>
      Math.min(maxTestimonialIndex, prev + 1)
    );
  };

  return (
    <div className="sr-cargo-shell">

      {/* PRIMARY TOP HEADER - REUSABLE COMPONENT */}
      <CompactHeader
        sticky={true}
        signupHref="https://app.shiprocket.in/register?source=rb"
      />

      {/* STICKY CARGO SUB-NAVBAR */}
      <header
        className={`sr-cargo-subnav ${
          isSubNavSticky ? "is-sticky" : ""
        }`}
      >
        <div className="sr-full-container sr-cargo-subnav-inner">
          <a
            href="#top"
            className="sr-cargo-subnav-logo"
            aria-label="Shiprocket Cargo Home"
          >
            <img
              src="https://cargo.shiprocket.in/wp-content/uploads/2023/11/sr-cargo.svg"
              alt="Shiprocket Cargo"
            />
          </a>

          <button
            type="button"
            className="sr-mobile-toggle"
            aria-label="Toggle Cargo navigation"
            aria-expanded={mobileSubOpen}
            onClick={() => setMobileSubOpen((prev) => !prev)}
          >
            <span />
            <span />
            <span />
          </button>

          <nav
            className={`sr-cargo-subnav-menu ${
              mobileSubOpen ? "is-open" : ""
            }`}
            aria-label="Cargo Navigation"
          >
            <a href="https://cargo.shiprocket.in/blog/">Blog</a>
            <a href="/cargo-rate-calculator">Rate Calculator</a>
            <a href="/track-cargo">Track Cargo</a>

            <a
              href="https://app.shiprocket.in/login?source=rb"
              target="_blank"
              rel="noreferrer"
              className="sr-subnav-login-pill"
            >
              Login
            </a>
          </nav>
        </div>
      </header>

      {/* MAIN CONTENT */}
      <main id="primary" className="sr-cargo-main">

        {/* HERO AND OTP SIGNUP */}
        <section id="top" className="sr-hero-section">
          <div className="sr-full-container">
            <div className="sr-hero-grid">

              <div className="sr-hero-copy">
                <h1 className="sr-hero-heading">
                  Ship bulk orders <br />
                  starting at just Rs.6/kg*
                </h1>

                <p className="sr-hero-subtext">
                  Experience seamless &amp; reliable cargo shipping solutions all
                  <br />
                  at unbeatable prices
                </p>
              </div>

              <div className="sr-hero-form-col">
                <div id="otp-form" className="sr-otp-card">

                  {step === "mobile" && (
                    <div id="mobile-section">
                      <h2>Sign Up for Exclusive Discounts</h2>

                      <div className="sr-form-field">
                        <div className="sr-phone-box">
                          <span className="sr-country-code">+91</span>

                          <input
                            type="tel"
                            id="mobile"
                            placeholder="Enter your 10 digit mobile number"
                            maxLength={10}
                            value={mobile}
                            onChange={(e) =>
                              setMobile(
                                e.target.value.replace(/\D/g, "")
                              )
                            }
                          />
                        </div>

                        {mobileError && (
                          <div className="sr-error-text">
                            {mobileError}
                          </div>
                        )}
                      </div>

                      <p className="sr-terms-note">
                        By signing up, you agree to our{" "}
                        <a
                          href="https://www.shiprocket.in/privacy-policy/"
                          target="_blank"
                          rel="noreferrer"
                        >
                          Privacy policy
                        </a>{" "}
                        &amp;{" "}
                        <a
                          href="https://www.shiprocket.in/terms-conditions/"
                          target="_blank"
                          rel="noreferrer"
                        >
                          T&amp;C
                        </a>
                      </p>

                      <button
                        id="request-otp-btn"
                        type="button"
                        onClick={handleRequestOtp}
                      >
                        Login / Signup
                      </button>
                    </div>
                  )}

                  {step === "otp" && (
                    <div id="otp-section">
                      <h2>Verify Your Phone Number</h2>

                      <p className="sr-otp-subtitle">
                        Enter the 6 digit OTP sent to mobile number
                      </p>

                      <div className="sr-user-mobile-row">
                        <span>+91 {mobile}</span>

                        <button
                          type="button"
                          className="sr-edit-phone-btn"
                          onClick={() => setStep("mobile")}
                          title="Edit Mobile Number"
                        >
                          ✏️
                        </button>
                      </div>

                      <div className="sr-otp-inputs">
                        {otp.map((digit, idx) => (
                          <input
                            key={idx}
                            ref={(el) => {
                              otpRefs.current[idx] = el;
                            }}
                            type="text"
                            inputMode="numeric"
                            maxLength={1}
                            className="sr-otp-digit"
                            value={digit}
                            onChange={(e) =>
                              handleOtpChange(idx, e.target.value)
                            }
                            onKeyDown={(e) =>
                              handleOtpKeyDown(idx, e)
                            }
                          />
                        ))}
                      </div>

                      <p className="sr-resend-row">
                        {timer > 0 ? (
                          <>
                            Didn’t receive OTP? Resend in{" "}
                            <span>
                              0 : {timer < 10 ? `0${timer}` : timer}
                            </span>
                          </>
                        ) : (
                          <button
                            type="button"
                            className="sr-resend-btn"
                            onClick={() => {
                              setTimer(20);
                              setOtp(["", "", "", "", "", ""]);
                              setOtpError("");
                            }}
                          >
                            Resend OTP
                          </button>
                        )}
                      </p>

                      <button
                        id="verify-otp-btn"
                        type="button"
                        disabled={otp.join("").length < 6}
                        onClick={handleVerifyOtp}
                      >
                        Verify Number
                      </button>

                      {otpError && (
                        <div className="sr-error-text">
                          {otpError}
                        </div>
                      )}
                    </div>
                  )}

                  {step === "profile" && (
                    <div id="profile-section">
                      <h2>Complete Your Profile</h2>

                      <div className="sr-form-field">
                        <label htmlFor="cargo-fullname">
                          Full Name
                        </label>

                        <input
                          id="cargo-fullname"
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Enter your full name"
                        />
                      </div>

                      <div className="sr-form-field">
                        <label htmlFor="cargo-email">
                          Email
                        </label>

                        <input
                          id="cargo-email"
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="Enter your email"
                        />
                      </div>

                      <button
                        id="update-profile-btn"
                        type="button"
                        onClick={handleProfileUpdate}
                      >
                        Update Profile
                      </button>

                      {updateMsg && (
                        <div className="sr-success-text">
                          {updateMsg}
                        </div>
                      )}
                    </div>
                  )}

                </div>
              </div>

            </div>
          </div>
        </section>

        {/* WHAT IS SHIPROCKET CARGO */}
        <section className="sr-section sr-about-cargo-section">
          <div className="sr-full-container">
            <div className="sr-about-grid">

              <div className="sr-about-visual">
                <img
                  decoding="async"
                  src="https://sr-website-01.shiprocket.in/sr-website/shiprocket-cargo-El3FP9.webp"
                  alt="Shiprocket Cargo"
                />
              </div>

              <div className="sr-about-copy">
                <h2 className="sr-heading-lg">
                  What is Shiprocket Cargo?
                </h2>

                <p className="sr-body-lg">
                  Shiprocket Cargo is your end-to-end logistics partner
                  for domestic freight movement. Built for businesses that
                  demand precision, speed, and scale, we simplify bulk
                  shipping with reliable LTL/PTL solutions across India.
                  Whether you’re a manufacturer, distributor, or enterprise
                  brand, we move what matters and when it matters.
                </p>
              </div>

            </div>
          </div>
        </section>

        {/* BRANDS WHO TRUST US */}
        <section className="sr-section sr-brands-section">
          <div className="sr-full-container">
            <h2 className="sr-heading-lg sr-text-center">
              Brands Who Trust Us
            </h2>

            <div className="sr-marquee-viewport">
              <div className="sr-marquee-track">
                {[...BRAND_LOGOS, ...BRAND_LOGOS].map((logo, idx) => (
                  <div className="sr-marquee-item" key={idx}>
                    <img
                      decoding="async"
                      src={logo.src}
                      alt={logo.alt}
                      style={{ maxWidth: logo.maxWidth }}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* EVERYTHING YOU NEED TO SHIP SMARTER */}
        <section className="sr-section sr-features-section">
          <div className="sr-full-container">
            <h2 className="sr-heading-lg sr-text-center">
              Everything You Need to Ship Smarter
            </h2>

            <div className="sr-bento-grid">

              <div className="sr-bento-card">
                <div className="sr-bento-media">
                  <img
                    decoding="async"
                    src="https://sr-website-01.shiprocket.in/sr-website/Cargo-rate-4TKzT3.webp"
                    alt="Rates Starting at ₹6/kg"
                  />
                </div>

                <div className="sr-bento-body">
                  <h3>Rates Starting at ₹6/kg*</h3>
                  <p>
                    Cost-effective shipping tailored for enterprise-scale movement.
                  </p>
                </div>
              </div>

              <div className="sr-bento-card">
                <div className="sr-bento-media">
                  <img
                    decoding="async"
                    src="https://sr-website-01.shiprocket.in/sr-website/Cargo-pan-UX0ilR.webp"
                    alt="Pan-India Reach"
                  />
                </div>

                <div className="sr-bento-body">
                  <h3>Pan-India Reach</h3>
                  <p>
                    19,000+ PIN Codes Covered. From metros to remote
                    locations, we ensure your cargo gets there on time.
                  </p>
                </div>
              </div>

              <div className="sr-bento-card">
                <div className="sr-bento-media">
                  <img
                    decoding="async"
                    src="https://sr-website-01.shiprocket.in/sr-website/Cargo-multiple-partner-a8Bui7.webp"
                    alt="Multiple Courier Partners"
                  />
                </div>

                <div className="sr-bento-body">
                  <h3>Multiple Courier Partners</h3>
                  <p>
                    Access a wide logistics network with 14+ trusted freight
                    and cargo partners.
                  </p>
                </div>
              </div>

              <div className="sr-bento-card sr-bento-card--wide">
                <div className="sr-bento-media">
                  <picture>
                    <source
                      media="(min-width: 768px)"
                      srcSet="https://sr-website-01.shiprocket.in/sr-website/Cargo-appoinment-c4uuTk.webp"
                    />

                    <img
                      decoding="async"
                      src="https://sr-website-01.shiprocket.in/sr-website/appoinment-based-delivery-mweb-Be2ini.webp"
                      alt="Appointment Based Deliveries"
                    />
                  </picture>
                </div>

                <div className="sr-bento-body">
                  <h3>Appointment Based Deliveries</h3>
                  <p>
                    Deliver at fixed time slots to ensure smooth drop-offs
                    and fewer missed attempts
                  </p>
                </div>
              </div>

              <div className="sr-bento-card sr-bento-card--wide">
                <div className="sr-bento-media">
                  <picture>
                    <source
                      media="(min-width: 768px)"
                      srcSet="https://sr-website-01.shiprocket.in/sr-website/Cargo-cod-UvQ5bl.webp"
                    />

                    <img
                      decoding="async"
                      src="https://sr-website-01.shiprocket.in/sr-website/cod-mweb-PXmIWK.png"
                      alt="Cash on Delivery"
                    />
                  </picture>
                </div>

                <div className="sr-bento-body">
                  <h3>Cash on Delivery</h3>
                  <p>
                    Flexible payment options with secure cash collection
                    and Early COD for faster cash flow.
                  </p>
                </div>
              </div>

              <div className="sr-bento-card">
                <div className="sr-bento-media">
                  <img
                    decoding="async"
                    src="https://sr-website-01.shiprocket.in/sr-website/Cargo-real-time-AoDPfk.webp"
                    alt="Real-time tracking"
                  />
                </div>

                <div className="sr-bento-body">
                  <h3>Real-time tracking</h3>
                  <p>
                    Track your shipment from order to delivery — every step,
                    in real time.
                  </p>
                </div>
              </div>

              <div className="sr-bento-card">
                <div className="sr-bento-media">
                  <img
                    decoding="async"
                    src="https://sr-website-01.shiprocket.in/sr-website/Cargo-AI-mP8ntP.webp"
                    alt="AI recommendations"
                  />
                </div>

                <div className="sr-bento-body">
                  <h3>AI recommendations</h3>
                  <p>
                    Our AI picks the best courier, so you don’t have to.
                  </p>
                </div>
              </div>

              <div className="sr-bento-card">
                <div className="sr-bento-media">
                  <img
                    decoding="async"
                    src="https://sr-website-01.shiprocket.in/sr-website/Dedicated-support-pDmbet.webp"
                    alt="Dedicated support"
                  />
                </div>

                <div className="sr-bento-body">
                  <h3>Dedicated support</h3>
                  <p>
                    From onboarding to delivery, our team is always a call
                    or click away.
                  </p>
                </div>
              </div>

            </div>

            <div className="sr-center-cta">
              <a
                href="/pages/login"
                onClick={handleScrollToSignup}
                className="sr-primary-btn"
              >
                Start Shipping Now
              </a>
            </div>
          </div>
        </section>

        {/* WHAT WE OFFER */}
        <section className="sr-section sr-offers-section" id="offers">
          <div className="sr-full-container">
            <div className="sr-section-header">
              <h2 className="sr-heading-lg">What We Offer</h2>

              <p className="sr-body-lg">
                We make your business’s fashion logistics faster, smarter,
                and more efficient.
              </p>
            </div>

            <div className="sr-offers-grid">
              <div className="sr-offer-item">
                <h3>LTL – Less Than Truckload</h3>
                <p>
                  Ship smaller loads efficiently without waiting to fill a truck
                </p>
              </div>

              <div className="sr-offer-item">
                <h3>PTL – Part Truck Load</h3>
                <p>
                  Share truck space while keeping deliveries on schedule
                </p>
              </div>

              <div className="sr-offer-item">
                <h3>FTL – Full Truck Load</h3>
                <p>
                  Best for large, high-volume shipments that need a dedicated truck
                </p>
              </div>

              <div className="sr-offer-item">
                <h3>Air Cargo</h3>
                <p>
                  When time is critical, choose air freight for fast,
                  pan-India delivery
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section
          className="sr-section sr-steps-section"
          id="how-it-works"
        >
          <div className="sr-full-container">
            <div className="sr-section-header">
              <h2 className="sr-heading-lg">How it Works</h2>

              <p className="sr-body-lg">
                Ship your cargo in India with ease and speed in{" "}
                <strong>Just 3 Steps:</strong>
              </p>
            </div>

            <div className="sr-steps-layout">
              <div className="sr-steps-visual">
                {STEPS.map((item, idx) => (
                  <img
                    key={item.number}
                    decoding="async"
                    src={item.img}
                    alt={item.title}
                    className={`sr-step-preview-img ${
                      activeStep === idx ? "is-active" : ""
                    }`}
                  />
                ))}
              </div>

              <div className="sr-steps-list">
                {STEPS.map((item, idx) => {
                  const isActive = activeStep === idx;

                  return (
                    <div
                      key={item.number}
                      className={`sr-step-card ${
                        isActive ? "is-active" : ""
                      }`}
                      onClick={() => setActiveStep(idx)}
                    >
                      <div className="sr-step-card-header">
                        <span className="sr-step-num">
                          {item.number}
                        </span>

                        <h3>{item.title}</h3>

                        <img
                          decoding="async"
                          src="https://cargo.shiprocket.in/wp-content/uploads/2023/11/blackArrow.svg"
                          alt="arrow"
                          className="sr-step-arrow"
                        />
                      </div>

                      <p>{item.desc}</p>

                      <div className="sr-step-bar">
                        <span
                          style={{
                            width: isActive ? "100%" : "0%",
                            transition:
                              isActive && !isMobileView
                                ? "width 2.8s linear"
                                : "none",
                          }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="sr-center-cta">
              <a
                href="/pages/login"
                onClick={handleScrollToSignup}
                className="sr-primary-btn"
              >
                Start Shipping Now
              </a>
            </div>
          </div>
        </section>

        {/* TESTIMONIALS */}
        <section className="sr-section sr-testimonials-section">
          <div className="sr-full-container">
            <div className="sr-testimonials-top">
              <h2 className="sr-heading-lg">
                Voices of Our Sellers
              </h2>

              <div className="sr-slider-controls">
                <a
                  href="#prev"
                  onClick={handlePrevTestimonial}
                  className={`sr-arrow-btn ${
                    testimonialIndex === 0 ? "is-disabled" : ""
                  }`}
                  aria-disabled={testimonialIndex === 0}
                >
                  ←
                </a>

                <a
                  href="#next"
                  onClick={handleNextTestimonial}
                  className={`sr-arrow-btn ${
                    testimonialIndex >= maxTestimonialIndex
                      ? "is-disabled"
                      : ""
                  }`}
                  aria-disabled={
                    testimonialIndex >= maxTestimonialIndex
                  }
                >
                  →
                </a>
              </div>
            </div>

            <div className="sr-carousel-viewport">
              <div
                className="sr-carousel-track"
                style={{
                  transform: `translateX(-${
                    testimonialIndex * (100 / visibleCards)
                  }%)`,
                }}
              >
                {TESTIMONIALS.map((item) => (
                  <div
                    className="sr-carousel-slide"
                    key={item.name}
                  >
                    <div className="sr-testimonial-card">
                      <img
                        decoding="async"
                        src="https://sr-website-01.shiprocket.in/sr-website/quotes-Zj6uUW.webp"
                        alt="quote"
                        className="sr-quote-icon"
                      />

                      <p className="sr-testimonial-copy">
                        {item.text}
                      </p>

                      <div className="sr-testimonial-author">
                        <img
                          decoding="async"
                          src={item.logo}
                          alt={item.company}
                          className="sr-author-logo"
                        />

                        <div>
                          <h4>{item.name}</h4>
                          <span>{item.company}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* BLOGS */}
        <section
          className="sr-section sr-blogs-section"
          id="blogs"
        >
          <div className="sr-full-container">
            <h2 className="sr-heading-lg sr-text-center">
              Learn more with our{" "}
              <span className="sr-gradient-text">blogs</span>
            </h2>

            <div className="sr-blogs-grid">
              {BLOGS.map((blog) => (
                <article
                  className="sr-blog-card"
                  key={blog.title}
                >
                  <a
                    href={blog.url}
                    className="sr-blog-thumb-link"
                  >
                    <img
                      decoding="async"
                      src={blog.img}
                      alt={blog.title}
                      className="sr-blog-thumb"
                    />
                  </a>

                  <div className="sr-blog-body">
                    <ul className="sr-blog-tags">
                      {blog.categories.map((cat) => (
                        <li key={cat.name}>
                          <a href={cat.url}>{cat.name}</a>
                        </li>
                      ))}
                    </ul>

                    <a href={blog.url}>
                      <h3>{blog.title}</h3>
                    </a>

                    <a
                      href={blog.url}
                      className="sr-know-more"
                    >
                      Know more ↗
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* BOTTOM CTA */}
        <section className="sr-section sr-bottom-cta-section">
          <div className="sr-full-container">
            <div className="sr-cta-banner">
              <h2>Shipping That Matches Your Ambition!</h2>

              <a
                href="/pages/login"
                onClick={handleScrollToSignup}
                className="sr-white-cta-btn"
              >
                Sign Up Now
              </a>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="sr-section sr-faq-section">
          <div className="sr-full-container">
            <h2 className="sr-heading-lg">
              Frequently asked questions
            </h2>

            <div className="sr-faq-list">
              {FAQS.map((faq) => (
                <div
                  className="sr-faq-item"
                  key={faq.question}
                >
                  <h3>{faq.question}</h3>
                  <p>{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

      </main>

      {/* FULL-WIDTH DARK FOOTER */}
      <footer className="sr-main-footer">
        <div className="sr-full-container">
          <div className="sr-footer-grid">

            <div className="sr-footer-brand-col">
              <a
                href="/products/cargo"
                className="sr-footer-logo"
              >
                <img
                  decoding="async"
                  src="https://cargo.shiprocket.in/wp-content/uploads/2025/01/Shiprocket-Logo-White.svg"
                  alt="Shiprocket"
                />
              </a>

              <ul className="sr-footer-socials">
                <li>
                  <a
                    href="https://www.facebook.com/shiprocket"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Facebook"
                  >
                    <img
                      decoding="async"
                      src="https://cargo.shiprocket.in/wp-content/uploads/2023/11/icon1.svg"
                      alt="Facebook"
                    />
                  </a>
                </li>

                <li>
                  <a
                    href="https://twitter.com/shiprocketindia"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="X"
                  >
                    <img
                      decoding="async"
                      src="https://cargo.shiprocket.in/wp-content/uploads/2023/11/twitter-x-logo-black-round-20851.svg"
                      alt="X"
                    />
                  </a>
                </li>

                <li>
                  <a
                    href="https://www.instagram.com/shiprocket.in"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Instagram"
                  >
                    <img
                      decoding="async"
                      src="https://cargo.shiprocket.in/wp-content/uploads/2023/11/icon3.svg"
                      alt="Instagram"
                    />
                  </a>
                </li>

                <li>
                  <a
                    href="https://www.youtube.com/c/Shiprocketdotin"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="YouTube"
                  >
                    <img
                      decoding="async"
                      src="https://cargo.shiprocket.in/wp-content/uploads/2023/11/icon4.svg"
                      alt="YouTube"
                    />
                  </a>
                </li>

                <li>
                  <a
                    href="https://in.linkedin.com/company/shiprocket"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="LinkedIn"
                  >
                    <img
                      decoding="async"
                      src="https://cargo.shiprocket.in/wp-content/uploads/2023/11/icon5.svg"
                      alt="LinkedIn"
                    />
                  </a>
                </li>
              </ul>

              <div className="sr-footer-reach">
                <h3>reach us at</h3>

                <p>
                  <a href="mailto:cargo@gmail.com">
                    cargo@gmail.com
                  </a>
                </p>

                <p>
                  <a href="mailto:cargosales@shiprocket.com">
                    cargosales@shiprocket.com
                  </a>
                </p>

                <p className="sr-footer-address">
                  <strong>Shiprocket</strong> 416, Udyog Vihar III,
                  Sector 20, Gurugram, Haryana 122008
                </p>
              </div>

              <div className="sr-footer-apps">
                <h3>Download App</h3>

                <div className="sr-app-badges">
                  <a
                    href="https://play.google.com/store/apps/details?id=com.shiprocket.shiprocket"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <img
                      decoding="async"
                      src="https://cargo.shiprocket.in/wp-content/uploads/2023/11/play-store.webp"
                      alt="Google Play"
                    />
                  </a>

                  <a
                    href="https://apps.apple.com/in/app/shiprocket/id1444055257?ls=1&mt=8"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <img
                      decoding="async"
                      src="https://cargo.shiprocket.in/wp-content/uploads/2023/11/app-store.webp"
                      alt="App Store"
                    />
                  </a>
                </div>
              </div>
            </div>

            <div className="sr-footer-col">
              <h3>Products</h3>

              <ul>
                {PRODUCT_LINKS.map((link) => (
                  <li key={link.label}>
                    <a href={link.href}>{link.label}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="sr-footer-col">
              <h3>Features</h3>

              <ul>
                {FEATURE_LINKS.map((link) => (
                  <li key={link.label}>
                    <a href={link.href}>{link.label}</a>
                  </li>
                ))}
              </ul>

              <h3 className="sr-footer-subhead">Partner</h3>

              <ul>
                {PARTNER_LINKS.map((link) => (
                  <li key={link.label}>
                    <a href={link.href}>{link.label}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="sr-footer-col">
              <h3>Resources</h3>

              <ul>
                {RESOURCE_LINKS.map((link) => (
                  <li key={link.label}>
                    <a href={link.href}>{link.label}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="sr-footer-col">
              <h3>Company</h3>

              <ul>
                {COMPANY_LINKS.map((link) => (
                  <li key={link.label}>
                    <a href={link.href}>{link.label}</a>
                  </li>
                ))}
              </ul>

              <h3 className="sr-footer-subhead">Support</h3>

              <ul>
                <li>
                  <a
                    href="https://support.shiprocket.in/support/home"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Help Center
                  </a>
                </li>
              </ul>
            </div>

          </div>

          <div className="sr-footer-bottom">
            <p>© 2026 Shiprocket. All rights reserved.</p>

            <div className="sr-footer-legal">
              <a href="https://www.shiprocket.in/privacy-policy/">
                Privacy Policy
              </a>

              <a href="https://www.shiprocket.in/policy-compliance/">
                Compliance
              </a>

              <a href="https://www.shiprocket.in/refund-cancellation-policy/">
                Refund &amp; Cancellation Policy
              </a>
            </div>
          </div>

        </div>
      </footer>

    </div>
  );
}
