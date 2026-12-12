import CompactFooter from "../../components/Layout/CompactFooter";
import CompactHeader from "../../components/Layout/CompactHeader";
import React, { useState } from 'react';
import './Darkstore.css';

interface MetricStat {
  num: string;
  unit: string;
  labelPrefix: string;
  labelBold: string;
  labelSuffix?: string;
}

interface UseCaseCard {
  title: string;
  image: string;
}

interface BenefitCard {
  title: string;
  description: string;
  image: string;
}

interface StrengthSlide {
  boldNum: string;
  line1Rest: string;
  line2: string;
  image: string;
}

interface CityItem {
  name: string;
  image: string;
}

interface ProcessStep {
  code: string;
  title: string;
  description: string;
  image: string;
}

interface SellerStory {
  id: string;
  logo: string;
  logoMaxWidth?: number;
  quote: string;
  author: string;
  brand: string;
  videoHref: string;
  thumbnail: string;
}

interface BlogArticle {
  title: string;
  href: string;
  image: string;
  categories: { name: string; href: string }[];
  readTime: string;
  authorName: string;
  authorRole: string;
  authorAvatar: string;
  authorHref: string;
  date: string;
}

interface FaqEntry {
  id: string;
  question: string;
  answer: string;
}

const BRAND_LOGOS = [
  'https://sr-website.shiprocket.in/wp-content/uploads/2025/02/image-1.png',
  'https://sr-website.shiprocket.in/wp-content/uploads/2025/02/image-134.png',
  'https://sr-website.shiprocket.in/wp-content/uploads/2025/02/image-3.png',
  'https://sr-website.shiprocket.in/wp-content/uploads/2025/02/image-4.png',
  'https://sr-website.shiprocket.in/wp-content/uploads/2025/02/image-5.png',
  'https://sr-website.shiprocket.in/wp-content/uploads/2025/02/image.png',
  'https://sr-website.shiprocket.in/wp-content/uploads/2025/02/image-135.png',
  'https://sr-website.shiprocket.in/wp-content/uploads/2025/02/image-136.png',
  'https://sr-website.shiprocket.in/wp-content/uploads/2025/02/image-137.png',
  'https://sr-website.shiprocket.in/wp-content/uploads/2025/02/Mask-group.png',
];

const NETWORK_METRICS: MetricStat[] = [
  { num: '98', unit: '%', labelPrefix: '', labelBold: '4 hr in TAT', labelSuffix: ' Attempts' },
  { num: '37', unit: '%', labelPrefix: 'Increase in ', labelBold: 'day 1 delivered %' },
  { num: 'Upto 2', unit: '%', labelPrefix: 'Increase in ', labelBold: 'Overall Conversion' },
  { num: 'Upto 4', unit: '%', labelPrefix: 'Increase in COD Conversion', labelBold: '' },
];

const WHO_USES_CARDS: UseCaseCard[] = [
  {
    title: 'D2C & fast-growing eCommerce brands',
    image: 'https://sr-website-01.shiprocket.in/sr-website/image-1-9sSb5A.webp',
  },
  {
    title: 'FMCG, grocery and fresh essentials',
    image: 'https://sr-website-01.shiprocket.in/sr-website/image-2-qALltw.webp',
  },
  {
    title: 'Beauty & personal care businesses',
    image: 'https://sr-website-01.shiprocket.in/sr-website/image-3-pBLp8t.webp',
  },
  {
    title: 'Electronics & accessories',
    image: 'https://sr-website-01.shiprocket.in/sr-website/image-4-HrBMKM.webp',
  },
  {
    title: 'Fashion & lifestyle brands',
    image: 'https://sr-website-01.shiprocket.in/sr-website/image-5-vs1MP1.webp',
  },
  {
    title: 'Home & kitchen essentials',
    image: 'https://sr-website-01.shiprocket.in/sr-website/image-6-g0i0hp.webp',
  },
  {
    title: 'Health & wellness brands',
    image: 'https://sr-website-01.shiprocket.in/sr-website/image-7-u1wemB.webp',
  },
  {
    title: 'Quick commerce startups',
    image: 'https://sr-website-01.shiprocket.in/sr-website/image-8-3mrcms.webp',
  },
  {
    title: 'Urban retail businesses',
    image: 'https://sr-website-01.shiprocket.in/sr-website/image-9-blxOJu.webp',
  },
];

const NEWS_LOGOS = [
  'https://sr-website.shiprocket.in/wp-content/uploads/2024/11/news-logo-1.png',
  'https://sr-website.shiprocket.in/wp-content/uploads/2024/11/news-logo-2.png',
  'https://sr-website.shiprocket.in/wp-content/uploads/2024/11/news-logo-3.png',
  'https://sr-website.shiprocket.in/wp-content/uploads/2024/11/news-logo-4.png',
  'https://sr-website.shiprocket.in/wp-content/uploads/2024/11/news-logo-6.png',
  'https://sr-website.shiprocket.in/wp-content/uploads/2024/11/news-logo-7.png',
  'https://sr-website.shiprocket.in/wp-content/uploads/2024/11/news-logo-8.png',
  'https://sr-website.shiprocket.in/wp-content/uploads/2024/11/news-logo-9.png',
  'https://sr-website.shiprocket.in/wp-content/uploads/2024/11/news-logo-10.png',
  'https://sr-website.shiprocket.in/wp-content/uploads/2024/11/news-logo-11.png',
];

const WHY_CHOOSE_CARDS: BenefitCard[] = [
  {
    title: '4-Hour & Same-Day Deliveries',
    description:
      'Deliver orders in as fast as 4 hours across key metros with micro-warehouses located closer to your customers.',
    image: 'https://sr-website-01.shiprocket.in/sr-website/Shippin-1-Ah7Kah.webp',
  },
  {
    title: 'Boost Sales & Conversions',
    description:
      'Faster delivery improves checkout conversions by 2–4% (including COD) and strengthens customer loyalty.',
    image: 'https://sr-website-01.shiprocket.in/sr-website/Shipping-2-ScKku4.webp',
  },
  {
    title: 'Cost-Efficient Last-Mile Delivery',
    description:
      'Decentralised fulfilment means shorter distances, faster drops, and optimised shipping costs.',
    image: 'https://sr-website-01.shiprocket.in/sr-website/Shipping-3-WvIYXt.webp',
  },
  {
    title: 'Real-Time Inventory Sync Across Channels',
    description:
      'Our efficient WMS integration gives you complete visibility and control of stock levels across all online storefronts.',
    image: 'https://sr-website-01.shiprocket.in/sr-website/Shipping-4-n0YcrX.webp',
  },
  {
    title: 'AI-Powered Dark Store Fulfilment Solutions',
    description:
      'Our intelligent routing engine ensures fast assignment, reduced delays, and precise delivery attempts.',
    image: 'https://sr-website-01.shiprocket.in/sr-website/Shipping-5-rzJoZv.webp',
  },
  {
    title: 'Accurate, Seamless Order Fulfilment',
    description:
      'Enjoy zero weight discrepancies, improved pick accuracy, and a streamlined packing workflow.',
    image: 'https://sr-website-01.shiprocket.in/sr-website/Shipping-6-jEqtdA.webp',
  },
];

const CORE_STRENGTHS: StrengthSlide[] = [
  {
    boldNum: '1.5 Lakh',
    line1Rest: ' Businesses/',
    line2: 'Sellers Annually',
    image: 'https://sr-website.shiprocket.in/wp-content/uploads/2024/11/values-diff-1.png',
  },
  {
    boldNum: '19,000+',
    line1Rest: ' Unique',
    line2: 'Pin codes Nationwide',
    image: 'https://sr-website.shiprocket.in/wp-content/uploads/2024/11/Group-268305-1.png',
  },
  {
    boldNum: '220+',
    line1Rest: ' Countries',
    line2: 'and Territories Globally',
    image: 'https://sr-website.shiprocket.in/wp-content/uploads/2024/11/220-CountiresGlobe.png',
  },
  {
    boldNum: '25+',
    line1Rest: ' Courier',
    line2: 'Partners',
    image: 'https://sr-website.shiprocket.in/wp-content/uploads/2024/11/courierImg.webp',
  },
  {
    boldNum: '220+',
    line1Rest: ' Digital',
    line2: 'Channel Integrations',
    image: 'https://sr-website.shiprocket.in/wp-content/uploads/2024/11/Integration-1.png',
  },
  {
    boldNum: '10 Lakh+',
    line1Rest: ' Transactions',
    line2: 'Enabled Daily',
    image: 'https://sr-website.shiprocket.in/wp-content/uploads/2024/11/values-diff-3.png',
  },
];

const DARK_STORE_CITIES: CityItem[] = [
  { name: 'Delhi', image: 'https://sr-website-01.shiprocket.in/sr-website/Delhi-nfi7hL.webp' },
  { name: 'Mumbai', image: 'https://sr-website-01.shiprocket.in/sr-website/Mumbai-KxbMqH.webp' },
  {
    name: 'Bangalore',
    image: 'https://sr-website-01.shiprocket.in/sr-website/bangalore-B7sY3q.webp',
  },
  { name: 'Pune', image: 'https://sr-website-01.shiprocket.in/sr-website/pune-lpKUzq.webp' },
  {
    name: 'Hyderabad',
    image: 'https://sr-website-01.shiprocket.in/sr-website/hyderabad-cssUik.webp',
  },
  {
    name: 'Chennai',
    image: 'https://sr-website-01.shiprocket.in/sr-website/chennai-Knkwh2.webp',
  },
  {
    name: 'Ahmedabad',
    image: 'https://sr-website-01.shiprocket.in/sr-website/Ahmedabad-iTAD1G.webp',
  },
  { name: 'Agra', image: 'https://sr-website-01.shiprocket.in/sr-website/agra-jTQhuO.svg' },
  {
    name: 'Amritsar',
    image: 'https://sr-website-01.shiprocket.in/sr-website/Amritsar-bBaJHv.svg',
  },
  {
    name: 'Dehradun',
    image: 'https://sr-website-01.shiprocket.in/sr-website/Dehradun-9fpbtw.svg',
  },
  {
    name: 'Jalandhar',
    image: 'https://sr-website-01.shiprocket.in/sr-website/Jalandhar-JFgqre.svg',
  },
  { name: 'Kanpur', image: 'https://sr-website-01.shiprocket.in/sr-website/Kanpur-9ikANc.svg' },
  { name: 'Meerut', image: 'https://sr-website-01.shiprocket.in/sr-website/Meerut-Gtdjho.svg' },
];

const WORK_STEPS: ProcessStep[] = [
  {
    code: '01',
    title: 'Stock Placement',
    description: 'Send inventory to the nearest Shiprocket Dark Store in your key demand locations.',
    image: 'https://sr-website-01.shiprocket.in/sr-website/Graphic-XqYW0i.webp',
  },
  {
    code: '02',
    title: 'Real-Time Synchronisation',
    description: 'Your product catalogue syncs with our WMS and sales channels instantly.',
    image: 'https://sr-website-01.shiprocket.in/sr-website/dark-web-2-sIUCfx.webp',
  },
  {
    code: '03',
    title: 'Intelligent Order Allocation',
    description:
      'Incoming orders are automatically assigned to the closest micro-warehouse for fastest fulfillment.',
    image: 'https://sr-website-01.shiprocket.in/sr-website/dark-web-3-Fen63d.webp',
  },
  {
    code: '04',
    title: 'Pick, Pack & Dispatch within Minutes',
    description: 'Trained fulfilment teams ensure accuracy and reduce the processing time drastically.',
    image: 'https://sr-website-01.shiprocket.in/sr-website/dark-web-4-Kearl7.webp',
  },
  {
    code: '05',
    title: 'Last-Mile Delivery Execution',
    description:
      'Our delivery partners complete orders with 4-hour, same-day, or next-day delivery depending on the customer location.',
    image: 'https://sr-website-01.shiprocket.in/sr-website/dark-web-5-hbQQJv.webp',
  },
];

const SELLER_STORIES: SellerStory[] = [
  {
    id: 'blur',
    logo: 'https://sr-website.shiprocket.in/wp-content/uploads/2024/11/Blur-black.png',
    logoMaxWidth: 70,
    quote:
      'Shiprocket has always strived to support business journeys driven by strong passion. One such inspiring story is that of Riya Pant, a young entrepreneur in her 20s who transformed her love for makeup into a thriving business venture. In her own words, “Shiprocket served as a reliable shipping partner, enabling me to extend the reach of my brand. Women eagerly await their makeup orders; Shiprocket’s smooth and timely deliveries helped me build long term customer loyalty”',
    author: 'Riya Pant – Founder',
    brand: 'Blur India',
    videoHref: 'https://www.youtube.com/watch?v=QnXqPhsA12g',
    thumbnail: 'https://sr-website.shiprocket.in/wp-content/uploads/2024/11/QnXqPhsA12g-HD-1.webp',
  },
  {
    id: 'phool',
    logo: 'https://d2lewffsa8rdxy.cloudfront.net/wp-content/uploads/2023/07/logo-3.webp',
    quote:
      'Shiprocket realises the importance of warehousing facilities for an eCommerce business. Our Fulfillment services enabled the brand PHOOL to ease out their logistics and supply chain operations. “Coming from a tier 2 city like Kanpur, it was very difficult to deliver timely orders across India. Shiprocket helped us stock our products in multiple warehouses across the country, significantly reducing our delivery timelines.”',
    author: 'Santosh Kakkirala – Manager, Operations',
    brand: 'Phool',
    videoHref: 'https://www.youtube.com/watch?v=mYKY_CJglE8',
    thumbnail: 'https://sr-website.shiprocket.in/wp-content/uploads/2025/01/mYKY_CJglE8-HD-1.webp',
  },
  {
    id: 'platnum',
    logo: 'https://sr-website.shiprocket.in/wp-content/uploads/2024/11/The-Platnum-Black.png',
    quote:
      'I have been using ShiprocketX services to ship to the USA and UK. The user-friendly interface made it simple for me to generate shipping labels, track shipments, and manage orders effortlessly. Their integration with major e-commerce platforms was a time-saver.',
    author: 'Abhay – Founder',
    brand: 'The Platnum',
    videoHref: 'https://www.youtube.com/watch?v=I1oS3LIxSk0',
    thumbnail: 'https://sr-website.shiprocket.in/wp-content/uploads/2024/11/I1oS3LIxSk0-HD-1.webp',
  },
  {
    id: 'adivasi',
    logo: 'https://sr-website.shiprocket.in/wp-content/uploads/2024/11/Adivasi-Hair-Oil-Black.png',
    quote:
      'The craze for Adivasi Hair Oil is rising online, sharing their rich cultural heritage and entrepreneurial spirit. From the small town of Hunasekatte in Hunsur, Mysuru district, this group of indigenous people has turned a simple dream into a flourishing business. Despite limited resources and knowledge about digital platforms, they have managed to thrive by promoting their authentic herbal products.',
    author: 'Prithvi Raj',
    brand: 'Adivasi Community',
    videoHref: 'https://www.youtube.com/watch?v=c5kjeRX2iSs',
    thumbnail: 'https://sr-website.shiprocket.in/wp-content/uploads/2024/11/c5kjeRX2iSs-HD-1.webp',
  },
  {
    id: 'adil',
    logo: 'https://sr-website.shiprocket.in/wp-content/uploads/2024/11/Adilqadari-Balc.png',
    quote:
      'Since 2018, the exquisite fragrances of Adil Qadri Perfumes have blossomed from the small town of Bilimora in Surat, Gujarat, achieving a remarkable valuation of over 100 crores. Adil’s dedication to the art of altar-making showcases the power of hard work and passion.',
    author: 'Adil Qadri – Founder',
    brand: 'Adil Qadri Perfumes',
    videoHref: 'https://www.youtube.com/watch?v=qTtsewec5R0',
    thumbnail: 'https://sr-website.shiprocket.in/wp-content/uploads/2024/11/qTtsewec5R0-HD-1.webp',
  },
];

const BLOG_ARTICLES: BlogArticle[] = [
  {
    title: 'Shiprocket CEO Saahil Goel: Advice on How to Find Your Next Product Idea',
    href: 'https://www.shiprocket.in/blog/how-to-find-your-next-product-idea/',
    image:
      'https://sr-website.shiprocket.in/wp-content/uploads/2026/10/How-to-Find-Your-Next-Product-Idea-768x402.webp',
    categories: [
      { name: 'Business', href: 'https://www.shiprocket.in/blog/category/business/' },
      { name: 'eCommerce', href: 'https://www.shiprocket.in/blog/category/ecommerce/' },
    ],
    readTime: '8 min read',
    authorName: 'Sahil Bajaj',
    authorRole: 'Senior Specialist @',
    authorAvatar: 'https://sr-website.shiprocket.in/wp-content/uploads/2023/09/saahil-150x150.png',
    authorHref: 'https://www.shiprocket.in/blog/author/sahil-bajaj/',
    date: 'October 28, 2026',
  },
  {
    title: 'Market Entry Strategy: 10 Proven Steps & Examples to Succeed',
    href: 'https://www.shiprocket.in/blog/market-entry-strategy/',
    image:
      'https://sr-website.shiprocket.in/wp-content/uploads/2026/10/Market-Entry-Strategy-768x402.webp',
    categories: [
      { name: 'Business', href: 'https://www.shiprocket.in/blog/category/business/' },
      { name: 'eCommerce', href: 'https://www.shiprocket.in/blog/category/ecommerce/' },
    ],
    readTime: '9 min read',
    authorName: 'Sahil Bajaj',
    authorRole: 'Senior Specialist @',
    authorAvatar: 'https://sr-website.shiprocket.in/wp-content/uploads/2023/09/saahil-150x150.png',
    authorHref: 'https://www.shiprocket.in/blog/author/sahil-bajaj/',
    date: 'October 26, 2026',
  },
  {
    title: '21 New Year Marketing Campaign Ideas to Drive Sales',
    href: 'https://www.shiprocket.in/blog/new-year-marketing-campaigns/',
    image:
      'https://sr-website.shiprocket.in/wp-content/uploads/2026/10/New-Year-marketing-campaigns-768x402.webp',
    categories: [
      { name: 'Business', href: 'https://www.shiprocket.in/blog/category/business/' },
      { name: 'eCommerce', href: 'https://www.shiprocket.in/blog/category/ecommerce/' },
    ],
    readTime: '8 min read',
    authorName: 'Sahil Bajaj',
    authorRole: 'Senior Specialist @',
    authorAvatar: 'https://sr-website.shiprocket.in/wp-content/uploads/2023/09/saahil-150x150.png',
    authorHref: 'https://www.shiprocket.in/blog/author/sahil-bajaj/',
    date: 'October 15, 2026',
  },
];

const FAQ_ENTRIES: FaqEntry[] = [
  {
    id: 'faq-question-1659960477644',
    question: 'What are Dark Store Services?',
    answer:
      'Dark Store Services refer to quick-dispatch micro-warehouses where products are stored, picked, packed, and shipped within minutes to enable fast delivery.',
  },
  {
    id: 'faq-question-1659960491080',
    question: 'In which cities are Shiprocket Dark Store Services available?',
    answer:
      'Shiprocket currently operates 45+ Dark Stores across Delhi NCR, Bengaluru, Mumbai, and rapidly expanding Tier 1 & Tier 2 cities. — with expansion underway in additional cities.',
  },
  {
    id: 'faq-question-1659960492216',
    question: 'How fast can deliveries be made with Dark Store Fulfilment?',
    answer:
      'Orders can be delivered within 4 hours, or via same-day and next-day delivery, depending on the customer’s location.',
  },
  {
    id: 'faq-question-1770901874493',
    question: 'What type of products can I store in a Dark Store warehouse?',
    answer:
      'Most high-demand, fast-moving, and lightweight items such as cosmetics, grocery, electronics accessories, fashion, personal care, and wellness products.',
  },
  {
    id: 'faq-question-1771481674437',
    question: 'How does a Dark Store reduce RTO?',
    answer:
      'Proximity-based fulfilment reduces delays, improves delivery accuracy, and enables early delivery attempts — all of which contribute to lower RTO.',
  },
  {
    id: 'faq-question-1771481685080',
    question: 'Can Dark Store Services support multi-city operations?',
    answer:
      'Yes, Shiprocket’s expanding dark store network supports brands operating across multiple cities and marketplaces.',
  },
];

export const ShiprocketDarkStorePage: React.FC = () => {
  const [activeStepIdx, setActiveStepIdx] = useState(0);
  const [strengthOffset, setStrengthOffset] = useState(0);
  const [activeStoryIdx, setActiveStoryIdx] = useState(0);
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_ENTRIES[0].id);

  const visibleStrengths = Array.from({ length: 3 }, (_, i) => {
    const idx = (strengthOffset + i) % CORE_STRENGTHS.length;
    return CORE_STRENGTHS[idx];
  });

  const activeStory = SELLER_STORIES[activeStoryIdx];

  return (
    <div id="page" className="srds-site">
      {/* PROMO TOP STRIP */}
      <section className="srds-top-strip" role="navigation" aria-label="Promotional banner">
        <div className="srds-container srds-top-strip-row">
          <p className="srds-promo-text srsn-fluid-xs">
            <img
              src="https://sr-website.shiprocket.in/wp-content/uploads/2023/11/speaker.png"
              alt="icon"
              className="srds-speaker-icon"
            />
            <span>
              Recharge Now for <strong>₹500</strong> &amp; Get <strong>₹1000*</strong> In Your
              Wallet. Use Code: <strong>FLAT500</strong> | Limited Period Offer On First Recharge
            </span>
          </p>
          <div className="srds-promo-cta srsn-fluid-xs">
            <span>*T&amp;C Apply.</span>
            <a
              href="/pages/login"
              target="_blank"
              rel="noopener noreferrer"
            >
              Signup Now
            </a>
          </div>
        </div>
      </section>

      {/* MAIN GLOBAL HEADER */}
      <CompactHeader />

      <main id="primary" className="srds-main">
        {/* HERO BANNER */}
        <section
          className="srds-hero"
          style={{
            backgroundImage:
              'url(https://sr-website-01.shiprocket.in/sr-website/right-banner-bg-nLHR1Q.webp)',
          }}
        >
          <div className="srds-container">
            <div className="srds-hero-grid">
              <div className="srds-hero-copy">
                <h1 className="srds-hero-title srds-fluid-h1">
                  Deliver Faster with
                  <br /> Shiprocket Dark Store <br />
                  Services in India
                </h1>
                <p className="srds-hero-sub srds-fluid-body-lg">
                  Store inventory closer to customers, fulfil orders within minutes, and ensure
                  lightning-fast deliveries with Shiprocket’s tech-powered Dark Store Network.
                </p>
                <a
                  href="https://app.shiprocket.in/newlogin"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="srds-blue-btn srds-fluid-btn"
                >
                  Start Now
                </a>
              </div>

              <div className="srds-hero-media">
                <img
                  src="https://sr-website-01.shiprocket.in/sr-website/Right-banner-bk8jRN.webp"
                  alt="Shiprocket Dark Store Services"
                />
              </div>
            </div>
          </div>
        </section>

        {/* BUILDING SUCCESS STORIES WITH 3 LAKH+ ECOMMERCE BRANDS */}
        <section className="srds-section srds-bg-grey">
          <div className="srds-container">
            <h2 className="srds-h2 srds-fluid-h2 srds-mb-32">
              Building Success Stories <br />
              with 3 Lakh+ eCommerce Brands
            </h2>

            <div className="srds-logo-strip">
              {BRAND_LOGOS.map((src, idx) => (
                <div key={`${src}-${idx}`} className="srds-logo-tile">
                  <img src={src} alt="Brand logo" />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* INDIA'S FASTEST DARK STORE FULFILMENT SOLUTIONS */}
        <section className="srds-section srds-bg-white">
          <div className="srds-container">
            <div className="srds-two-col-align">
              <div className="srds-col-media">
                <img
                  src="https://sr-website-01.shiprocket.in/sr-website/fulfill-solution-f8wC2v.webp"
                  alt="Dark Store Fulfilment"
                />
              </div>

              <div className="srds-col-copy">
                <h2 className="srds-h2 srds-fluid-h2 srds-mb-20">
                  India’s Fastest Dark Store <br /> Fulfilment Solutions
                </h2>
                <p className="srds-para srds-fluid-body">
                  Meet the growing consumer demand for <strong>4-hour, same-day,</strong> and{' '}
                  <strong>next-day deliveries</strong> with Shiprocket Dark Stores — your gateway to
                  Quick Commerce–ready operations.
                </p>
                <p className="srds-para srds-fluid-body">
                  With a rapidly expanding dark store network in <strong>Delhi NCR, Bengaluru, Mumbai,</strong>{' '}
                  and rapidly expanding <strong>Tier 1</strong> &amp; <strong>Tier 2</strong> cities.
                  We empower your brand to deliver orders faster, reduce RTO, and boost conversions.
                </p>
                <p className="srds-para srds-fluid-body">
                  Our intelligent Dark Store Solution helps you store, pick, pack, and dispatch
                  orders from micro-warehouses strategically positioned near high-demand customer
                  clusters.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* POWER YOUR BRAND WITH DARK STORE NETWORK (METRICS) */}
        <section className="srds-section srds-bg-grey">
          <div className="srds-container">
            <h2 className="srds-h2 srds-fluid-h2 srds-mb-12">
              Power Your Brand with the Shiprocket Dark Store Network
            </h2>
            <p className="srds-sub-intro srds-fluid-body">
              Today’s shoppers expect convenience, speed, and reliability. Shiprocket helps you meet
              these expectations with:
            </p>

            <div className="srds-two-col-align srds-mt-28">
              <div>
                <ul className="srds-metrics-grid">
                  {NETWORK_METRICS.map((m) => (
                    <li key={m.labelBold || m.labelPrefix} className="srds-metric-item">
                      <h3 className="srds-metric-num srds-fluid-kpi">
                        {m.num}
                        <span>{m.unit}</span>
                      </h3>
                      <p className="srds-metric-desc srds-fluid-sm">
                        {m.labelPrefix}
                        {m.labelBold && <strong>{m.labelBold}</strong>}
                        {m.labelSuffix}
                      </p>
                    </li>
                  ))}
                </ul>

                <p className="srds-metrics-footer srds-fluid-body">
                  Whether you operate in one city or many, our scalable Dark Store Solution is built to
                  help you grow faster and deliver smarter.
                </p>
              </div>

              <div className="srds-col-media">
                <img
                  src="https://sr-website-01.shiprocket.in/sr-website/power-yr-brand-igm9gE.webp"
                  alt="Dark store performance"
                />
              </div>
            </div>

            <div className="srds-center-cta">
              <a
                href="https://app.shiprocket.in/newlogin"
                target="_blank"
                rel="noopener noreferrer"
                className="srds-blue-btn srds-fluid-btn"
              >
                Get Started
              </a>
            </div>
          </div>
        </section>

        {/* WHO SHOULD USE DARK STORE SERVICES? (9 CATEGORY CARDS) */}
        <section className="srds-section srds-bg-white">
          <div className="srds-container">
            <h2 className="srds-h2 srds-fluid-h2 srds-mb-12">
              Who Should Use Dark Store Services?
            </h2>
            <p className="srds-sub-intro srds-fluid-body">
              Businesses looking to offer ultra-fast delivery and elevate customer satisfaction must
              adopt Dark Store <br />
              solutions over traditional warehousing. Brands in competitive categories can gain a
              strong advantage by fulfilling <br />
              orders within hours rather than days.
            </p>

            <div className="srds-usecase-grid">
              {WHO_USES_CARDS.map((card) => (
                <div key={card.title} className="srds-usecase-card">
                  <img src={card.image} alt={card.title} />
                  <span className="srds-fluid-sm-bold">{card.title}</span>
                </div>
              ))}
            </div>

            <div className="srds-center-cta">
              <a
                href="https://app.shiprocket.in/newlogin"
                target="_blank"
                rel="noopener noreferrer"
                className="srds-blue-btn srds-fluid-btn"
              >
                Sign Up Today
              </a>
            </div>
          </div>
        </section>

        {/* SHIPROCKET MAKING HEADLINES (NEWS LOGOS) */}
        <section className="srds-section srds-bg-grey">
          <div className="srds-container">
            <h2 className="srds-h2 srds-fluid-h2 srds-mb-28">Shiprocket Making Headlines</h2>

            <div className="srds-news-strip">
              {NEWS_LOGOS.map((src, idx) => (
                <div key={`${src}-${idx}`} className="srds-news-item">
                  <img src={src} alt="Media logo" />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* WHY CHOOSE SHIPROCKET DARK STORE SERVICES? (6 BENEFIT CARDS) */}
        <section className="srds-section srds-bg-white">
          <div className="srds-container">
            <h2 className="srds-h2 srds-fluid-h2 srds-mb-36">
              Why Choose Shiprocket Dark Store Services?
            </h2>

            <div className="srds-benefits-grid">
              {WHY_CHOOSE_CARDS.map((b) => (
                <div key={b.title} className="srds-benefit-card">
                  <div className="srds-benefit-icon">
                    <img src={b.image} alt={b.title} />
                  </div>
                  <h3 className="srds-benefit-title srds-fluid-h4">{b.title}</h3>
                  <p className="srds-benefit-desc srds-fluid-sm">{b.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* OUR CORE STRENGTHS (CAROUSEL) */}
        <section className="srds-section srds-bg-grey">
          <div className="srds-container">
            <div className="srds-strengths-head">
              <h2 className="srds-h2 srds-fluid-h2">Our Core Strengths</h2>

              <div className="srds-carousel-btns">
                <button
                  type="button"
                  aria-label="Previous strength"
                  onClick={() =>
                    setStrengthOffset(
                      (prev) => (prev - 1 + CORE_STRENGTHS.length) % CORE_STRENGTHS.length
                    )
                  }
                  className="srds-arrow-btn"
                >
                  ‹
                </button>
                <button
                  type="button"
                  aria-label="Next strength"
                  onClick={() =>
                    setStrengthOffset((prev) => (prev + 1) % CORE_STRENGTHS.length)
                  }
                  className="srds-arrow-btn"
                >
                  ›
                </button>
              </div>
            </div>

            <div className="srds-strengths-grid">
              {visibleStrengths.map((item) => (
                <div key={item.line2} className="srds-strength-card">
                  <h3 className="srds-strength-title srds-fluid-h4">
                    <strong>{item.boldNum}</strong>
                    {item.line1Rest}
                    <br />
                    {item.line2}
                  </h3>
                  <img src={item.image} alt={item.line2} />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SAFE, SECURE, AND SCALABLE DARK STORE NETWORK (CITIES) */}
        <section className="srds-section srds-cities-section">
          <div className="srds-container">
            <h2 className="srds-h2 srds-fluid-h2 srds-white srds-mb-12">
              Safe, Secure, and Scalable Dark Store Network
            </h2>
            <p className="srds-cities-sub srds-fluid-body">
              Store inventory in well-managed, secure micro-warehouses located in high-demand zones
              across:
            </p>

            <div className="srds-cities-grid">
              {DARK_STORE_CITIES.map((city) => (
                <div key={city.name} className="srds-city-card">
                  <div className="srds-city-img-wrap">
                    <img src={city.image} alt={city.name} />
                  </div>
                  <p className="srds-city-name srds-fluid-sm-bold">{city.name}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* HOW SHIPROCKET'S DARK STORE WORK PROCESS OPERATES (5 STEPS) */}
        <section className="srds-section srds-bg-white">
          <div className="srds-container">
            <h2 className="srds-h2 srds-fluid-h2 srds-mb-10">
              How Shiprocket’s Dark Store Work Process Operates
            </h2>
            <p className="srds-sub-intro srds-fluid-body">
              Our Dark Store Logistics system combines intelligent warehousing and rapid picking
              workflows.
            </p>

            <div className="srds-steps-layout">
              <div className="srds-steps-list">
                {WORK_STEPS.map((step, idx) => {
                  const isActive = activeStepIdx === idx;
                  return (
                    <div
                      key={step.code}
                      onClick={() => setActiveStepIdx(idx)}
                      className={`srds-step-item ${isActive ? 'is-active' : ''}`}
                    >
                      <div className="srds-step-row-top">
                        <span className="srds-step-num srds-fluid-h4">{step.code}</span>
                        <h3 className="srds-step-heading srds-fluid-h4">{step.title}</h3>
                      </div>
                      <p className="srds-step-desc srds-fluid-sm">{step.description}</p>
                      <div className="srds-step-bar">
                        <span style={{ width: isActive ? '100%' : '0%' }} />
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="srds-step-preview">
                <img
                  src={WORK_STEPS[activeStepIdx].image}
                  alt={WORK_STEPS[activeStepIdx].title}
                />
              </div>
            </div>

            <div className="srds-center-cta">
              <a
                href="https://app.shiprocket.in/newlogin"
                target="_blank"
                rel="noopener noreferrer"
                className="srds-blue-btn srds-fluid-btn"
              >
                Sign Up Today
              </a>
            </div>
          </div>
        </section>

        {/* VOICES OF OUR SELLERS */}
        <section className="srds-section srds-bg-grey">
          <div className="srds-container">
            <h2 className="srds-h2 srds-fluid-h2 srds-mb-32">Voices of Our Sellers</h2>

            <div className="srds-seller-tabs">
              {SELLER_STORIES.map((story, idx) => (
                <button
                  key={story.id}
                  type="button"
                  onClick={() => setActiveStoryIdx(idx)}
                  className={`srds-seller-tab ${activeStoryIdx === idx ? 'is-active' : ''}`}
                >
                  <img
                    src={story.logo}
                    alt={story.brand}
                    style={story.logoMaxWidth ? { maxWidth: `${story.logoMaxWidth}px` } : undefined}
                  />
                </button>
              ))}
            </div>

            <div className="srds-seller-panel">
              <div className="srds-seller-quote-col">
                <p className="srds-seller-quote srds-fluid-body">{activeStory.quote}</p>
                <h3 className="srds-seller-author srds-fluid-h4">{activeStory.author}</h3>
                <h4 className="srds-seller-brand srds-fluid-sm-bold">{activeStory.brand}</h4>
              </div>

              <div className="srds-seller-thumb-col">
                <a href={activeStory.videoHref} target="_blank" rel="noopener noreferrer">
                  <img src={activeStory.thumbnail} alt={activeStory.brand} />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* DISCOVER OUR BLOG */}
        <section className="srds-section srds-bg-white">
          <div className="srds-container">
            <h2 className="srds-h2 srds-fluid-h2 srds-mb-36">Discover our blog</h2>

            <div className="srds-blog-grid">
              {BLOG_ARTICLES.map((post) => (
                <article key={post.title} className="srds-blog-card">
                  <a href={post.href} className="srds-blog-img-link">
                    <img src={post.image} alt={post.title} />
                  </a>

                  <div className="srds-blog-body">
                    <div className="srds-blog-meta-top srsn-fluid-xs">
                      <div className="srds-blog-cats">
                        {post.categories.map((c) => (
                          <a key={c.name} href={c.href}>
                            {c.name}
                          </a>
                        ))}
                      </div>
                      <span>⏱ {post.readTime}</span>
                    </div>

                    <a href={post.href} className="srds-blog-title-link">
                      <h3 className="srds-blog-title srds-fluid-h4">{post.title}</h3>
                    </a>

                    <a href={post.href} className="srds-explore-link srsn-fluid-xs">
                      Explore Article →
                    </a>

                    <div className="srds-blog-author-row srsn-fluid-xs">
                      <div className="srds-author-left">
                        <a href={post.authorHref}>
                          <img src={post.authorAvatar} alt={post.authorName} />
                        </a>
                        <div>
                          <div className="srds-author-name">{post.authorName}</div>
                          <div className="srds-author-role">
                            {post.authorRole} <a href="/">Shiprocket</a>
                          </div>
                        </div>
                      </div>
                      <span className="srds-post-date">{post.date}</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* FREQUENTLY ASKED QUESTIONS */}
        <section className="srds-section srds-bg-grey">
          <div className="srds-container">
            <h2 className="srds-h2 srds-fluid-h2 srds-mb-28">Frequently Asked Questions</h2>

            <div className="srds-faq-list">
              {FAQ_ENTRIES.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div key={faq.id} className="srds-faq-card">
                    <button
                      type="button"
                      onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                      aria-expanded={isOpen}
                      className="srds-faq-q srsn-fluid-h4"
                    >
                      <span>{faq.question}</span>
                      <span>{isOpen ? '−' : '+'}</span>
                    </button>
                    {isOpen && (
                      <p className="srds-faq-a srds-fluid-body">{faq.answer}</p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      {/* FULL 5-COLUMN FOOTER */}
      <CompactFooter />
    </div>
  );
};

export default ShiprocketDarkStorePage;
