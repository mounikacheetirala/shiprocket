import SiteFooter from "../../components/Layout/SiteFooter";
import SiteHeader from "../../components/Layout/SiteHeader";
import React, { useEffect, useState } from "react";
import "./GettingStarted.css";

interface SrxSubItem {
  label: string;
  href: string;
  isCurrent?: boolean;
  children?: { label: string; href: string }[];
}

interface OnboardingStepBlock {
  id: string;
  stepTag: string;
  badgeIcon: string;
  title: string;
  descriptionParts: { text: string; linkHref?: string; linkLabel?: string; bold?: string }[];
  imageSrc: string;
  imageAlt: string;
  imageWidth: number;
}

interface OnboardingFaqItem {
  id: string;
  question: string;
  answerPrefix: string;
  answerLinkLabel?: string;
  answerLinkHref?: string;
  answerSuffix?: string;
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
      },
      {
        label: "Getting Started",
        href: "/shiprocketx/getting-started",
        isCurrent: true,
      } as SrxSubItem,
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

const ONBOARDING_STEPS: OnboardingStepBlock[] = [
  {
    id: "step-1",
    stepTag: "Step 1",
    badgeIcon:
      "https://sr-website.shiprocket.in/wp-content/uploads/2023/04/Step1IconSrxSteps.png",
    title: "Sign Up On The Platform",
    descriptionParts: [
      {
        text: "You can find a Login option at the top right corner of the ",
      },
      {
        text: "",
        linkHref: "/",
        linkLabel: "www.shiprocket.in/",
      },
      {
        text: " platform. Select the Sign Up option in the form that appears. Clicking on the Sign Up button will redirect you to the Sign Up Form in a new tab as outlined below.",
      },
    ],
    imageSrc:
      "https://sr-website.shiprocket.in/wp-content/uploads/2023/04/getStarted-steps-img-6.png",
    imageAlt: "Sign up on Shiprocket platform",
    imageWidth: 735,
  },
  {
    id: "step-2",
    stepTag: "Step 2",
    badgeIcon:
      "https://sr-website.shiprocket.in/wp-content/uploads/2023/04/Step2IconSrxSteps.png",
    title: "Generate OTP",
    descriptionParts: [
      {
        text: "Once you’re signed in, Shiprocket requests for your Mobile Number registered with your business. Generate an ",
      },
      {
        text: "",
        bold: "OTP",
      },
      {
        text: " for phone number verification.",
      },
    ],
    imageSrc:
      "https://sr-website.shiprocket.in/wp-content/uploads/2023/04/getStarted-steps-img-5.png",
    imageAlt: "Generate OTP for mobile verification",
    imageWidth: 730,
  },
  {
    id: "step-3a",
    stepTag: "Step 3",
    badgeIcon:
      "https://sr-website.shiprocket.in/wp-content/uploads/2023/04/srx-steps-icon-6.svg",
    title: "Complete The Onboarding Form",
    descriptionParts: [
      {
        text: "a) Fill in the details of your business in the 6-step onboarding form, such as what is it all about, how many orders do you ship a month, and more.",
      },
    ],
    imageSrc:
      "https://sr-website.shiprocket.in/wp-content/uploads/2023/04/getStarted-steps-img-3.png",
    imageAlt: "Onboarding form business details",
    imageWidth: 730,
  },
  {
    id: "step-3b",
    stepTag: "Step 3 (cont.)",
    badgeIcon:
      "https://sr-website.shiprocket.in/wp-content/uploads/2023/04/srx-steps-icon-6.svg",
    title: "Business Name, Brand & Pickup Address",
    descriptionParts: [
      {
        text: "b) Fill in your business name and brand name along with the logo of your company. Next, add the address of your company you would wish to label your packages and invoices with when you start shipping.",
      },
    ],
    imageSrc:
      "https://sr-website.shiprocket.in/wp-content/uploads/2023/04/getStarted-steps-img-2.png",
    imageAlt: "Business name, brand logo and address details",
    imageWidth: 730,
  },
  {
    id: "step-4a",
    stepTag: "Step 4",
    badgeIcon:
      "https://sr-website.shiprocket.in/wp-content/uploads/2023/04/srx-steps-icon-3-new.svg",
    title: "Complete And Verify KYC Process",
    descriptionParts: [
      {
        text: "a) You can now proceed to verifying your KYC details on the platform.",
      },
    ],
    imageSrc:
      "https://sr-website.shiprocket.in/wp-content/uploads/2023/04/Step3-1-img.png",
    imageAlt: "Start KYC verification",
    imageWidth: 730,
  },
  {
    id: "step-4b",
    stepTag: "Step 4 (cont.)",
    badgeIcon:
      "https://sr-website.shiprocket.in/wp-content/uploads/2023/04/srx-steps-icon-3-new.svg",
    title: "Photo Identification Selfie",
    descriptionParts: [
      {
        text: "b) To start with, upload your selfie in JPG,PNG mode for photo identification. Please note that this is compulsory for both Individual as well as Company entities of businesses.",
      },
    ],
    imageSrc:
      "https://sr-website.shiprocket.in/wp-content/uploads/2023/04/getStarted-steps-img-4.png",
    imageAlt: "Upload selfie for photo identification",
    imageWidth: 730,
  },
  {
    id: "step-4c",
    stepTag: "Step 4 (cont.)",
    badgeIcon:
      "https://sr-website.shiprocket.in/wp-content/uploads/2023/04/srx-steps-icon-3-new.svg",
    title: "Express or Manual KYC Verification",
    descriptionParts: [
      {
        text: "c) Complete the KYC process in either Express or Manual mode. For express mode, you would need to upload GSTIN details that are linked to your registered mobile number. If you’re manually uploading – PAN Card verification happens only if you have to upload your original PAN card photo in JPG, PNG mode.",
      },
    ],
    imageSrc:
      "https://sr-website.shiprocket.in/wp-content/uploads/2023/04/getStarted-steps-img-7.png",
    imageAlt: "Express or Manual KYC verification",
    imageWidth: 730,
  },
  {
    id: "step-4d",
    stepTag: "Step 4 (cont.)",
    badgeIcon:
      "https://sr-website.shiprocket.in/wp-content/uploads/2023/04/srx-steps-icon-3-new.svg",
    title: "Primary KYC Verified",
    descriptionParts: [
      {
        text: "d) Your primary KYC details are now verified!",
      },
    ],
    imageSrc:
      "https://sr-website.shiprocket.in/wp-content/uploads/2023/04/getStarted-steps-img-8.png",
    imageAlt: "Primary KYC verified confirmation",
    imageWidth: 730,
  },
  {
    id: "step-4e",
    stepTag: "Step 4 (cont.)",
    badgeIcon:
      "https://sr-website.shiprocket.in/wp-content/uploads/2023/04/srx-steps-icon-3-new.svg",
    title: "Proceed To KYC International",
    descriptionParts: [
      {
        text: "e) Once you’re done uploading your primary KYC documents, you can now proceed to verifying KYC International. Please note that completing KYC international is mandatory if your business is into cross-border order deliveries.",
      },
    ],
    imageSrc:
      "https://sr-website.shiprocket.in/wp-content/uploads/2023/04/getStarted-steps-img-9.png",
    imageAlt: "KYC International step",
    imageWidth: 730,
  },
  {
    id: "step-4f",
    stepTag: "Step 4 (cont.)",
    badgeIcon:
      "https://sr-website.shiprocket.in/wp-content/uploads/2023/04/srx-steps-icon-3-new.svg",
    title: "Upload Self-Attested IEC & AD Code",
    descriptionParts: [
      {
        text: "f) Upload the requisite documents – IEC (Import Export Code) and AD (Authorised Dealer) Code alongside your organisation type here. It is mandatory to upload the two documents to proceed with international shipping. Please note that the IEC and AD Code Documents must be in self-attested format.",
      },
    ],
    imageSrc:
      "https://sr-website.shiprocket.in/wp-content/uploads/2023/04/getStarted-steps-img-10.png",
    imageAlt: "Upload IEC and AD Code documents",
    imageWidth: 730,
  },
];

const GETTING_STARTED_FAQS: OnboardingFaqItem[] = [
  {
    id: "faq-question-1663747749933",
    question: "Is Sign Up Free At Shiprocket X?",
    answerPrefix:
      "Yes. You can sign up at Shiprocket X for free. All you have to do to start shipping is recharge your wallet in multiples of 500, and you’re ready to go.",
  },
  {
    id: "faq-question-1663747758395",
    question: "Can I ship internationally without an IEC?",
    answerPrefix:
      "No, since IEC is mandatory for all international shipments or to start a business that deals with imports and exports in the Indian territory.",
  },
  {
    id: "faq-question-1663747772899",
    question: "What is the estimated delivery time for international orders?",
    answerPrefix:
      "International orders get delivered via Shiprocket X within 6-8 days of order pickup when shipped via SRX Express and within 10-12 days when shipped via SRX Premium.",
  },
  {
    id: "faq-question-1663747786980",
    question:
      "What are the customs duties and tariffs involved while shipping internationally?",
    answerPrefix:
      "Companies that are in the export-import business need to abide by these regulations and pay customs duty as required. You can learn more about customs duties and tariffs ",
    answerLinkLabel: "here",
    answerLinkHref: "https://www.shiprocket.in/blog/customs-duty-meaning-types-india/",
    answerSuffix: ".",
  },
];

const ShiprocketXGetStartedPage: React.FC = () => {
  const [openSubMenu, setOpenSubMenu] = useState<string | null>(null);
  const [openFaqId, setOpenFaqId] = useState<string>(
    GETTING_STARTED_FAQS[0]?.id || ""
  );

  useEffect(() => {
    document.title = "How To Get Started With Shiprocket X";
  }, []);

  const scrollToGuideSteps = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const el = document.getElementById("srxStepsSection");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div id="page" className="srx-gs-page submenuEnable">
      {/* Sticky Main Header */}
      <SiteHeader />

      {/* ShiprocketX Sub-Navigation Bar */}
      <div className="srx-gs-subbar">
        <div className="sra-inner srx-gs-subbar__inner">
          <a href="/products/shiprocketx" className="srx-gs-subbar__brand">
            <img
              src="https://sr-website.shiprocket.in/wp-content/uploads/2024/05/SRX-1.svg"
              alt="SRX"
              width={1713}
              height={401}
            />
          </a>

          <nav
            className="srx-gs-subbar__nav"
            aria-label="ShiprocketX Guide Navigation"
          >
            {SRX_SUB_ITEMS.map((item) =>
              item.children ? (
                <div
                  key={item.label}
                  className={`srx-gs-subbar__dropdown ${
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
                    <div className="srx-gs-subbar__menu">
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

      <main className="srx-gs-main">
        {/* 1. Hero Banner */}
        <section className="srx-gs-hero">
          <div className="sra-inner srx-gs-hero__grid">
            <div className="srx-gs-hero__copy">
              <h1>
                Ready To Start Shipping <span> With Us? </span>
              </h1>
              <p>
                Now enjoy hassle-free export of top products to leading eCommerce
                markets
                <br /> across the globe in five easy steps.
              </p>
              <h5>
                The Ultimate Guide For A Seamless Onboarding Experience
              </h5>
              <a
                href="#srxStepsSection"
                className="srx-gs-purple-btn"
                onClick={scrollToGuideSteps}
              >
                Start Onboarding Guide
              </a>
            </div>
            <div className="srx-gs-hero__media">
              <img
                src="https://sr-website.shiprocket.in/wp-content/uploads/2023/07/img.webp"
                alt="Global shipping onboarding"
                width={1006}
                height={982}
              />
            </div>
          </div>
        </section>

        {/* 2. Step-by-Step Onboarding Walkthrough */}
        <section id="srxStepsSection" className="srx-gs-steps">
          <div className="sra-inner">
            <div className="srx-gs-steps__list">
              {ONBOARDING_STEPS.map((st) => (
                <article key={st.id} id={st.id} className="srx-gs-step-row">
                  <div className="srx-gs-step-row__copy">
                    <div className="srx-gs-step-badge">
                      <img src={st.badgeIcon} alt="" />
                      <span>{st.stepTag}</span>
                    </div>
                    <h3>{st.title}</h3>
                    <p>
                      {st.descriptionParts.map((part, i) => {
                        if (part.linkHref && part.linkLabel) {
                          return (
                            <a
                              key={i}
                              href={part.linkHref}
                              className="srx-gs-inline-link"
                            >
                              {part.linkLabel}
                            </a>
                          );
                        }
                        if (part.bold) {
                          return <strong key={i}>{part.bold}</strong>;
                        }
                        return <React.Fragment key={i}>{part.text}</React.Fragment>;
                      })}
                    </p>
                  </div>
                  <div className="srx-gs-step-row__media">
                    <img
                      src={st.imageSrc}
                      alt={st.imageAlt}
                      style={{ maxWidth: `${st.imageWidth}px` }}
                      className="srx-gs-step-img"
                    />
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Frequently Asked Questions */}
        <section className="srx-gs-faqs">
          <div className="sra-inner">
            <h2>Frequently asked questions</h2>
            <div className="srx-gs-faq-list">
              {GETTING_STARTED_FAQS.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div
                    key={faq.id}
                    id={faq.id}
                    className={`srx-gs-faq-item ${isOpen ? "is-open" : ""}`}
                  >
                    <button
                      type="button"
                      className="srx-gs-faq-trigger"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqId(isOpen ? "" : faq.id)}
                    >
                      <span>{faq.question}</span>
                      <span>{isOpen ? "−" : "+"}</span>
                    </button>
                    {isOpen && (
                      <p className="srx-gs-faq-answer">
                        {faq.answerPrefix}
                        {faq.answerLinkHref && faq.answerLinkLabel && (
                          <a
                            href={faq.answerLinkHref}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            {faq.answerLinkLabel}
                          </a>
                        )}
                        {faq.answerSuffix}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 4. CTA Banner */}
        <section className="srx-gs-cta">
          <div className="sra-inner">
            <div className="srx-gs-cta__box">
              <h2>
                You’re All Set To Start <br />
                Global Shipping!
              </h2>
              <a
                href="/products/shiprocketx"
                target="_blank"
                rel="noopener noreferrer"
                className="srx-gs-grad-btn"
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

export default ShiprocketXGetStartedPage;
