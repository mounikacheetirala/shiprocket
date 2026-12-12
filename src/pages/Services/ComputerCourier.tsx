import SiteFooter from "../../components/Layout/SiteFooter";
import SiteHeader from "../../components/Layout/SiteHeader";
import React, { useState } from "react";
import "./ComputerCourier.css";

interface ComputerBenefitCard {
  title: string;
  description: string;
  icon: string;
}

interface CoreStrengthItem {
  boldStat: string;
  restText: string;
  image: string;
}

interface ComputerBlogItem {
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

interface ComputerFaqItem {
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

const EQUIPMENT_LIST = [
  "Laptops",
  "Hard Drives",
  "CPU’s",
  "Printers",
  "USB’s",
  "Motherboards",
  "Servers",
  "Networking Equipment",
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

const WHY_CHOOSE_CARDS: ComputerBenefitCard[] = [
  {
    title: "Shipping for All Computer Equipment Types",
    description:
      "From laptops to networking equipment, deliver computer and IT equipment quickly.",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2025/08/Shipping-computer.svg",
  },
  {
    title: "Specialised Handling of Fragile Equipment",
    description:
      "Leave sensitive computer equipment in safe hands and ensure damage-free delivery.",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2025/06/careful-handling.svg",
  },
  {
    title: "Live Shipment Status Notifications",
    description:
      "Track orders and receive real-time order status updates instantly at every step.",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2025/06/advanced-order.svg",
  },
  {
    title: "Wide Domestic Delivery Network",
    description:
      "Ensure fast and efficient courier services with our expansive delivery network across India.",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2025/07/wide-coverage-1.svg",
  },
  {
    title: "Same/Next-day Quick Delivery",
    description:
      "Experience the best computer parts delivery within 24 hours and accelerate your shipping.",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2025/06/same-next-day-deliver.svg",
  },
  {
    title: "Secure, Safe, and Monitored Transit",
    description:
      "With appropriate packaging, insurance, and tracking included, rest assured that your order will be delivered safely.",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2025/06/secure1.svg",
  },
  {
    title: "Competitive Rates for High Quality Service",
    description:
      "Get the best computer courier services at unmatched speeds with our cost-effective solutions.",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2025/06/lower-shipping-cost.svg",
  },
  {
    title: "AI-Driven Logistics for High Performance",
    description:
      "Our AI-powered systems optimise delivery routes, reduce transit times and avoid delays.",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2025/06/convinience.svg",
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

const COMPUTER_BLOGS: ComputerBlogItem[] = [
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

const COMPUTER_FAQS: ComputerFaqItem[] = [
  {
    id: "faq-question-1698815978758",
    question: "What types of computer equipment can Shiprocket deliver?",
    answer:
      "Shiprocket specialises in delivering a wide range of computer and IT equipment, including laptops, hard drives, motherboards, CPUs, servers, printers, USBs, and networking equipment. Our services cater to all kinds of sensitive and fragile devices.",
  },
  {
    id: "faq-question-1698816001674",
    question:
      "Does Shiprocket offer any special rates for bulk shipments of computer equipment?",
    answer:
      "Shiprocket offers competitive rates and discounts if you need a bulk courier for computer equipment. Contact our support team for a custom quote depending on your shipping volume.",
  },
  {
    id: "faq-question-1698816073251",
    question: "How quickly can you deliver computer parts?",
    answer:
      "Shiprocket provides fast computer courier services within 24 hours, offering same-day or next-day delivery, depending on your location and the shipping option you choose.",
  },
  {
    id: "faq-question-1698816106382",
    question:
      "Can I use Shiprocket for one-time shipments, or is it only for regular business use?",
    answer:
      "Shiprocket is suitable for both one-time shipments and regular business use. Whether you’re a new or returning customer, our flexible services cater to your specific needs.",
  },
  {
    id: "faq-question-1698816106332",
    question:
      "Do you have any weight or size restrictions for bulky computer equipment shipments?",
    answer:
      "Shiprocket accommodates most bulk order sizes. However, certain restrictions may apply based on the carrier chosen and the delivery location. Please check our guidelines or contact customer support for specific details.",
  },
];

const ComputerCourier: React.FC = () => {
  const [pickupPincode, setPickupPincode] = useState<string>("110001");
  const [deliveryPincode, setDeliveryPincode] = useState<string>("122001");
  const [weightKg, setWeightKg] = useState<string>("3");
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

  const activeStory = SELLER_STORIES[selectedStoryIdx];

  return (
    <div id="page" className="src-page">
      {/* Top Promo Strip */}
      <div className="src-top-strip" role="banner">
        <div className="src-inner src-top-strip__inner">
          <p className="src-top-strip__text">
            <img
              src="https://sr-website.shiprocket.in/wp-content/uploads/2023/11/speaker.png"
              alt="icon"
              className="src-speaker-icon"
            />
            Recharge Now for <strong>&nbsp;₹500&nbsp;</strong> &amp; Get
            <strong>&nbsp;₹1000*&nbsp;</strong> In Your Wallet. Use Code:
            <strong>&nbsp;FLAT500&nbsp;</strong> | Limited Period Offer On First
            Recharge
          </p>
          <div className="src-top-strip__cta">
            <span className="src-tc">*T&amp;C Apply.</span>
            <a
              href="/pages/login"
              target="_blank"
              rel="noopener noreferrer"
              className="src-top-strip__link"
            >
              Signup Now
            </a>
          </div>
        </div>
      </div>

      {/* Sticky Main Header */}
      <SiteHeader />

      <main className="src-main">
        {/* 1. Hero Banner */}
        <section className="src-hero">
          <div className="src-inner src-hero__grid">
            <div className="src-hero__copy">
              <h1>
                Fast &amp; Secure
                <br />
                Computer Courier
                <br />
                Services in India
              </h1>
              <p>
                Make fast and secure deliveries of computers and accessories
                across
                <br /> India with our reliable Computer Courier Services.
              </p>
              <a
                href="https://app.shiprocket.in/newlogin"
                target="_blank"
                rel="noopener noreferrer"
                className="src-blue-btn"
              >
                Ship Now
              </a>
            </div>

            <div className="src-hero__media">
              <img
                src="https://sr-website.shiprocket.in/wp-content/uploads/2025/06/computer-courier-banner.webp"
                alt="banner"
              />
            </div>
          </div>
        </section>

        {/* 2. Brand Logos Strip */}
        <section className="src-brands">
          <div className="src-inner">
            <h2>
              Building Success Stories <br />
              with 3 Lakh+ eCommerce Brands
            </h2>
            <div className="src-brands__grid">
              {BRAND_LOGOS.map((src, idx) => (
                <div key={`${src}-${idx}`} className="src-brand-tile">
                  <img src={src} alt="logo" />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Best Computer Courier Service at Unmatched Speed */}
        <section className="src-speed">
          <div className="src-inner src-speed__grid">
            <div className="src-speed__img">
              <img
                src="https://sr-website.shiprocket.in/wp-content/uploads/2025/06/fast-computer-courier.webp"
                alt="img"
              />
            </div>
            <div>
              <h2>Best Computer Courier Service at Unmatched Speed</h2>
              <p>
                Ship and deliver computer equipment the same day with
                Shiprocket’s intelligent and AI-powered systems. Safely deliver
                heavy shipments within hours to customers in need.
              </p>
            </div>
          </div>
        </section>

        {/* 4. Shipping Rate Calculator */}
        <section className="src-calc">
          <div className="src-inner">
            <h2>Shipping Rate Calculator</h2>
            <p className="src-calc__sub">
              Courier charges vary based on package weight, delivery speed, and
              courier partner. Use our Shipping Rate Calculator to quickly check
              rates and choose the best, most cost-effective option for your
              business.
            </p>

            <div className="src-calc__panel">
              <div className="src-calc__form">
                <div className="src-form-grid">
                  <div className="src-field">
                    <label htmlFor="compPickupPin">
                      Pick-up Area Pincode <span>*</span>
                    </label>
                    <input
                      id="compPickupPin"
                      type="number"
                      placeholder="6-digit pincode"
                      value={pickupPincode}
                      onChange={(e) =>
                        setPickupPincode(e.target.value.slice(0, 6))
                      }
                    />
                  </div>

                  <div className="src-field">
                    <label htmlFor="compDeliveryPin">
                      Delivery Area Pincode <span>*</span>
                    </label>
                    <input
                      id="compDeliveryPin"
                      type="number"
                      placeholder="6-digit pincode"
                      value={deliveryPincode}
                      onChange={(e) =>
                        setDeliveryPincode(e.target.value.slice(0, 6))
                      }
                    />
                  </div>

                  <div className="src-field">
                    <label htmlFor="compWeight">
                      Weight <span>*</span>
                    </label>
                    <div className="src-suffix-box">
                      <input
                        id="compWeight"
                        type="number"
                        step="0.1"
                        placeholder="Enter weight"
                        value={weightKg}
                        onChange={(e) => setWeightKg(e.target.value)}
                      />
                      <span>kg</span>
                    </div>
                  </div>

                  <div className="src-field">
                    <label>
                      Dimensions <small>(optional)</small>
                    </label>
                    <div className="src-dims-row">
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

                  <div className="src-field">
                    <label>
                      Payment Mode <span>*</span>
                    </label>
                    <div className="src-radio-row">
                      <label>
                        <input
                          type="radio"
                          name="compPayMode"
                          checked={paymentMode === "0"}
                          onChange={() => setPaymentMode("0")}
                        />
                        <span>Prepaid</span>
                      </label>
                      <label>
                        <input
                          type="radio"
                          name="compPayMode"
                          checked={paymentMode === "1"}
                          onChange={() => setPaymentMode("1")}
                        />
                        <span>Cash on Delivery</span>
                      </label>
                    </div>
                  </div>

                  <div className="src-field">
                    <label htmlFor="compValue">Shipment Value</label>
                    <div className="src-suffix-box">
                      <input
                        id="compValue"
                        type="number"
                        placeholder="2000"
                        value={shipmentValue}
                        onChange={(e) => setShipmentValue(e.target.value)}
                      />
                      <span>₹</span>
                    </div>
                  </div>
                </div>

                <div className="src-calc__actions">
                  <button
                    type="button"
                    className="src-blue-btn"
                    onClick={handleCalculateRate}
                  >
                    Calculate rates
                  </button>
                  <button
                    type="button"
                    className="src-ghost-btn"
                    onClick={handleResetRate}
                  >
                    Reset
                  </button>
                </div>
              </div>

              <div className="src-calc__result">
                {rateEstimate ? (
                  <div className="src-rate-box">
                    <div className="src-rate-meta">
                      Route: <strong>{pickupPincode || "—"}</strong> →{" "}
                      <strong>{deliveryPincode || "—"}</strong> · Chargeable:{" "}
                      <strong>{rateEstimate.chargeableKg} kg</strong>
                    </div>
                    <div className="src-rate-cards">
                      <div className="src-rate-card">
                        <span>Surface</span>
                        <strong>₹{rateEstimate.surfaceRate}</strong>
                      </div>
                      <div className="src-rate-card">
                        <span>Express Air</span>
                        <strong>₹{rateEstimate.airRate}</strong>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="src-rate-empty">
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

        {/* 5. Who Should Consider Using Fast Computer Courier Services */}
        <section className="src-who">
          <div className="src-inner">
            <div className="src-who__grid">
              <div>
                <h2>
                  Who Should Consider Using
                  <br />
                  Fast Computer Courier Services?
                </h2>
                <p>
                  Businesses in the computer and IT equipment industries must use
                  fast computer courier service instead of standard 4-5 days
                  delivery. Delays in the delivery of computer parts can stall
                  work in offices, especially in emergencies.
                </p>
                <p className="src-mt-sm">
                  Shiprocket provides same-day or next-day delivery to meet the
                  urgent needs of businesses that need computers or related parts
                  delivered.
                </p>
                <p className="src-mt-sm">We ship and quickly deliver:</p>
              </div>
              <div className="src-who__img">
                <img
                  src="https://sr-website.shiprocket.in/wp-content/uploads/2025/06/consider-fast-courier.webp"
                  alt="img"
                />
              </div>
            </div>

            <ul className="src-equip-list">
              {EQUIPMENT_LIST.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* 6. Shiprocket Making Headlines */}
        <section className="src-headlines">
          <div className="src-inner">
            <h2>Shiprocket Making Headlines</h2>
            <div className="src-headlines__grid">
              {HEADLINE_LOGOS.map((src) => (
                <div key={src} className="src-headline-tile">
                  <img src={src} alt="logo" />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 7. Why Choose Shiprocket Computer Courier Service */}
        <section className="src-benefits">
          <div className="src-inner">
            <div className="src-benefits__head">
              <h2>Why Choose Shiprocket Computer Courier Service?</h2>
              <p>
                With Shiprocket, computer and IT industry businesses can ensure
                speedy deliveries that meet your specific needs without
                compromising quality.
              </p>
            </div>

            <div className="src-benefits__grid">
              {WHY_CHOOSE_CARDS.map((b) => (
                <article key={b.title} className="src-benefit-card">
                  <img src={b.icon} alt="" width={48} height={48} />
                  <h3>{b.title}</h3>
                  <p>{b.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 8. Our Core Strengths */}
        <section className="src-strengths">
          <div className="src-inner">
            <h2>Our Core Strengths</h2>
            <div className="src-strengths__grid">
              {CORE_STRENGTHS.map((item) => (
                <div
                  key={item.boldStat + item.restText}
                  className="src-stat-card"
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
        <section className="src-mid-cta">
          <div className="src-inner">
            <div className="src-mid-cta__box">
              <h2>
                Make Diligent Computer Parts
                <br /> Deliveries with Intelligent Systems
              </h2>
              <p>
                Our AI-powered logistics, real-time tracking, and secure
                packaging ensure that your equipment reaches its destination safely
                and on time.
                <br /> Whether you need same-day or next-day delivery, Shiprocket
                provides the best and fastest computer courier service.
              </p>
              <a
                href="https://app.shiprocket.in/newlogin"
                target="_blank"
                rel="noopener noreferrer"
                className="src-white-btn"
              >
                Sign Up Today!
              </a>
            </div>
          </div>
        </section>

        {/* 10. Discover Our Blogs */}
        <section className="src-blogs">
          <div className="src-inner">
            <h2>Discover Our Blogs</h2>

            <div className="src-blogs__grid">
              {COMPUTER_BLOGS.map((b) => (
                <article key={b.url} className="src-blog-card">
                  <a href={b.url} className="src-blog-card__img">
                    <img src={b.image} alt={b.title} />
                  </a>
                  <div className="src-blog-card__body">
                    <div className="src-blog-meta">
                      <div className="src-blog-cats">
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
                    <a href={b.url} className="src-blog-link">
                      Explore Article →
                    </a>
                    <div className="src-blog-author">
                      <a href={b.authorUrl}>
                        <img src={b.avatar} alt={b.author} />
                      </a>
                      <div>
                        <p className="src-author-name">{b.author}</p>
                        <p className="src-author-role">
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
        <section className="src-voices">
          <div className="src-inner">
            <h2>Voices of Our Sellers</h2>

            <div className="src-voices-tabs">
              {SELLER_STORIES.map((st, idx) => (
                <button
                  key={st.company}
                  type="button"
                  className={`src-voice-tab ${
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

            <div className="src-voice-panel">
              <div className="src-voice-panel__copy">
                <p>{activeStory.quote}</p>
                <h3>{activeStory.author}</h3>
                <h4>{activeStory.company}</h4>
              </div>
              <div className="src-voice-panel__media">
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
        <section className="src-faqs">
          <div className="src-inner src-faqs__grid">
            <div className="src-faqs__aside">
              <h2>
                Frequently
                <br />
                asked
                <br />
                questions
              </h2>
            </div>

            <div className="src-faq-list">
              {COMPUTER_FAQS.map((faq) => (
                <div key={faq.id} id={faq.id} className="src-faq-item">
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

export default ComputerCourier;
