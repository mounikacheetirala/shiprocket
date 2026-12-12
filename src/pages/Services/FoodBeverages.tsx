import SiteFooter from "../../components/Layout/SiteFooter";
import SiteHeader from "../../components/Layout/SiteHeader";
import React, { useState } from "react";
import "./FoodBeverages.css";

interface FoodWhyCard {
  title: string;
  description: string;
  image: string;
  spanClass: "span-five" | "span-three-a" | "span-three-b" | "span-six";
}

interface FoodFeatureCard {
  title: string;
  description: string;
  icon: string;
}

interface CoreStrengthItem {
  boldStat: string;
  restText: string;
  image: string;
}

interface FoodBlogItem {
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

interface FoodFaqItem {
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

const WHY_NEED_CARDS: FoodWhyCard[] = [
  {
    title: "Minimised Waste and Loss",
    description:
      "Save costs by reducing perishable-items waste and loss with Shiprocket same-day delivery services.",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2025/05/weist-and-loss.webp",
    spanClass: "span-five",
  },
  {
    title: "Advance Production Planning",
    description:
      "Plan manufacturing schedules in advance, ensuring food retailers can sell products to customers before expiry dates.",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2025/05/Advance-protection-planning.webp",
    spanClass: "span-three-a",
  },
  {
    title: "Higher Customer Satisfaction",
    description:
      "Prioritise safe and timely food product deliveries with Shiprocket to delight customers.",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2025/05/Higher-customer-satisfaction.webp",
    spanClass: "span-three-b",
  },
  {
    title: "Secure Handling with Experts",
    description:
      "Manage large food & beverage shipments effortlessly with Shiprocket’s efficient team and avoid damage and spills.",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2025/05/Secure-handling-withcure.webp",
    spanClass: "span-six",
  },
  {
    title: "Capacity to Fulfill Demand Surges",
    description:
      "Scale up with Shiprocket’s food product delivery services as your orders spike, especially during seasonal or festive periods.",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2025/05/capacity-and-filling.webp",
    spanClass: "span-six",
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

const FOOD_FEATURES: FoodFeatureCard[] = [
  {
    title: "Temperature-Sensitive Shipping Labels",
    description:
      "Ensure easy identification and handling of temperature-sensitive products with our specialised labelling systems.",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2025/05/Additional_Revenue_Streams_icon.svg",
  },
  {
    title: "Eco-Friendly Delivery Options",
    description:
      "Reduce environmental impact with our green logistics solutions, including sustainable packaging variants.",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2025/05/Freshness.svg",
  },
  {
    title: "AI-Powered Route Optimisation",
    description:
      "Use advanced technology to identify the fastest and best delivery routes, save time and ensure freshness for perishable goods.",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2025/06/convinience.svg",
  },
  {
    title: "Integration with Retail and eCommerce Platforms",
    description:
      "Ensure smooth order processing and effortlessly integrate your store with Shiprocket’s user-friendly online platform.",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2025/05/Integration-with-retail-1.svg",
  },
  {
    title: "Industry-Specific Insights and Reporting",
    description:
      "Access detailed analytics and reports on delivery performance, optimise processes and improve service quality.",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2025/05/Industry-specific-insight.svg",
  },
  {
    title: "Multi-Pickup and Drop-Off Capabilities",
    description:
      "Seamlessly handle multiple deliveries with Shiprocket and optimise logistics for complex supply chains.",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2025/06/wider-reach.svg",
  },
  {
    title: "24/7 Customer Service",
    description:
      "Receive round-the-clock assistance from our support team, ensure quick issue resolution and courier food items hassle-free.",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2025/05/Instant-help.svg",
  },
  {
    title: "Customisable Delivery Options",
    description:
      "Tailor your delivery schedules to suit specific customer requirements, including flexible time slots and priority services.",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2025/06/choose.svg",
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

const FOOD_BLOGS: FoodBlogItem[] = [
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

const FOOD_FAQS: FoodFaqItem[] = [
  {
    id: "faq-question-1698815978758",
    question:
      "Can you manage high-volume orders for the food manufacturing industry?",
    answerHtml:
      "With its scalable solutions and extensive courier network, Shiprocket can easily handle large shipments, fulfilling demand surges during festive seasons or at any other time.",
  },
  {
    id: "faq-question-1698816001674",
    question:
      "Are your courier services suitable for fast food manufacturing delivery?",
    answerHtml:
      "Shiprocket’s express and same-day delivery options and AI-powered route optimisation enable fat food manufacturers to deliver food items quickly and safely.",
  },
  {
    id: "faq-question-1698816073251",
    question: "Do you provide tracking options for food manufacturing delivery?",
    answerHtml:
      "Shiprocket has a real-time tracking feature enabled for all shipments. This feature allows you to monitor your shipment and receive live status notifications via email and SMS.",
  },
  {
    id: "faq-question-1698816106332",
    question:
      "What are the cost benefits of using Shiprocket to courier food items?",
    answerHtml:
      'Shiprocket offers competitive pricing, reducing logistics costs while minimising waste and loss of perishable goods through timely deliveries. To get an estimate, use our cost calculator or <a href="https://www.shiprocket.in/contact/" target="_blank" rel="noopener noreferrer">contact our team.</a>',
  },
  {
    id: "faq-question-1698816106333",
    question: "Does Shiprocket comply with food safety regulations?",
    answerHtml:
      "Shiprocket follows industry standards for food safety and hygiene, ensuring compliance with regulations and delivering food products in perfect condition.",
  },
];

const FoodBeverage: React.FC = () => {
  const [pickupPincode, setPickupPincode] = useState<string>("110001");
  const [deliveryPincode, setDeliveryPincode] = useState<string>("122001");
  const [weightKg, setWeightKg] = useState<string>("4");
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
    <div id="page" className="srfb-page">
      {/* Top Promo Strip */}
      <div className="srfb-top-strip" role="banner">
        <div className="srfb-inner srfb-top-strip__inner">
          <p className="srfb-top-strip__text">
            <img
              src="https://sr-website.shiprocket.in/wp-content/uploads/2023/11/speaker.png"
              alt="icon"
              className="srfb-speaker-icon"
            />
            Recharge Now for <strong>&nbsp;₹500&nbsp;</strong> &amp; Get
            <strong>&nbsp;₹1000*&nbsp;</strong> In Your Wallet. Use Code:
            <strong>&nbsp;FLAT500&nbsp;</strong> | Limited Period Offer On First
            Recharge
          </p>
          <div className="srfb-top-strip__cta">
            <span className="srfb-tc">*T&amp;C Apply.</span>
            <a
              href="/pages/login"
              target="_blank"
              rel="noopener noreferrer"
              className="srfb-top-strip__link"
            >
              Signup Now
            </a>
          </div>
        </div>
      </div>

      {/* Sticky Main Header */}
      <SiteHeader />

      <main className="srfb-main">
        {/* 1. Hero Banner */}
        <section className="srfb-hero">
          <div className="srfb-inner srfb-hero__grid">
            <div className="srfb-hero__copy">
              <h1>
                Food &amp; Beverage
                <br /> Courier Services
                <br /> in India
              </h1>
              <p>
                Ensure timely and secure deliveries of food and beverages
                <br /> across India with our reliable Food &amp; Beverage Parcel
                <br /> Services.
              </p>
              <a
                href="https://app.shiprocket.in/newlogin"
                target="_blank"
                rel="noopener noreferrer"
                className="srfb-blue-btn"
              >
                Ship Now
              </a>
            </div>

            <div className="srfb-hero__media">
              <img
                src="https://sr-website.shiprocket.in/wp-content/uploads/2025/05/Banner-image.webp"
                alt="Food and beverage courier services"
              />
            </div>
          </div>
        </section>

        {/* 2. Brand Logos Strip */}
        <section className="srfb-brands">
          <div className="srfb-inner">
            <h2>
              Building Success Stories <br />
              with 3 Lakh+ eCommerce Brands
            </h2>
            <div className="srfb-brands__grid">
              {BRAND_LOGOS.map((src, idx) => (
                <div key={`${src}-${idx}`} className="srfb-brand-tile">
                  <img src={src} alt="logo" />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Best-in-Town Food & Beverage Courier Services */}
        <section className="srfb-best">
          <div className="srfb-inner srfb-best__grid">
            <div>
              <h2>
                Best-in-Town Food &amp; <br />
                Beverage Courier Services
              </h2>
              <p>
                The food manufacturing industry requires fast movement of
                perishable goods for
                <br /> smooth operations. Shiprocket, with a countrywide courier
                network and advanced
                <br /> logistics, delivers food inventory quickly to urban-crowded
                and remotest locations.
              </p>
            </div>
            <div className="srfb-best__img">
              <img
                src="https://sr-website.shiprocket.in/wp-content/uploads/2025/05/Best-in-town-food-courier-service.webp"
                alt="img"
              />
            </div>
          </div>
        </section>

        {/* 4. Shipping Rate Calculator */}
        <section className="srfb-calc">
          <div className="srfb-inner">
            <h2>Shipping Rate Calculator</h2>
            <p className="srfb-calc__sub">
              Courier charges vary based on package weight, delivery speed, and
              courier partner. Use our Shipping Rate Calculator to quickly check
              rates and choose the best, most cost-effective option for your
              business.
            </p>

            <div className="srfb-calc__panel">
              <div className="srfb-calc__form">
                <div className="srfb-form-grid">
                  <div className="srfb-field">
                    <label htmlFor="fbPickupPin">
                      Pick-up Area Pincode <span>*</span>
                    </label>
                    <input
                      id="fbPickupPin"
                      type="number"
                      placeholder="6-digit pincode"
                      value={pickupPincode}
                      onChange={(e) =>
                        setPickupPincode(e.target.value.slice(0, 6))
                      }
                    />
                  </div>

                  <div className="srfb-field">
                    <label htmlFor="fbDeliveryPin">
                      Delivery Area Pincode <span>*</span>
                    </label>
                    <input
                      id="fbDeliveryPin"
                      type="number"
                      placeholder="6-digit pincode"
                      value={deliveryPincode}
                      onChange={(e) =>
                        setDeliveryPincode(e.target.value.slice(0, 6))
                      }
                    />
                  </div>

                  <div className="srfb-field">
                    <label htmlFor="fbWeight">
                      Weight <span>*</span>
                    </label>
                    <div className="srfb-suffix-box">
                      <input
                        id="fbWeight"
                        type="number"
                        step="0.1"
                        placeholder="Enter weight"
                        value={weightKg}
                        onChange={(e) => setWeightKg(e.target.value)}
                      />
                      <span>kg</span>
                    </div>
                  </div>

                  <div className="srfb-field">
                    <label>
                      Dimensions <small>(optional)</small>
                    </label>
                    <div className="srfb-dims-row">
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

                  <div className="srfb-field">
                    <label>
                      Payment Mode <span>*</span>
                    </label>
                    <div className="srfb-radio-row">
                      <label>
                        <input
                          type="radio"
                          name="fbPayMode"
                          checked={paymentMode === "0"}
                          onChange={() => setPaymentMode("0")}
                        />
                        <span>Prepaid</span>
                      </label>
                      <label>
                        <input
                          type="radio"
                          name="fbPayMode"
                          checked={paymentMode === "1"}
                          onChange={() => setPaymentMode("1")}
                        />
                        <span>Cash on Delivery</span>
                      </label>
                    </div>
                  </div>

                  <div className="srfb-field">
                    <label htmlFor="fbValue">Shipment Value</label>
                    <div className="srfb-suffix-box">
                      <input
                        id="fbValue"
                        type="number"
                        placeholder="2000"
                        value={shipmentValue}
                        onChange={(e) => setShipmentValue(e.target.value)}
                      />
                      <span>₹</span>
                    </div>
                  </div>
                </div>

                <div className="srfb-calc__actions">
                  <button
                    type="button"
                    className="srfb-blue-btn"
                    onClick={handleCalculateRate}
                  >
                    Calculate rates
                  </button>
                  <button
                    type="button"
                    className="srfb-ghost-btn"
                    onClick={handleResetRate}
                  >
                    Reset
                  </button>
                </div>
              </div>

              <div className="srfb-calc__result">
                {rateEstimate ? (
                  <div className="srfb-rate-box">
                    <div className="srfb-rate-meta">
                      Route: <strong>{pickupPincode || "—"}</strong> →{" "}
                      <strong>{deliveryPincode || "—"}</strong> · Chargeable:{" "}
                      <strong>{rateEstimate.chargeableKg} kg</strong>
                    </div>
                    <div className="srfb-rate-cards">
                      <div className="srfb-rate-card">
                        <span>Surface</span>
                        <strong>₹{rateEstimate.surfaceRate}</strong>
                      </div>
                      <div className="srfb-rate-card">
                        <span>Express Air</span>
                        <strong>₹{rateEstimate.airRate}</strong>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="srfb-rate-empty">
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

        {/* 5. Why Do You Need Shiprocket's Food & Beverage Courier Services */}
        <section className="srfb-why">
          <div className="srfb-inner">
            <div className="srfb-why__head">
              <h2>
                Why Do You Need Shiprocket’s <br /> Food &amp; Beverage Courier
                Services?
              </h2>
              <p>
                Choose Shiprocket’s efficient, quick, and fully optimised food
                &amp; beverage courier delivery services to be at the top of your
                game.
              </p>
            </div>

            <div className="srfb-why__grid">
              {WHY_NEED_CARDS.map((card) => (
                <article
                  key={card.title}
                  className={`srfb-why-card srfb-why-card--${card.spanClass}`}
                >
                  <h3>{card.title}</h3>
                  <p>{card.description}</p>
                  <div className="srfb-why-card__img">
                    <img src={card.image} alt="" />
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 6. Shiprocket Making Headlines */}
        <section className="srfb-headlines">
          <div className="srfb-inner">
            <h2>Shiprocket Making Headlines</h2>
            <div className="srfb-headlines__grid">
              {HEADLINE_LOGOS.map((src) => (
                <div key={src} className="srfb-headline-tile">
                  <img src={src} alt="logo" />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 7. Features of Shiprocket Food Products Delivery Service */}
        <section className="srfb-features">
          <div className="srfb-inner">
            <div className="srfb-features__head">
              <h2>Features of Shiprocket Food Products Delivery Service</h2>
              <p>
                Shiprocket offers additional specialised features to complement
                its core services, ensuring the food manufacturing industry can
                meet
                <br /> its logistics needs precisely and efficiently.
              </p>
            </div>

            <div className="srfb-features__grid">
              {FOOD_FEATURES.map((feat) => (
                <article key={feat.title} className="srfb-feat-card">
                  <img src={feat.icon} alt="" width={48} height={48} />
                  <h3>{feat.title}</h3>
                  <p>{feat.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 8. Our Core Strengths */}
        <section className="srfb-strengths">
          <div className="srfb-inner">
            <h2>Our Core Strengths</h2>
            <div className="srfb-strengths__grid">
              {CORE_STRENGTHS.map((item) => (
                <div
                  key={item.boldStat + item.restText}
                  className="srfb-stat-card"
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
        <section className="srfb-mid-cta">
          <div className="srfb-inner">
            <div className="srfb-mid-cta__box">
              <h2>
                Build a Food &amp; Beverage Empire with <br />
                Shiprocket’s Impeccable Courier Services
              </h2>
              <p>
                Shiprocket meets your food product delivery needs with care,
                efficiency, and innovation.
                <br /> Deliver with confidence and maintain a competitive edge in
                the fast-food manufacturing market.
              </p>
              <a
                href="/pages/login"
                target="_blank"
                rel="noopener noreferrer"
                className="srfb-white-btn"
              >
                Sign Up Now
              </a>
            </div>
          </div>
        </section>

        {/* 10. Discover Our Blogs */}
        <section className="srfb-blogs">
          <div className="srfb-inner">
            <h2>Discover Our Blogs</h2>

            <div className="srfb-blogs__grid">
              {FOOD_BLOGS.map((b) => (
                <article key={b.url} className="srfb-blog-card">
                  <a href={b.url} className="srfb-blog-card__img">
                    <img src={b.image} alt={b.title} />
                  </a>
                  <div className="srfb-blog-card__body">
                    <div className="srfb-blog-meta">
                      <div className="srfb-blog-cats">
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
                    <a href={b.url} className="srfb-blog-link">
                      Explore Article →
                    </a>
                    <div className="srfb-blog-author">
                      <a href={b.authorUrl}>
                        <img src={b.avatar} alt={b.author} />
                      </a>
                      <div>
                        <p className="srfb-author-name">{b.author}</p>
                        <p className="srfb-author-role">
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
        <section className="srfb-tools">
          <div className="srfb-inner">
            <h2>
              Check out our full range of{" "}
              <span className="srfb-grad-text"> Free Online Tools </span>
            </h2>
            <div className="srfb-tools__grid">
              {FREE_ONLINE_TOOLS.map((tool) => (
                <a key={tool.href} href={tool.href} className="srfb-tool-card">
                  <img src={tool.image} alt="img" />
                  <h3>{tool.title}</h3>
                  <span>Know more ↗</span>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* 12. Voices of Our Sellers */}
        <section className="srfb-voices">
          <div className="srfb-inner">
            <h2>Voices of Our Sellers</h2>

            <div className="srfb-voices-tabs">
              {SELLER_STORIES.map((st, idx) => (
                <button
                  key={st.company}
                  type="button"
                  className={`srfb-voice-tab ${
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

            <div className="srfb-voice-panel">
              <div className="srfb-voice-panel__copy">
                <p>{activeStory.quote}</p>
                <h3>{activeStory.author}</h3>
                <h4>{activeStory.company}</h4>
              </div>
              <div className="srfb-voice-panel__media">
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
        <section className="srfb-faqs">
          <div className="srfb-inner srfb-faqs__grid">
            <div className="srfb-faqs__aside">
              <h2>
                Frequently
                <br />
                asked
                <br />
                questions
              </h2>
            </div>

            <div className="srfb-faq-list">
              {FOOD_FAQS.map((faq) => (
                <div key={faq.id} id={faq.id} className="srfb-faq-item">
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

export default FoodBeverage;
