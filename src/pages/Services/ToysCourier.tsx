import SiteFooter from "../../components/Layout/SiteFooter";
import SiteHeader from "../../components/Layout/SiteHeader";
import React, { useState } from "react";
import "./ToysCourier.css";

interface ToyBenefitCard {
  title: string;
  description: string;
  icon: string;
}

interface HowShiprocketTab {
  title: string;
  description: string;
  image: string;
}

interface CoreStrengthItem {
  boldStat: string;
  restText: string;
  image: string;
}

interface ToyBlogItem {
  title: string;
  categories: { name: string; href: string }[];
  readTime: string;
  date: string;
  author: string;
  role: string;
  avatar: string;
  image: string;
  url: string;
  authorUrl: string;
}

interface SellerStoryItem {
  brandLogo: string;
  logoMaxWidth?: number;
  quote: string;
  author: string;
  company: string;
  thumbImage: string;
  videoUrl: string;
}

interface ToyFaqItem {
  id: string;
  question: string;
  answer: string;
}

const BRAND_LOGOS = [
  "https://sr-website.shiprocket.in/wp-content/uploads/2025/02/image-1.png",
  "https://sr-website.shiprocket.in/wp-content/uploads/2025/02/image-134.png",
  "https://sr-website.shiprocket.in/wp-content/uploads/2025/02/image-3.png",
  "https://sr-website.shiprocket.in/wp-content/uploads/2025/02/image-4.png",
  "https://sr-website.shiprocket.in/wp-content/uploads/2025/02/image-5.png",
  "https://sr-website.shiprocket.in/wp-content/uploads/2025/02/image.png",
  "https://sr-website.shiprocket.in/wp-content/uploads/2025/02/image-135.png",
  "https://sr-website.shiprocket.in/wp-content/uploads/2025/02/image-136.png",
  "https://sr-website.shiprocket.in/wp-content/uploads/2025/02/image-137.png",
  "https://sr-website.shiprocket.in/wp-content/uploads/2025/02/Mask-group.png",
];

const TOY_BENEFITS: ToyBenefitCard[] = [
  {
    title: "Safe Handling",
    description:
      "Shiprocket ensures thoughtful packaging to avoid damage, handling every package with care.",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2025/06/careful-handling.svg",
  },
  {
    title: "Broad Reach",
    description:
      "Our extensive courier network enables us to deliver toys across India, including remote areas.",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2025/06/bulk-order.svg",
  },
  {
    title: "Live Courier Tracking",
    description:
      "Get complete visibility for you and your customers with our advanced tracking system.",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2025/06/advanced-order.svg",
  },
  {
    title: "Budget-Friendly Rates",
    description:
      "Save on your shipping costs with our competitive pricing for toy delivery services.",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2025/06/lower-shipping-cost.svg",
  },
];

const HEADLINE_LOGOS = [
  "https://sr-website.shiprocket.in/wp-content/uploads/2024/11/news-logo-1.png",
  "https://sr-website.shiprocket.in/wp-content/uploads/2024/11/news-logo-2.png",
  "https://sr-website.shiprocket.in/wp-content/uploads/2024/11/news-logo-3.png",
  "https://sr-website.shiprocket.in/wp-content/uploads/2024/11/news-logo-4.png",
  "https://sr-website.shiprocket.in/wp-content/uploads/2024/11/news-logo-6.png",
  "https://sr-website.shiprocket.in/wp-content/uploads/2024/11/news-logo-7.png",
  "https://sr-website.shiprocket.in/wp-content/uploads/2024/11/news-logo-8.png",
  "https://sr-website.shiprocket.in/wp-content/uploads/2024/11/news-logo-9.png",
  "https://sr-website.shiprocket.in/wp-content/uploads/2024/11/news-logo-10.png",
  "https://sr-website.shiprocket.in/wp-content/uploads/2024/11/news-logo-11.png",
];

const HOW_SHIPROCKET_TABS: HowShiprocketTab[] = [
  {
    title: "Multiple Courier Partners",
    description:
      "Access a wide range of carriers to choose the best option for your toy shipments.",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2025/06/multiple-courier-partner.webp",
  },
  {
    title: "Faster Deliveries",
    description:
      "Expedite your deliveries with our efficient network, ensuring customer satisfaction.",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2025/06/faster-delivery.webp",
  },
  {
    title: "COD Service",
    description:
      "Offer cash-on-delivery options to enhance your customers’ trust and boost sales.",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2025/06/cod-services.webp",
  },
];

const CORE_STRENGTHS: CoreStrengthItem[] = [
  {
    boldStat: "1.5 Lakh",
    restText: "Businesses/ Sellers Annually",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2024/11/values-diff-1.png",
  },
  {
    boldStat: "19,000+",
    restText: "Unique Pin codes Nationwide",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2024/11/Group-268305-1.png",
  },
  {
    boldStat: "220+",
    restText: "Countries and Territories Globally",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2024/11/220-CountiresGlobe.png",
  },
  {
    boldStat: "25+",
    restText: "Courier Partners",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2024/11/courierImg.webp",
  },
  {
    boldStat: "220+",
    restText: "Digital Channel Integrations",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2024/11/Integration-1.png",
  },
  {
    boldStat: "10 Lakh+",
    restText: "Transactions Enabled Daily",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2024/11/values-diff-3.png",
  },
];

const TOY_BLOGS: ToyBlogItem[] = [
  {
    title:
      "Shiprocket CEO Saahil Goel: Advice on How to Find Your Next Product Idea",
    categories: [
      { name: "Business", href: "https://www.shiprocket.in/blog/category/business/" },
      { name: "eCommerce", href: "https://www.shiprocket.in/blog/category/ecommerce/" },
    ],
    readTime: "8 min read",
    date: "October 28, 2026",
    author: "Sahil Bajaj",
    role: "Senior Specialist @ Shiprocket",
    avatar:
      "https://sr-website.shiprocket.in/wp-content/uploads/2023/09/saahil-150x150.png",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2026/10/How-to-Find-Your-Next-Product-Idea-768x402.webp",
    url: "https://www.shiprocket.in/blog/how-to-find-your-next-product-idea/",
    authorUrl: "https://www.shiprocket.in/blog/author/sahil-bajaj/",
  },
  {
    title: "Market Entry Strategy: 10 Proven Steps & Examples to Succeed",
    categories: [
      { name: "Business", href: "https://www.shiprocket.in/blog/category/business/" },
      { name: "eCommerce", href: "https://www.shiprocket.in/blog/category/ecommerce/" },
    ],
    readTime: "9 min read",
    date: "October 26, 2026",
    author: "Sahil Bajaj",
    role: "Senior Specialist @ Shiprocket",
    avatar:
      "https://sr-website.shiprocket.in/wp-content/uploads/2023/09/saahil-150x150.png",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2026/10/Market-Entry-Strategy-768x402.webp",
    url: "https://www.shiprocket.in/blog/market-entry-strategy/",
    authorUrl: "https://www.shiprocket.in/blog/author/sahil-bajaj/",
  },
  {
    title: "21 New Year Marketing Campaign Ideas to Drive Sales",
    categories: [
      { name: "Business", href: "https://www.shiprocket.in/blog/category/business/" },
      { name: "eCommerce", href: "https://www.shiprocket.in/blog/category/ecommerce/" },
    ],
    readTime: "8 min read",
    date: "October 15, 2026",
    author: "Sahil Bajaj",
    role: "Senior Specialist @ Shiprocket",
    avatar:
      "https://sr-website.shiprocket.in/wp-content/uploads/2023/09/saahil-150x150.png",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2026/10/New-Year-marketing-campaigns-768x402.webp",
    url: "https://www.shiprocket.in/blog/new-year-marketing-campaigns/",
    authorUrl: "https://www.shiprocket.in/blog/author/sahil-bajaj/",
  },
];

const SELLER_STORIES: SellerStoryItem[] = [
  {
    brandLogo:
      "https://sr-website.shiprocket.in/wp-content/uploads/2024/11/Blur-black.png",
    logoMaxWidth: 70,
    quote:
      "I started my makeup business out of pure passion, and Shiprocket has really helped me grow it. As someone just starting out, I needed a shipping partner I could trust—and Shiprocket made things super easy. Their quick and smooth deliveries meant my customers got their orders on time, and that’s helped me keep them happy and coming back for more.",
    author: "Riya Pant – Founder",
    company: "Blur India",
    thumbImage:
      "https://sr-website.shiprocket.in/wp-content/uploads/2024/11/QnXqPhsA12g-HD-1.webp",
    videoUrl: "https://www.youtube.com/watch?v=QnXqPhsA12g",
  },
  {
    brandLogo:
      "https://d2lewffsa8rdxy.cloudfront.net/wp-content/uploads/2023/07/logo-3.webp",
    quote:
      "Being from a tier-2 city like Kanpur, it was really tough for us to deliver orders on time across India. But with Shiprocket’s help, we were able to store our products in multiple warehouses across the country. This made our delivery much faster and smoother.",
    author: "Santosh Kakkirala – Manager, Operations",
    company: "Phool",
    thumbImage:
      "https://sr-website.shiprocket.in/wp-content/uploads/2025/01/mYKY_CJglE8-HD-1.webp",
    videoUrl: "https://www.youtube.com/watch?v=mYKY_CJglE8",
  },
  {
    brandLogo:
      "https://sr-website.shiprocket.in/wp-content/uploads/2024/11/The-Platnum-Black.png",
    quote:
      "I’ve been using ShiprocketX to ship my orders to the USA and UK, and it’s been a smooth experience. The platform is super easy to use—I can create shipping labels, track packages and handle orders without any hassle. Plus, it connects well with major eCommerce platforms, which really saves me time.",
    author: "Abhay – Founder",
    company: "The Platnum",
    thumbImage:
      "https://sr-website.shiprocket.in/wp-content/uploads/2024/11/I1oS3LIxSk0-HD-1.webp",
    videoUrl: "https://www.youtube.com/watch?v=I1oS3LIxSk0",
  },
  {
    brandLogo:
      "https://sr-website.shiprocket.in/wp-content/uploads/2024/11/Adivasi-Hair-Oil-Black.png",
    quote:
      "We used to sell this oil by travelling from village to village—setting up stalls in the lanes, in front of temples, and during local fairs and festivals. Some people told us about Shiprocket. They explained that Shiprocket is a platform that helps you manage orders from home. “Just make the oil,” they said, “we’ll help you with shipping, and your payments will go directly to your account.” At first, I couldn’t understand how all of this would work. My friend Vivek taught me how to manage everything through Shiprocket. Since we started using it, we’ve never faced a loss—not even from COD orders or returns.",
    author: "Prithvi Raj",
    company: "Adivasi Community",
    thumbImage:
      "https://sr-website.shiprocket.in/wp-content/uploads/2024/11/c5kjeRX2iSs-HD-1.webp",
    videoUrl: "https://www.youtube.com/watch?v=c5kjeRX2iSs",
  },
  {
    brandLogo:
      "https://sr-website.shiprocket.in/wp-content/uploads/2024/11/Adilqadari-Balc.png",
    quote:
      "After COVID, everything changed—and Shiprocket made growth easier. I could store products in their fulfilment centres and manage everything remotely. Before Shiprocket, courier rates were confusing and many areas weren’t even serviceable. But Shiprocket simplified it all—clear pricing with GST, 15–20 courier partners in one dashboard, and smooth tech that just works.",
    author: "Adil Qadri – Founder",
    company: "Adil Qadri Perfumes",
    thumbImage:
      "https://sr-website.shiprocket.in/wp-content/uploads/2024/11/qTtsewec5R0-HD-1.webp",
    videoUrl: "https://www.youtube.com/watch?v=qTtsewec5R0",
  },
];

const TOY_FAQS: ToyFaqItem[] = [
  {
    id: "faq-question-1698815978758",
    question: "Who can use your toy courier services?",
    answer:
      "Everyone from entrepreneurs managing a small online toy store to a large-scale operation can leverage Shiprocket’s courier service for their toy business. Our service is designed to simplify your logistics and caters to companies of all sizes.",
  },
  {
    id: "faq-question-1698816001674",
    question: "How do you start the toy shipping process with Shiprocket?",
    answer:
      "Getting started with us is easy! Sign up on our platform, upload your shipment details, pick your preferred courier partner, and schedule a pick-up.",
  },
  {
    id: "faq-question-1698816073251",
    question:
      "Does Shiprocket have a pick-up scheduling option for toy deliveries?",
    answer:
      "Shiprocket offers flexible pick-up options for your toy shipments. Our team will collect the toys from your location and ensure timely delivery.",
  },
  {
    id: "faq-question-1698816106382",
    question:
      "When can I contact customer support for toy courier services?",
    answer:
      "Shiprocket provides 24/7 customer support to assist you with any queries or concerns regarding your toy shipments.",
  },
  {
    id: "faq-question-1698816106332",
    question:
      "Are Shiprocket toy courier services suitable for my online toy business?",
    answer:
      "Shiprocket is ideal for online toy businesses. Our platform integrates with multiple eCommerce platforms and marketplaces, making it easier for you to manage your orders and shipments.",
  },
];

const ToysCourier: React.FC = () => {
  const [pickupPincode, setPickupPincode] = useState<string>("110001");
  const [deliveryPincode, setDeliveryPincode] = useState<string>("122001");
  const [weightKg, setWeightKg] = useState<string>("2");
  const [dimLength, setDimLength] = useState<string>("");
  const [dimWidth, setDimWidth] = useState<string>("");
  const [dimHeight, setDimHeight] = useState<string>("");
  const [paymentMode, setPaymentMode] = useState<"0" | "1">("0");
  const [shipmentValue, setShipmentValue] = useState<string>("2000");
  const [rateEstimate, setRateEstimate] = useState<{
    chargeableKg: number;
    surfaceRate: number;
    airRate: number;
  } | null>(null);
  const [activeBusinessTab, setActiveBusinessTab] = useState<number>(0);
  const [selectedStoryIdx, setSelectedStoryIdx] = useState<number>(0);

  const handleCalculateRate = () => {
    const actualWeight = Math.max(0.5, parseFloat(weightKg) || 1);
    const l = parseFloat(dimLength) || 0;
    const w = parseFloat(dimWidth) || 0;
    const h = parseFloat(dimHeight) || 0;
    const volumetricWeight =
      l > 0 && w > 0 && h > 0 ? (l * w * h) / 5000 : 0;
    const chargeableKg = Math.max(actualWeight, volumetricWeight);
    const codSurcharge = paymentMode === "1" ? 35 : 0;
    const surfaceRate = Math.round(95 + chargeableKg * 28 + codSurcharge);
    const airRate = Math.round(145 + chargeableKg * 46 + codSurcharge);
    setRateEstimate({
      chargeableKg: Number(chargeableKg.toFixed(2)),
      surfaceRate,
      airRate,
    });
  };

  const handleResetRate = () => {
    setPickupPincode("");
    setDeliveryPincode("");
    setWeightKg("");
    setDimLength("");
    setDimWidth("");
    setDimHeight("");
    setPaymentMode("0");
    setShipmentValue("2000");
    setRateEstimate(null);
  };

  const currentBusinessTab = HOW_SHIPROCKET_TABS[activeBusinessTab];
  const activeStory = SELLER_STORIES[selectedStoryIdx];

  return (
    <div id="page" className="srt-page">
      {/* Top Promo Strip */}
      <div className="srt-top-strip" role="banner">
        <div className="srt-inner srt-top-strip__inner">
          <p className="srt-top-strip__text">
            <img
              src="https://sr-website.shiprocket.in/wp-content/uploads/2023/11/speaker.png"
              alt="icon"
              className="srt-speaker-icon"
            />
            Recharge Now for <strong>&nbsp;₹500&nbsp;</strong> &amp; Get
            <strong>&nbsp;₹1000*&nbsp;</strong> In Your Wallet. Use Code:
            <strong>&nbsp;FLAT500&nbsp;</strong> | Limited Period Offer On First
            Recharge
          </p>
          <div className="srt-top-strip__cta">
            <span className="srt-tc">*T&amp;C Apply.</span>
            <a
              href="/pages/login"
              target="_blank"
              rel="noopener noreferrer"
              className="srt-top-strip__link"
            >
              Signup Now
            </a>
          </div>
        </div>
      </div>

      {/* Sticky Main Header */}
      <SiteHeader />

      <main className="srt-main">
        {/* 1. Hero Banner */}
        <section className="srt-hero">
          <div className="srt-inner srt-hero__grid">
            <div className="srt-hero__copy">
              <h1>
                Fast &amp; Secure
                <br />
                Toys Courier Service
                <br />
                in India
              </h1>
              <p>
                Delivering toys becomes a child’s play with Shiprocket! With our
                seamless
                <br /> logistics network, you can ensure timely delivery and
                pick-up of toys to
                <br /> meet your customers’ expectations.
              </p>
              <a
                href="https://app.shiprocket.in/newlogin"
                target="_blank"
                rel="noopener noreferrer"
                className="srt-blue-btn"
              >
                Ship Now
              </a>
            </div>

            <div className="srt-hero__media">
              <img
                src="https://sr-website.shiprocket.in/wp-content/uploads/2025/06/banner-toys-img.webp"
                alt="banner"
              />
            </div>
          </div>
        </section>

        {/* 2. Brand Logos Strip */}
        <section className="srt-brands">
          <div className="srt-inner">
            <h2>
              Building Success Stories <br />
              with 3 Lakh+ eCommerce Brands
            </h2>
            <div className="srt-brands__grid">
              {BRAND_LOGOS.map((src, idx) => (
                <div key={`${src}-${idx}`} className="srt-brand-tile">
                  <img src={src} alt="logo" />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Delivery and Pick-Up of the Toys Made Easy */}
        <section className="srt-pickup">
          <div className="srt-inner srt-pickup__grid">
            <div>
              <h2>
                Delivery and Pick-Up of the
                <br /> Toys Made Easy
              </h2>
              <p>
                Shiprocket simplifies the logistics process with convenient
                pick-up options for your toy shipments. Our team handles the
                delivery and pick-up of the toys efficiently so that you can
                provide your customers with a hassle-free delivery experience each
                time.
              </p>
            </div>
            <div className="srt-pickup__img">
              <img
                src="https://sr-website.shiprocket.in/wp-content/uploads/2025/06/toy-pickup-delievery.webp"
                alt="img"
              />
            </div>
          </div>
        </section>

        {/* 4. Shipping Rate Calculator */}
        <section className="srt-calc">
          <div className="srt-inner">
            <h2>Shipping Rate Calculator</h2>
            <p className="srt-calc__sub">
              Courier charges vary based on package weight, delivery speed, and
              courier partner. Use our Shipping Rate Calculator to quickly check
              rates and choose the best, most cost-effective option for your
              business.
            </p>

            <div className="srt-calc__panel">
              <div className="srt-calc__form">
                <div className="srt-form-grid">
                  <div className="srt-field">
                    <label htmlFor="toysPickupPin">
                      Pick-up Area Pincode <span>*</span>
                    </label>
                    <input
                      id="toysPickupPin"
                      type="number"
                      placeholder="6-digit pincode"
                      value={pickupPincode}
                      onChange={(e) =>
                        setPickupPincode(e.target.value.slice(0, 6))
                      }
                    />
                  </div>

                  <div className="srt-field">
                    <label htmlFor="toysDeliveryPin">
                      Delivery Area Pincode <span>*</span>
                    </label>
                    <input
                      id="toysDeliveryPin"
                      type="number"
                      placeholder="6-digit pincode"
                      value={deliveryPincode}
                      onChange={(e) =>
                        setDeliveryPincode(e.target.value.slice(0, 6))
                      }
                    />
                  </div>

                  <div className="srt-field">
                    <label htmlFor="toysWeight">
                      Weight <span>*</span>
                    </label>
                    <div className="srt-suffix-box">
                      <input
                        id="toysWeight"
                        type="number"
                        step="0.1"
                        placeholder="Enter weight"
                        value={weightKg}
                        onChange={(e) => setWeightKg(e.target.value)}
                      />
                      <span>kg</span>
                    </div>
                  </div>

                  <div className="srt-field">
                    <label>
                      Dimensions <small>(optional)</small>
                    </label>
                    <div className="srt-dims-row">
                      <input
                        type="number"
                        placeholder="L"
                        value={dimLength}
                        onChange={(e) => setDimLength(e.target.value)}
                      />
                      <span>×</span>
                      <input
                        type="number"
                        placeholder="W"
                        value={dimWidth}
                        onChange={(e) => setDimWidth(e.target.value)}
                      />
                      <span>×</span>
                      <input
                        type="number"
                        placeholder="H"
                        value={dimHeight}
                        onChange={(e) => setDimHeight(e.target.value)}
                      />
                      <small>cm</small>
                    </div>
                  </div>

                  <div className="srt-field">
                    <label>
                      Payment Mode <span>*</span>
                    </label>
                    <div className="srt-radio-row">
                      <label>
                        <input
                          type="radio"
                          name="toysPayMode"
                          checked={paymentMode === "0"}
                          onChange={() => setPaymentMode("0")}
                        />
                        <span>Prepaid</span>
                      </label>
                      <label>
                        <input
                          type="radio"
                          name="toysPayMode"
                          checked={paymentMode === "1"}
                          onChange={() => setPaymentMode("1")}
                        />
                        <span>Cash on Delivery</span>
                      </label>
                    </div>
                  </div>

                  <div className="srt-field">
                    <label htmlFor="toysValue">Shipment Value</label>
                    <div className="srt-suffix-box">
                      <input
                        id="toysValue"
                        type="number"
                        placeholder="2000"
                        value={shipmentValue}
                        onChange={(e) => setShipmentValue(e.target.value)}
                      />
                      <span>₹</span>
                    </div>
                  </div>
                </div>

                <div className="srt-calc__actions">
                  <button
                    type="button"
                    className="srt-blue-btn"
                    onClick={handleCalculateRate}
                  >
                    Calculate rates
                  </button>
                  <button
                    type="button"
                    className="srt-ghost-btn"
                    onClick={handleResetRate}
                  >
                    Reset
                  </button>
                </div>
              </div>

              <div className="srt-calc__result">
                {rateEstimate ? (
                  <div className="srt-rate-box">
                    <div className="srt-rate-meta">
                      Route: <strong>{pickupPincode || "—"}</strong> →{" "}
                      <strong>{deliveryPincode || "—"}</strong> · Chargeable:{" "}
                      <strong>{rateEstimate.chargeableKg} kg</strong>
                    </div>
                    <div className="srt-rate-cards">
                      <div className="srt-rate-card">
                        <span>Surface</span>
                        <strong>₹{rateEstimate.surfaceRate}</strong>
                      </div>
                      <div className="srt-rate-card">
                        <span>Express Air</span>
                        <strong>₹{rateEstimate.airRate}</strong>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="srt-rate-empty">
                    <strong>Live rates appear here</strong>
                    <p>
                      Calculate once — after that, prices update automatically as
                      you edit.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* 5. Why Choose Shiprocket's Toys Courier Services */}
        <section className="srt-benefits">
          <div className="srt-inner">
            <div className="srt-benefits__head">
              <h2>Why Choose Shiprocket’s Toys Courier Services?</h2>
              <p>
                Shiprocket offers reliable, fast shipping and specialised
                solutions for toy retailers, wholesalers, and manufacturers.
              </p>
            </div>

            <div className="srt-benefits__grid">
              {TOY_BENEFITS.map((b) => (
                <article key={b.title} className="srt-benefit-card">
                  <img src={b.icon} alt="" width={48} height={48} />
                  <h3>{b.title}</h3>
                  <p>{b.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 6. Shiprocket Making Headlines */}
        <section className="srt-headlines">
          <div className="srt-inner">
            <h2>Shiprocket Making Headlines</h2>
            <div className="srt-headlines__grid">
              {HEADLINE_LOGOS.map((src) => (
                <div key={src} className="srt-headline-tile">
                  <img src={src} alt="logo" />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 7. How Shiprocket Helps Your Business */}
        <section className="srt-how">
          <div className="srt-inner">
            <div className="srt-how__head">
              <h2>How Shiprocket Helps Your Business</h2>
              <p>
                With Shiprocket, you can streamline your shipping process while
                maintaining customer satisfaction.
              </p>
            </div>

            <div className="srt-how__grid">
              <div className="srt-how__media">
                <img src={currentBusinessTab.image} alt="img" />
              </div>

              <div className="srt-how__tabs">
                {HOW_SHIPROCKET_TABS.map((tab, idx) => (
                  <button
                    key={tab.title}
                    type="button"
                    className={`srt-how-tab ${
                      activeBusinessTab === idx ? "active" : ""
                    }`}
                    onClick={() => setActiveBusinessTab(idx)}
                  >
                    <h3>{tab.title}</h3>
                    <p>{tab.description}</p>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 8. Our Core Strengths */}
        <section className="srt-strengths">
          <div className="srt-inner">
            <h2>Our Core Strengths</h2>
            <div className="srt-strengths__grid">
              {CORE_STRENGTHS.map((item) => (
                <div
                  key={item.boldStat + item.restText}
                  className="srt-stat-card"
                >
                  <h3>
                    <strong>{item.boldStat}</strong> {item.restText}
                  </h3>
                  <img src={item.image} alt={item.boldStat} />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 9. Mid-Page Gradient CTA */}
        <section className="srt-mid-cta">
          <div className="srt-inner">
            <div className="srt-mid-cta__box">
              <h2>
                Be the Best Player in the Industry with
                <br /> Shiprocket Toys Courier Service
              </h2>
              <p>
                Transform your toy delivery process with Shiprocket’s toy courier
                services. Whether you’re shipping
                <br /> a single item or handling bulk orders, we provide your
                customers with seamless delivery experiences!
              </p>
              <a
                href="/pages/login"
                target="_blank"
                rel="noopener noreferrer"
                className="srt-white-btn"
              >
                Sign Up Now
              </a>
            </div>
          </div>
        </section>

        {/* 10. Discover Our Blogs */}
        <section className="srt-blogs">
          <div className="srt-inner">
            <h2>Discover Our Blogs</h2>

            <div className="srt-blogs__grid">
              {TOY_BLOGS.map((b) => (
                <article key={b.url} className="srt-blog-card">
                  <a href={b.url} className="srt-blog-card__img">
                    <img src={b.image} alt={b.title} />
                  </a>
                  <div className="srt-blog-card__body">
                    <div className="srt-blog-meta">
                      <div className="srt-blog-cats">
                        {b.categories.map((cat) => (
                          <a key={cat.href} href={cat.href}>
                            {cat.name}
                          </a>
                        ))}
                      </div>
                      <span>{b.readTime}</span>
                    </div>
                    <h3>
                      <a href={b.url}>{b.title}</a>
                    </h3>
                    <a href={b.url} className="srt-blog-link">
                      Explore Article →
                    </a>
                    <div className="srt-blog-author">
                      <a href={b.authorUrl}>
                        <img src={b.avatar} alt={b.author} />
                      </a>
                      <div>
                        <p className="srt-author-name">{b.author}</p>
                        <p className="srt-author-role">
                          {b.role} • {b.date}
                        </p>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 11. Voices of Our Sellers */}
        <section className="srt-voices">
          <div className="srt-inner">
            <h2>Voices of Our Sellers</h2>

            <div className="srt-voices-tabs">
              {SELLER_STORIES.map((st, idx) => (
                <button
                  key={st.company}
                  type="button"
                  className={`srt-voice-tab ${
                    selectedStoryIdx === idx ? "active" : ""
                  }`}
                  onClick={() => setSelectedStoryIdx(idx)}
                >
                  <img
                    src={st.brandLogo}
                    alt={st.company}
                    style={
                      st.logoMaxWidth
                        ? { maxWidth: `${st.logoMaxWidth}px` }
                        : undefined
                    }
                  />
                </button>
              ))}
            </div>

            <div className="srt-voice-panel">
              <div className="srt-voice-panel__copy">
                <p>{activeStory.quote}</p>
                <h3>{activeStory.author}</h3>
                <h4>{activeStory.company}</h4>
              </div>
              <div className="srt-voice-panel__media">
                <a
                  href={activeStory.videoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <img src={activeStory.thumbImage} alt={activeStory.company} />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 12. Frequently Asked Questions */}
        <section className="srt-faqs">
          <div className="srt-inner srt-faqs__grid">
            <div className="srt-faqs__aside">
              <h2>
                Frequently
                <br />
                asked
                <br />
                questions
              </h2>
            </div>

            <div className="srt-faq-list">
              {TOY_FAQS.map((faq) => (
                <div key={faq.id} id={faq.id} className="srt-faq-item">
                  <strong>{faq.question}</strong>
                  <p>{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <SiteFooter />
    </div>
  );
};

export default ToysCourier;
