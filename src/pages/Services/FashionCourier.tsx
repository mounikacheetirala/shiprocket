import SiteFooter from "../../components/Layout/SiteFooter";
import SiteHeader from "../../components/Layout/SiteHeader";
import React, { useState } from "react";
import "./FashionCourier.css";

interface FashionWhyCard {
  title: string;
  description: string;
  image: string;
  spanClass: "span-five" | "span-three-a" | "span-three-b" | "span-six";
}

interface FashionLeaderCard {
  title: string;
  description: string;
  icon: string;
}

interface CoreStrengthItem {
  boldStat: string;
  restText: string;
  image: string;
}

interface FashionBlogItem {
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

interface FashionFaqItem {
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

const WHY_CHOOSE_FASHION_CARDS: FashionWhyCard[] = [
  {
    title: "AI-Powered Shipping Platform",
    description:
      "We use advanced AI technology to streamline everything from clothes shipping to tracking. Our platform offers automated workflows, smart AI-based analytics, and real-time tracking to ensure smooth fashion logistics. Plus, our system even recommends the best couriers for your needs.",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2025/05/Ai-powered.webp",
    spanClass: "span-five",
  },
  {
    title: "Tailored Fashion Delivery Solutions",
    description:
      "We know fashion isn’t one-size-fits-all. That’s why our fashion delivery services are flexible and versatile, designed to meet the needs of every fashion business.",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2025/05/fasion-delivery-solution.webp",
    spanClass: "span-three-a",
  },
  {
    title: "Pan-India Courier Network",
    description:
      "Our fashion logistics network covers over 19000+ pin codes, from big cities to the most remote corners of India. That means you can get your online clothes delivered anywhere, no matter where your customers are.",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2025/05/Pan-india-courier.webp",
    spanClass: "span-three-b",
  },
  {
    title: "Overnight Clothes Delivery",
    description:
      "Our same/next-day fashion delivery services cover multiple locations nationwide. We’re here to help ensure your customers get their orders on time, every time—even for last-minute needs.",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2025/05/overnight-courier-delivery.webp",
    spanClass: "span-three-a",
  },
  {
    title: "Transparent & Competitive Pricing",
    description:
      "Our fashion courier services come at affordable prices—without any hidden fees. You can save up to 40% on your shipping costs without compromising on service quality.",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2025/05/Transparent-and-competative.webp",
    spanClass: "span-three-b",
  },
  {
    title: "Marketplace Integrations for Fashion Brands",
    description:
      "Selling on multiple platforms? No problem. Shiprocket integrates seamlessly with leading marketplaces and online stores. You can easily manage your orders, shipments, and returns from a single platform—no need to juggle between multiple tools.",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2025/05/Market-place-integration.webp",
    spanClass: "span-five",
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

const FASHION_LEADER_CARDS: FashionLeaderCard[] = [
  {
    title: "Efficient Package Handling",
    description:
      "We have strict packaging and handling processes in place. Every shipment is treated with care so it arrives at your customer’s door in perfect condition.",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2025/06/careful-handling.svg",
  },
  {
    title: "Fastest & Reliable Delivery Options",
    description:
      "Choose from same-day, next-day, express, or standard delivery options based on your business requirements.",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2025/06/fast-ever.svg",
  },
  {
    title: "Round-the-clock Assistance",
    description:
      "Our customer support team is here 24/7 to help you resolve any issues and ensure a hassle-free delivery experience.",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2025/05/round-the-clock.svg",
  },
  {
    title: "12+ Channel Integrations",
    description:
      "Easily integrate Shiprocket with your shopping carts and marketplaces to sync your inventory and orders.",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2025/06/find-amout.svg",
  },
  {
    title: "Multiple Order Creation",
    description:
      "Handle order surges easily by adding multiple orders instantly on the Shiprocket dashboard.",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2025/06/choose.svg",
  },
  {
    title: "AI-enabled NDR Redressal",
    description:
      "Our AI assistant streamlines delivery validation and reattempts to improve efficiency and reduce delays.",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2025/05/AI-enabled.svg",
  },
  {
    title: "Automated Courier recommendation",
    description:
      "Our AI-driven platform recommends the most suitable courier partner for each shipment to improve your shipping efficiency.",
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

const FASHION_BLOGS: FashionBlogItem[] = [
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

const FASHION_FAQS: FashionFaqItem[] = [
  {
    id: "faq-question-1698815978758",
    question:
      "What kind of fashion items can I transport through Shiprocket?",
    answer:
      "You can ship almost anything, from everyday wear to high-end couture. We ensure your garments are carefully packed and delivered in perfect condition.",
  },
  {
    id: "faq-question-1698816001674",
    question: "Can I track my shipments?",
    answer:
      "You can track your shipments in real-time, with live status updates sent to you via email and SMS throughout the journey.",
  },
  {
    id: "faq-question-1698816073251",
    question: "How do you handle delicate or high-value garments?",
    answer:
      "We take special care with delicate or high-value garments by using premium packaging and handling. For added peace of mind, we also offer insurance options for valuable deliveries.",
  },
  {
    id: "faq-question-1698816106382",
    question:
      "Can small boutique owners use Shiprocket’s fashion courier services?",
    answer:
      "Yes! Shiprocket handles shipments for fashion businesses of all sizes, from small boutiques to large luxury brands. Our flexible, affordable, and fast delivery options can help boutique owners expand their reach across the country.",
  },
  {
    id: "faq-question-1698816106332",
    question: "Can Shiprocket connect with my eCommerce store?",
    answer:
      "Shiprocket easily integrates with popular eCommerce platforms and marketplaces, so you can manage your orders and deliveries from one place without any hassle.",
  },
];

const FashionCourier: React.FC = () => {
  const [pickupPincode, setPickupPincode] = useState<string>("110001");
  const [deliveryPincode, setDeliveryPincode] = useState<string>("122001");
  const [weightKg, setWeightKg] = useState<string>("1.5");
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
    <div id="page" className="srf-page">
      {/* Top Promo Strip */}
      <div className="srf-top-strip" role="banner">
        <div className="srf-inner srfb-top-strip__inner">
          <p className="srf-top-strip__text">
            <img
              src="https://sr-website.shiprocket.in/wp-content/uploads/2023/11/speaker.png"
              alt="icon"
              className="srf-speaker-icon"
            />
            Recharge Now for <strong>&nbsp;₹500&nbsp;</strong> &amp; Get
            <strong>&nbsp;₹1000*&nbsp;</strong> In Your Wallet. Use Code:
            <strong>&nbsp;FLAT500&nbsp;</strong> | Limited Period Offer On First
            Recharge
          </p>
          <div className="srf-top-strip__cta">
            <span className="srf-tc">*T&amp;C Apply.</span>
            <a
              href="/pages/login"
              target="_blank"
              rel="noopener noreferrer"
              className="srf-top-strip__link"
            >
              Signup Now
            </a>
          </div>
        </div>
      </div>

      {/* Sticky Main Header */}
      <SiteHeader />

      <main className="srf-main">
        {/* 1. Hero Banner */}
        <section className="srf-hero">
          <div className="srf-inner srf-hero__grid">
            <div className="srf-hero__copy">
              <h1>
                Fashion Courier
                <br /> Services
                <br />
                in India
              </h1>
              <p>
                Make timely deliveries of fashion products anywhere
                <br /> in India with our reliable fashion courier services.
              </p>
              <a
                href="https://app.shiprocket.in/newlogin"
                target="_blank"
                rel="noopener noreferrer"
                className="srf-blue-btn"
              >
                Ship Now
              </a>
            </div>

            <div className="srf-hero__media">
              <img
                src="https://sr-website.shiprocket.in/wp-content/uploads/2025/05/Fashion-currier-banner.webp"
                alt="Fashion courier services"
              />
            </div>
          </div>
        </section>

        {/* 2. Brand Logos Strip */}
        <section className="srf-brands">
          <div className="srf-inner">
            <h2>
              Building Success Stories <br />
              with 3 Lakh+ eCommerce Brands
            </h2>
            <div className="srf-brands__grid">
              {BRAND_LOGOS.map((src, idx) => (
                <div key={`${src}-${idx}`} className="srf-brand-tile">
                  <img src={src} alt="logo" />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Seamless & Swift Fashion Courier Service */}
        <section className="srf-seamless">
          <div className="srf-inner srf-seamless__grid">
            <div>
              <h2>
                Seamless &amp; Swift Fashion <br />
                Courier Service
              </h2>
              <p>
                Fashion is an art, and so is delivering it! Shiprocket ensures
                your garments reach your <br />
                customers’ doorstep in pristine condition, offering the fastest
                online clothing delivery
                <br />
                experience.
              </p>
            </div>
            <div className="srf-seamless__img">
              <img
                src="https://sr-website.shiprocket.in/wp-content/uploads/2025/05/Seamless-fasion-courier-service.webp"
                alt="img"
              />
            </div>
          </div>
        </section>

        {/* 4. Shipping Rate Calculator */}
        <section className="srf-calc">
          <div className="srf-inner">
            <h2>Shipping Rate Calculator</h2>
            <p className="srf-calc__sub">
              Courier charges vary based on package weight, delivery speed, and
              courier partner. Use our Shipping Rate Calculator to quickly check
              rates and choose the best, most cost-effective option for your
              business.
            </p>

            <div className="srf-calc__panel">
              <div className="srf-calc__form">
                <div className="srf-form-grid">
                  <div className="srf-field">
                    <label htmlFor="fashPickupPin">
                      Pick-up Area Pincode <span>*</span>
                    </label>
                    <input
                      id="fashPickupPin"
                      type="number"
                      placeholder="6-digit pincode"
                      value={pickupPincode}
                      onChange={(e) =>
                        setPickupPincode(e.target.value.slice(0, 6))
                      }
                    />
                  </div>

                  <div className="srf-field">
                    <label htmlFor="fashDeliveryPin">
                      Delivery Area Pincode <span>*</span>
                    </label>
                    <input
                      id="fashDeliveryPin"
                      type="number"
                      placeholder="6-digit pincode"
                      value={deliveryPincode}
                      onChange={(e) =>
                        setDeliveryPincode(e.target.value.slice(0, 6))
                      }
                    />
                  </div>

                  <div className="srf-field">
                    <label htmlFor="fashWeight">
                      Weight <span>*</span>
                    </label>
                    <div className="srf-suffix-box">
                      <input
                        id="fashWeight"
                        type="number"
                        step="0.1"
                        placeholder="Enter weight"
                        value={weightKg}
                        onChange={(e) => setWeightKg(e.target.value)}
                      />
                      <span>kg</span>
                    </div>
                  </div>

                  <div className="srf-field">
                    <label>
                      Dimensions <small>(optional)</small>
                    </label>
                    <div className="srf-dims-row">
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

                  <div className="srf-field">
                    <label>
                      Payment Mode <span>*</span>
                    </label>
                    <div className="srf-radio-row">
                      <label>
                        <input
                          type="radio"
                          name="fashPayMode"
                          checked={paymentMode === "0"}
                          onChange={() => setPaymentMode("0")}
                        />
                        <span>Prepaid</span>
                      </label>
                      <label>
                        <input
                          type="radio"
                          name="fashPayMode"
                          checked={paymentMode === "1"}
                          onChange={() => setPaymentMode("1")}
                        />
                        <span>Cash on Delivery</span>
                      </label>
                    </div>
                  </div>

                  <div className="srf-field">
                    <label htmlFor="fashValue">Shipment Value</label>
                    <div className="srf-suffix-box">
                      <input
                        id="fashValue"
                        type="number"
                        placeholder="2000"
                        value={shipmentValue}
                        onChange={(e) => setShipmentValue(e.target.value)}
                      />
                      <span>₹</span>
                    </div>
                  </div>
                </div>

                <div className="srf-calc__actions">
                  <button
                    type="button"
                    className="srf-blue-btn"
                    onClick={handleCalculateRate}
                  >
                    Calculate rates
                  </button>
                  <button
                    type="button"
                    className="srf-ghost-btn"
                    onClick={handleResetRate}
                  >
                    Reset
                  </button>
                </div>
              </div>

              <div className="srf-calc__result">
                {rateEstimate ? (
                  <div className="srf-rate-box">
                    <div className="srf-rate-meta">
                      Route: <strong>{pickupPincode || "—"}</strong> →{" "}
                      <strong>{deliveryPincode || "—"}</strong> · Chargeable:{" "}
                      <strong>{rateEstimate.chargeableKg} kg</strong>
                    </div>
                    <div className="srf-rate-cards">
                      <div className="srf-rate-card">
                        <span>Surface</span>
                        <strong>₹{rateEstimate.surfaceRate}</strong>
                      </div>
                      <div className="srf-rate-card">
                        <span>Express Air</span>
                        <strong>₹{rateEstimate.airRate}</strong>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="srf-rate-empty">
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

        {/* 5. Why Choose Shiprocket for Fashion Courier Services */}
        <section className="srf-why">
          <div className="srf-inner">
            <div className="srf-why__head">
              <h2>
                Why Choose Shiprocket <br /> for Fashion Courier Services?
              </h2>
              <p>
                We understand the unique logistics demands of businesses in the
                fashion industry. Our services focus on quick shipping,
                <br /> high-quality service, and customer satisfaction. These are
                the key pillars that drive our fashion delivery services.
              </p>
            </div>

            <div className="srf-why__grid">
              {WHY_CHOOSE_FASHION_CARDS.map((card) => (
                <article
                  key={card.title}
                  className={`srf-why-card srf-why-card--${card.spanClass}`}
                >
                  <div className="srf-why-card__img">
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
        <section className="srf-headlines">
          <div className="srf-inner">
            <h2>Shiprocket Making Headlines</h2>
            <div className="srf-headlines__grid">
              {HEADLINE_LOGOS.map((src) => (
                <div key={src} className="srf-headline-tile">
                  <img src={src} alt="logo" />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 7. What Makes Shiprocket a Leader in Fashion Logistics */}
        <section className="srf-leader">
          <div className="srf-inner">
            <div className="srf-leader__head">
              <h2>What Makes Shiprocket a Leader in Fashion Logistics?</h2>
              <p>
                We make your business’s fashion logistics faster, smarter, and
                more efficient.
              </p>
            </div>

            <div className="srf-leader__grid">
              {FASHION_LEADER_CARDS.map((feat) => (
                <article key={feat.title} className="srf-leader-card">
                  <img src={feat.icon} alt="" width={48} height={48} />
                  <h3>{feat.title}</h3>
                  <p>{feat.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 8. Our Core Strengths */}
        <section className="srf-strengths">
          <div className="srf-inner">
            <h2>Our Core Strengths</h2>
            <div className="srf-strengths__grid">
              {CORE_STRENGTHS.map((item) => (
                <div
                  key={item.boldStat + item.restText}
                  className="srf-stat-card"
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
        <section className="srf-mid-cta">
          <div className="srf-inner">
            <div className="srf-mid-cta__box">
              <h2>
                Get Started with Shiprocket
                <br /> Fashion Courier Services
              </h2>
              <p>
                Ready to streamline your fashion logistics? Sign up on
                Shiprocket’s platform for a seamless clothes delivery experience.
              </p>
              <a
                href="/pages/login"
                target="_blank"
                rel="noopener noreferrer"
                className="srf-white-btn"
              >
                Sign Up Now
              </a>
            </div>
          </div>
        </section>

        {/* 10. Discover Our Blogs */}
        <section className="srf-blogs">
          <div className="srf-inner">
            <h2>Discover Our Blogs</h2>

            <div className="srf-blogs__grid">
              {FASHION_BLOGS.map((b) => (
                <article key={b.url} className="srf-blog-card">
                  <a href={b.url} className="srf-blog-card__img">
                    <img src={b.image} alt={b.title} />
                  </a>
                  <div className="srf-blog-card__body">
                    <div className="srf-blog-meta">
                      <div className="srf-blog-cats">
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
                    <a href={b.url} className="srf-blog-link">
                      Explore Article →
                    </a>
                    <div className="srf-blog-author">
                      <a href={b.authorUrl}>
                        <img src={b.avatar} alt={b.author} />
                      </a>
                      <div>
                        <p className="srf-author-name">{b.author}</p>
                        <p className="srf-author-role">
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
        <section className="srf-tools">
          <div className="srf-inner">
            <h2>
              Check out our full range of{" "}
              <span className="srf-grad-text"> Free Online Tools </span>
            </h2>
            <div className="srf-tools__grid">
              {FREE_ONLINE_TOOLS.map((tool) => (
                <a key={tool.href} href={tool.href} className="srf-tool-card">
                  <img src={tool.image} alt="img" />
                  <h3>{tool.title}</h3>
                  <span>Know more ↗</span>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* 12. Voices of Our Sellers */}
        <section className="srf-voices">
          <div className="srf-inner">
            <h2>Voices of Our Sellers</h2>

            <div className="srf-voices-tabs">
              {SELLER_STORIES.map((st, idx) => (
                <button
                  key={st.company}
                  type="button"
                  className={`srf-voice-tab ${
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

            <div className="srf-voice-panel">
              <div className="srf-voice-panel__copy">
                <p>{activeStory.quote}</p>
                <h3>{activeStory.author}</h3>
                <h4>{activeStory.company}</h4>
              </div>
              <div className="srf-voice-panel__media">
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
        <section className="srf-faqs">
          <div className="srf-inner srf-faqs__grid">
            <div className="srf-faqs__aside">
              <h2>
                Frequently
                <br />
                asked
                <br />
                questions
              </h2>
            </div>

            <div className="srf-faq-list">
              {FASHION_FAQS.map((faq) => (
                <div key={faq.id} id={faq.id} className="srf-faq-item">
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

export default FashionCourier;
