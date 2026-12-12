import SiteFooter from "../../components/Layout/SiteFooter";
import SiteHeader from "../../components/Layout/SiteHeader";
import React, { useState } from "react";
import "./AmazonSelfShip.css";

interface PickupFeatureCard {
  title: string;
  descriptionHtml: string;
  icon: string;
  width: number;
  height: number;
}

interface WorkflowStepCard {
  stepCounter: string;
  caption: string;
  image: string;
}

interface ClientQuoteItem {
  quote: string;
  name: string;
  company: string;
  quoteIcon: string;
}

interface CaseStudyCardItem {
  title: string;
  readTime: string;
  date: string;
  authorName: string;
  authorRole: string;
  authorAvatar: string;
  coverImage: string;
  articleUrl: string;
  authorUrl: string;
}

interface FaqItem {
  id: string;
  question: string;
  answerHtml: string;
}

const PICKUP_FEATURE_CARDS: PickupFeatureCard[] = [
  {
    title: "Lowest Shipping Rates",
    descriptionHtml:
      "Now Ship @₹20/500Gms &amp; Save Upto 50% On Amazon Delivery Costs",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2023/04/Group-188236.svg",
    width: 58,
    height: 57,
  },
  {
    title: "Easy Integration",
    descriptionHtml:
      "Integrate Your Amazon Seller Central Account With Shiprocket &amp; Sync Orders In Just A Click",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2023/04/Group-188239.svg",
    width: 62,
    height: 57,
  },
  {
    title: "Multiple Courier Partners + CORE",
    descriptionHtml:
      "Choose From Top Courier Partners Like Bluedart, Delhivery, Xpressbees &amp; More",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2023/04/Group-188241.svg",
    width: 68,
    height: 57,
  },
  {
    title: "Wide Reach",
    descriptionHtml:
      "Ship To 19,000+ Pin Codes Across India &amp; Over 220+ Countries and territories",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2023/04/Group-188243.svg",
    width: 50,
    height: 50,
  },
  {
    title: "Save On Return Orders",
    descriptionHtml:
      'Create a <a href="https://www.shiprocket.in/home-pickup-courier-services/">courier pickup from home</a> conveniently with a few taps.',
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2023/04/Group-188283.svg",
    width: 45,
    height: 60,
  },
  {
    title: "Payment Options",
    descriptionHtml:
      "Process Your Amazon Self Ship Orders Faster With Prepaid Payment",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2023/04/Group-188281.svg",
    width: 58,
    height: 56,
  },
  {
    title: "Maximum Security Cover",
    descriptionHtml:
      "Shiprocket Offers Shipment Damage &amp; loss Protection Upto ₹25 Lacs",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2023/04/Group-188264.svg",
    width: 50,
    height: 58,
  },
  {
    title: "Sync Tracking Information",
    descriptionHtml:
      "Receive All Shipment Related Updates On The Amazon panel",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2023/04/Group-188266.svg",
    width: 56,
    height: 57,
  },
  {
    title: "Post Shipping Experience",
    descriptionHtml:
      "Create A Superior Post-Purchase Experience For Your Customers",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2023/04/Group-188245.svg",
    width: 58,
    height: 49,
  },
];

const SELF_SHIP_ADVANTAGES: string[] = [
  "Hassle-Free Amazon Shipping & Flexible Return Order Management",
  "Seamless Inventory Management & Order Tracking",
  "Zero Dependency On Amazon For Delivery, Pickup Or Remittance",
  "Process Orders As Per Your Convenience",
  "Pickup Orders From Multiple Locations",
  "Minimize Returns & Cancellations",
];

const WORKFLOW_STEPS: WorkflowStepCard[] = [
  {
    stepCounter: "STEP 1/5",
    caption: "Integrate Your Amazon Account With Shiprocket",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2023/04/amazon-step-1.png",
  },
  {
    stepCounter: "STEP 2/5",
    caption: "Import Your Orders From Amazon",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2023/04/amazon-step-2.png",
  },
  {
    stepCounter: "STEP 3/5",
    caption: "Select Courier Partner Using CORE",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2023/04/amazon-step-3.png",
  },
  {
    stepCounter: "STEP 4/5",
    caption: "Ship Order Across 19000+ Pin Codes",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2023/04/amazon-step-4.png",
  },
  {
    stepCounter: "STEP 5/5",
    caption: "Track Your Orders",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2023/04/amazon-step-5.png",
  },
];

const CLIENT_TESTIMONIALS: ClientQuoteItem[] = [
  {
    quote:
      "Shiprocket is the best shipping and logistics platform with a user-friendly interface and helped me scale my business by lowering transit costs.",
    name: "Anand Agarwal",
    company: "Founder, Ravishing Variety",
    quoteIcon:
      "https://sr-website.shiprocket.in/wp-content/uploads/2023/02/quoteLeft-1.svg",
  },
  {
    quote:
      "We have been using Shiprocket as our primary 3PL logistics provider for fulfilling our amazon self-ship orders for over a year and the quality of their service is best-in-class.pickup facility.",
    name: "T. S Kamath",
    company: "D & CEO, Tskamath Technologies",
    quoteIcon:
      "https://sr-website.shiprocket.in/wp-content/uploads/2023/02/quoteLeft-2.svg",
  },
];

const CASE_STUDIES: CaseStudyCardItem[] = [
  {
    title: "How Shiprocket Helped Bharat Agritech To Reach Their Target Audience",
    readTime: "3 min read",
    date: "April 8, 2022",
    authorName: "Aayushi Sharawat",
    authorRole: "Content Writer @ Shiprocket",
    authorAvatar:
      "https://sr-website.shiprocket.in/wp-content/uploads/2022/12/dummy-150x150.png",
    coverImage:
      "https://sr-website.shiprocket.in/wp-content/uploads/2022/04/SR-6th-April-1-1-768x432.jpg",
    articleUrl:
      "https://www.shiprocket.in/blog/bharat-agritech-with-shiprocket/",
    authorUrl: "https://www.shiprocket.in/blog/author/aayushi-sharawat/",
  },
  {
    title:
      "How Shiprocket Enabled Avni to Provide On-Time Deliveries to Their Consumers",
    readTime: "6 min read",
    date: "April 4, 2022",
    authorName: "Malika Sanon",
    authorRole: "Senior Specialist @ Shiprocket",
    authorAvatar:
      "https://sr-website.shiprocket.in/wp-content/uploads/2022/12/malika-150x150.jpeg",
    coverImage:
      "https://sr-website.shiprocket.in/wp-content/uploads/2022/04/Avni-1-768x432.jpg",
    articleUrl:
      "https://www.shiprocket.in/blog/avni-case-study-by-shiprocket/",
    authorUrl: "https://www.shiprocket.in/blog/author/malika-sanon/",
  },
  {
    title:
      "How Shiprocket Helped Brand Cultfree 1469 Increase Their Business",
    readTime: "2 min read",
    date: "January 14, 2022",
    authorName: "Rashi Sood",
    authorRole: "Content Writer @ Shiprocket",
    authorAvatar:
      "https://sr-website.shiprocket.in/wp-content/uploads/2022/12/Rashi-Sood-150x150.jpg",
    coverImage:
      "https://sr-website.shiprocket.in/wp-content/uploads/2022/01/Cultfree-1469-Journey-with-Shiprocket-1-768x432.jpg",
    articleUrl:
      "https://www.shiprocket.in/blog/how-shiprocket-helped-brand-cultfree-1469-increase-their-business/",
    authorUrl: "https://www.shiprocket.in/blog/author/rashi-sood/",
  },
];

const AMAZON_FAQS: FaqItem[] = [
  {
    id: "faq-question-1659953531489",
    question:
      "Can I Automatically Import Orders From Amazon to my Shiprocket Account?",
    answerHtml:
      'Yes, you can automatically import orders from Amazon by integrating your Amazon Seller account with Shiprocket.<br><br>You need to go to the channels tab in your Shiprocket account and add Amazon as a channel. Once you integrate your Amazon account with Shiprocket, orders will be automatically imported into the Shiprocket account. <a href="http://app.shiprocket.in/login" target="_blank" rel="noreferrer noopener">Try Now</a>',
  },
  {
    id: "faq-question-1659953572773",
    question:
      "To How Many Pin Codes Will Shiprocket Deliver My Amazon Orders?",
    answerHtml:
      'You can deliver your Amazon orders to 19000+ pin codes with Shiprocket. Also, there are no restrictions on the courier partners. You can select from 42 courier partners. <a href="http://app.shiprocket.in" target="_blank" rel="noreferrer noopener">Get Started</a>',
  },
  {
    id: "faq-question-1659953610603",
    question:
      "Can I Accept COD payment when I use Self-Ship With Shiprocket?",
    answerHtml:
      "No. According to Amazon’s guidelines, you cannot accept COD payments when you use self-ship. However, you can continue accepting prepaid orders.",
  },
  {
    id: "faq-question-1659953638333",
    question: "Will Order Tracking Information Be Sent to My Customers?",
    answerHtml:
      'Yes. With Shiprocket, you can send the order tracking information to your customer via SMS and Email updates. Also, you can customize the tracking pages with your brand name, logo, etc. <a href="https://www.shiprocket.in/post-purchase-tracking/">Learn More</a>',
  },
  {
    id: "faq-question-1659953667545",
    question:
      "Will I Need to Pay Any Extra Charges for Adding Amazon as a separate Channel?",
    answerHtml:
      "No. You just need to pay the shipping charges. You can use the Shiprocket platform free of cost. If you want additional features, you can upgrade your plan.",
  },
  {
    id: "faq-question-1659953692118",
    question: "Can I Process Return Orders With Shiprocket?",
    answerHtml:
      "Yes, you can process your Amazon returns right from your Shiprocket account. Also, our advanced NDR buyer blow helps you reduce RTO by almost 45% with SMS, Email, and text messages and IVR calling to reduce the time between reattempts.",
  },
];

const AmazonSelfShipPage: React.FC = () => {
  const [activeStepIdx, setActiveStepIdx] = useState<number>(0);

  const currentStep = WORKFLOW_STEPS[activeStepIdx];

  return (
    <div id="page" className="az-page">
      {/* Top Promo Strip */}
      <div className="az-top-strip" role="banner">
        <div className="az-inner az-top-strip__inner">
          <p className="az-top-strip__text">
            <img
              src="https://sr-website.shiprocket.in/wp-content/uploads/2023/11/speaker.png"
              alt="icon"
              className="az-speaker-icon"
            />
            Recharge Now for <strong>&nbsp;₹500&nbsp;</strong> &amp; Get
            <strong>&nbsp;₹1000*&nbsp;</strong> In Your Wallet. Use Code:
            <strong>&nbsp;FLAT500&nbsp;</strong> | Limited Period Offer On First
            Recharge
          </p>
          <div className="az-top-strip__cta">
            <span className="az-tc">*T&amp;C Apply.</span>
            <a
              href="/pages/login"
              target="_blank"
              rel="noopener noreferrer"
              className="az-top-strip__link"
            >
              Signup Now
            </a>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <SiteHeader />

      <main className="az-main">
        {/* 1. Hero Banner */}
        <section className="az-hero">
          <div className="az-inner az-hero__grid">
            <div className="az-hero__copy">
              <h1>
                <span className="az-grad-text">Amazon Self-Ship</span> <br />
                + Shiprocket
              </h1>
              <p>
                Ship Your Amazon Orders At Lowest Rates With Multiple Courier
                Partners.
              </p>
              <a
                href="https://app.shiprocket.in/newlogin"
                target="_blank"
                rel="noopener noreferrer"
                className="az-blue-btn"
              >
                Start Now
              </a>
            </div>

            <div className="az-hero__media">
              <img
                src="https://sr-website.shiprocket.in/wp-content/uploads/2024/10/my-shiprocket-app.webp"
                alt="shiprocket"
                width={1352}
                height={1008}
              />
            </div>
          </div>
        </section>

        {/* 2. Two-Column Recharge Offer Cards */}
        <section className="az-offers">
          <div className="az-inner az-offers__grid">
            <div className="az-offer-card az-offer-card--mint">
              <p>
                Now Get <strong>25% Cashback</strong> Upto ₹12,500 On Your
                First Recharge*
              </p>
            </div>
            <div className="az-offer-card az-offer-card--violet">
              <p>
                Also, <strong>Get 6 Month FREE</strong> Subscription Of
                Advanced/Pro Plan On Recharge Of ₹3000 Or More
              </p>
            </div>
          </div>
        </section>

        {/* 3. Agile Doorstep Pickup 9-Card Grid */}
        <section className="az-features">
          <div className="az-inner">
            <h2>
              Agile <span className="az-grad-text">Doorstep Pickup</span> <br />
              For Your Amazon Orders
            </h2>

            <div className="az-features__grid">
              {PICKUP_FEATURE_CARDS.map((card) => (
                <div key={card.title} className="az-feature-card">
                  <img
                    src={card.icon}
                    alt=""
                    width={card.width}
                    height={card.height}
                  />
                  <h3>{card.title}</h3>
                  <p dangerouslySetInnerHTML={{ __html: card.descriptionHtml }} />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Dark Banner: Advantages Of Amazon Self-Ship */}
        <section className="az-advantages">
          <div className="az-inner az-advantages__grid">
            <div className="az-advantages__copy">
              <h2>Advantages Of Amazon Self-Ship</h2>
              <ul className="az-advantages__list">
                {SELF_SHIP_ADVANTAGES.map((adv) => (
                  <li key={adv}>{adv}</li>
                ))}
              </ul>
            </div>

            <div className="az-advantages__media">
              <img
                src="https://sr-website.shiprocket.in/wp-content/uploads/2023/04/globe.png"
                alt="Global shipping coverage"
              />
            </div>
          </div>
        </section>

        {/* 5. How Does It Work? Interactive 5-Step Scroller */}
        <section className="az-workflow">
          <div className="az-inner">
            <div className="az-workflow__head">
              <h2>
                How Does It <span className="az-grad-text">Work?</span>
              </h2>
              <div className="az-workflow__arrows">
                <button
                  type="button"
                  aria-label="Previous step"
                  onClick={() =>
                    setActiveStepIdx((prev) =>
                      prev === 0 ? WORKFLOW_STEPS.length - 1 : prev - 1
                    )
                  }
                >
                  ←
                </button>
                <button
                  type="button"
                  aria-label="Next step"
                  onClick={() =>
                    setActiveStepIdx((prev) =>
                      prev === WORKFLOW_STEPS.length - 1 ? 0 : prev + 1
                    )
                  }
                >
                  →
                </button>
              </div>
            </div>

            <div className="az-step-pills">
              {WORKFLOW_STEPS.map((st, idx) => (
                <button
                  key={st.stepCounter}
                  type="button"
                  className={`az-step-pill ${
                    activeStepIdx === idx ? "active" : ""
                  }`}
                  onClick={() => setActiveStepIdx(idx)}
                >
                  {st.stepCounter}
                </button>
              ))}
            </div>

            <div className="az-step-panel">
              <div className="az-step-panel__copy">
                <h4>{currentStep.stepCounter}</h4>
                <p>{currentStep.caption}</p>
              </div>
              <div className="az-step-panel__media">
                <img src={currentStep.image} alt={currentStep.caption} />
              </div>
            </div>

            <div className="az-workflow__cta">
              <a
                href="https://app.shiprocket.in/newlogin"
                target="_blank"
                rel="noopener noreferrer"
                className="az-blue-btn"
              >
                Start Now
              </a>
            </div>
          </div>
        </section>

        {/* 6. Get Started With A Free Account Banner */}
        <section className="az-free-account">
          <div className="az-inner">
            <div className="az-free-account__box">
              <div className="az-free-account__copy">
                <h2>
                  Get Started With A{" "}
                  <span className="az-grad-text">Free Account</span>
                </h2>
                <p>
                  Sign up for free. No setup charge, no hidden fees. Pay only
                  for shipping your orders. Start shipping around the globe
                  today!
                </p>
                <a
                  href="https://app.shiprocket.in/newlogin"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="az-blue-btn"
                >
                  Ship Now
                </a>
              </div>
              <div className="az-free-account__media">
                <img
                  src="https://sr-website.shiprocket.in/wp-content/uploads/2023/07/group-246479-64ae20154b643.webp"
                  alt="Shiprocket free account"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 7. Hear From Our Clients */}
        <section className="az-testimonials">
          <div className="az-inner">
            <h2 className="az-center-heading">
              Hear From <span className="az-grad-text">Our Clients</span>
            </h2>

            <div className="az-testimonials__grid">
              {CLIENT_TESTIMONIALS.map((item) => (
                <div key={item.name} className="az-testi-card">
                  <img src={item.quoteIcon} alt="" className="az-quote-icon" />
                  <p className="az-testi-quote">{item.quote}</p>
                  <p className="az-testi-name">{item.name}</p>
                  <p className="az-testi-company">{item.company}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 8. Case Studies */}
        <section className="az-cases">
          <div className="az-inner">
            <div className="az-cases__head">
              <h2>
                Case <span className="az-grad-text">Studies</span>
              </h2>
              <a href="/resources/blog" className="az-outline-btn">
                Go to Blogs →
              </a>
            </div>

            <div className="az-cases__grid">
              {CASE_STUDIES.map((cs) => (
                <article key={cs.title} className="az-case-card">
                  <a href={cs.articleUrl} className="az-case-card__img">
                    <img src={cs.coverImage} alt={cs.title} />
                  </a>
                  <div className="az-case-card__body">
                    <div className="az-case-meta">
                      <span>Shiprocket</span>
                      <span>• {cs.readTime}</span>
                    </div>
                    <h3>
                      <a href={cs.articleUrl}>{cs.title}</a>
                    </h3>
                    <a href={cs.articleUrl} className="az-case-link">
                      Explore Article →
                    </a>
                    <div className="az-case-author">
                      <a href={cs.authorUrl}>
                        <img src={cs.authorAvatar} alt={cs.authorName} />
                      </a>
                      <div>
                        <p className="az-author-name">{cs.authorName}</p>
                        <p className="az-author-role">{cs.authorRole}</p>
                        <p className="az-author-date">{cs.date}</p>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 9. FAQs */}
        <section className="az-faqs">
          <div className="az-inner">
            <h2>
              <span className="az-grad-text">Know more</span> about Shiprocket.
            </h2>

            <div className="az-faq-list">
              {AMAZON_FAQS.map((faq) => (
                <div key={faq.id} id={faq.id} className="az-faq-item">
                  <strong>{faq.question}</strong>
                  <p dangerouslySetInnerHTML={{ __html: faq.answerHtml }} />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 10. Trusted By 4 Lakhs+ Businesses CTA */}
        <section className="az-trust-cta">
          <div className="az-inner">
            <div className="az-trust-cta__box">
              <div className="az-trust-cta__copy">
                <h2>Trusted By 4 Lakhs+ Businesses</h2>
                <p>
                  Ship orders to 19,000+ pin codes &amp; 220+ Countries and
                  territories. Provide superior post-purchase experience.
                </p>
              </div>
              <div className="az-trust-cta__actions">
                <a
                  href="https://app.shiprocket.in/newlogin"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="az-white-btn"
                >
                  Let’s Get Started
                </a>
                <p>Or Call Us on 9711623070</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <SiteFooter />
    </div>
  );
};

export default AmazonSelfShipPage;
