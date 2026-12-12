import SiteFooter from "../../components/Layout/SiteFooter";
import SiteHeader from "../../components/Layout/SiteHeader";
import React, { useState } from "react";
import "./MedicalCourier.css";

interface WhyChooseCard {
  title: string;
  description: string;
  image: string;
  wideClass?: "wide-left" | "wide-right";
}

interface MedicalStepItem {
  stepNum: string;
  title: string;
  description: string;
  background: string;
  icon: string;
}

interface CoreStrengthItem {
  boldStat: string;
  restText: string;
  image: string;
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

interface MedicalBlogItem {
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

interface MedicalFaqItem {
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

const WHY_CHOOSE_CARDS: WhyChooseCard[] = [
  {
    title: "Real-Time Tracking & Updates",
    description:
      "Stay informed with live order-status notifications for complete visibility of your healthcare delivery throughout the journey.",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2025/04/Why-choose-sr-1.webp",
  },
  {
    title: "Secure & Compliant Shipping",
    description:
      "Shiprocket adheres to medical regulations to ensure safe handling and secure packaging for all medical-grade shipments.",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2025/04/Why-choose-sr-2.webp",
  },
  {
    title: "Multiple Delivery Options",
    description:
      "Schedule your medical shipments with options from express to same/next-day delivery.",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2025/04/Why-choose-sr-3.webp",
  },
  {
    title: "Temperature-Controlled Transport",
    description:
      "From vaccines to blood samples, Shiprocket maintains the perfect environment to preserve medical integrity for all shipments.",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2025/04/Why-choose-sr-4-scaled-1.webp",
    wideClass: "wide-left",
  },
  {
    title: "Fast, Safe & Reliable Deliveries",
    description:
      "Our medical delivery specialists ensure that time-sensitive shipments reach their destination on priority.",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2025/04/Why-choose-sr-5.webp",
    wideClass: "wide-right",
  },
  {
    title: "Pan-India Coverage",
    description:
      "Whether urban hospitals or remote clinics, Shiprocket’s expansive network supports seamless delivery nationwide.",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2025/04/Quick-3.webp",
  },
  {
    title: "Automated Software",
    description:
      "Automate shipping to cut manual work and deliver up to 3x faster, saving time and effort.",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2025/04/Why-choose-sr-7.webp",
  },
  {
    title: "Shipment Protection",
    description:
      "Safeguard your medical shipments from damage and loss with our security cover.",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2025/04/why-choose-sr-8.webp",
  },
];

const MEDICAL_STEPS: MedicalStepItem[] = [
  {
    stepNum: "Step 1",
    title: "1. Join Us",
    description:
      "Sign up by creating an account on Shiprocket’s advanced platform.",
    background: "#fffded",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2025/04/Frame-1707478326-1.svg",
  },
  {
    stepNum: "Step 2",
    title: "2. Book Medical Courier",
    description:
      "Enter shipment details and schedule bulk medical orders using our dashboard.",
    background: "#f6fff0",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2025/04/Smart-Decision-Making.png",
  },
  {
    stepNum: "Step 3",
    title: "3. Schedule a Pickup",
    description:
      "Select a pickup hour and find the best medical delivery specialist using our AI recommendations.",
    background: "#e8f3fa",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2025/04/Shedule-01.svg",
  },
  {
    stepNum: "Step 4",
    title: "4. Get Medical Supplies Delivered",
    description:
      "Allow Shiprocket to process and safely deliver your medical order quickly.",
    background: "#f0edfc",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2025/04/Deliver-the-parcel-1.svg",
  },
  {
    stepNum: "Step 5",
    title: "5. Keep Tracking",
    description:
      "Use our advanced tracking software to monitor all your shipments constantly.",
    background: "#fff6ed",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2025/04/Track-your-orders.png",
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

const SELLER_STORIES: SellerStoryItem[] = [
  {
    brandLogo:
      "https://sr-website.shiprocket.in/wp-content/uploads/2024/11/Blur-black.png",
    logoMaxWidth: 70,
    quote:
      "Shiprocket has always strived to support business journeys driven by strong passion. One such inspiring story is that of Riya Pant, a young entrepreneur in her 20s who transformed her love for makeup into a thriving business venture. In her own words, “Shiprocket served as a reliable shipping partner, enabling me to extend the reach of my brand. Women eagerly await their makeup orders; Shiprocket’s smooth and timely deliveries helped me build long term customer loyalty”",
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
      "Shiprocket realises the importance of warehousing facilities for an eCommerce business. Our Fulfillment services enabled the brand PHOOL to ease out their logistics and supply chain operations. “Coming from a tier 2 city like Kanpur, it was very difficult to deliver timely orders across India. Shiprocket helped us stock our products in multiple warehouses across the country, significantly reducing our delivery timelines.”",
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
      "I have been using ShiprocketX services to ship to the USA and UK. The user-friendly interface made it simple for me to generate shipping labels, track shipments, and manage orders effortlessly. Their integration with major e-commerce platforms was a time-saver.",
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
      "The craze for Adivasi Hair Oil is rising online, sharing their rich cultural heritage and entrepreneurial spirit. From the small town of Hunasekatte in Hunsur, Mysuru district, this group of indigenous people has turned a simple dream into a flourishing business. Despite limited resources and knowledge about digital platforms, they have managed to thrive by promoting their authentic herbal products.",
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
      "Since 2018, the exquisite fragrances of Adil Qadri Perfumes have blossomed from the small town of Bilimora in Surat, Gujarat, achieving a remarkable valuation of over 100 crores. Adil’s dedication to the art of altar-making showcases the power of hard work and passion.",
    author: "Adil Qadri – Founder",
    company: "Adil Qadri Perfumes",
    thumbImage:
      "https://sr-website.shiprocket.in/wp-content/uploads/2024/11/qTtsewec5R0-HD-1.webp",
    videoUrl: "https://www.youtube.com/watch?v=qTtsewec5R0",
  },
];

const MEDICAL_BLOGS: MedicalBlogItem[] = [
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

const MEDICAL_FAQS: MedicalFaqItem[] = [
  {
    id: "faq-question-1659960477644",
    question: "What does Shiprocket charge for medical courier service?",
    answer:
      "Shiprocket determines the price of its medical delivery solutions based on the shipment’s weight, delivery speed, distance, and other factors. Our pricing estimator on the platform allows you to calculate shipping rates.",
  },
  {
    id: "faq-question-1659960491080",
    question:
      "What medical supplies can I ship using your medical courier services?",
    answer:
      "With Shiprocket, you can quickly ship pharmaceuticals, lab samples, medical equipment, surgical instruments, vaccines, and other healthcare essentials, following regulatory guidelines.",
  },
  {
    id: "faq-question-1659960492216",
    question: "How does the medical courier service process work?",
    answer:
      "Simply integrate your sales channel with Shiprocket’s automated platform, process orders, and schedule pickups. Our healthcare delivery associates will pick up and deliver your medical supplies order.",
  },
  {
    id: "faq-question-1770901874493",
    question: "How do you keep medical inventory safe during transit?",
    answer:
      "Shiprocket creates temperature-controlled shipping environments for sensitive medical items like vaccines, biological samples, and temperature-sensitive medicines.",
  },
  {
    id: "faq-question-1770978614008",
    question: "Do you have a same-day or emergency medical delivery option?",
    answer:
      "Shiprocket has multiple healthcare delivery options, including express and same/next-day delivery, depending on your location and our service availability.",
  },
  {
    id: "faq-question-1770978635476",
    question: "What kind of packaging is required for medical shipments?",
    answer:
      "Medical shipments must be securely packed as per industry standards to prevent damage or contamination. We follow safety protocols for secure healthcare deliveries.",
  },
  {
    id: "faq-question-1770978654984",
    question: "Do you provide insurance for medical shipments?",
    answer:
      "Shiprocket does offer insurance coverage for eligible medical shipments to protect your business from financial losses due to in-transit damage or item loss.",
  },
];

const MedicalCourier: React.FC = () => {
  const [selectedStoryIdx, setSelectedStoryIdx] = useState<number>(0);

  const activeStory = SELLER_STORIES[selectedStoryIdx];

  return (
    <div id="page" className="srmc-page">
      {/* Sticky Main Header */}
      <SiteHeader />

      <main className="srmc-main">
        {/* 1. Hero Banner */}
        <section className="srmc-hero">
          <div className="srmc-inner srmc-hero__grid">
            <div className="srmc-hero__copy">
              <h1>Reliable Medical Courier Service</h1>
              <p>
                Make timely deliveries of medical supplies to anywhere in India
                with our reliable medical courier service.
              </p>
              <a
                href="https://app.shiprocket.in/newlogin"
                target="_blank"
                rel="noopener noreferrer"
                className="srmc-blue-btn"
              >
                Ship Now
              </a>
            </div>

            <div className="srmc-hero__media">
              <img
                src="https://sr-website.shiprocket.in/wp-content/uploads/2023/07/top-banner.webp"
                alt="Reliable Medical Courier Service"
              />
            </div>
          </div>
        </section>

        {/* 2. Brand Logos Strip */}
        <section className="srmc-brands">
          <div className="srmc-inner">
            <h2>
              Building Success Stories <br />
              with 3 Lakh+ eCommerce Brands
            </h2>
            <div className="srmc-brands__grid">
              {BRAND_LOGOS.map((src, idx) => (
                <div key={`${src}-${idx}`} className="srmc-brand-tile">
                  <img src={src} alt="logo" />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Safe & Speedy Medical Courier Service */}
        <section className="srmc-safe-speedy">
          <div className="srmc-inner srmc-safe-speedy__grid">
            <div className="srmc-safe-speedy__media">
              <img
                src="https://sr-website.shiprocket.in/wp-content/uploads/2025/04/Safe-and-speedy.webp"
                alt=""
              />
            </div>
            <div className="srmc-safe-speedy__copy">
              <h2>Safe &amp; Speedy Medical Courier Service</h2>
              <p>
                When you say emergency, our medical delivery specialists are
                always listening! Shiprocket helps you securely and quickly
                deliver medical supplies across the country with its advanced
                shipping ecosystem.
              </p>
            </div>
          </div>
        </section>

        {/* 4. Why Choose Shiprocket Medical Courier Service */}
        <section className="srmc-why">
          <div className="srmc-inner">
            <div className="srmc-why__head">
              <h2>Why Choose Shiprocket Medical Courier Service?</h2>
              <p>
                Our AI-powered shipping platform ensures a hassle-free medical
                delivery experience with cost-effective and time-saving
                solutions.
              </p>
            </div>

            <div className="srmc-why__grid">
              {WHY_CHOOSE_CARDS.map((c) => (
                <article
                  key={c.title}
                  className={`srmc-why-card ${
                    c.wideClass ? `srmc-why-card--${c.wideClass}` : ""
                  }`}
                >
                  <div className="srmc-why-card__body">
                    <h3>{c.title}</h3>
                    <p>{c.description}</p>
                  </div>
                  <div className="srmc-why-card__media">
                    <img src={c.image} alt="" />
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 5. How Does Our Medical Courier Service Work */}
        <section id="stepFour" className="srmc-steps">
          <div className="srmc-inner srmc-steps__grid">
            <div className="srmc-steps__left">
              <h2>
                How Does Our Medical <br />
                Courier Service Work?
              </h2>
              <p>
                A few easy steps and your medical supplies are on their way to
                your customers:
              </p>
              <img
                src="https://sr-website.shiprocket.in/wp-content/uploads/2025/04/Steps-of-medical-service.webp"
                alt=""
                width={1392}
                height={944}
              />
            </div>

            <div className="srmc-steps__stack">
              {MEDICAL_STEPS.map((st) => (
                <div
                  key={st.title}
                  className="srmc-step-box"
                  style={{ backgroundColor: st.background }}
                >
                  <div className="srmc-step-box__head">
                    <img src={st.icon} alt="" />
                    <h3>{st.title}</h3>
                  </div>
                  <p>{st.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. Our Core Strengths */}
        <section className="srmc-strengths">
          <div className="srmc-inner">
            <h2>Our Core Strengths</h2>
            <div className="srmc-strengths__grid">
              {CORE_STRENGTHS.map((item) => (
                <div key={item.boldStat + item.restText} className="srmc-stat-card">
                  <h3>
                    <strong>{item.boldStat}</strong> {item.restText}
                  </h3>
                  <img src={item.image} alt={item.boldStat} />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 7. Dark CTA Banner */}
        <section className="srmc-cta">
          <div className="srmc-inner">
            <div className="srmc-cta__box">
              <h2>
                Grow Your Medical Business
                <br />
                Exponentially with Shiprocket
              </h2>
              <p>
                With advanced logistics, automated software, dedicated support,
                and a streamlined delivery process,
                <br />
                Shiprocket is the go-to medical delivery solution for hospitals,
                clinics, laboratories, and all medical businesses.
              </p>
              <a
                href="https://quick.shiprocket.in/login"
                target="_blank"
                rel="noopener noreferrer"
                className="srmc-white-btn"
              >
                Sign up Today
              </a>
            </div>
          </div>
        </section>

        {/* 8. Shiprocket Making Headlines */}
        <section className="srmc-headlines">
          <div className="srmc-inner">
            <h2>Shiprocket Making Headlines</h2>
            <div className="srmc-headlines__grid">
              {HEADLINE_LOGOS.map((src) => (
                <div key={src} className="srmc-headline-tile">
                  <img src={src} alt="logo" />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 9. Voices of Our Sellers */}
        <section className="srmc-voices">
          <div className="srmc-inner">
            <h2>Voices of Our Sellers</h2>

            <div className="srmc-voices-tabs">
              {SELLER_STORIES.map((st, idx) => (
                <button
                  key={st.company}
                  type="button"
                  className={`srmc-voice-tab ${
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

            <div className="srmc-voice-panel">
              <div className="srmc-voice-panel__copy">
                <p>{activeStory.quote}</p>
                <h3>{activeStory.author}</h3>
                <h4>{activeStory.company}</h4>
              </div>
              <div className="srmc-voice-panel__media">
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

        {/* 10. Discover our Blogs */}
        <section className="srmc-blogs">
          <div className="srmc-inner">
            <h2>Discover our Blogs</h2>

            <div className="srmc-blogs__grid">
              {MEDICAL_BLOGS.map((b) => (
                <article key={b.url} className="srmc-blog-card">
                  <a href={b.url} className="srmc-blog-card__img">
                    <img src={b.image} alt={b.title} />
                  </a>
                  <div className="srmc-blog-card__body">
                    <div className="srmc-blog-meta">
                      <div className="srmc-blog-cats">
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
                    <a href={b.url} className="srmc-blog-link">
                      Explore Article →
                    </a>
                    <div className="srmc-blog-author">
                      <a href={b.authorUrl}>
                        <img src={b.avatar} alt={b.author} />
                      </a>
                      <div>
                        <p className="srmc-author-name">{b.author}</p>
                        <p className="srmc-author-role">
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

        {/* 11. Frequently Asked Questions */}
        <section className="srmc-faqs">
          <div className="srmc-inner">
            <h2>Frequently Asked Questions</h2>
            <div className="srmc-faq-list">
              {MEDICAL_FAQS.map((faq) => (
                <div key={faq.id} id={faq.id} className="srmc-faq-item">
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

export default MedicalCourier;
