import SiteFooter from "../../components/Layout/SiteFooter";
import SiteHeader from "../../components/Layout/SiteHeader";
import React, { useState } from "react";
import "./LaptopDelivery.css";

interface QuickSubMenuItem {
  label: string;
  href: string;
  children?: { label: string; href: string; isCurrent?: boolean }[];
}

interface ServiceCityCard {
  name: string;
  image: string;
  href: string;
}

interface WhyChooseLaptopItem {
  title: string;
  description: string;
  image: string;
}

interface LaptopFeatureCard {
  title: string;
  description: string;
  icon: string;
}

interface LaptopBenefitCard {
  title: string;
  description: string;
  image: string;
}

interface LaptopStepItem {
  stepLabel: string;
  heading: string;
  description: string;
  icon: string;
}

interface LaptopFaqItem {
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
      },
      {
        label: "Laptop Delivery",
        href: "/quick-services/laptop-delivery",
        isCurrent: true,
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

const SERVICE_CITIES: ServiceCityCard[] = [
  {
    name: "Delhi",
    image:
      "https://sr-website-01.shiprocket.in/sr-website/Delhi-nfi7hL.webp",
    href: "https://www.shiprocket.in/quick/bike-parcel-delivery-delhi/",
  },
  {
    name: "Mumbai",
    image:
      "https://sr-website-01.shiprocket.in/sr-website/Mumbai-KxbMqH.webp",
    href: "https://www.shiprocket.in/quick/bike-parcel-delivery-mumbai/",
  },
  {
    name: "Bangalore",
    image:
      "https://sr-website-01.shiprocket.in/sr-website/bangalore-B7sY3q.webp",
    href: "https://www.shiprocket.in/quick/bike-parcel-delivery-bangalore/",
  },
  {
    name: "Pune",
    image:
      "https://sr-website-01.shiprocket.in/sr-website/pune-lpKUzq.webp",
    href: "https://www.shiprocket.in/quick/bike-parcel-delivery-pune/",
  },
  {
    name: "Hyderabad",
    image:
      "https://sr-website-01.shiprocket.in/sr-website/hyderabad-cssUik.webp",
    href: "https://www.shiprocket.in/quick/bike-parcel-delivery-hyderabad/",
  },
  {
    name: "Chennai",
    image:
      "https://sr-website-01.shiprocket.in/sr-website/chennai-Knkwh2.webp",
    href: "https://www.shiprocket.in/quick/bike-parcel-delivery-chennai/",
  },
  {
    name: "Ahmedabad",
    image:
      "https://sr-website-01.shiprocket.in/sr-website/Ahmedabad-iTAD1G.webp",
    href: "https://www.shiprocket.in/quick/bike-parcel-delivery-ahmedabad/",
  },
];

const WHY_CHOOSE_LAPTOP: WhyChooseLaptopItem[] = [
  {
    title: "Secure Handling",
    description:
      "Our couriers are trained to handle delicate electronics with care, ensuring no damage during transit.",
    image:
      "https://sr-website-01.shiprocket.in/sr-website/furniture-shipping-e5k2EM.webp",
  },
  {
    title: "Fast Delivery",
    description:
      "Instant rider allocation ensures your laptops are delivered swiftly within cities.",
    image:
      "https://sr-website-01.shiprocket.in/sr-website/furniture-shipping-1-ShlH1b.webp",
  },
  {
    title: "Affordable Pricing",
    description:
      "Starting at ₹10/km with no surge fees, our service is cost-effective for all deliveries.",
    image:
      "https://sr-website-01.shiprocket.in/sr-website/furniture-shiping-2-a22tnf.webp",
  },
  {
    title: "Real-Time Tracking",
    description:
      "Monitor your shipment live from pickup to delivery for complete peace of mind.",
    image:
      "https://sr-website-01.shiprocket.in/sr-website/furniture-shiping-3-lxkq8m.webp",
  },
  {
    title: "24/7 Availability",
    description: "Schedule deliveries at any time to suit your convenience.",
    image:
      "https://sr-website-01.shiprocket.in/sr-website/rakhi-availability-fuktvP.webp",
  },
  {
    title: "Insurance Coverage",
    description:
      "Protect your valuable laptops with our insurance options, offering refunds for lost or damaged items.",
    image:
      "https://sr-website-01.shiprocket.in/sr-website/rakhi-insurance-coverage-geDZqj.webp",
  },
];

const LAPTOP_FEATURES: LaptopFeatureCard[] = [
  {
    title: "Instant Rider Allocation",
    description: "Riders are assigned within seconds, minimizing wait times.",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2025/07/instant-rider-approvel-1.svg",
  },
  {
    title: "Multiple Courier Partners",
    description:
      "Choose from trusted partners like Ola, Porter, Borzo and Mover.c",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2025/06/icon6.svg",
  },
  {
    title: "No Surge Fees",
    description: "Consistent pricing, even during peak hours.",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2025/06/transparants-affordable-pricing.svg",
  },
  {
    title: "Seamless Integration",
    description:
      "Integrate with your systems using our API for efficient order management.",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2025/07/seamless-integration-1.svg",
  },
  {
    title: "On-the-Go Shipment Tracking",
    description:
      "Keep customers in the loop with SMS and email order-related updates, adding transparency and enhancing the delivery experience.",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2025/06/advanced-order.svg",
  },
  {
    title: "AI-Enabled Delivery Optimisation",
    description:
      "Shiprocket’s AI-driven platform ensures efficient route planning, minimises delays, and optimises hyperlocal delivery speed.",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2025/06/convinience.svg",
  },
  {
    title: "Scalable Solutions for Shipping Needs",
    description:
      "Shiprocket’s delivery solutions adapt to your business’s needs, making operations and deliveries smooth.",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2025/07/scalable-solution-1.svg",
  },
  {
    title: "Wide Coverage",
    description:
      "Available in major cities like Delhi, Mumbai, Bangalore, and more",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2025/07/wide-coverage-1.svg",
  },
];

const LAPTOP_BENEFIT_CARDS: LaptopBenefitCard[] = [
  {
    title: "Individuals",
    description:
      "Buying or selling laptops online and needing safe, reliable delivery.",
    image:
      "https://sr-website-01.shiprocket.in/sr-website/laptop-indivisual-6qOzn7.webp",
  },
  {
    title: "Businesses",
    description:
      "Electronics retailers or eCommerce platforms selling laptops or devices.",
    image:
      "https://sr-website-01.shiprocket.in/sr-website/Laptop-businesses-RJcl6C.webp",
  },
  {
    title: "Repair Shops",
    description:
      "Sending laptops for repair or returning them to customers securely.",
    image:
      "https://sr-website-01.shiprocket.in/sr-website/laptop-repair-3dSfAQ.webp",
  },
];

const HOW_IT_WORKS_ITEMS: LaptopStepItem[] = [
  {
    stepLabel: "Step 1",
    heading: "Become a Shiprocket Partner",
    description: "Create your account on Shiprocket Quick.",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2025/06/consistance-support.svg",
  },
  {
    stepLabel: "Step 2",
    heading: "Create Orders",
    description: "Enter order details and schedule pickup.",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2025/07/create-order.svg",
  },
  {
    stepLabel: "Step 3",
    heading: "Pick a Delivery Associate",
    description: "Choose the best courier agent using AI suggestions.",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2025/06/icon6.svg",
  },
  {
    stepLabel: "Step 4",
    heading: "Make the Delivery",
    description: "Your laptop is picked up and delivered safely.",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2025/06/custom-courier.svg",
  },
  {
    stepLabel: "Step 5",
    heading: "Monitor Parcel",
    description: "Track your laptop delivery order with live status notifications.",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2025/06/real-time-curier-tracking.svg",
  },
];

const LAPTOP_FAQS: LaptopFaqItem[] = [
  {
    id: "faq-question-1659960477644",
    question: "How should laptops be packaged for delivery?",
    answer:
      "Use sturdy boxes with adequate padding, such as bubble wrap, to protect your laptop during transit.",
  },
  {
    id: "faq-question-1659960491080",
    question: "Is there insurance for high-value items like laptops?",
    answer:
      "Yes, Shiprocket offers insurance. Items over ₹2,500 are fully refunded if lost or damaged; items under ₹2,500 are refunded based on invoice value.",
  },
  {
    id: "faq-question-1659960492216",
    question: "Can I schedule deliveries for specific times?",
    answer: "Yes, deliveries can be scheduled 24/7 to suit your needs.",
  },
  {
    id: "faq-question-1770901874493",
    question: "Does Shiprocket Quick support cash on delivery?",
    answer:
      "Yes, COD is supported, allowing customers to pay upon delivery.",
  },
  {
    id: "faq-question-1770984941914",
    question: "What is the weight limit for laptop deliveries?",
    answer:
      "Typically 12-15 kg, which is suitable for most laptops and their packaging.",
  },
];

const ShiprocketLaptopDeliveryPage: React.FC = () => {
  const [servicesMenuOpen, setServicesMenuOpen] = useState<boolean>(false);
  const [stepOffset, setStepOffset] = useState<number>(0);
  const [openFaqId, setOpenFaqId] = useState<string>(LAPTOP_FAQS[0].id);

  const orderedSteps = [
    ...HOW_IT_WORKS_ITEMS.slice(stepOffset),
    ...HOW_IT_WORKS_ITEMS.slice(0, stepOffset),
  ];

  return (
    <div id="page" className="sld-page submenuEnable calcEnable">
      {/* Sticky Main Header */}
      <SiteHeader />

      {/* Shiprocket Quick Sub-Navigation Bar */}
      <div className="sld-subbar">
        <div className="sra-inner sld-subbar__inner">
          <a href="/products/quick" className="sld-subbar__brand">
            <img
              src="https://sr-website.shiprocket.in/wp-content/uploads/2025/07/quick-logo.svg"
              alt=""
              width={105}
              height={57}
            />
          </a>

          <nav className="sld-subbar__nav" aria-label="Quick Services Navigation">
            {QUICK_SUB_ITEMS.map((item) =>
              item.children ? (
                <div
                  key={item.label}
                  className={`sld-subbar__dropdown ${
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
                    <div className="sld-subbar__menu">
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

      <main className="sld-main">
        {/* 1. Hero Banner */}
        <section className="sld-hero">
          <div className="sra-inner sld-hero__grid">
            <div className="sld-hero__copy">
              <h1>
                Deliver Your
                <br /> Laptops Safely with <br />
                Shiprocket Quick
              </h1>
              <p>
                Shiprocket Quick provides secure and reliable laptop delivery
                within cities. Our trusted couriers ensure your valuable
                electronics arrive safely and on time, every time. Start
                delivering today!
              </p>
              <a
                href="/products/quick"
                target="_blank"
                rel="noopener noreferrer"
                className="sld-purple-btn"
              >
                Book Your Delivery Now
              </a>
            </div>
            <div className="sld-hero__media">
              <img
                src="https://sr-website-01.shiprocket.in/sr-website/laptop-delivery-banner-TUzUiC.webp"
                alt="Laptop delivery banner"
              />
            </div>
          </div>
        </section>

        {/* 2. Cities Where We Serve */}
        <section className="sld-cities">
          <div className="sra-inner">
            <h2>Cities Where We Serve</h2>
            <p className="sld-cities__sub">
              Check if we deliver in your city! Our service covers major cities
              across India, ensuring your laptops reach their destination
              quickly.
            </p>
            <div className="sld-cities__grid">
              {SERVICE_CITIES.map((city) => (
                <a key={city.href} href={city.href} className="sld-city-card">
                  <div className="sld-city-card__img">
                    <img src={city.image} alt={city.name} />
                  </div>
                  <p>{city.name}</p>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Why Choose Shiprocket Quick for Laptop Delivery */}
        <section className="sld-why">
          <div className="sra-inner">
            <h2>Why Choose Shiprocket Quick for Laptop Delivery</h2>
            <div className="sld-why__grid">
              {WHY_CHOOSE_LAPTOP.map((item) => (
                <article key={item.title} className="sld-why-card">
                  <div className="sld-why-card__img">
                    <img src={item.image} alt="" />
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              ))}
            </div>
            <div className="sld-center-cta">
              <a
                href="https://srquick.app.link/Quick_Weblink"
                target="_blank"
                rel="noopener noreferrer"
                className="sld-purple-btn"
              >
                Get Started Today!
              </a>
            </div>
          </div>
        </section>

        {/* 4. Special Features */}
        <section className="sld-features">
          <div className="sra-inner">
            <h2>Special Features</h2>
            <div className="sld-features__grid">
              {LAPTOP_FEATURES.map((feat) => (
                <article key={feat.title} className="sld-feat-card">
                  <img src={feat.icon} alt="" />
                  <h3>{feat.title}</h3>
                  <p>{feat.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Who Can Benefit? */}
        <section className="sld-benefit">
          <div className="sra-inner">
            <h2>
              Who Can <span>Benefit</span>?
            </h2>
            <div className="sld-benefit__grid">
              {LAPTOP_BENEFIT_CARDS.map((card) => (
                <article key={card.title} className="sld-benefit-card">
                  <img src={card.image} alt={card.title} />
                  <div className="sld-benefit-card__body">
                    <h3>{card.title}</h3>
                    <p>{card.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 6. How It Works */}
        <section className="sld-steps">
          <div className="sra-inner">
            <div className="sld-steps__head">
              <h2>How it works</h2>
              <div className="sld-steps__arrows">
                <button
                  type="button"
                  aria-label="Previous steps"
                  onClick={() =>
                    setStepOffset(
                      (prev) =>
                        (prev - 1 + HOW_IT_WORKS_ITEMS.length) %
                        HOW_IT_WORKS_ITEMS.length
                    )
                  }
                >
                  ←
                </button>
                <button
                  type="button"
                  aria-label="Next steps"
                  onClick={() =>
                    setStepOffset(
                      (prev) => (prev + 1) % HOW_IT_WORKS_ITEMS.length
                    )
                  }
                >
                  →
                </button>
              </div>
            </div>

            <div className="sld-steps__grid">
              {orderedSteps.slice(0, 3).map((st) => (
                <div key={st.stepLabel} className="sld-step-card">
                  <img src={st.icon} alt="" />
                  <span className="sld-step-badge">{st.stepLabel}</span>
                  <h3>{st.heading}</h3>
                  <p>{st.description}</p>
                </div>
              ))}
            </div>

            <div className="sld-center-cta">
              <a
                href="https://srquick.app.link/Quick_Weblink"
                target="_blank"
                rel="noopener noreferrer"
                className="sld-purple-btn"
              >
                Book your Delivery Now!
              </a>
            </div>
          </div>
        </section>

        {/* 7. Gradient CTA Banner */}
        <section className="sld-cta-band">
          <div className="sra-inner">
            <div className="sld-cta-box">
              <h2>Ready to Deliver Your Laptops Safely?</h2>
              <p>
                Sign up for Shiprocket Quick today and experience hassle-free
                laptop delivery!
              </p>
              <a
                href="/products/quick"
                target="_blank"
                rel="noopener noreferrer"
                className="sra-white-btn"
              >
                Sign Up Now!
              </a>
            </div>
          </div>
        </section>

        {/* 8. Frequently Asked Questions */}
        <section className="sld-faqs">
          <div className="sra-inner">
            <h2>Frequently Asked Questions</h2>
            <div className="sld-faq-list">
              {LAPTOP_FAQS.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div
                    key={faq.id}
                    id={faq.id}
                    className={`sld-faq-item ${isOpen ? "is-open" : ""}`}
                  >
                    <button
                      type="button"
                      className="sld-faq-trigger"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqId(isOpen ? "" : faq.id)}
                    >
                      <span>{faq.question}</span>
                      <span>{isOpen ? "−" : "+"}</span>
                    </button>
                    {isOpen && <p className="sld-faq-answer">{faq.answer}</p>}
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

export default ShiprocketLaptopDeliveryPage;
