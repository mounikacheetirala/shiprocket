import SiteFooter from "../../components/Layout/SiteFooter";
import SiteHeader from "../../components/Layout/SiteHeader";
import React, { useState } from "react";
import "./Developers.css";

interface ApiStepSlide {
  stepBadge: string;
  description: React.ReactNode;
  image: string;
}

interface DevBlogItem {
  title: string;
  categories: { label: string; href: string }[];
  readTime: string;
  date: string;
  author: string;
  role: string;
  avatar: string;
  image: string;
  url: string;
  authorUrl: string;
}

interface DevFaqItem {
  id: string;
  question: string;
  answerHtml: string;
}

const API_STEPS: ApiStepSlide[] = [
  {
    stepBadge: "STEP 1/3",
    description: (
      <>
        Go To Shiprocket Panel{" "}
        <strong> &gt; Settings &gt; API &gt; Configure &gt; Create An API User </strong>
      </>
    ),
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/d2.png",
  },
  {
    stepBadge: "STEP 2/3",
    description: (
      <>Enter An Email And Password &amp; Generate API Credential</>
    ),
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/d1.png",
  },
  {
    stepBadge: "STEP 3/3",
    description: <>Generate your token for each request.</>,
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/d3.png",
  },
];

const DEV_BLOGS: DevBlogItem[] = [
  {
    title: "Top 10 Must-Have Features For An eCommerce Website",
    categories: [
      { label: "eCommerce", href: "https://www.shiprocket.in/blog/category/ecommerce/" },
    ],
    readTime: "5 min read",
    date: "August 12, 2022",
    author: "Malika Sanon",
    role: "Senior Specialist @ Shiprocket",
    avatar:
      "https://sr-website.shiprocket.in/wp-content/uploads/2022/12/malika-150x150.jpeg",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2022/08/8th-Aug-SR-shopify-Blog-banner-1-768x432.jpg",
    url: "https://www.shiprocket.in/blog/top-10-must-have-features-for-an-ecommerce-website/",
    authorUrl: "https://www.shiprocket.in/blog/author/malika-sanon/",
  },
  {
    title: "The Basics of Crowdfunding Campaign",
    categories: [
      { label: "eCommerce", href: "https://www.shiprocket.in/blog/category/ecommerce/" },
      {
        label: "eCommerce Shipping",
        href: "https://www.shiprocket.in/blog/category/ecommerce-shipping/",
      },
    ],
    readTime: "6 min read",
    date: "July 7, 2022",
    author: "Aayushi Sharawat",
    role: "Content Writer @ Shiprocket",
    avatar:
      "https://sr-website.shiprocket.in/wp-content/uploads/2022/12/dummy-150x150.png",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2022/07/6th-July-SR-Blog-1-768x432.jpg",
    url: "https://www.shiprocket.in/blog/the-basics-of-crowdfunding-campaign/",
    authorUrl: "https://www.shiprocket.in/blog/author/aayushi-sharawat/",
  },
  {
    title: "Your Step by Step Product Development Guide",
    categories: [
      {
        label: "eCommerce Shipping",
        href: "https://www.shiprocket.in/blog/category/ecommerce-shipping/",
      },
    ],
    readTime: "7 min read",
    date: "December 9, 2020",
    author: "Rashi Sood",
    role: "Content Writer @ Shiprocket",
    avatar:
      "https://sr-website.shiprocket.in/wp-content/uploads/2022/12/Rashi-Sood-150x150.jpg",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2020/11/Step-to-step-Guide-To-Product-Development-1-1-768x399.jpg",
    url: "https://www.shiprocket.in/blog/product-development-guide/",
    authorUrl: "https://www.shiprocket.in/blog/author/rashi-sood/",
  },
];

const DEV_FAQS: DevFaqItem[] = [
  {
    id: "faq-question-1659960477644",
    question: "Can I calculate shipping rates for anywhere in India?",
    answerHtml:
      'Yes. You just need to enter the pickup and delivery pin code along with other details like the weight of the shipment to know the estimated courier charges. <a href="https://support.shiprocket.in/support/solutions/articles/152000000171-can-i-see-all-shiprocket-rates-in-one-place-" target="_blank" rel="noreferrer noopener">Learn More</a>',
  },
  {
    id: "faq-question-1659960491080",
    question: "How can the rate calculator help me?",
    answerHtml:
      "The rate calculator can help you make informed decisions for your business. By estimating costs beforehand, you can analyze the shipping costs and this can help you with product pricing, discounts, etc.",
  },
  {
    id: "faq-question-1659960492216",
    question: "What are shipping zones in the rate calculator results?",
    answerHtml:
      'Shipping zones are specific areas divided for shipping and the rates are charged according to zones. <a href="https://support.shiprocket.in/support/solutions/articles/43000664184-explaining-shipping-zones-how-shipment-zones-affect-order-fulfillment-and-rates-" target="_blank" rel="noreferrer noopener">Learn More</a>',
  },
  {
    id: "faq-question-1770901874493",
    question: "What are shipping modes available with Shiprocket?",
    answerHtml:
      "Shiprocket offers air and surface mode shipping and you can view the rates for both with the shipping rate calculator.",
  },
];

const Developers: React.FC = () => {
  const [stepIdx, setStepIdx] = useState<number>(0);

  const currentStep = API_STEPS[stepIdx];

  return (
    <div id="page" className="dev-page">
      {/* Top Promo Strip */}
      <div className="dev-top-strip" role="banner">
        <div className="dev-inner dev-top-strip__inner">
          <p className="dev-top-strip__text">
            <img
              src="https://sr-website.shiprocket.in/wp-content/uploads/2023/11/speaker.png"
              alt="icon"
              className="dev-speaker-icon"
            />
            Recharge Now for <strong>&nbsp;₹500&nbsp;</strong> &amp; Get
            <strong>&nbsp;₹1000*&nbsp;</strong> In Your Wallet. Use Code:
            <strong>&nbsp;FLAT500&nbsp;</strong> | Limited Period Offer On First
            Recharge
          </p>
          <div className="dev-top-strip__cta">
            <span className="dev-tc">*T&amp;C Apply.</span>
            <a
              href="/pages/login"
              target="_blank"
              rel="noopener noreferrer"
              className="dev-top-strip__link"
            >
              Signup Now
            </a>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <SiteHeader />

      <main className="dev-main">
        {/* 1. Hero Section */}
        <section className="dev-hero">
          <div className="dev-inner dev-hero__grid">
            <div className="dev-hero__copy">
              <h1>Shiprocket API &amp; Documentation</h1>
              <p>
                Shiprocket offers a comprehensive solution and a robust platform
                for enthusiastic developers to take advantage of the shipping
                functionalities for their business. Reap the benefits, understand
                and utilize Shiprocket APIs for a seamless and easy deployment.
              </p>
              <a
                href="https://app.shiprocket.in/newlogin"
                target="_blank"
                rel="noopener noreferrer"
                className="dev-blue-btn"
              >
                Get Started
              </a>
            </div>

            <div className="dev-hero__media">
              <img
                src="https://sr-website.shiprocket.in/wp-content/uploads/2023/07/developer.png"
                alt="Shiprocket API & Documentation"
                width={1285}
                height={945}
              />
            </div>
          </div>
        </section>

        {/* 2. Shiprocket API Documentation Feature Card */}
        <section className="dev-docs-card-sec">
          <div className="dev-inner">
            <div className="dev-docs-card">
              <img
                src="https://sr-website.shiprocket.in/wp-content/uploads/2023/07/d2.webp"
                alt="api"
              />
              <h2>Shiprocket API Documentation</h2>
              <p>
                Know about APIs in this comprehensively designed document that
                helps developers and Shiprocket users to fully understand and
                integrate Shiprocket APIs for a seamless and easy deployment.
                Shiprocket APIs enable you to fully utilize most of your
                Shiprocket account’s panel features.
              </p>
              <a
                href="https://apidocs.shiprocket.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="dev-blue-btn"
              >
                Know More
              </a>
            </div>
          </div>
        </section>

        {/* 3. Get Started With A Few Easy Steps (3-Step Interactive Slider) */}
        <section className="dev-steps-sec">
          <div className="dev-inner">
            <div className="dev-steps-sec__head">
              <h2>
                Get Started With A Few{" "}
                <span className="dev-grad-text">Easy Steps</span>
              </h2>
              <div className="dev-steps-sec__arrows">
                <button
                  type="button"
                  aria-label="Previous step"
                  onClick={() =>
                    setStepIdx((prev) =>
                      prev === 0 ? API_STEPS.length - 1 : prev - 1
                    )
                  }
                >
                  ←
                </button>
                <button
                  type="button"
                  aria-label="Next step"
                  onClick={() =>
                    setStepIdx((prev) => (prev + 1) % API_STEPS.length)
                  }
                >
                  →
                </button>
              </div>
            </div>

            <div className="dev-step-slide">
              <div className="dev-step-slide__copy">
                <h4>{currentStep.stepBadge}</h4>
                <p>{currentStep.description}</p>
              </div>
              <div className="dev-step-slide__media">
                <img src={currentStep.image} alt={currentStep.stepBadge} />
              </div>
            </div>

            <div className="dev-step-dots">
              {API_STEPS.map((st, idx) => (
                <button
                  key={st.stepBadge}
                  type="button"
                  className={`dev-step-dot ${idx === stepIdx ? "is-active" : ""}`}
                  onClick={() => setStepIdx(idx)}
                >
                  {st.stepBadge}
                </button>
              ))}
            </div>

            <div className="dev-steps-sec__cta">
              <a
                href="https://app.shiprocket.in/newlogin"
                target="_blank"
                rel="noopener noreferrer"
                className="dev-blue-btn"
              >
                Start Now
              </a>
            </div>
          </div>
        </section>

        {/* 4. Developer Community */}
        <section className="dev-community-sec">
          <div className="dev-inner dev-community-sec__grid">
            <div>
              <h3>
                Developer <span className="dev-grad-text">Community</span>
              </h3>
              <p>
                The developer community is an excellent platform to connect and
                collaborate with like-minded enthusiasts who are undaunted in
                creating innovative and disruptive tech. Be it Shiprocket API
                integration in PHP, or Laravel, working in Sandbox, or setting up
                other APIs of Shiprocket, you get to do it all. Shiprocket
                developer community envisages a community of developers and a
                learning platform for tech wizards. Our powerful new APIs are for
                tech aficionados who are determined to create a seamless
                shipping workflow for their platforms.
              </p>
              <h4>Connect. Engage. Learn. Build. Grow</h4>
              <span className="dev-grad-text dev-small-span">
                with devlopers
              </span>
            </div>

            <div className="dev-community-sec__media">
              <img
                src="https://sr-website.shiprocket.in/wp-content/uploads/2023/07/d4.webp"
                alt="img"
                width={1450}
                height={1008}
              />
            </div>
          </div>
        </section>

        {/* 5. Read More About Products & Tech Here */}
        <section className="dev-blogs-sec">
          <div className="dev-inner">
            <h2>Read More About Products &amp; Tech Here</h2>

            <div className="dev-blogs__grid">
              {DEV_BLOGS.map((b) => (
                <article key={b.title} className="dev-blog-card">
                  <a href={b.url} className="dev-blog-card__img">
                    <img src={b.image} alt={b.title} />
                  </a>
                  <div className="dev-blog-card__body">
                    <div className="dev-blog-meta">
                      {b.categories.map((cat) => (
                        <a key={cat.href} href={cat.href}>
                          {cat.label}
                        </a>
                      ))}
                      <span>• {b.readTime}</span>
                    </div>
                    <h3>
                      <a href={b.url}>{b.title}</a>
                    </h3>
                    <a href={b.url} className="dev-blog-link">
                      Explore Article →
                    </a>
                    <div className="dev-blog-author">
                      <a href={b.authorUrl}>
                        <img src={b.avatar} alt={b.author} />
                      </a>
                      <div>
                        <p className="dev-author-name">{b.author}</p>
                        <p className="dev-author-role">{b.role}</p>
                        <p className="dev-author-date">{b.date}</p>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 6. Frequently Asked Questions */}
        <section className="dev-faqs-sec">
          <div className="dev-inner">
            <h2>
              Frequently Asked <span className="dev-grad-text">Questions</span>
            </h2>

            <div className="dev-faq-list">
              {DEV_FAQS.map((faq) => (
                <div key={faq.id} id={faq.id} className="dev-faq-item">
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

export default Developers;
