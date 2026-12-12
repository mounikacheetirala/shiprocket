import SiteFooter from "../../components/Layout/SiteFooter";
import SiteHeader from "../../components/Layout/SiteHeader";
import React, { useState } from "react";
import "./SportsCourier.css";

interface SportsSolutionCard {
  title: string;
  description: string;
  image: string;
  wideClass?: "wide-left" | "wide-right";
}

interface SportsBenefitCard {
  title: string;
  description: string;
  icon: string;
}

interface CoreStrengthItem {
  boldStat: string;
  restText: string;
  image: string;
}

interface SportsBlogItem {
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

interface SportsFaqItem {
  id: string;
  question: string;
  answerLines: string[];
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

const SOLUTION_CARDS: SportsSolutionCard[] = [
  {
    title: "Tech-enabled Bulk Shipping",
    description:
      "Ship sports equipment in bulk with our comprehensive B2B cargo shipping solutions. Our AI-oriented platform streamlines the entire sports equipment shipping process and your business operations.",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2025/06/tech-enable-bulk-shipping.webp",
    wideClass: "wide-left",
  },
  {
    title: "Expert Sports Equipment Handling",
    description:
      "Our skilled team can safely handle, store, and ship all types of sports equipment, including fragile sports gear. We use spacious shipping containers and durable packing materials to prevent damage during transit.",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2025/06/expert-sport.webp",
    wideClass: "wide-right",
  },
  {
    title: "Tireless 24/7 Customer Support",
    description:
      "We’re available 24/7, 365 days a year, to assist you throughout your shipping journey. Our team works relentlessly to tackle all your queries and issues related to in-transit shipments. Get prompt responses and solutions at any hour of the day.",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2025/06/tireless-customer-support.webp",
    wideClass: "wide-right",
  },
  {
    title: "Warehousing Facility",
    description:
      "Storage and movement of sports goods require careful planning and a structured inventory management solution. With advanced tech solutions and a simplified order fulfillment process, we ensure effortless inventory management and on-time delivery for businesses.",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2025/06/werehouse-facilty.webp",
    wideClass: "wide-left",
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

const BENEFIT_CARDS: SportsBenefitCard[] = [
  {
    title: "Same/Next-day Delivery",
    description:
      "Get your sports cargo across the country within 24 hours in perfect condition.",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2025/06/same-next-delivery.svg",
  },
  {
    title: "Bulk Order Creation",
    description:
      "Handle order surges effortlessly by quickly creating and managing multiple bulk orders on our platform.",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2025/06/bulk-order.svg",
  },
  {
    title: "Advanced Tracking",
    description:
      "Monitor shipments anywhere and get real-time status updates with live tracking.",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2025/06/advanced-order.svg",
  },
  {
    title: "Reduced RTO by 60%",
    description:
      "Enhance customer satisfaction with fast deliveries and decrease RTO rates.",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2025/06/reduce-rto.svg",
  },
  {
    title: "Lower Shipping Costs",
    description:
      "Reduce transportation costs by 20% by storing inventory closer to delivery locations.",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2025/06/lower-shipping-cost.svg",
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

const SPORTS_BLOGS: SportsBlogItem[] = [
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

const SPORTS_FAQS: SportsFaqItem[] = [
  {
    id: "faq-question-1698815978758",
    question: "Who Needs Sports Courier Services?",
    answerLines: [
      "Any sports business, from small firms or gyms to larger sports organisations, may require sports equipment shipping.",
      "● Sports goods manufacturers and suppliers",
      "● Gymnasiums and sports clubs",
      "● Sports academies offering practice sessions.",
      "● Organisations executing sports tournaments.",
      "● Sports groups in schools, universities, and colleges",
    ],
  },
  {
    id: "faq-question-1698816001674",
    question: "How to book a sports courier with Shiprocket?",
    answerLines: [
      "Booking sports courier services with Shiprocket is easy! Just sign up on our platform, create an order, and choose your preferred delivery option and carrier.",
    ],
  },
  {
    id: "faq-question-1698816073251",
    question:
      "Does Shiprocket offer any insurance coverage for sports goods shipments?",
    answerLines: [
      "Shiprocket offers loss or damage cover to protect you against mishaps during the shipping journey. Contact our support team for details.",
    ],
  },
  {
    id: "faq-question-1698816106382",
    question: "Which type of sports equipment can I ship through Shiprocket?",
    answerLines: [
      "You can ship all kinds of sports equipment, from smaller items like cricket balls and gym weights to bulky goods like treadmills, rowing machines, or hockey gear. We can handle all sports items with care, including delicate ones.",
    ],
  },
  {
    id: "faq-question-1698816106332",
    question: "What are your shipping charges for sports equipment?",
    answerLines: [
      "The cost depends on the size, weight, distance and other such details of the shipment. Once you tell us your requirements, we can give you a fair price according to the specifics you provide. Our rates are budget-friendly, and our services are value for money.",
    ],
  },
  {
    id: "faq-question-1698816106333",
    question: "Is there any size or weight limit for shipping sports equipment?",
    answerLines: [
      "There are no strict limits. We specialise in handling bulk and heavy shipments comprising single items or multiple orders.",
    ],
  },
];

const SportsCourier: React.FC = () => {
  const [pickupPincode, setPickupPincode] = useState<string>("110001");
  const [deliveryPincode, setDeliveryPincode] = useState<string>("122001");
  const [weightKg, setWeightKg] = useState<string>("5");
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
    <div id="page" className="srsp-page">
      {/* Top Promo Strip */}
      <div className="srsp-top-strip" role="banner">
        <div className="srsp-inner srsp-top-strip__inner">
          <p className="srsp-top-strip__text">
            <img
              src="https://sr-website.shiprocket.in/wp-content/uploads/2023/11/speaker.png"
              alt="icon"
              className="srsp-speaker-icon"
            />
            Recharge Now for <strong>&nbsp;₹500&nbsp;</strong> &amp; Get
            <strong>&nbsp;₹1000*&nbsp;</strong> In Your Wallet. Use Code:
            <strong>&nbsp;FLAT500&nbsp;</strong> | Limited Period Offer On First
            Recharge
          </p>
          <div className="srsp-top-strip__cta">
            <span className="srsp-tc">*T&amp;C Apply.</span>
            <a
              href="/pages/login"
              target="_blank"
              rel="noopener noreferrer"
              className="srsp-top-strip__link"
            >
              Signup Now
            </a>
          </div>
        </div>
      </div>

      {/* Sticky Main Header */}
      <SiteHeader />

      <main className="srsp-main">
        {/* 1. Hero Banner */}
        <section className="srsp-hero">
          <div className="srsp-inner srsp-hero__grid">
            <div className="srsp-hero__copy">
              <h1>
                Sports Courier
                <br />
                Services in India
              </h1>
              <p>
                Ship sports equipment effortlessly through Shiprocket’s sports
                <br />
                courier service, ensuring fast, hassle-free and timely delivery.
              </p>
              <a
                href="https://app.shiprocket.in/newlogin"
                target="_blank"
                rel="noopener noreferrer"
                className="srsp-blue-btn"
              >
                Ship Now
              </a>
            </div>

            <div className="srsp-hero__media">
              <img
                src="https://sr-website.shiprocket.in/wp-content/uploads/2025/06/Sport-banner.webp"
                alt="banner"
              />
            </div>
          </div>
        </section>

        {/* 2. Brand Logos Strip */}
        <section className="srsp-brands">
          <div className="srsp-inner">
            <h2>
              Building Success Stories <br />
              with 3 Lakh+ eCommerce Brands
            </h2>
            <div className="srsp-brands__grid">
              {BRAND_LOGOS.map((src, idx) => (
                <div key={`${src}-${idx}`} className="srsp-brand-tile">
                  <img src={src} alt="logo" />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Why Do You Need Sports Courier Services */}
        <section className="srsp-why-need">
          <div className="srsp-inner srsp-why-need__grid">
            <div>
              <h2>Why Do You Need Sports Courier Services?</h2>
              <p>
                Sports goods are often heavy and come in various shapes and
                sizes, making bulk transport challenging, especially over long
                distances. Improper handling can risk damage, emphasising the need
                for specialised shipping solutions from experienced companies.
              </p>
              <p className="srsp-mt-sm">
                Shiprocket provides the best solutions for shipping sports
                equipment safely. Our experts collaborate with sports businesses,
                teams, and organisations to ensure reliable delivery of equipment
                to events and destinations.
              </p>
            </div>
            <div className="srsp-why-need__img">
              <img
                src="https://sr-website.shiprocket.in/wp-content/uploads/2025/06/whyneed-sport-caurier.webp"
                alt="img"
              />
            </div>
          </div>
        </section>

        {/* 4. Shipping Rate Calculator */}
        <section className="srsp-calc">
          <div className="srsp-inner">
            <h2>Shipping Rate Calculator</h2>
            <p className="srsp-calc__sub">
              Courier charges from Delhi to Mumbai vary based on package weight,
              delivery speed, and courier partner. Use our Shipping Rate
              Calculator to quickly check rates and choose the best, most
              cost-effective option for your business.
            </p>

            <div className="srsp-calc__panel">
              <div className="srsp-calc__form">
                <div className="srsp-form-grid">
                  <div className="srsp-field">
                    <label htmlFor="spPickupPin">
                      Pick-up Area Pincode <span>*</span>
                    </label>
                    <input
                      id="spPickupPin"
                      type="number"
                      placeholder="6-digit pincode"
                      value={pickupPincode}
                      onChange={(e) =>
                        setPickupPincode(e.target.value.slice(0, 6))
                      }
                    />
                  </div>

                  <div className="srsp-field">
                    <label htmlFor="spDeliveryPin">
                      Delivery Area Pincode <span>*</span>
                    </label>
                    <input
                      id="spDeliveryPin"
                      type="number"
                      placeholder="6-digit pincode"
                      value={deliveryPincode}
                      onChange={(e) =>
                        setDeliveryPincode(e.target.value.slice(0, 6))
                      }
                    />
                  </div>

                  <div className="srsp-field">
                    <label htmlFor="spWeight">
                      Weight <span>*</span>
                    </label>
                    <div className="srsp-suffix-box">
                      <input
                        id="spWeight"
                        type="number"
                        step="0.1"
                        placeholder="Enter weight"
                        value={weightKg}
                        onChange={(e) => setWeightKg(e.target.value)}
                      />
                      <span>kg</span>
                    </div>
                  </div>

                  <div className="srsp-field">
                    <label>
                      Dimensions <small>(optional)</small>
                    </label>
                    <div className="srsp-dims-row">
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

                  <div className="srsp-field">
                    <label>
                      Payment Mode <span>*</span>
                    </label>
                    <div className="srsp-radio-row">
                      <label>
                        <input
                          type="radio"
                          name="spPayMode"
                          checked={paymentMode === "0"}
                          onChange={() => setPaymentMode("0")}
                        />
                        <span>Prepaid</span>
                      </label>
                      <label>
                        <input
                          type="radio"
                          name="spPayMode"
                          checked={paymentMode === "1"}
                          onChange={() => setPaymentMode("1")}
                        />
                        <span>Cash on Delivery</span>
                      </label>
                    </div>
                  </div>

                  <div className="srsp-field">
                    <label htmlFor="spValue">Shipment Value</label>
                    <div className="srsp-suffix-box">
                      <input
                        id="spValue"
                        type="number"
                        placeholder="2000"
                        value={shipmentValue}
                        onChange={(e) => setShipmentValue(e.target.value)}
                      />
                      <span>₹</span>
                    </div>
                  </div>
                </div>

                <div className="srsp-calc__actions">
                  <button
                    type="button"
                    className="srsp-blue-btn"
                    onClick={handleCalculateRate}
                  >
                    Calculate rates
                  </button>
                  <button
                    type="button"
                    className="srsp-ghost-btn"
                    onClick={handleResetRate}
                  >
                    Reset
                  </button>
                </div>
              </div>

              <div className="srsp-calc__result">
                {rateEstimate ? (
                  <div className="srsp-rate-box">
                    <div className="srsp-rate-meta">
                      Route: <strong>{pickupPincode || "—"}</strong> →{" "}
                      <strong>{deliveryPincode || "—"}</strong> · Chargeable:{" "}
                      <strong>{rateEstimate.chargeableKg} kg</strong>
                    </div>
                    <div className="srsp-rate-cards">
                      <div className="srsp-rate-card">
                        <span>Surface Cargo</span>
                        <strong>₹{rateEstimate.surfaceRate}</strong>
                      </div>
                      <div className="srsp-rate-card">
                        <span>Express Air</span>
                        <strong>₹{rateEstimate.airRate}</strong>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="srsp-rate-empty">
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

        {/* 5. End-to-End Solutions for Shipping Sports Equipment */}
        <section className="srsp-solutions">
          <div className="srsp-inner">
            <div className="srsp-solutions__head">
              <h2>End-to-end Solutions for Shipping Sports Equipment</h2>
              <p>
                Shiprocket offers comprehensive solutions for all sports courier
                needs, giving businesses unmatched convenience and confidence.
              </p>
            </div>

            <div className="srsp-solutions__grid">
              {SOLUTION_CARDS.map((card) => (
                <article
                  key={card.title}
                  className={`srsp-sol-card ${
                    card.wideClass ? `srsp-sol-card--${card.wideClass}` : ""
                  }`}
                >
                  <div className="srsp-sol-card__img">
                    <img src={card.image} alt="" />
                  </div>
                  <h3>{card.title}</h3>
                  <p>{card.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 6. Shiprocket Making Headlines */}
        <section className="srsp-headlines">
          <div className="srsp-inner">
            <h2>Shiprocket Making Headlines</h2>
            <div className="srsp-headlines__grid">
              {HEADLINE_LOGOS.map((src) => (
                <div key={src} className="srsp-headline-tile">
                  <img src={src} alt="logo" />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 7. Why Choose Shiprocket's Sports Courier Services */}
        <section className="srsp-benefits">
          <div className="srsp-inner">
            <div className="srsp-benefits__head">
              <h2>Why Choose Shiprocket’s Sports Courier Services?</h2>
              <p>
                Manage and deliver shipments efficiently with Shiprocket’s quality
                services.
              </p>
            </div>

            <div className="srsp-benefits__grid">
              {BENEFIT_CARDS.map((b) => (
                <article key={b.title} className="srsp-benefit-card">
                  <img src={b.icon} alt="" width={48} height={48} />
                  <h3>{b.title}</h3>
                  <p>{b.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 8. Our Core Strengths */}
        <section className="srsp-strengths">
          <div className="srsp-inner">
            <h2>Our Core Strengths</h2>
            <div className="srsp-strengths__grid">
              {CORE_STRENGTHS.map((item) => (
                <div
                  key={item.boldStat + item.restText}
                  className="srsp-stat-card"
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
        <section className="srsp-mid-cta">
          <div className="srsp-inner">
            <div className="srsp-mid-cta__box">
              <h2>
                Ready to experience the benefits of <br />
                Shiprocket’s sports courier services?
              </h2>
              <p>
                Trusted by 250000+ eCommerce businesses, we’re the perfect choice
                if you need a reliable sports courier service in India!
              </p>
              <a
                href="https://app.shiprocket.in/newlogin"
                target="_blank"
                rel="noopener noreferrer"
                className="srsp-white-btn"
              >
                Book Shipment
              </a>
            </div>
          </div>
        </section>

        {/* 10. Discover Our Blogs */}
        <section className="srsp-blogs">
          <div className="srsp-inner">
            <h2>Discover Our Blogs</h2>

            <div className="srsp-blogs__grid">
              {SPORTS_BLOGS.map((b) => (
                <article key={b.url} className="srsp-blog-card">
                  <a href={b.url} className="srsp-blog-card__img">
                    <img src={b.image} alt={b.title} />
                  </a>
                  <div className="srsp-blog-card__body">
                    <div className="srsp-blog-meta">
                      <div className="srsp-blog-cats">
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
                    <a href={b.url} className="srsp-blog-link">
                      Explore Article →
                    </a>
                    <div className="srsp-blog-author">
                      <a href={b.authorUrl}>
                        <img src={b.avatar} alt={b.author} />
                      </a>
                      <div>
                        <p className="srsp-author-name">{b.author}</p>
                        <p className="srsp-author-role">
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
        <section className="srsp-voices">
          <div className="srsp-inner">
            <h2>Voices of Our Sellers</h2>

            <div className="srsp-voices-tabs">
              {SELLER_STORIES.map((st, idx) => (
                <button
                  key={st.company}
                  type="button"
                  className={`srsp-voice-tab ${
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

            <div className="srsp-voice-panel">
              <div className="srsp-voice-panel__copy">
                <p>{activeStory.quote}</p>
                <h3>{activeStory.author}</h3>
                <h4>{activeStory.company}</h4>
              </div>
              <div className="srsp-voice-panel__media">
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
        <section className="srsp-faqs">
          <div className="srsp-inner srsp-faqs__grid">
            <div className="srsp-faqs__aside">
              <h2>
                Frequently
                <br />
                asked
                <br />
                questions
              </h2>
            </div>

            <div className="srsp-faq-list">
              {SPORTS_FAQS.map((faq) => (
                <div key={faq.id} id={faq.id} className="srsp-faq-item">
                  <strong>{faq.question}</strong>
                  {faq.answerLines.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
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

export default SportsCourier;
