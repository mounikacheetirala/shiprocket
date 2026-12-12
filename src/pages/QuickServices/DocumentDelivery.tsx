import SiteFooter from "../../components/Layout/SiteFooter";
import SiteHeader from "../../components/Layout/SiteHeader";
import React, { useState } from "react";
import "./DocumentDelivery.css";

interface QuickSubMenuItem {
  label: string;
  href: string;
  isCurrent?: boolean;
  children?: { label: string; href: string; isCurrent?: boolean }[];
}

interface DocumentFeatureCard {
  title: string;
  description: string;
  icon: string;
}

interface BenefitAudienceCard {
  title: string;
  description: string;
  image: string;
  cardClass: string;
}

interface LiveCityItem {
  label: string;
  href: string;
}

interface ProcessStepCard {
  stepBadge: string;
  title: string;
  description: string;
  icon: string;
  bgColor: string;
}

interface SuggestedBlogItem {
  title: string;
  category: string;
  categoryHref: string;
  readTime: string;
  date: string;
  author: string;
  role: string;
  avatar: string;
  image: string;
  url: string;
  authorUrl: string;
}

interface DocumentFaqItem {
  id: string;
  question: string;
  answer: string;
}

const QUICK_SUB_ITEMS: QuickSubMenuItem[] = [
  {
    label: "Blog",
    href: "/quick-blog",
  },
  {
    label: "Services",
    href: "#services",
    children: [
      {
        label: "Document Delivery",
        href: "/quick-services/document-delivery",
        isCurrent: true,
      },
      {
        label: "Laptop Delivery",
        href: "/quick-services/laptop-delivery",
      },
      {
        label: "Luggage Delivery",
        href: "https://www.shiprocket.in/quick/luggage-delivery-services/",
      },
      {
        label: "Furniture Delivery",
        href: "https://www.shiprocket.in/quick/furniture-delivery-services/",
      },
      {
        label: "Food Delivery",
        href: "https://www.shiprocket.in/quick/food-delivery-services/",
      },
      {
        label: "Grocery Delivery",
        href: "https://www.shiprocket.in/quick/grocery-delivery-services/",
      },
      {
        label: "Medicine Delivery",
        href: "https://www.shiprocket.in/quick/medicine-delivery-services/",
      },
      {
        label: "Flower Delivery",
        href: "https://www.shiprocket.in/quick/flower-delivery-services/",
      },
      {
        label: "Gift Delivery",
        href: "https://www.shiprocket.in/quick/instant-gift-delivery-services/",
      },
    ],
  },
  {
    label: "Become a Rider",
    href: "https://www.shiprocket.in/quick/rider/",
  },
];

const SPECIAL_FEATURES: DocumentFeatureCard[] = [
  {
    title: "Streamlined Workflows",
    description:
      "Get smudge-free printouts, easily organise paperwork, and generate customised labels.",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2025/03/fast-timely-delivered.svg",
  },
  {
    title: "Quickest Deliveries",
    description:
      "Deliver your important and urgent documents across the city within 2-3 hours.",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2025/03/Fast-Delivery-_-Provide-same-day-or-next-day-delivery.svg",
  },
  {
    title: "Wide Hyperlocal Reach",
    description:
      "Make quick document transfers within your city and meet tight deadlines.",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2025/03/Ship-across-220-countries.svg",
  },
  {
    title: "Full Visibility",
    description:
      "Track your shipment from pickup to delivery through our user-friendly dashboard.",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2025/03/track-your-orders.svg",
  },
  {
    title: "Affordable Prices",
    description:
      "Enjoy competitive rates for all your document courier needs with no hidden charges.",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2025/03/affordable-scalable-solution.svg",
  },
  {
    title: "Reliable Courier Network",
    description:
      "Our trusted couriers and efficient team carefully handle and securely deliver documents.",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2025/03/Reliable-reverse-logistics.svg",
  },
  {
    title: "Effortless Integration",
    description:
      "Schedule, track, and manage your bulk/multiple orders easily through the Shiprocket platform.",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2025/03/effortless-integration.svg",
  },
];

const BENEFIT_CARDS: BenefitAudienceCard[] = [
  {
    title: "Businesses",
    description:
      "Whether you’re sending contracts, invoices, or other official documents, Shiprocket ensures secure and timely delivery.",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2025/03/Business.webp",
    cardClass: "sdd-dark-card--1",
  },
  {
    title: "Legal Professionals",
    description:
      "Deliver critical legal documents with the utmost care and precision.",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2025/03/Legal.webp",
    cardClass: "sdd-dark-card--2",
  },
  {
    title: "Individuals",
    description:
      "Need to send personal or professional papers within your city? We’ve got the perfect shipping arrangement for you.",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2025/04/Indivisual-img-scaled.webp",
    cardClass: "sdd-dark-card--3",
  },
];

const LIVE_CITIES: LiveCityItem[] = [
  {
    label: "Delhi-NCR",
    href: "https://www.shiprocket.in/quick/bike-parcel-delivery-delhi/",
  },
  {
    label: "Mumbai",
    href: "https://www.shiprocket.in/quick/bike-parcel-delivery-mumbai/",
  },
  {
    label: "Hyderabad",
    href: "https://www.shiprocket.in/quick/bike-parcel-delivery-hyderabad/",
  },
  {
    label: "Chennai",
    href: "https://www.shiprocket.in/quick/bike-parcel-delivery-chennai/",
  },
];

const HOW_IT_WORKS_STEPS: ProcessStepCard[] = [
  {
    stepBadge: "Step 1",
    title: "1. Sign Up",
    description:
      "Create your account on Shiprocket and log in to the dashboard.",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2025/03/Smart-Decision-Making-1.svg",
    bgColor: "#FFFDED",
  },
  {
    stepBadge: "Step 2",
    title: "2. Schedule a Pickup",
    description:
      "Enter the sender and recipient details and schedule a pickup.",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2025/04/sheduled.svg",
    bgColor: "#F6FFF0",
  },
  {
    stepBadge: "Step 3",
    title: "Track Your Delivery",
    description: "Stay updated with real-time tracking and notifications.",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2025/04/treack.svg",
    bgColor: "#E8F3FA",
  },
  {
    stepBadge: "Step 4",
    title: "Secure Delivery",
    description:
      "Your document is delivered safely and promptly to its destination.",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2025/03/Damage-and-loss-protection.svg",
    bgColor: "#F0EDFC",
  },
];

const SUGGESTED_BLOGS: SuggestedBlogItem[] = [
  {
    title:
      "Automated Loyalty Programme: Proven Strategies to Retain Customers and Grow Sales",
    category: "Shiprocket Quick",
    categoryHref: "https://www.shiprocket.in/blog/category/shiprocket-quick/",
    readTime: "9 min read",
    date: "December 9, 2026",
    author: "Sanjay Kumar Negi",
    role: "Assoc Dir @ Shiprocket",
    avatar:
      "https://sr-website.shiprocket.in/wp-content/uploads/2022/12/Sanjay-Negi.jpeg",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2026/12/Loyalty-programme-768x402.webp",
    url: "https://www.shiprocket.in/blog/automated-loyalty-programme/",
    authorUrl: "https://www.shiprocket.in/blog/author/sanjay-negi/",
  },
  {
    title: "How to Choose a Business Location That Attracts the Right Customers",
    category: "Shiprocket Quick",
    categoryHref: "https://www.shiprocket.in/blog/category/shiprocket-quick/",
    readTime: "7 min read",
    date: "November 29, 2026",
    author: "Sahil Bajaj",
    role: "Senior Specialist @ Shiprocket",
    avatar:
      "https://sr-website.shiprocket.in/wp-content/uploads/2023/09/saahil-150x150.png",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2026/11/Choosing-the-Perfect-Business-Location-768x402.webp",
    url: "https://www.shiprocket.in/blog/choose-business-location/",
    authorUrl: "https://www.shiprocket.in/blog/author/sahil-bajaj/",
  },
  {
    title: "Franchise Business in India: A Complete Guide for Entrepreneurs",
    category: "Shiprocket Quick",
    categoryHref: "https://www.shiprocket.in/blog/category/shiprocket-quick/",
    readTime: "9 min read",
    date: "November 23, 2026",
    author: "Sanjay Kumar Negi",
    role: "Assoc Dir @ Shiprocket",
    avatar:
      "https://sr-website.shiprocket.in/wp-content/uploads/2022/12/Sanjay-Negi.jpeg",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2026/11/Franchising-768x402.webp",
    url: "https://www.shiprocket.in/blog/franchise-business-in-india/",
    authorUrl: "https://www.shiprocket.in/blog/author/sanjay-negi/",
  },
];

const DOCUMENT_FAQS: DocumentFaqItem[] = [
  {
    id: "faq-question-1659960477644",
    question: "How does Shiprocket keep documents safe?",
    answer:
      "Shiprocket partners with trusted delivery providers who handle your documents with care, maintaining their confidentiality and condition.",
  },
  {
    id: "faq-question-1659960491080",
    question: "Can I make urgent document deliveries with Shiprocket?",
    answer:
      "Shiprocket’s hyperlocal delivery services are designed for quick same-day deliveries, making them suitable for delivering urgent documents within your city.",
  },
  {
    id: "faq-question-1659960492216",
    question: "Which areas does your hyperlocal document delivery cover?",
    answer:
      "Shiprocket offers hyperlocal services in major cities across India. By signing up on our platform, you can check service availability for your area.",
  },
  {
    id: "faq-question-1770901874493",
    question: "Do you also provide custom labels for printing documents?",
    answer:
      "Yes, we offer customised labelling to make your document handling more systematic and reduce processing errors.",
  },
  {
    id: "faq-question-1770984175312",
    question: "What happens if the delivery is delayed?",
    answer:
      "While delays are rare, if they occur, Shiprocket provides customer support service to help you resolve any issues and ensure your document is delivered as quickly as possible.",
  },
];

const ShiprocketDocumentDeliveryPage: React.FC = () => {
  const [servicesMenuOpen, setServicesMenuOpen] = useState<boolean>(false);
  const [openFaqId, setOpenFaqId] = useState<string>(DOCUMENT_FAQS[0].id);

  return (
    <div id="page" className="sdd-page submenuEnable">
      {/* Sticky Main Header */}
      <SiteHeader />

      {/* Shiprocket Quick Sub-Navigation Bar */}
      <div className="sdd-subbar">
        <div className="sra-inner sdd-subbar__inner">
          <a href="/products/quick" className="sdd-subbar__brand">
            <img
              src="https://sr-website.shiprocket.in/wp-content/uploads/2025/05/Quick-logo.svg"
              alt="Quick logo"
              width={755}
              height={411}
            />
          </a>

          <nav className="sdd-subbar__nav" aria-label="Quick Services Navigation">
            {QUICK_SUB_ITEMS.map((item) =>
              item.children ? (
                <div
                  key={item.label}
                  className={`sdd-subbar__dropdown ${
                    servicesMenuOpen ? "is-open" : ""
                  }`}
                  onMouseEnter={() => setServicesMenuOpen(true)}
                  onMouseLeave={() => setServicesMenuOpen(false)}
                >
                  <button
                    type="button"
                    aria-expanded={servicesMenuOpen}
                    onClick={() => setServicesMenuOpen((prev) => !prev)}
                  >
                    <span>{item.label}</span>
                    <span>▾</span>
                  </button>
                  {servicesMenuOpen && (
                    <div className="sdd-subbar__menu">
                      {item.children.map((sub) => (
                        <a
                          key={sub.label}
                          href={sub.href}
                          className={sub.isCurrent ? "is-current" : undefined}
                          aria-current={sub.isCurrent ? "page" : undefined}
                        >
                          {sub.label}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <a key={item.label} href={item.href}>
                  {item.label}
                </a>
              )
            )}
          </nav>
        </div>
      </div>

      <main className="sdd-main">
        {/* 1. Hero Banner */}
        <section className="sdd-hero">
          <div className="sra-inner sdd-hero__grid">
            <div className="sdd-hero__copy">
              <h1>Rapid Document Delivery Across Cities</h1>
              <p>
                When time-sensitive documents need to be delivered quickly and
                securely, trust Shiprocket’s expertise in document delivery
                services. Our AI-driven platform and advanced logistics ensure
                your items reach their destination on time.
              </p>
              <a
                href="/products/quick"
                target="_blank"
                rel="noopener noreferrer"
                className="sdd-purple-btn"
              >
                Deliver Documents
              </a>
            </div>
            <div className="sdd-hero__media">
              <img
                src="https://sr-website.shiprocket.in/wp-content/uploads/2025/03/Document-delivery.webp"
                alt="Document delivery"
              />
            </div>
          </div>
        </section>

        {/* 2. Why Choose Shiprocket's Document Courier Service? */}
        <section className="sdd-why">
          <div className="sra-inner sdd-why__grid">
            <div className="sdd-why__copy">
              <h2>Why Choose Shiprocket’s Document Courier Service?</h2>
              <p>
                Businesses need a swift and secure document delivery service to
                transport important and sensitive paperwork. Our platform
                connects your business with a large network of trusted courier
                partners to ensure that your documents are delivered efficiently
                within your city. With our advanced tracking system, you can
                always stay informed about the status of your delivery.
              </p>
            </div>
            <div className="sdd-why__media">
              <img
                src="https://sr-website.shiprocket.in/wp-content/uploads/2025/03/Why-choose-shiprocket.webp"
                alt="Why choose Shiprocket"
              />
            </div>
          </div>
        </section>

        {/* 3. Special Features of Our Document Delivery Service */}
        <section className="sdd-features">
          <div className="sra-inner">
            <h2>
              Special Features of Our <br />
              Document Delivery Service
            </h2>
            <p className="sdd-sec-sub">
              Whether it’s legal paperwork, contracts, or confidential documents,
              our reliable document courier service ensures that <br />
              your items reach their destination on time without any hassle.
            </p>
            <div className="sdd-features__grid">
              {SPECIAL_FEATURES.map((feat) => (
                <article key={feat.title} className="sdd-feat-card">
                  <div className="sdd-feat-card__icon">
                    <img src={feat.icon} alt="" />
                  </div>
                  <h3>{feat.title}</h3>
                  <p>{feat.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Who Can Benefit from Our Document Courier Service? */}
        <section className="sdd-benefit">
          <div className="sra-inner">
            <h2>
              Who Can <span>Benefit</span> from
              <br /> Our Document Courier Service?
            </h2>
            <div className="sdd-benefit__grid">
              {BENEFIT_CARDS.map((item) => (
                <article
                  key={item.title}
                  className={`sdd-benefit-card ${item.cardClass}`}
                >
                  <img src={item.image} alt={item.title} />
                  <div className="sdd-benefit-card__body">
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Our Services Are Live In */}
        <section className="sdd-cities">
          <div className="sra-inner">
            <h2>Our services are live in</h2>
            <ul className="sdd-cities__list">
              {LIVE_CITIES.map((city) => (
                <li key={city.href}>
                  <a href={city.href}>
                    <span>{city.label}</span>
                    <span>↗</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 6. How Does Shiprocket's Document Delivery Service Work? */}
        <section className="sdd-steps">
          <div className="sra-inner sdd-steps__grid">
            <div className="sdd-steps__left">
              <h2>
                How Does Shiprocket’s Document Delivery Service Work?
              </h2>
              <p>Using our platform is simple:</p>
              <img
                src="https://sr-website.shiprocket.in/wp-content/uploads/2025/03/Shiprocket-service-work.webp"
                alt="How Shiprocket document delivery works"
              />
            </div>

            <div className="sdd-steps__list">
              {HOW_IT_WORKS_STEPS.map((st) => (
                <div
                  key={st.title}
                  className="sdd-step-card"
                  style={{ backgroundColor: st.bgColor }}
                >
                  <div className="sdd-step-card__head">
                    <img src={st.icon} alt="" />
                    <div>
                      <span>{st.stepBadge}</span>
                      <h3>{st.title}</h3>
                    </div>
                  </div>
                  <p>{st.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 7. Dark Navy CTA Band */}
        <section className="sdd-cta-band">
          <div className="sra-inner">
            <div className="sdd-cta-box">
              <h2>
                Start Your Hyperlocal Document <br />
                Delivery with Shiprocket Today
              </h2>
              <p>
                Experience the ease of sending important documents with
                Shiprocket’s same-day
                <br /> document delivery services. With fast, secure, and
                reliable solutions customised to meet your
                <br /> needs, we make document delivery simpler and stress-free
                with Shiprocket!
              </p>
              <a
                href="/products/quick"
                target="_blank"
                rel="noopener noreferrer"
                className="sra-white-btn"
              >
                Sign up
              </a>
            </div>
          </div>
        </section>

        {/* 8. Suggested Reads About Hyperlocal Delivery */}
        <section className="sdd-blogs">
          <div className="sra-inner">
            <h2>
              Suggested Reads About{" "}
              <span className="sdd-grad">Hyperlocal Delivery</span>
            </h2>
            <div className="sdd-blogs__grid">
              {SUGGESTED_BLOGS.map((blog) => (
                <article key={blog.url} className="sdd-blog-card">
                  <a href={blog.url} className="sdd-blog-card__img">
                    <img src={blog.image} alt={blog.title} />
                  </a>
                  <div className="sdd-blog-card__body">
                    <div className="sdd-blog-meta">
                      <a href={blog.categoryHref} className="sdd-blog-cat">
                        {blog.category}
                      </a>
                      <span>{blog.readTime}</span>
                    </div>
                    <h3>
                      <a href={blog.url}>{blog.title}</a>
                    </h3>
                    <a href={blog.url} className="sdd-blog-link">
                      Explore Article →
                    </a>
                    <div className="sdd-blog-author">
                      <a href={blog.authorUrl}>
                        <img src={blog.avatar} alt={blog.author} />
                      </a>
                      <div>
                        <p className="sdd-author-name">{blog.author}</p>
                        <p className="sdd-author-meta">
                          {blog.role} • {blog.date}
                        </p>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 9. Frequently Asked Questions */}
        <section className="sdd-faqs">
          <div className="sra-inner">
            <h2>Frequently Asked Questions</h2>
            <div className="sdd-faq-list">
              {DOCUMENT_FAQS.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div
                    key={faq.id}
                    id={faq.id}
                    className={`sdd-faq-item ${isOpen ? "is-open" : ""}`}
                  >
                    <button
                      type="button"
                      className="sdd-faq-trigger"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqId(isOpen ? "" : faq.id)}
                    >
                      <span>{faq.question}</span>
                      <span>{isOpen ? "−" : "+"}</span>
                    </button>
                    {isOpen && <p className="sdd-faq-answer">{faq.answer}</p>}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <SiteFooter />
    </div>
  );
};

export default ShiprocketDocumentDeliveryPage;
