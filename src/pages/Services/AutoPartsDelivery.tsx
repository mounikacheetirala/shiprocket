import SiteFooter from "../../components/Layout/SiteFooter";
import SiteHeader from "../../components/Layout/SiteHeader";
import React, { useState } from "react";
import "./AutoPartsDelivery.css";

interface AutoWhyCard {
  title: string;
  description: string;
  image: string;
  halfClass: "half-three" | "half-two";
}

interface AutoFeatureCard {
  title: string;
  description: string;
  icon: string;
}

interface CoreStrengthItem {
  boldStat: string;
  restText: string;
  image: string;
}

interface AutoBlogItem {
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

interface FreeToolItem {
  title: string;
  image: string;
  href: string;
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

interface AutoFaqItem {
  id: string;
  question: string;
  answerHtml: string;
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

const WHY_USE_CARDS: AutoWhyCard[] = [
  {
    title: "Speedy & Safe Auto Parts Delivery",
    description:
      "Businesses in the automotive industry that deliver auto parts frequently need a fast and reliable shipping service to keep their customers happy. Shiprocket is your perfect partner for ensuring quick and reliable delivery of auto parts – whether it’s overnight or within a few days.",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2025/06/speed-and-safe-delivery.webp",
    halfClass: "half-three",
  },
  {
    title: "Customised Car Parts Courier Options",
    description:
      "We focus on creating tailored solutions that align with your specific budget and service needs. Our customised plans are designed to provide affordable yet reliable delivery services.",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2025/06/customized-car-part.webp",
    halfClass: "half-three",
  },
  {
    title: "Advanced Technology to Optimise Auto Parts Delivery",
    description:
      "Our platform is simple and easy to use. It offers AI-powered marketing tools, automated workflows, and real-time tracking for a seamless delivery experience. You can book, transport, track, and manage all shipments from a single platform.",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2025/06/advanced-autopart-delivery.webp",
    halfClass: "half-three",
  },
  {
    title: "Cost-effective Solutions for Auto Parts Shipping",
    description:
      "You never have to worry about any hidden charges or high shipping costs with Shiprocket’s transparent and reasonable pricing, suiting every budget. More than 3 Lakh eCommerce brands, including small and large enterprises, trust us with their shipments.",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2025/06/cost-effective.webp",
    halfClass: "half-two",
  },
  {
    title: "24/7 Consistent Customer Support",
    description:
      "With our profound experience in the logistics industry, we understand that supply chains may operate beyond standard working hours. That’s why we offer round-the-clock support with our team of dedicated managers and customer service experts.",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2025/06/24-hour-support.webp",
    halfClass: "half-two",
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

const AUTO_FEATURES: AutoFeatureCard[] = [
  {
    title: "Schedule Delivery",
    description:
      "No more restricted delivery windows! Book deliveries in off-hours (11:00 PM – 08:00 AM).",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2025/06/sheduled-delivery.svg",
  },
  {
    title: "Same/Next-Day Delivery",
    description:
      "Get time-sensitive/urgent auto parts shipments across cities and locally within 24 hours.",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2025/06/same-next-day-deliver.svg",
  },
  {
    title: "Careful Handling",
    description:
      "Our specialised car parts courier services can efficiently handle fragile shipments.",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2025/06/careful-handling.svg",
  },
  {
    title: "Wider Reach",
    description:
      "We have an extensive shipping network, covering 19000+ pin codes nationwide.",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2025/06/wider-reach.svg",
  },
  {
    title: "Affordable Rates",
    description:
      "Reduce your shipping costs by up to 40% with Shiprocket’s pocket-friendly prices.",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2025/06/affordable-rates.svg",
  },
  {
    title: "Convenience",
    description:
      "Our AI-powered platform helps you book, ship, and track packages in a few clicks.",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2025/06/convinience.svg",
  },
  {
    title: "Multiple Trusted Carriers",
    description:
      "We bring you a network of 17+ experienced and reliable carriers for seamless delivery.",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2025/06/careful-handling.svg",
  },
  {
    title: "Secure and Reliable Service",
    description:
      "All our experienced professionals are licensed, background-checked, and insured.",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2025/06/secure1.svg",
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
    boldStat: "17+",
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

const AUTO_BLOGS: AutoBlogItem[] = [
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

const FREE_ONLINE_TOOLS: FreeToolItem[] = [
  {
    title: "Shipping Rate Calculator",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2024/03/shipping-rate-calculator-65f2e1b0d7813.webp",
    href: "/resources/shipping-rate-calculator",
  },
  {
    title: "Shipping Label Generator",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2024/03/toolsImage-1.webp",
    href: "/shipping-label-generator/",
  },
  {
    title: "Barcode Generator",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2024/03/toolsImage-2.webp",
    href: "/free-online-barcode-generator/",
  },
  {
    title: "Online Invoice Generator",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2024/03/invoice.webp",
    href: "/free-invoice-generator/",
  },
  {
    title: "Emi Calculator",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2024/03/toolsImage-4.webp",
    href: "/business-loan-emi-calculator/",
  },
  {
    title: "GST Calculator Online",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2024/04/tools-image-1.webp",
    href: "/gst-calculator/",
  },
  {
    title: "Discount Calculator",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2024/04/tools-image-2.webp",
    href: "/discount-calculator/",
  },
  {
    title: "Profit Margin Calculator",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2024/04/tools-image-3.webp",
    href: "/profit-margin-calculator/",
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

const AUTO_FAQS: AutoFaqItem[] = [
  {
    id: "faq-question-1698815978758",
    question: "What types of auto parts do you ship?",
    answerHtml:
      "With our dedicated auto parts delivery services, you can ship a wide range of auto parts, including bulky items like engines and tyres and smaller components such as brake pads, filters, and electronic parts.",
  },
  {
    id: "faq-question-1698816001674",
    question: "Can I send fragile auto parts safely through Shiprocket?",
    answerHtml:
      "Shiprocket has secure packaging options to protect the shipment’s items and a network of expert carriers trained to handle fragile shipments with precision and care.",
  },
  {
    id: "faq-question-1698816073251",
    question: "Can I schedule deliveries for specific times?",
    answerHtml:
      "Shiprocket allows you to choose convenient timelines beyond routine working hours. You can schedule time-bound deliveries even during off-hours, between 11:00 pm to 8:00 am.",
  },
  {
    id: "faq-question-1698816106382",
    question: "What is the cost of your auto parts delivery services?",
    answerHtml:
      "The cost is based on the weight, dimensions, distances travelled and specifics of your shipment. With Shiprocket auto parts delivery services, you always get a fair and transparent price without any hidden fees.",
  },
  {
    id: "faq-question-1698816106332",
    question:
      "Are there any weight restrictions on Shiprocket’s auto parts delivery?",
    answerHtml:
      'We ship auto parts of various sizes and weights, with weight restrictions depending on the carrier and service you select. <a href="https://www.shiprocket.in/contact/" target="_blank" rel="noopener noreferrer">Contact our team</a> for more details.',
  },
];

const AutoParts: React.FC = () => {
  const [pickupPincode, setPickupPincode] = useState<string>("110001");
  const [deliveryPincode, setDeliveryPincode] = useState<string>("122001");
  const [weightKg, setWeightKg] = useState<string>("8");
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
    <div id="page" className="srap-page">
      {/* Top Promo Strip */}
      <div className="srap-top-strip" role="banner">
        <div className="srap-inner srap-top-strip__inner">
          <p className="srap-top-strip__text">
            <img
              src="https://sr-website.shiprocket.in/wp-content/uploads/2023/11/speaker.png"
              alt="icon"
              className="srap-speaker-icon"
            />
            Recharge Now for <strong>&nbsp;₹500&nbsp;</strong> &amp; Get
            <strong>&nbsp;₹1000*&nbsp;</strong> In Your Wallet. Use Code:
            <strong>&nbsp;FLAT500&nbsp;</strong> | Limited Period Offer On First
            Recharge
          </p>
          <div className="srap-top-strip__cta">
            <span className="srap-tc">*T&amp;C Apply.</span>
            <a
              href="/pages/login"
              target="_blank"
              rel="noopener noreferrer"
              className="srap-top-strip__link"
            >
              Signup Now
            </a>
          </div>
        </div>
      </div>

      {/* Sticky Main Header */}
      <SiteHeader />

      <main className="srap-main">
        {/* 1. Hero Banner */}
        <section className="srap-hero">
          <div className="srap-inner srap-hero__grid">
            <div className="srap-hero__copy">
              <h1>
                Reliable Auto Parts
                <br />
                Delivery Services
                <br />
                in India
              </h1>
              <p>
                Make timely deliveries of Auto Parts to anywhere in India with our
                reliable
                <br /> Auto Parts Delivery Services.
              </p>
              <a
                href="https://app.shiprocket.in/newlogin"
                target="_blank"
                rel="noopener noreferrer"
                className="srap-blue-btn"
              >
                Ship Now
              </a>
            </div>

            <div className="srap-hero__media">
              <img
                src="https://sr-website.shiprocket.in/wp-content/uploads/2025/06/auto-part-1.webp"
                alt="banner"
              />
            </div>
          </div>
        </section>

        {/* 2. Brand Logos Strip */}
        <section className="srap-brands">
          <div className="srap-inner">
            <h2>
              Building Success Stories <br />
              with 3 Lakh+ eCommerce Brands
            </h2>
            <div className="srap-brands__grid">
              {BRAND_LOGOS.map((src, idx) => (
                <div key={`${src}-${idx}`} className="srap-brand-tile">
                  <img src={src} alt="logo" />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Quick, Safe, & Effortless Auto Parts Delivery Nationwide */}
        <section className="srap-nationwide">
          <div className="srap-inner srap-nationwide__grid">
            <div>
              <h2>
                Quick, Safe, &amp; Effortless
                <br /> Auto Parts Delivery Nationwide
              </h2>
              <p>
                Find best-in-industry auto parts delivery services with
                Shiprocket’s decades of shipping experience. Transport auto
                parts locally and over long distances safely and hassle-free in
                the shortest time.
              </p>
            </div>
            <div className="srap-nationwide__img">
              <img
                src="https://sr-website.shiprocket.in/wp-content/uploads/2025/06/safe-afforadable.webp"
                alt="img"
              />
            </div>
          </div>
        </section>

        {/* 4. Shipping Rate Calculator */}
        <section className="srap-calc">
          <div className="srap-inner">
            <h2>Shipping Rate Calculator</h2>
            <p className="srap-calc__sub">
              Courier charges vary based on package weight, delivery speed, and
              courier partner. Use our Shipping Rate Calculator to quickly check
              rates and choose the best, most cost-effective option for your
              business.
            </p>

            <div className="srap-calc__panel">
              <div className="srap-calc__form">
                <div className="srap-form-grid">
                  <div className="srap-field">
                    <label htmlFor="apPickupPin">
                      Pick-up Area Pincode <span>*</span>
                    </label>
                    <input
                      id="apPickupPin"
                      type="number"
                      placeholder="6-digit pincode"
                      value={pickupPincode}
                      onChange={(e) =>
                        setPickupPincode(e.target.value.slice(0, 6))
                      }
                    />
                  </div>

                  <div className="srap-field">
                    <label htmlFor="apDeliveryPin">
                      Delivery Area Pincode <span>*</span>
                    </label>
                    <input
                      id="apDeliveryPin"
                      type="number"
                      placeholder="6-digit pincode"
                      value={deliveryPincode}
                      onChange={(e) =>
                        setDeliveryPincode(e.target.value.slice(0, 6))
                      }
                    />
                  </div>

                  <div className="srap-field">
                    <label htmlFor="apWeight">
                      Weight <span>*</span>
                    </label>
                    <div className="srap-suffix-box">
                      <input
                        id="apWeight"
                        type="number"
                        step="0.1"
                        placeholder="Enter weight"
                        value={weightKg}
                        onChange={(e) => setWeightKg(e.target.value)}
                      />
                      <span>kg</span>
                    </div>
                  </div>

                  <div className="srap-field">
                    <label>
                      Dimensions <small>(optional)</small>
                    </label>
                    <div className="srap-dims-row">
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

                  <div className="srap-field">
                    <label>
                      Payment Mode <span>*</span>
                    </label>
                    <div className="srap-radio-row">
                      <label>
                        <input
                          type="radio"
                          name="apPayMode"
                          checked={paymentMode === "0"}
                          onChange={() => setPaymentMode("0")}
                        />
                        <span>Prepaid</span>
                      </label>
                      <label>
                        <input
                          type="radio"
                          name="apPayMode"
                          checked={paymentMode === "1"}
                          onChange={() => setPaymentMode("1")}
                        />
                        <span>Cash on Delivery</span>
                      </label>
                    </div>
                  </div>

                  <div className="srap-field">
                    <label htmlFor="apValue">Shipment Value</label>
                    <div className="srap-suffix-box">
                      <input
                        id="apValue"
                        type="number"
                        placeholder="2000"
                        value={shipmentValue}
                        onChange={(e) => setShipmentValue(e.target.value)}
                      />
                      <span>₹</span>
                    </div>
                  </div>
                </div>

                <div className="srap-calc__actions">
                  <button
                    type="button"
                    className="srap-blue-btn"
                    onClick={handleCalculateRate}
                  >
                    Calculate rates
                  </button>
                  <button
                    type="button"
                    className="srap-ghost-btn"
                    onClick={handleResetRate}
                  >
                    Reset
                  </button>
                </div>
              </div>

              <div className="srap-calc__result">
                {rateEstimate ? (
                  <div className="srap-rate-box">
                    <div className="srap-rate-meta">
                      Route: <strong>{pickupPincode || "—"}</strong> →{" "}
                      <strong>{deliveryPincode || "—"}</strong> · Chargeable:{" "}
                      <strong>{rateEstimate.chargeableKg} kg</strong>
                    </div>
                    <div className="srap-rate-cards">
                      <div className="srap-rate-card">
                        <span>Surface Cargo</span>
                        <strong>₹{rateEstimate.surfaceRate}</strong>
                      </div>
                      <div className="srap-rate-card">
                        <span>Express Air</span>
                        <strong>₹{rateEstimate.airRate}</strong>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="srap-rate-empty">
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

        {/* 5. Why Use Shiprocket's Auto Parts Courier Services */}
        <section className="srap-why">
          <div className="srap-inner">
            <h2>Why Use Shiprocket’s Auto Parts Courier Services?</h2>

            <div className="srap-why__grid">
              {WHY_USE_CARDS.map((card) => (
                <article
                  key={card.title}
                  className={`srap-why-card srap-why-card--${card.halfClass}`}
                >
                  <div className="srap-why-card__img">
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
        <section className="srap-headlines">
          <div className="srap-inner">
            <h2>Shiprocket Making Headlines</h2>
            <div className="srap-headlines__grid">
              {HEADLINE_LOGOS.map((src) => (
                <div key={src} className="srap-headline-tile">
                  <img src={src} alt="logo" />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 7. Features of Our Auto Parts Delivery Services */}
        <section className="srap-features">
          <div className="srap-inner">
            <h2>Features of Our Auto Parts Delivery Services</h2>
            <div className="srap-features__grid">
              {AUTO_FEATURES.map((feat) => (
                <article key={feat.title} className="srap-feat-card">
                  <img src={feat.icon} alt="" width={48} height={48} />
                  <h3>{feat.title}</h3>
                  <p>{feat.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 8. Our Core Strengths */}
        <section className="srap-strengths">
          <div className="srap-inner">
            <h2>Our Core Strengths</h2>
            <div className="srap-strengths__grid">
              {CORE_STRENGTHS.map((item) => (
                <div
                  key={item.boldStat + item.restText}
                  className="srap-stat-card"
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
        <section className="srap-mid-cta">
          <div className="srap-inner">
            <div className="srap-mid-cta__box">
              <h2>
                Start Shipping with Shiprocket’s <br /> Auto Parts Delivery
                Services
              </h2>
              <p>
                Whether you’re a small or high-volume shipper, Shiprocket
                simplifies auto parts delivery for you. We provide the
                <br /> best on-demand services and end-to-end shipping solutions
                to transport bulky or small shipments countrywide.
              </p>
              <a
                href="https://app.shiprocket.in/newlogin"
                target="_blank"
                rel="noopener noreferrer"
                className="srap-white-btn"
              >
                Book Shipment
              </a>
            </div>
          </div>
        </section>

        {/* 10. Discover Our Blogs */}
        <section className="srap-blogs">
          <div className="srap-inner">
            <h2>Discover Our Blogs</h2>

            <div className="srap-blogs__grid">
              {AUTO_BLOGS.map((b) => (
                <article key={b.url} className="srap-blog-card">
                  <a href={b.url} className="srap-blog-card__img">
                    <img src={b.image} alt={b.title} />
                  </a>
                  <div className="srap-blog-card__body">
                    <div className="srap-blog-meta">
                      <div className="srap-blog-cats">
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
                    <a href={b.url} className="srap-blog-link">
                      Explore Article →
                    </a>
                    <div className="srap-blog-author">
                      <a href={b.authorUrl}>
                        <img src={b.avatar} alt={b.author} />
                      </a>
                      <div>
                        <p className="srap-author-name">{b.author}</p>
                        <p className="srap-author-role">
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

        {/* 11. Check Out Our Full Range of Free Online Tools */}
        <section className="srap-tools">
          <div className="srap-inner">
            <h2>
              Check out our full range of{" "}
              <span className="srap-grad-text"> Free Online Tools </span>
            </h2>
            <div className="srap-tools__grid">
              {FREE_ONLINE_TOOLS.map((tool) => (
                <a key={tool.href} href={tool.href} className="srap-tool-card">
                  <img src={tool.image} alt="img" />
                  <h3>{tool.title}</h3>
                  <span>Know more ↗</span>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* 12. Voices of Our Sellers */}
        <section className="srap-voices">
          <div className="srap-inner">
            <h2>Voices of Our Sellers</h2>

            <div className="srap-voices-tabs">
              {SELLER_STORIES.map((st, idx) => (
                <button
                  key={st.company}
                  type="button"
                  className={`srap-voice-tab ${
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

            <div className="srap-voice-panel">
              <div className="srap-voice-panel__copy">
                <p>{activeStory.quote}</p>
                <h3>{activeStory.author}</h3>
                <h4>{activeStory.company}</h4>
              </div>
              <div className="srap-voice-panel__media">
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

        {/* 13. Frequently Asked Questions */}
        <section className="srap-faqs">
          <div className="srap-inner srap-faqs__grid">
            <div className="srap-faqs__aside">
              <h2>
                Frequently
                <br />
                asked
                <br />
                questions
              </h2>
            </div>

            <div className="srap-faq-list">
              {AUTO_FAQS.map((faq) => (
                <div key={faq.id} id={faq.id} className="srap-faq-item">
                  <strong>{faq.question}</strong>
                  <p dangerouslySetInnerHTML={{ __html: faq.answerHtml }} />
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

export default AutoParts;
