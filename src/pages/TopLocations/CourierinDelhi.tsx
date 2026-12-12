import SiteFooter from "../../components/Layout/SiteFooter";
import SiteHeader from "../../components/Layout/SiteHeader";
import React, { useState } from "react";
import "./CourierinDelhi.css";

interface DelhiWhyCard {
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

interface DelhiServiceFeature {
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

interface DelhiBlogItem {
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

interface DelhiFaqItem {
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

const DELHI_WHY_CARDS: DelhiWhyCard[] = [
  {
    title: "Speed Meets Savings",
    description:
      "We offer affordable courier services in delhi with the fastest delivery options available.",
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
      "Enjoy doorstep pickup with our seamless courier delivery services in delhi.",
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

const TAILORED_FOR_YOU: DelhiServiceFeature[] = [
  {
    title: "Domestic Deliveries Made Simple",
    description:
      "Send parcels anywhere in India with trusted delivery partners and flexible shipping options.",
  },
  {
    title: "On-Demand Porter Services in delhi",
    description:
      "Need urgent local delivery? Our porter services in delhi provide fast and reliable transport.",
  },
  {
    title: "eCommerce Shipping Simplified",
    description:
      "Running an online store? Automate order fulfillment with our seamless integrations.",
  },
  {
    title: "Bulk Shipping & Corporate Solutions",
    description:
      "Ship high volumes at discounted rates with priority logistics support.",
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
      "Delhivery is one of the top 10 logistics providers in delhi, India. Through a network of 18,500 + pin codes and state-of-art technological integrations, Delhivery aims to provide the most seamless logistics operations to its customers. It is widely popular for providing a variety of express delivery solutions such as on-demand, same-day, and next-day delivery.",
    integrateHref: "/carrier-integrations/delhivery/",
  },
  {
    name: "DTDC",
    logo: "https://sr-website.shiprocket.in/wp-content/uploads/2025/05/Frame-1707478618.svg",
    description:
      "Founded in 1990, DTDC (Desk to Desk Courier & Cargo) is a leading full-service logistics provider in delhi, India. DTDC started its journey as a homegrown courier company and has now grown to serve over 14000 pin codes in India. DTDC makes use of efficient technological integrations to facilitate a seamless delivery experience.",
    integrateHref: "/carrier-integrations/dtdc/",
  },
  {
    name: "Blue Dart",
    logo: "https://sr-website.shiprocket.in/wp-content/uploads/2025/05/bluedart.svg",
    description:
      "Another top courier provider in delhi, India, Blue Dart, offers excellence in secure and reliable delivery in over 55,400 locations in India. With seamless technological integrations and high-quality delivery to customers, Blue Dart has now built its name as a renowned courier service provider in India. A household name for affordable delivery services, Blue Dart, has expanded its services to global shipping as well.",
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

const DELHI_BUSINESS_FEATURES: DelhiServiceFeature[] = [
  {
    title: "Fast-Track Same-Day Delivery",
    description:
      "Need an urgent delivery in delhi? Get your time-sensitive orders to their destination within hours.",
  },
  {
    title: "Reliable Last-Mile Shipping",
    description:
      "Get orders to customers’ doorsteps quickly and without hassle, and ensure a smooth final step in your delivery process.",
  },
  {
    title: "Seamless Parcel Delivery",
    description:
      "From pickup to drop-off, experience a streamlined package delivery service to every corner of delhi.",
  },
  {
    title: "Secure Document Delivery",
    description:
      "Send confidential documents quickly and safely with our instant delivery service across.",
  },
];

const POPULAR_CITIES: PopularCityLink[] = [
  {
    label: "Best Courier Services in Howrah",
    href: "/courier-services-in-howrah/",
  },
  {
    label: "Best Courier Services in Ambattur",
    href: "/courier-services-in-ambattur/",
  },
  {
    label: "Best Courier Services in Muzaffarnagar",
    href: "/courier-services-in-muzaffarnagar/",
  },
  {
    label: "Best Courier Services in Katihar",
    href: "/courier-services-in-katihar/",
  },
  {
    label: "Best Courier Services in Bagalkot",
    href: "/courier-services-in-bagalkot/",
  },
  {
    label: "Best Courier Services in Karnal",
    href: "/courier-services-in-karnal/",
  },
  {
    label: "Best Courier Services in Bala Nagar Hyderabad",
    href: "/courier-services-in-bala-nagar-hyderabad/",
  },
  {
    label: "Best Courier Services in Bandipora",
    href: "/courier-services-in-bandipora/",
  },
  {
    label: "Best Courier Services in Kaza",
    href: "/courier-services-in-kaza/",
  },
  {
    label: "Best Courier Services in Jagdalpur",
    href: "/courier-services-in-jagdalpur/",
  },
  {
    label: "Best Courier Services in Vrindavan",
    href: "/courier-services-in-vrindavan/",
  },
  {
    label: "Best Courier Services in Jodhpur",
    href: "/courier-services-in-jodhpur/",
  },
];

const DELHI_BLOGS: DelhiBlogItem[] = [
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

const DELHI_FAQS: DelhiFaqItem[] = [
  {
    id: "faq-question-1659960703119",
    question: "Can I get courier services in delhi near me with Shiprocket?",
    answer:
      "Shiprocket covers delhi completely, offering pickup and delivery in all areas.",
  },
  {
    id: "faq-question-1659960710250",
    question: "How can I book a courier service in delhi with Shiprocket?",
    answer:
      "You can sign up on our platform, enter your shipment details, choose a courier partner, and schedule a pickup—all in a few clicks.",
  },
  {
    id: "faq-question-1659960711126",
    question: "What are the charges for courier services in delhi?",
    answer:
      "The charges for our courier service depend on package weight, destination, and shipping mode. Use our rate calculator for precise pricing.",
  },
  {
    id: "faq-question-1659960712323",
    question: "What is the average delivery time?",
    answer:
      "Delivery times vary depending on the shipping mode. Express delivery can take 1-2 days, while standard shipping takes 3-5 days.",
  },
  {
    id: "faq-question-1659960712324",
    question: "Can I track my courier in real time with Shiprocket?",
    answer:
      "You can monitor your shipment's movement using our tracking ID provided after booking. You and your customers can also get live updates about your courier's status through email and SMS.",
  },
];

const DelhiCourier: React.FC = () => {
  const [phoneInput, setPhoneInput] = useState<string>("");
  const [phoneError, setPhoneError] = useState<string>("");
  const [pickupPincode, setPickupPincode] = useState<string>("110001");
  const [deliveryPincode, setDeliveryPincode] = useState<string>("122001");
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
    surfaceRate: 98,
    airRate: 133,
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

  const currentStep = THREE_STEPS[activeStepIdx];
  const activeStory = SELLER_STORIES[selectedStoryIdx];

  return (
    <div id="page" className="srd-page">
      {/* Top Promo Strip */}
      <div className="srd-top-strip" role="banner">
        <div className="srd-inner srd-top-strip__inner">
          <p className="srd-top-strip__text">
            <img
              src="https://sr-website.shiprocket.in/wp-content/uploads/2023/11/speaker.png"
              alt="icon"
              className="srd-speaker-icon"
            />
            Recharge Now for <strong>&nbsp;₹500&nbsp;</strong> &amp; Get
            <strong>&nbsp;₹1000*&nbsp;</strong> In Your Wallet. Use Code:
            <strong>&nbsp;FLAT500&nbsp;</strong> | Limited Period Offer On First
            Recharge
          </p>
          <div className="srd-top-strip__cta">
            <span className="srd-tc">*T&amp;C Apply.</span>
            <a
              href="/pages/login"
              target="_blank"
              rel="noopener noreferrer"
              className="srd-top-strip__link"
            >
              Signup Now
            </a>
          </div>
        </div>
      </div>

      {/* Sticky Main Header */}
      <SiteHeader />

      <main className="srd-main">
        {/* 1. Hero Banner + Signup Card */}
        <section className="srd-hero">
          <div className="srd-inner srd-hero__grid">
            <div className="srd-hero__copy">
              <h1>
                <span>
                  Reliable Courier &amp; Parcel Services in{" "}
                  <span className="srd-city">delhi</span>
                </span>
              </h1>
              <p>
                Need a fast, affordable, and hassle-free way to send packages
                from <span className="srd-city">delhi</span>? Shiprocket offers
                seamless domestic courier services, making it easy for businesses
                and individuals to send parcels across India.
              </p>
            </div>

            <div className="srd-signup-card">
              <h3>Grow Your Business with Shiprocket</h3>
              <form onSubmit={handlePhoneSubmit}>
                <label htmlFor="delhiPhoneInput">Phone Number</label>
                <div className="srd-phone-row">
                  <span>+91</span>
                  <input
                    id="delhiPhoneInput"
                    type="tel"
                    inputMode="numeric"
                    maxLength={10}
                    placeholder="Phone Number"
                    value={phoneInput}
                    onChange={(e) =>
                      setPhoneInput(e.target.value.replace(/\D/g, "").slice(0, 10))
                    }
                  />
                </div>
                {phoneError && <div className="srd-phone-err">{phoneError}</div>}
                <p className="srd-terms-note">
                  By clicking on Continue, I accept the{" "}
                  <a href="https://www.shiprocket.in/privacy-policy/">
                    Privacy Policy
                  </a>{" "}
                  &amp;{" "}
                  <a href="https://www.shiprocket.in/terms-conditions/">
                    Terms &amp; Conditions
                  </a>
                </p>
                <button type="submit" className="srd-blue-btn srd-full-btn">
                  Continue
                </button>
              </form>
            </div>
          </div>
        </section>

        {/* 2. Brand Logos Strip */}
        <section className="srd-brands">
          <div className="srd-inner">
            <h2>
              Building Success Stories <br />
              with 4 Lakh+ eCommerce Businesses
            </h2>
            <div className="srd-brands__grid">
              {BRAND_LOGOS.map((src, idx) => (
                <div key={`${src}-${idx}`} className="srd-brand-tile">
                  <img src={src} alt="logo" />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Shipping Rate Calculator */}
        <section className="srd-calc">
          <div className="srd-inner">
            <h2>Shipping Rate Calculator</h2>
            <p className="srd-calc__sub">
              Courier charges vary based on package weight, delivery speed, and
              courier partner. Use our Shipping Rate Calculator to quickly check
              rates and choose the best, most cost-effective option for your
              business.
            </p>

            <div className="srd-calc__panel">
              <div className="srd-calc__form">
                <div className="srd-form-grid">
                  <div className="srd-field">
                    <label htmlFor="delhiPickupPin">
                      Pick-up Area Pincode <span>*</span>
                    </label>
                    <input
                      id="delhiPickupPin"
                      type="number"
                      placeholder="6-digit pincode"
                      value={pickupPincode}
                      onChange={(e) =>
                        setPickupPincode(e.target.value.slice(0, 6))
                      }
                    />
                  </div>

                  <div className="srd-field">
                    <label htmlFor="delhiDeliveryPin">
                      Delivery Area Pincode <span>*</span>
                    </label>
                    <input
                      id="delhiDeliveryPin"
                      type="number"
                      placeholder="6-digit pincode"
                      value={deliveryPincode}
                      onChange={(e) =>
                        setDeliveryPincode(e.target.value.slice(0, 6))
                      }
                    />
                  </div>

                  <div className="srd-field">
                    <label htmlFor="delhiWeight">
                      Weight <span>*</span>
                    </label>
                    <div className="srd-suffix-box">
                      <input
                        id="delhiWeight"
                        type="number"
                        step="0.1"
                        placeholder="Enter weight"
                        value={weightKg}
                        onChange={(e) => setWeightKg(e.target.value)}
                      />
                      <span>kg</span>
                    </div>
                  </div>

                  <div className="srd-field">
                    <label>
                      Dimensions <small>(optional)</small>
                    </label>
                    <div className="srd-dims-row">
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

                  <div className="srd-field">
                    <label>
                      Payment Mode <span>*</span>
                    </label>
                    <div className="srd-radio-row">
                      <label>
                        <input
                          type="radio"
                          name="delhiPayMode"
                          checked={paymentMode === "0"}
                          onChange={() => setPaymentMode("0")}
                        />
                        <span>Prepaid</span>
                      </label>
                      <label>
                        <input
                          type="radio"
                          name="delhiPayMode"
                          checked={paymentMode === "1"}
                          onChange={() => setPaymentMode("1")}
                        />
                        <span>Cash on Delivery</span>
                      </label>
                    </div>
                  </div>

                  <div className="srd-field">
                    <label htmlFor="delhiValue">Shipment Value</label>
                    <div className="srd-suffix-box">
                      <input
                        id="delhiValue"
                        type="number"
                        placeholder="2000"
                        value={shipmentValue}
                        onChange={(e) => setShipmentValue(e.target.value)}
                      />
                      <span>₹</span>
                    </div>
                  </div>
                </div>

                <div className="srd-calc__actions">
                  <button
                    type="button"
                    className="srd-blue-btn"
                    onClick={handleCalculateRate}
                  >
                    Calculate rates
                  </button>
                  <button
                    type="button"
                    className="srd-ghost-btn"
                    onClick={handleResetRate}
                  >
                    Reset
                  </button>
                </div>
              </div>

              <div className="srd-calc__result">
                {rateEstimate ? (
                  <div className="srd-rate-box">
                    <div className="srd-rate-meta">
                      Route: <strong>{pickupPincode || "—"}</strong> →{" "}
                      <strong>{deliveryPincode || "—"}</strong> · Chargeable:{" "}
                      <strong>{rateEstimate.chargeableKg} kg</strong>
                    </div>
                    <div className="srd-rate-cards">
                      <div className="srd-rate-card">
                        <span>Surface</span>
                        <strong>₹{rateEstimate.surfaceRate}</strong>
                      </div>
                      <div className="srd-rate-card">
                        <span>Express Air</span>
                        <strong>₹{rateEstimate.airRate}</strong>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="srd-rate-empty">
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

        {/* 4. Why is Shiprocket Delhi's Go-To Courier Service? */}
        <section className="srd-why">
          <div className="srd-inner">
            <div className="srd-why__head">
              <h2>
                Why is Shiprocket <span className="srd-city">delhi</span>’s
                Go-To Courier Service?
              </h2>
              <p>
                With Shiprocket, you get the perfect mix of speed,
                affordability, and reliability, making your shipping experience
                smoother than ever.
              </p>
            </div>

            <div className="srd-why__grid">
              {DELHI_WHY_CARDS.map((card) => (
                <article key={card.title} className="srd-why-card">
                  <img src={card.icon} alt="" width={48} height={48} />
                  <h3>{card.title}</h3>
                  <p>{card.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Our Core Strengths */}
        <section className="srd-strengths">
          <div className="srd-inner">
            <h2>Our Core Strengths</h2>
            <div className="srd-strengths__grid">
              {CORE_STRENGTHS.map((item) => (
                <div
                  key={item.boldStat + item.restText}
                  className="srd-stat-card"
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
        <section className="srd-steps">
          <div className="srd-inner">
            <h2>
              How Shiprocket Courier Services Works:
              <br /> 3 Easy Steps
            </h2>
            <p className="srd-steps__sub">
              Getting started with Shiprocket <span className="srd-city">delhi</span>{" "}
              is as simple as 1-2-3! With our easy-to-use platform, you can
              <br /> schedule pickups, print shipping labels, and track
              shipments—all from one dashboard.
            </p>

            <div className="srd-steps__grid">
              <div className="srd-steps__media">
                <img src={currentStep.image} alt={currentStep.stepTitle} />
              </div>

              <div className="srd-steps__list">
                {THREE_STEPS.map((st, idx) => (
                  <button
                    key={st.stepTitle}
                    type="button"
                    className={`srd-step-btn ${
                      activeStepIdx === idx ? "active" : ""
                    }`}
                    onClick={() => setActiveStepIdx(idx)}
                  >
                    <h3>{st.stepTitle}</h3>
                    <p>{st.stepDesc}</p>
                  </button>
                ))}
                <div className="srd-steps__cta">
                  <a
                    href="https://app.shiprocket.in/newlogin"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="srd-blue-btn"
                  >
                    Book Shipment Now
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 7. Shiprocket Making Headlines */}
        <section className="srd-headlines">
          <div className="srd-inner">
            <h2>Shiprocket Making Headlines</h2>
            <div className="srd-headlines__grid">
              {HEADLINE_LOGOS.map((src) => (
                <div key={src} className="srd-headline-tile">
                  <img src={src} alt="logo" />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 8. Courier Services in Delhi Tailored for You */}
        <section className="srd-tailored">
          <div className="srd-inner">
            <h2>
              Courier Services in <span className="srd-city">delhi</span>{" "}
              Tailored for You
            </h2>
            <p className="srd-tailored__sub">
              Every business has unique shipping needs. From local deliveries to
              bulk shipments, Shiprocket has a solution that fits your
              requirements.
            </p>

            <div className="srd-split-row">
              <div className="srd-split-img">
                <img
                  src="https://sr-website.shiprocket.in/wp-content/uploads/2025/05/Business_in_Gurugram_2.webp"
                  alt=""
                />
              </div>
              <div className="srd-feature-list">
                {TAILORED_FOR_YOU.map((item) => (
                  <div key={item.title} className="srd-feature-item">
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 9. Delhi's Leading Courier Services at Your Fingertips */}
        <section className="srd-partners">
          <div className="srd-inner">
            <h2>
              <span className="srd-city">delhi</span>’s Leading Courier Services
              at Your Fingertips
            </h2>
            <div className="srd-partners__grid">
              {COURIER_PARTNERS.map((partner) => (
                <article key={partner.name} className="srd-partner-card">
                  <img
                    src={partner.logo}
                    alt={partner.name}
                    className="srd-partner-card__logo"
                  />
                  <p>{partner.description}</p>
                  <a
                    href={partner.integrateHref}
                    className="srd-partner-card__link"
                  >
                    Integrate ↗
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 10. Delhi Courier Services for Businesses */}
        <section className="srd-biz">
          <div className="srd-inner">
            <h2>
              <span className="srd-city">delhi</span> courier services for
              businesses
            </h2>
            <p className="srd-biz__sub">
              Explore our delivery services curated to meet the needs of
              businesses in <span className="srd-city">delhi</span>. Whether you
              require urgent same-day shipping or seamless last-mile delivery,
              these solutions ensure efficient and hassle-free logistics for you
              and your customers.
            </p>

            <div className="srd-split-row srd-split-row--reverse">
              <div className="srd-feature-list">
                {DELHI_BUSINESS_FEATURES.map((item) => (
                  <div key={item.title} className="srd-feature-item">
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                ))}
              </div>
              <div className="srd-split-img">
                <img
                  src="https://sr-website.shiprocket.in/wp-content/uploads/2025/05/business-in-gurgoan.webp"
                  alt=""
                />
              </div>
            </div>
          </div>
        </section>

        {/* 11. Best Courier Services in Popular Cities */}
        <section className="srd-cities">
          <div className="srd-inner">
            <h2>Best courier services in popular cities</h2>
            <div className="srd-cities__grid">
              {POPULAR_CITIES.map((cityItem) => (
                <a
                  key={cityItem.href}
                  href={cityItem.href}
                  className="srd-city-link"
                >
                  <span>{cityItem.label}</span>
                  <span>↗</span>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* 12. Expand Your Reach (Delhi to World's Finest Destinations) */}
        <section className="srd-global-cta">
          <div className="srd-inner srd-global-cta__grid">
            <div>
              <h2>
                Expand Your Reach with <br /> Shiprocket’s Courier Services
              </h2>
              <p>
                From <span className="srd-city">delhi</span> to the World’s
                Finest Destinations
              </p>
              <ul>
                <li>Deliver across 220+ international locations.</li>
                <li>Minimum documentation.</li>
                <li>Multiple shipping options</li>
              </ul>
              <a
                href="https://www.shiprocket.in/x/?rel=DomesticCourierPage"
                className="srd-white-btn"
              >
                Know More
              </a>
            </div>
            <div className="srd-global-cta__img">
              <img
                src="https://sr-website.shiprocket.in/wp-content/uploads/2025/05/Vector.webp"
                alt=""
              />
            </div>
          </div>
        </section>

        {/* 13. Discover Our Blogs */}
        <section className="srd-blogs">
          <div className="srd-inner">
            <h2>Discover Our Blogs</h2>
            <div className="srd-blogs__grid">
              {DELHI_BLOGS.map((b) => (
                <article key={b.url} className="srd-blog-card">
                  <a href={b.url} className="srd-blog-card__img">
                    <img src={b.image} alt={b.title} />
                  </a>
                  <div className="srd-blog-card__body">
                    <div className="srd-blog-meta">
                      <div className="srd-blog-cats">
                        <a href={b.category.href}>{b.category.name}</a>
                      </div>
                      <span>{b.readTime}</span>
                    </div>
                    <h3>
                      <a href={b.url}>{b.title}</a>
                    </h3>
                    <a href={b.url} className="srd-blog-link">
                      Explore Article →
                    </a>
                    <div className="srd-blog-author">
                      {b.avatar && (
                        <a href={b.authorUrl}>
                          <img src={b.avatar} alt={b.author} />
                        </a>
                      )}
                      <div>
                        <p className="srd-author-name">{b.author}</p>
                        <p className="srd-author-role">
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
        <section className="srd-tools">
          <div className="srd-inner">
            <h2>Check out our full range of Free Online Tools</h2>
            <div className="srd-tools__grid">
              {FREE_ONLINE_TOOLS.map((tool) => (
                <a key={tool.href} href={tool.href} className="srd-tool-card">
                  <img src={tool.image} alt="img" />
                  <h3>{tool.title}</h3>
                  <span>Know more ↗</span>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* 15. Voices of Our Sellers */}
        <section className="srd-voices">
          <div className="srd-inner">
            <h2>Voices of Our Sellers</h2>

            <div className="srd-voices-tabs">
              {SELLER_STORIES.map((st, idx) => (
                <button
                  key={st.company}
                  type="button"
                  className={`srd-voice-tab ${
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

            <div className="srd-voice-panel">
              <div className="srd-voice-panel__copy">
                <p>{activeStory.quote}</p>
                <h3>{activeStory.author}</h3>
                <h4>{activeStory.company}</h4>
              </div>
              <div className="srd-voice-panel__media">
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
        <section className="srd-faqs">
          <div className="srd-inner srd-faqs__grid">
            <div className="srd-faqs__aside">
              <h2>
                Frequently asked <br /> questions
              </h2>
            </div>

            <div className="srd-faq-list">
              {DELHI_FAQS.map((faq) => (
                <div key={faq.id} id={faq.id} className="srd-faq-item">
                  <strong>{faq.question}</strong>
                  <p>{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 17. Bottom Gradient CTA */}
        <section className="srd-bottom-cta">
          <div className="srd-inner">
            <div className="srd-bottom-cta__box">
              <h2>
                Expand Your Reach with <br />
                Shiprocket’s Courier Services
              </h2>
              <p>
                Get access to fast, secure, and cost-effective courier services
                in <span className="srd-city">delhi</span> with Shiprocket.{" "}
                <br />
                Whether you’re a business or an individual, we provide seamless
                delivery solutions tailored to your needs.
              </p>
              <a
                href="https://app.shiprocket.in/newlogin"
                target="_blank"
                rel="noopener noreferrer"
                className="srd-white-btn"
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

export default DelhiCourier;
