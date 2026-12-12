import SiteFooter from "../../components/Layout/SiteFooter";
import SiteHeader from "../../components/Layout/SiteHeader";
import React, { useState } from "react";
import "./CourierinMumbai.css";

interface MumbaiWhyCard {
  title: string;
  description: string;
  icon: string;
}

interface CoreStrengthItem {
  boldStat: string;
  restText: string;
  image: string;
}

interface ThreeStepItem {
  stepTitle: string;
  stepDesc: string;
  image: string;
}

interface MumbaiServiceFeature {
  title: string;
  description: string;
}

interface CourierPartnerCard {
  name: string;
  logo: string;
  description: string;
  integrateHref: string;
}

interface PopularCityLink {
  label: string;
  href: string;
}

interface MumbaiBlogItem {
  title: string;
  category: { name: string; href: string };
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

interface MumbaiFaqItem {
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

const MUMBAI_WHY_CARDS: MumbaiWhyCard[] = [
  {
    title: "Speed Meets Savings",
    description:
      "We offer affordable courier services in mumbai with the fastest delivery options available.",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2025/05/Speed-meet-saving.svg",
  },
  {
    title: "Ship Anywhere, Anytime",
    description:
      "With a network spanning 19,000+ unique pin codes, your package is always in safe hands.",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2025/05/Ship-anyware.svg",
  },
  {
    title: "Multiple Shipping Modes",
    description:
      "Express, standard, or economy—choose the option that fits your needs best.",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2025/05/Multiple-shipping-modes.svg",
  },
  {
    title: "Live Tracking at Your Fingertips",
    description:
      "Stay updated with real-time tracking and notifications via SMS and email.",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2025/04/Track-your-orders.png",
  },
  {
    title: "Hassle-Free Pickup & Delivery",
    description:
      "Enjoy doorstep pickup with our seamless courier delivery services in mumbai.",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2025/05/Group-28047.svg",
  },
  {
    title: "Several Courier Partners for Flexibility",
    description:
      "Find the best prices and service for each package by comparing and selecting from several courier providers.",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2025/05/Saveral-flaxibilty.svg",
  },
  {
    title: "Intelligent Rate Calculator for Economical Shipping",
    description:
      "Use our AI-powered rate calculator to find your packages' most economical shipping choices and save money.",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2025/05/Intelligent-rate-calculator.svg",
  },
  {
    title: "Simple Integration with Your Web-Based Store",
    description:
      "Integrate Shiprocket with your eCommerce company to enable automatic tracking and shipping.",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2025/05/Simple-integration.svg",
  },
  {
    title: "COD Available to Increase Sales",
    description:
      "By providing cash-on-delivery (COD) services, you may boost conversions and build client trust in your business.",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2025/05/Cash-on-delivery-1.svg",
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

const THREE_STEPS: ThreeStepItem[] = [
  {
    stepTitle: "Sign Up & Schedule Pickup",
    stepDesc: "Enter shipment details and select a courier partner.",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2025/05/How-shiprocket-work_1.webp",
  },
  {
    stepTitle: "Pack & Ship",
    stepDesc: "Print the shipping label, pack your parcel, and hand it over.",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2025/05/How-shiprocket-work_2.webp",
  },
  {
    stepTitle: "Track & Relax",
    stepDesc:
      "Monitor real-time updates until your shipment reaches its destination.",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2025/05/How-shiprocket_3.webp",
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

const MUMBAI_DELIVERY_FEATURES: MumbaiServiceFeature[] = [
  {
    title: "Local Coverage",
    description: "Extensive delivery network across all Mumbai zones.",
  },
  {
    title: "Delivery Speed",
    description: "Same-day and next-day options available.",
  },
  {
    title: "Package Security",
    description: "Ensured safe handling and secure transit.",
  },
  {
    title: "Tracking System",
    description: "Real-time updates for complete visibility.",
  },
  {
    title: "Pickup Flexibility",
    description: "Scheduled pickups for your convenience.",
  },
];

const COURIER_PARTNERS: CourierPartnerCard[] = [
  {
    name: "India Post",
    logo: "https://sr-website.shiprocket.in/wp-content/uploads/2025/05/Frame-1707478616.svg",
    description:
      "India Post is the official postal system and courier service provider of India and the trade name of the Department of Post (DoP). Founded in 1854, India Post has played a crucial role in the country's socio-economic development. The postal system is government-operated and provides a wide range of services, including mail parcel services and logistics services for eCommerce businesses. The DoP has over 1,55,000 post offices, making it the largest postal network worldwide.",
    integrateHref: "/carrier-integrations/india-post/",
  },
  {
    name: "Delhivery",
    logo: "https://sr-website.shiprocket.in/wp-content/uploads/2025/05/Frame-1707478619.svg",
    description:
      "Delhivery is one of the top 10 logistics providers in mumbai, India. Through a network of 18,500 + pin codes and state-of-art technological integrations, Delhivery aims to provide the most seamless logistics operations to its customers. It is widely popular for providing a variety of express delivery solutions such as on-demand, same-day, and next-day delivery.",
    integrateHref: "/carrier-integrations/delhivery/",
  },
  {
    name: "DTDC",
    logo: "https://sr-website.shiprocket.in/wp-content/uploads/2025/05/Frame-1707478618.svg",
    description:
      "Founded in 1990, DTDC (Desk to Desk Courier & Cargo) is a leading full-service logistics provider in mumbai, India. DTDC started its journey as a homegrown courier company and has now grown to serve over 14000 pin codes in India. DTDC makes use of efficient technological integrations to facilitate a seamless delivery experience.",
    integrateHref: "/carrier-integrations/dtdc/",
  },
  {
    name: "Blue Dart",
    logo: "https://sr-website.shiprocket.in/wp-content/uploads/2025/05/bluedart.svg",
    description:
      "Another top courier provider in mumbai, India, Blue Dart, offers excellence in secure and reliable delivery in over 55,400 locations in India. With seamless technological integrations and high-quality delivery to customers, Blue Dart has now built its name as a renowned courier service provider in India. A household name for affordable delivery services, Blue Dart, has expanded its services to global shipping as well.",
    integrateHref: "/carrier-integrations/bluedart/",
  },
  {
    name: "Gati",
    logo: "https://sr-website.shiprocket.in/wp-content/uploads/2025/05/gati.svg",
    description:
      "Founded in 1989, Gati Limited provides end-to-end supply chain solutions and express distribution. It aims to provide premium services to small businesses at affordable rates. Currently serving over 19000+ pin codes and reaching 735 out of 739 districts in India, Gati is a top choice for many retailers in gurgaon, India.",
    integrateHref: "/carrier-integrations/gati/",
  },
  {
    name: "XpressBees",
    logo: "https://sr-website.shiprocket.in/wp-content/uploads/2025/05/xpressbees.svg",
    description:
      "Founded in 2015 in Pune, India, XpressBees has witnessed extraordinary growth in the expansion of its warehousing and courier facility. Famously known for its incredible supply chain solutions, XpressBees does not disappoint when it comes to delivering your orders on time. Some popular brands using Xpressbees are Bajaj Finserv, Bewakoof, Purple, TATA Cliq, etc.",
    integrateHref: "/carrier-integrations/xpressbees/",
  },
  {
    name: "Dotzot",
    logo: "https://sr-website.shiprocket.in/wp-content/uploads/2025/05/dotzot.svg",
    description:
      "Dotzot is DTDC’s dedicated service for eCommerce businesses. From order collection to packaging and delivery, Dotzot provides a full-service solution to businesses. Among a long list of services, its next-day delivery in metro cities; is what gives Dotzot a competitive edge.",
    integrateHref: "/carrier-integrations/dotzot/",
  },
  {
    name: "ShadowFax",
    logo: "https://sr-website.shiprocket.in/wp-content/uploads/2025/05/transparent_shadowfax-1.svg",
    description:
      "Founded in 2015, ShadowFax specializes in eCommerce and hyperlocal services. From forward to reverse shipments, ShadowFax takes care of every aspect of shipping products at the lowest cost. Through a customer-first approach and continuous innovation, ShadowFax continues to be a top choice for many retailers in gurgaon, India.",
    integrateHref: "/carrier-integrations/shadowfax/",
  },
  {
    name: "EKart Logistics",
    logo: "https://sr-website.shiprocket.in/wp-content/uploads/2025/05/ekart.svg",
    description:
      "eKart started as an in-house supply chain solution for Flipkart and has now evolved into an independent logistics company. Founded in 2009, eKart Logistics has consistently outmaneuvered other companies in speed, excellence, and variability. With smart tech-enabled tracking and API-driven integrations, eKart surpasses all its consumer's expectations.",
    integrateHref: "/carrier-integrations/ekart/",
  },
  {
    name: "Blitz",
    logo: "https://sr-website.shiprocket.in/wp-content/uploads/2025/05/blitz.svg",
    description:
      "Blitz is a same-day delivery platform that helps eCommerce businesses and other MSMEs accelerate sales, boost retention, and delight customers at every step of the way.",
    integrateHref: "#",
  },
];

const QUOTE_TODAY_FEATURES: MumbaiServiceFeature[] = [
  {
    title: "Cost-Effective",
    description: "Competitive pricing without compromising quality.",
  },
  {
    title: "Dedicated Support",
    description: "Expert team ready to assist with queries.",
  },
  {
    title: "Timely Deliveries",
    description: "Meet deadlines with dependable scheduling.",
  },
  {
    title: "Custom Solutions",
    description: "Tailored services for unique requirements.",
  },
  {
    title: "Business Growth",
    description: "Streamline logistics, boost efficiency.",
  },
];

const POPULAR_CITIES: PopularCityLink[] = [
  {
    label: "Best Courier Services in Banka",
    href: "/courier-services-in-banka/",
  },
  {
    label: "Best Courier Services in Arwal",
    href: "/courier-services-in-arwal/",
  },
  {
    label: "Best Courier Services in Berhampur",
    href: "/courier-services-in-berhampur/",
  },
  {
    label: "Best Courier Services in Baghpat",
    href: "/courier-services-in-baghpat/",
  },
  {
    label: "Best Courier Services in Banswara",
    href: "/courier-services-in-banswara/",
  },
  {
    label: "Best Courier Services in Panjim",
    href: "/courier-services-in-panjim/",
  },
  {
    label: "Best Courier Services in Silchar",
    href: "/courier-services-in-silchar/",
  },
  {
    label: "Best Courier Services in Varanasi",
    href: "/courier-services-in-varanasi/",
  },
  {
    label: "Best Courier Services in Marathahalli",
    href: "/courier-services-in-marathahalli/",
  },
  {
    label: "Best Courier Services in Leh",
    href: "/courier-services-in-leh/",
  },
  {
    label: "Best Courier Services in Ahmednagar",
    href: "/courier-services-in-ahmednagar/",
  },
  {
    label: "Best Courier Services in Ernakulam",
    href: "/courier-services-in-ernakulam/",
  },
];

const MUMBAI_BLOGS: MumbaiBlogItem[] = [
  {
    title: "What is a Channel Strategy? A Complete Beginner’s Guide",
    category: {
      name: "Shiprocket",
      href: "https://www.shiprocket.in/blog/category/shiprocket/",
    },
    readTime: "8 min read",
    date: "December 9, 2026",
    author: "Abhijeet",
    role: "Team @ Shiprocket",
    avatar: "",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2026/12/What-is-a-Channel-Strategy-1.webp",
    url: "https://www.shiprocket.in/blog/what-is-a-channel-strategy-a-complete-beginners-guide/",
    authorUrl: "https://www.shiprocket.in/blog/author/abhijeet/",
  },
  {
    title: "DTG Printing Explained: Process, Benefits and Common Uses",
    category: {
      name: "Shiprocket",
      href: "https://www.shiprocket.in/blog/category/shiprocket/",
    },
    readTime: "8 min read",
    date: "December 9, 2026",
    author: "Sahil Bajaj",
    role: "Senior Specialist @ Shiprocket",
    avatar:
      "https://sr-website.shiprocket.in/wp-content/uploads/2023/09/saahil-150x150.png",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2026/12/DTG-Printing-Explained.webp",
    url: "https://www.shiprocket.in/blog/dtg-printing-explained-process-benefits-and-common-uses/",
    authorUrl: "https://www.shiprocket.in/blog/author/sahil-bajaj/",
  },
  {
    title:
      "Automated Loyalty Programme: Proven Strategies to Retain Customers and Grow Sales",
    category: {
      name: "Shiprocket Quick",
      href: "/quick-blog",
    },
    readTime: "9 min read",
    date: "December 9, 2026",
    author: "Sanjay Kumar Negi",
    role: "Assoc Dir @ Shiprocket",
    avatar:
      "https://sr-website.shiprocket.in/wp-content/uploads/2022/12/Sanjay-Negi.jpeg",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2026/12/Loyalty-programme.webp",
    url: "https://www.shiprocket.in/blog/automated-loyalty-programme/",
    authorUrl: "https://www.shiprocket.in/blog/author/sanjay-negi/",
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
    author: "Riya Pant - Founder",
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
    author: "Santosh Kakkirala - Manager, Operations",
    company: "Phool",
    thumbImage:
      "https://sr-website.shiprocket.in/wp-content/uploads/2024/11/mYKY_CJglE8-HD-1.jpg",
    videoUrl: "https://www.youtube.com/watch?v=mYKY_CJglE8",
  },
  {
    brandLogo:
      "https://sr-website.shiprocket.in/wp-content/uploads/2024/11/The-Platnum-Black.png",
    quote:
      "I’ve been using ShiprocketX to ship my orders to the USA and UK, and it’s been a smooth experience. The platform is super easy to use—I can create shipping labels, track packages and handle orders without any hassle. Plus, it connects well with major eCommerce platforms, which really saves me time.",
    author: "Abhay - Founder",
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
    author: "Adil Qadri - Founder",
    company: "Adil Qadri Perfumes",
    thumbImage:
      "https://sr-website.shiprocket.in/wp-content/uploads/2024/11/qTtsewec5R0-HD-1.webp",
    videoUrl: "https://www.youtube.com/watch?v=qTtsewec5R0",
  },
];

const MUMBAI_FAQS: MumbaiFaqItem[] = [
  {
    id: "faq-0",
    question: "What areas do you serve?",
    answer: "We cover all major localities within Mumbai.",
  },
  {
    id: "faq-1",
    question: "Do you offer express delivery?",
    answer: "Yes, same-day and next-day options are available.",
  },
  {
    id: "faq-2",
    question: "How can I track my shipment?",
    answer: "Use our online portal with your tracking ID.",
  },
  {
    id: "faq-3",
    question: "Is insurance available for packages?",
    answer: "Yes, insurance options are offered for valuable items.",
  },
  {
    id: "faq-4",
    question: "What payment methods do you accept?",
    answer: "We accept various digital payments and bank transfers.",
  },
];

const MumbaiCourier: React.FC = () => {
  const [phoneInput, setPhoneInput] = useState<string>("");
  const [phoneError, setPhoneError] = useState<string>("");
  const [pickupPincode, setPickupPincode] = useState<string>("400001");
  const [deliveryPincode, setDeliveryPincode] = useState<string>("110001");
  const [weightKg, setWeightKg] = useState<string>("0.5");
  const [dimLength, setDimLength] = useState<string>("");
  const [dimWidth, setDimWidth] = useState<string>("");
  const [dimHeight, setDimHeight] = useState<string>("");
  const [paymentMode, setPaymentMode] = useState<"0" | "1">("0");
  const [shipmentValue, setShipmentValue] = useState<string>("2000");
  const [rateEstimate, setRateEstimate] = useState<{
    chargeableKg: number;
    surfaceRate: number;
    airRate: number;
  } | null>({
    chargeableKg: 0.5,
    surfaceRate: 131,
    airRate: 140,
  });
  const [activeStepIdx, setActiveStepIdx] = useState<number>(0);
  const [selectedStoryIdx, setSelectedStoryIdx] = useState<number>(0);

  const handlePhoneSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[6-9]\d{9}$/.test(phoneInput)) {
      setPhoneError("Please enter a valid 10-digit mobile number.");
      return;
    }
    setPhoneError("");
    window.open(
      `https://app.shiprocket.in/newlogin?mobile=${encodeURIComponent(phoneInput)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const handleCalculateRate = () => {
    const actualWeight = Math.max(0.5, parseFloat(weightKg) || 0.5);
    const l = parseFloat(dimLength) || 0;
    const w = parseFloat(dimWidth) || 0;
    const h = parseFloat(dimHeight) || 0;
    const volumetricWeight =
      l > 0 && w > 0 && h > 0 ? (l * w * h) / 5000 : 0;
    const chargeableKg = Math.max(actualWeight, volumetricWeight);
    const codSurcharge = paymentMode === "1" ? 35 : 0;
    const surfaceRate = Math.round(117 + chargeableKg * 28 + codSurcharge);
    const airRate = Math.round(117 + chargeableKg * 46 + codSurcharge);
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

  const currentStep = THREE_STEPS[activeStepIdx];
  const activeStory = SELLER_STORIES[selectedStoryIdx];

  return (
    <div id="page" className="srm-page">
      {/* Sticky Main Header */}
      <SiteHeader />

      <main className="srm-main">
        {/* 1. Hero Banner + Signup Card + Visual */}
        <section className="srm-hero">
          <div className="srm-inner srm-hero__grid">
            <div className="srm-hero__copy">
              <h1>Best Courier/Parcel Services In Mumbai</h1>
              <p>Swift and secure package delivery across Mumbai, every time.</p>

              <div className="srm-signup-card">
                <h3>Sign Up for Exclusive Discounts</h3>
                <form onSubmit={handlePhoneSubmit}>
                  <label htmlFor="mumbaiPhoneInput">Phone number</label>
                  <div className="srm-phone-row">
                    <span>+91</span>
                    <input
                      id="mumbaiPhoneInput"
                      type="tel"
                      inputMode="numeric"
                      maxLength={10}
                      placeholder="Enter Your Phone Number"
                      value={phoneInput}
                      onChange={(e) =>
                        setPhoneInput(
                          e.target.value.replace(/\D/g, "").slice(0, 10)
                        )
                      }
                    />
                  </div>
                  {phoneError && <div className="srm-phone-err">{phoneError}</div>}
                  <p className="srm-terms-note">
                    By signing up, you agree to our{" "}
                    <a href="https://www.shiprocket.in/privacy-policy/">
                      Privacy Policy
                    </a>{" "}
                    &amp;{" "}
                    <a href="https://www.shiprocket.in/terms-conditions/">
                      T&amp;C
                    </a>
                    . To track your order{" "}
                    <a href="/track-order">
                      click here
                    </a>
                    .
                  </p>
                  <button type="submit" className="srm-blue-btn">
                    Get Started
                  </button>
                </form>
              </div>
            </div>

            <div className="srm-hero__media">
              <img
                src="https://sr-website.shiprocket.in/wp-content/uploads/2025/05/Reliable-courier-service.webp"
                alt=""
              />
            </div>
          </div>
        </section>

        {/* 2. Brand Logos Strip */}
        <section className="srm-brands">
          <div className="srm-inner">
            <h2>
              Building Success Stories <br />
              with 3 Lakh+ eCommerce Brands
            </h2>
            <div className="srm-brands__grid">
              {BRAND_LOGOS.map((src, idx) => (
                <div key={`${src}-${idx}`} className="srm-brand-tile">
                  <img src={src} alt="logo" />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Shipping Rate Calculator */}
        <section className="srm-calc">
          <div className="srm-inner">
            <h2>Shipping Rate Calculator</h2>
            <p className="srm-calc__sub">
              Courier charges vary based on package weight, delivery speed, and
              courier partner. Use our Shipping Rate Calculator to quickly check
              rates and choose the best, most cost-effective option for your
              business.
            </p>

            <div className="srm-calc__panel">
              <div className="srm-calc__form">
                <div className="srm-form-grid">
                  <div className="srm-field">
                    <label htmlFor="mumbaiPickupPin">
                      Pick-up Area Pincode <span>*</span>
                    </label>
                    <input
                      id="mumbaiPickupPin"
                      type="number"
                      placeholder="6-digit pincode"
                      value={pickupPincode}
                      onChange={(e) =>
                        setPickupPincode(e.target.value.slice(0, 6))
                      }
                    />
                  </div>

                  <div className="srm-field">
                    <label htmlFor="mumbaiDeliveryPin">
                      Delivery Area Pincode <span>*</span>
                    </label>
                    <input
                      id="mumbaiDeliveryPin"
                      type="number"
                      placeholder="6-digit pincode"
                      value={deliveryPincode}
                      onChange={(e) =>
                        setDeliveryPincode(e.target.value.slice(0, 6))
                      }
                    />
                  </div>

                  <div className="srm-field">
                    <label htmlFor="mumbaiWeight">
                      Weight <span>*</span>
                    </label>
                    <div className="srm-suffix-box">
                      <input
                        id="mumbaiWeight"
                        type="number"
                        step="0.1"
                        placeholder="Enter weight"
                        value={weightKg}
                        onChange={(e) => setWeightKg(e.target.value)}
                      />
                      <span>kg</span>
                    </div>
                  </div>

                  <div className="srm-field">
                    <label>
                      Dimensions <small>(optional)</small>
                    </label>
                    <div className="srm-dims-row">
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

                  <div className="srm-field">
                    <label>
                      Payment Mode <span>*</span>
                    </label>
                    <div className="srm-radio-row">
                      <label>
                        <input
                          type="radio"
                          name="mumbaiPayMode"
                          checked={paymentMode === "0"}
                          onChange={() => setPaymentMode("0")}
                        />
                        <span>Prepaid</span>
                      </label>
                      <label>
                        <input
                          type="radio"
                          name="mumbaiPayMode"
                          checked={paymentMode === "1"}
                          onChange={() => setPaymentMode("1")}
                        />
                        <span>Cash on Delivery</span>
                      </label>
                    </div>
                  </div>

                  <div className="srm-field">
                    <label htmlFor="mumbaiValue">Shipment Value</label>
                    <div className="srm-suffix-box">
                      <input
                        id="mumbaiValue"
                        type="number"
                        placeholder="2000"
                        value={shipmentValue}
                        onChange={(e) => setShipmentValue(e.target.value)}
                      />
                      <span>₹</span>
                    </div>
                  </div>
                </div>

                <div className="srm-calc__actions">
                  <button
                    type="button"
                    className="srm-blue-btn"
                    onClick={handleCalculateRate}
                  >
                    Calculate rates
                  </button>
                  <button
                    type="button"
                    className="srm-ghost-btn"
                    onClick={handleResetRate}
                  >
                    Reset
                  </button>
                </div>
              </div>

              <div className="srm-calc__result">
                {rateEstimate ? (
                  <div className="srm-rate-box">
                    <div className="srm-rate-meta">
                      Route: <strong>{pickupPincode || "—"}</strong> →{" "}
                      <strong>{deliveryPincode || "—"}</strong> · Chargeable:{" "}
                      <strong>{rateEstimate.chargeableKg} kg</strong>
                    </div>
                    <div className="srm-rate-cards">
                      <div className="srm-rate-card">
                        <span>Surface</span>
                        <strong>₹{rateEstimate.surfaceRate}</strong>
                      </div>
                      <div className="srm-rate-card">
                        <span>Express Air</span>
                        <strong>₹{rateEstimate.airRate}</strong>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="srm-rate-empty">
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

        {/* 4. Why is Shiprocket Mumbai's Go-To Courier Service? */}
        <section className="srm-why">
          <div className="srm-inner">
            <div className="srm-why__head">
              <h2>
                Why is Shiprocket <span className="srm-city">mumbai</span>’s
                Go-To Courier Service?
              </h2>
              <p>
                With Shiprocket, you get the perfect mix of speed,
                affordability, and reliability, making your shipping experience
                smoother than ever.
              </p>
            </div>

            <div className="srm-why__grid">
              {MUMBAI_WHY_CARDS.map((card) => (
                <article key={card.title} className="srm-why-card">
                  <img src={card.icon} alt="" width={48} height={48} />
                  <h3>{card.title}</h3>
                  <p>{card.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Our Core Strengths */}
        <section className="srm-strengths">
          <div className="srm-inner">
            <h2>Our Core Strengths</h2>
            <div className="srm-strengths__grid">
              {CORE_STRENGTHS.map((item) => (
                <div
                  key={item.boldStat + item.restText}
                  className="srm-stat-card"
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

        {/* 6. How Shiprocket Courier Services Works: 3 Easy Steps */}
        <section className="srm-steps">
          <div className="srm-inner">
            <h2>
              How Shiprocket Courier Services Works:
              <br /> 3 Easy Steps
            </h2>
            <p className="srm-steps__sub">
              Getting started with Shiprocket{" "}
              <span className="srm-city">mumbai</span> is as simple as 1-2-3!
              With our easy-to-use platform, you can
              <br /> schedule pickups, print shipping labels, and track
              shipments—all from one dashboard.
            </p>

            <div className="srm-steps__grid">
              <div className="srm-steps__media">
                <img src={currentStep.image} alt={currentStep.stepTitle} />
              </div>

              <div className="srm-steps__list">
                {THREE_STEPS.map((st, idx) => (
                  <button
                    key={st.stepTitle}
                    type="button"
                    className={`srm-step-btn ${
                      activeStepIdx === idx ? "active" : ""
                    }`}
                    onClick={() => setActiveStepIdx(idx)}
                  >
                    <h3>{st.stepTitle}</h3>
                    <p>{st.stepDesc}</p>
                  </button>
                ))}
                <div className="srm-steps__cta">
                  <a
                    href="https://app.shiprocket.in/newlogin"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="srm-blue-btn"
                  >
                    Book Shipment Now
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 7. Shiprocket Making Headlines */}
        <section className="srm-headlines">
          <div className="srm-inner">
            <h2>Shiprocket Making Headlines</h2>
            <div className="srm-headlines__grid">
              {HEADLINE_LOGOS.map((src) => (
                <div key={src} className="srm-headline-tile">
                  <img src={src} alt="logo" />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 8. Your Trusted Partner for Mumbai Deliveries */}
        <section className="srm-trusted">
          <div className="srm-inner">
            <h2>Your Trusted Partner for Mumbai Deliveries</h2>
            <p className="srm-trusted__sub">
              Need reliable courier services in Mumbai? We offer efficient and
              secure delivery solutions for businesses and individuals across the
              city. Experience seamless logistics with our dedicated team.
            </p>

            <div className="srm-split-row">
              <div className="srm-split-img">
                <img
                  src="https://sr-website.shiprocket.in/wp-content/uploads/2025/05/Business_in_Gurugram_2.webp"
                  alt=""
                />
              </div>
              <div className="srm-feature-list">
                {MUMBAI_DELIVERY_FEATURES.map((item) => (
                  <div key={item.title} className="srm-feature-item">
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 9. Mumbai's Leading Courier Services at Your Fingertips */}
        <section className="srm-partners">
          <div className="srm-inner">
            <h2>
              <span className="srm-city">mumbai</span>’s Leading Courier
              Services at Your Fingertips
            </h2>
            <div className="srm-partners__grid">
              {COURIER_PARTNERS.map((partner) => (
                <article key={partner.name} className="srm-partner-card">
                  <img
                    src={partner.logo}
                    alt={partner.name}
                    className="srm-partner-card__logo"
                  />
                  <p>{partner.description}</p>
                  <a
                    href={partner.integrateHref}
                    className="srm-partner-card__link"
                  >
                    Integrate ↗
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 10. Get Your Quote Today */}
        <section className="srm-quote">
          <div className="srm-inner">
            <h2>Get Your Quote Today</h2>
            <p className="srm-quote__sub">
              Experience premium courier services tailored to your business needs.
            </p>

            <div className="srm-split-row srm-split-row--reverse">
              <div className="srm-feature-list">
                {QUOTE_TODAY_FEATURES.map((item) => (
                  <div key={item.title} className="srm-feature-item">
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                ))}
              </div>
              <div className="srm-split-img">
                <img
                  src="https://sr-website.shiprocket.in/wp-content/uploads/2025/05/business-in-gurgoan.webp"
                  alt=""
                />
              </div>
            </div>
          </div>
        </section>

        {/* 11. Best Courier Services in Popular Cities */}
        <section className="srm-cities">
          <div className="srm-inner">
            <h2>Best courier services in popular cities</h2>
            <div className="srm-cities__grid">
              {POPULAR_CITIES.map((cityItem) => (
                <a
                  key={cityItem.href}
                  href={cityItem.href}
                  className="srm-city-link"
                >
                  <span>{cityItem.label}</span>
                  <span>↗</span>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* 12. Expand Your Reach (Mumbai to World's Finest Destinations) */}
        <section className="srm-global-cta">
          <div className="srm-inner srm-global-cta__grid">
            <div>
              <h2>
                Expand Your Reach with <br /> Shiprocket’s Courier Services
              </h2>
              <p>
                From <span className="srm-city">mumbai</span> to the World’s
                Finest Destinations
              </p>
              <ul>
                <li>Deliver across 220+ international locations.</li>
                <li>Minimum documentation.</li>
                <li>Multiple shipping options</li>
              </ul>
              <a
                href="https://www.shiprocket.in/x/?rel=DomesticCourierPage"
                className="srm-white-btn"
              >
                Know More
              </a>
            </div>
            <div className="srm-global-cta__img">
              <img
                src="https://sr-website.shiprocket.in/wp-content/uploads/2025/05/Vector.webp"
                alt=""
              />
            </div>
          </div>
        </section>

        {/* 13. Discover Our Blogs */}
        <section className="srm-blogs">
          <div className="srm-inner">
            <h2>Discover Our Blogs</h2>
            <div className="srm-blogs__grid">
              {MUMBAI_BLOGS.map((b) => (
                <article key={b.url} className="srm-blog-card">
                  <a href={b.url} className="srm-blog-card__img">
                    <img src={b.image} alt={b.title} />
                  </a>
                  <div className="srm-blog-card__body">
                    <div className="srm-blog-meta">
                      <div className="srm-blog-cats">
                        <a href={b.category.href}>{b.category.name}</a>
                      </div>
                      <span>{b.readTime}</span>
                    </div>
                    <h3>
                      <a href={b.url}>{b.title}</a>
                    </h3>
                    <a href={b.url} className="srm-blog-link">
                      Explore Article →
                    </a>
                    <div className="srm-blog-author">
                      {b.avatar && (
                        <a href={b.authorUrl}>
                          <img src={b.avatar} alt={b.author} />
                        </a>
                      )}
                      <div>
                        <p className="srm-author-name">{b.author}</p>
                        <p className="srm-author-role">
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

        {/* 14. Check Out Our Full Range of Free Online Tools */}
        <section className="srm-tools">
          <div className="srm-inner">
            <h2>Check out our full range of Free Online Tools</h2>
            <div className="srm-tools__grid">
              {FREE_ONLINE_TOOLS.map((tool) => (
                <a key={tool.href} href={tool.href} className="srm-tool-card">
                  <img src={tool.image} alt="img" />
                  <h3>{tool.title}</h3>
                  <span>Know more ↗</span>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* 15. Voices of Our Sellers */}
        <section className="srm-voices">
          <div className="srm-inner">
            <h2>Voices of Our Sellers</h2>

            <div className="srm-voices-tabs">
              {SELLER_STORIES.map((st, idx) => (
                <button
                  key={st.company}
                  type="button"
                  className={`srm-voice-tab ${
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

            <div className="srm-voice-panel">
              <div className="srm-voice-panel__copy">
                <p>{activeStory.quote}</p>
                <h3>{activeStory.author}</h3>
                <h4>{activeStory.company}</h4>
              </div>
              <div className="srm-voice-panel__media">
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

        {/* 16. Frequently Asked Questions */}
        <section className="srm-faqs">
          <div className="srm-inner srm-faqs__grid">
            <div className="srm-faqs__aside">
              <h2>Frequently Asked Questions</h2>
            </div>

            <div className="srm-faq-list">
              {MUMBAI_FAQS.map((faq) => (
                <div key={faq.id} id={faq.id} className="srm-faq-item">
                  <strong>{faq.question}</strong>
                  <p>{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 17. Bottom Gradient CTA */}
        <section className="srm-bottom-cta">
          <div className="srm-inner">
            <div className="srm-bottom-cta__box">
              <h2>
                Expand Your Reach with <br />
                Shiprocket’s Courier Services
              </h2>
              <p>
                Get access to fast, secure, and cost-effective courier services
                in <span className="srm-city">mumbai</span> with Shiprocket.{" "}
                <br />
                Whether you’re a business or an individual, we provide seamless
                delivery solutions tailored to your needs.
              </p>
              <a
                href="https://app.shiprocket.in/newlogin"
                target="_blank"
                rel="noopener noreferrer"
                className="srm-white-btn"
              >
                Ship Your First Order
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

export default MumbaiCourier;
