import SiteFooter from "../../components/Layout/SiteFooter";
import SiteHeader from "../../components/Layout/SiteHeader";
import React, { useState } from "react";
import "./Faq.css";

interface FaqEntry {
  id: string;
  question: string;
  answer: string;
  category: "General" | "Shipping";
  link?: { label: string; href: string };
  bullets?: string[];
  note?: string;
  popular?: boolean;
}

interface FaqBlogCard {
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

const FAQ_ENTRIES: FaqEntry[] = [
  {
    id: "faq-48481",
    question:
      "What is Courier Recommendation Engine (CORE) and how does it work?",
    answer:
      "CORE is our recommendation system that suggests the most suitable courier partners for your shipments. It analyses multiple parameters to optimise cost and delivery efficiency.",
    category: "General",
    popular: true,
  },
  {
    id: "faq-48498",
    question:
      "How do returns work on Shiprocket when a customer sends an item back?",
    answer:
      "Returns on Shiprocket are processed as reverse shipments. You can initiate a return from the dashboard, and the item is picked up and delivered back to your address based on courier availability.",
    category: "Shipping",
  },
  {
    id: "faq-48495",
    question: "What happens if a order is undelivered or marked RTO?",
    answer:
      "If an order is undelivered, it is marked as Return to Origin (RTO) and sent back to you. Applicable RTO charges depend on the courier partner’s policy.",
    category: "Shipping",
  },
  {
    id: "faq-48497",
    question: "What should I do if a courier partner delays delivery?",
    answer:
      "If a delivery is delayed, you can raise a support request from your Shiprocket dashboard. We coordinate with the courier partner to help resolve the issue.",
    category: "Shipping",
  },
  {
    id: "faq-48494",
    question: "Can I change the courier partner after a shipment is created?",
    answer:
      "You can change the courier partner before pickup is generated. Once a shipment is picked up, courier changes are not allowed.",
    category: "Shipping",
  },
  {
    id: "faq-48493",
    question: "Why is my AWB tracking status not updating?",
    answer:
      "Tracking status on Shiprocket may not update until the courier partner scans the shipment. Updates are reflected once pickup or transit scans are completed.",
    category: "Shipping",
  },
  {
    id: "faq-48489",
    question: "How can I print shipping labels and invoices?",
    answer:
      "You can download and print shipping labels and invoices directly from your Shiprocket dashboard after creating a shipment.",
    category: "Shipping",
  },
  {
    id: "faq-48491",
    question: "When is pickup generated after creating a shipment?",
    answer:
      "Pickup generation on Shiprocket depends on courier partner cut-off times and service availability. Pickup details are updated in your dashboard once scheduled.",
    category: "Shipping",
  },
  {
    id: "faq-48486",
    question: "How do I schedule a pickup for my orders?",
    answer:
      "You can schedule pickups on Shiprocket automatically or manually after creating a shipment. Pickup availability depends on the courier partner and pickup location.",
    category: "Shipping",
  },
  {
    id: "faq-48487",
    question:
      "What are the minimum and maximum weight limits per shipment on Shiprocket?",
    answer:
      "Weight limits on Shiprocket vary by courier partner and service type. You can view applicable limits during shipment creation.",
    category: "Shipping",
  },
  {
    id: "faq-48485",
    question:
      "How are fragile items handled by courier partners on Shiprocket?",
    answer:
      "Courier partners mark items as fragile and handled with care during shipping to avoid any unnecessary product damages. as per standard logistics guidelines. We recommend using proper packaging and marking shipments as fragile where required.",
    category: "Shipping",
  },
  {
    id: "faq-48483",
    question: "Does Shiprocket provide its own delivery franchise?",
    answer: "Yes, we do offer delivery franchise options. You can read more here –",
    link: {
      label: "Shiprocket Partner Program",
      href: "/partners/become-a-partner",
    },
    category: "General",
  },
  {
    id: "faq-48470",
    question:
      "What is Shiprocket and how does it work for sellers in India?",
    answer:
      "Shiprocket is an ecommerce enablement platform that helps Indian sellers manage shipping, logistics, and fulfilment efficiently. Through our platform, sellers can choose courier partners, ship prepaid or COD orders, schedule pickups, and track deliveries from a single dashboard.",
    category: "General",
    popular: true,
  },
  {
    id: "faq-48480",
    question:
      "How does Shiprocket select courier partners for my shipments?",
    answer:
      "We evaluate courier partners based on serviceability, cost, and past delivery performance to help you make informed shipping decisions.",
    category: "Shipping",
    popular: true,
  },
  {
    id: "faq-48478",
    question: "What is the estimated delivery time for orders?",
    answer:
      "Estimated delivery timelines on Shiprocket depend on the courier partner, destination pincode, and service type. We show delivery estimates before shipment creation.",
    category: "Shipping",
  },
  {
    id: "faq-48479",
    question:
      "Can I ship both COD and prepaid orders using Shiprocket?",
    answer:
      "Yes, on Shiprocket you can ship both prepaid and Cash on Delivery (COD) orders. COD availability depends on courier partner coverage and your account eligibility.",
    category: "Shipping",
    popular: true,
  },
  {
    id: "faq-48477",
    question: "Why do shipping charges vary by destination and weight?",
    answer:
      "Shipping charges vary due to delivery zones, distance, and weight slabs defined by courier partners. Non-metro or remote locations may have different pricing.",
    category: "Shipping",
  },
  {
    id: "faq-48476",
    question: "How are shipping charges calculated on Shiprocket?",
    answer:
      "We calculate shipping charges based on shipment weight, dimensions, pickup and delivery location, and the selected courier partner. All applicable charges are displayed before you confirm a shipment.",
    category: "Shipping",
  },
  {
    id: "faq-48474",
    question: "How can I check if a pincode is serviceable?",
    answer:
      "You can check Pincode serviceability on Shiprocket by entering the pickup and delivery pincodes during rate calculation or shipment creation. We show available courier partners and delivery estimates for that route. You can also, check the Pincode Serviceability by downloading the complete",
    link: {
      label: "Pincode serviceability sheet",
      href: "https://drive.google.com/file/d/1-Y97dPbco15DMwWOQ8fBFBBpbUqxg9qg/view",
    },
    category: "Shipping",
  },
  {
    id: "faq-48475",
    question:
      "What are profile milestones on Shiprocket and how do they affect my account?",
    answer:
      "Profile milestones help us assess your account readiness on Shiprocket. Completing these milestones unlocks access to more features and ensures smoother platform operations. For more details check out our",
    link: {
      label: "Profile Milestone tutorial",
      href: "https://www.youtube.com/watch?v=14TokMTij9g&feature=youtu.be",
    },
    category: "General",
  },
  {
    id: "faq-48473",
    question:
      "How do I complete KYC and what documents are required?",
    answer:
      "You can complete KYC by submitting the required business and identity documents directly on your Shiprocket account. Completing KYC helps us verify your profile and enable shipping, COD, and settlement-related features. You only need to do this once as a first-time customer on our platform. To complete your KYC process, you must:",
    bullets: [
      "Enter your PAN number and upload supporting document proof.",
      "Select the address proof and upload scanned copies of the same.",
    ],
    note: "The uploaded address proof must be the same as that of the billing address submitted with Shiprocket. You can also do KYC using the Aadhar based OTP system.",
    category: "Shipping",
  },
  {
    id: "faq-48472",
    question:
      "What is a Transporter ID and why is it required for shipments?",
    answer:
      "A Transporter ID is a unique identification number generated on the GST portal for the movement of goods. On Shiprocket, transporter compliance is handled during shipment creation wherever applicable. Here are the transport IDs for our courier partners –",
    bullets: [
      "FedEx – 27AABCF6516A1Z3",
      "Xpressbees – 27AAGCB3904P2ZC",
      "Gati – 36AADCG2096A1ZY",
      "Bluedart – 27AAACB0446L1ZS",
      "DotZot – 27AAACB0446L1ZS",
      "Delhivery – 06AAPCS9575E1ZR",
      "Ecom Express – 07AADCE1344F1Z2",
    ],
    category: "General",
  },
  {
    id: "faq-48471",
    question:
      "Is GST mandatory to use Shiprocket shipping services in India?",
    answer:
      "GST is required if you are shipping taxable goods as per Indian regulations. On Shiprocket, we enable shipping based on your business type and applicable compliance requirements.",
    category: "Shipping",
  },
];

const FAQ_BLOGS: FaqBlogCard[] = [
  {
    title: "What is a Channel Strategy? A Complete Beginner’s Guide",
    category: "Shiprocket",
    categoryHref: "https://www.shiprocket.in/blog/category/shiprocket/",
    readTime: "8 min read",
    date: "December 9, 2026",
    author: "Abhijeet",
    role: "Shiprocket",
    avatar: "",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2026/12/What-is-a-Channel-Strategy-1.webp",
    url: "https://www.shiprocket.in/blog/what-is-a-channel-strategy-a-complete-beginners-guide/",
    authorUrl: "https://www.shiprocket.in/blog/author/abhijeet/",
  },
  {
    title: "DTG Printing Explained: Process, Benefits and Common Uses",
    category: "Shiprocket",
    categoryHref: "https://www.shiprocket.in/blog/category/shiprocket/",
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
    category: "Shiprocket Quick",
    categoryHref: "https://www.shiprocket.in/blog/category/shiprocket-quick/",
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

const Faq: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [activeCategory, setActiveCategory] = useState<"General" | "Shipping">(
    "General"
  );
  const [openPopularIds, setOpenPopularIds] = useState<Record<string, boolean>>(
    {}
  );
  const [openAccordionIds, setOpenAccordionIds] = useState<
    Record<string, boolean>
  >({});

  const query = searchQuery.trim().toLowerCase();
  const matchingSearchFaqs = query
    ? FAQ_ENTRIES.filter(
        (item) =>
          item.question.toLowerCase().includes(query) ||
          item.answer.toLowerCase().includes(query) ||
          item.category.toLowerCase().includes(query)
      )
    : [];

  const popularFaqs = FAQ_ENTRIES.filter((item) => item.popular);
  const tabFaqs = FAQ_ENTRIES.filter((item) => item.category === activeCategory);

  const togglePopular = (id: string) => {
    setOpenPopularIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleAccordion = (id: string) => {
    setOpenAccordionIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleLearnMoreScroll = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const sec = document.getElementById("faqCategorySection");
    sec?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div id="page" className="srfq-page">
      {/* Top Promo Strip */}
      <div className="srfq-top-strip" role="banner">
        <div className="srfq-inner srfq-top-strip__inner">
          <p className="srfq-top-strip__text">
            <img
              src="https://sr-website.shiprocket.in/wp-content/uploads/2023/11/speaker.png"
              alt="icon"
              className="srfq-speaker-icon"
            />
            Recharge Now for <strong>&nbsp;₹500&nbsp;</strong> &amp; Get
            <strong>&nbsp;₹1000*&nbsp;</strong> In Your Wallet. Use Code:
            <strong>&nbsp;FLAT500&nbsp;</strong> | Limited Period Offer On First
            Recharge
          </p>
          <div className="srfq-top-strip__cta">
            <span className="srfq-tc">*T&amp;C Apply.</span>
            <a
              href="/pages/login"
              target="_blank"
              rel="noopener noreferrer"
              className="srfq-top-strip__link"
            >
              Signup Now
            </a>
          </div>
        </div>
      </div>

      {/* Sticky Main Header */}
      <SiteHeader />

      <main className="srfq-main">
        {/* 1. FAQ Hero Banner */}
        <section className="srfq-hero">
          <div className="srfq-inner srfq-hero__grid">
            <div className="srfq-hero__copy">
              <h1>
                Quick Answer to
                <br />
                the Frequently Asked
                <br />
                Questions
              </h1>
              <a
                href="#faqCategorySection"
                onClick={handleLearnMoreScroll}
                className="srfq-blue-btn"
              >
                Learn more
              </a>
            </div>

            <div className="srfq-hero__media">
              <img
                src="https://sr-website-01.shiprocket.in/sr-website/faq-banner-img-GlhpDZ.webp"
                alt="Frequently Asked Questions"
              />
            </div>
          </div>
        </section>

        {/* 2. Search Bar & Popular FAQs */}
        <section className="srfq-search-popular">
          <div className="srfq-inner">
            <div className="srfq-search-wrap">
              <div className="srfq-search-box">
                <img
                  src="https://sr-website-01.shiprocket.in/sr-website/search-icon-qmNGV8.svg"
                  alt="search"
                  className="srfq-search-icon"
                />
                <input
                  type="text"
                  id="faq-search-input"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search FAQs by keyword (e.g., wallet, RTO, Quick etc)"
                  aria-label="Search FAQs by keyword"
                />
                {searchQuery && (
                  <button
                    type="button"
                    className="srfq-clear-btn"
                    onClick={() => setSearchQuery("")}
                  >
                    ✕
                  </button>
                )}
              </div>

              {query && (
                <div className="srfq-search-panel">
                  <div className="srfq-search-panel__head">
                    <strong>Search results for “{searchQuery}”</strong>
                    <span>{matchingSearchFaqs.length} found</span>
                  </div>

                  {matchingSearchFaqs.length === 0 ? (
                    <p className="srfq-search-empty">
                      No matching FAQs found. Try another keyword like{" "}
                      <em>RTO</em>, <em>COD</em>, <em>KYC</em>, or{" "}
                      <em>pickup</em>.
                    </p>
                  ) : (
                    <div className="srfq-search-items">
                      {matchingSearchFaqs.map((item) => (
                        <div key={item.id} className="srfq-search-result-card">
                          <span className="srfq-tag">{item.category}</span>
                          <h4>{item.question}</h4>
                          <p>{item.answer}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="srfq-popular-head">
              <h2>Popular FAQs</h2>
              <p>
                Get instant answers to your questions or browse our most helpful
                resources below.
              </p>
            </div>

            <div className="srfq-popular-grid">
              {popularFaqs.map((card) => {
                const isOpen = !!openPopularIds[card.id];
                return (
                  <div
                    key={card.id}
                    className={`srfq-pop-card ${isOpen ? "is-open" : ""}`}
                  >
                    <span className="srfq-tag">{card.category}</span>
                    <button
                      type="button"
                      className="srfq-pop-trigger"
                      onClick={() => togglePopular(card.id)}
                    >
                      <span>{card.question}</span>
                      <span className="srfq-sign">{isOpen ? "−" : "+"}</span>
                    </button>
                    {isOpen && <p className="srfq-pop-answer">{card.answer}</p>}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 3. Category Tabs & Accordions + Right Banner */}
        <section id="faqCategorySection" className="srfq-categories-sec">
          <div className="srfq-inner">
            <div className="srfq-tabs-bar">
              {(["General", "Shipping"] as const).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`srfq-tab-btn ${
                    activeCategory === cat ? "active" : ""
                  }`}
                  onClick={() => setActiveCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>

            <h3 className="srfq-active-cat-heading">{activeCategory}</h3>

            <div className="srfq-cat-layout">
              <div className="srfq-accordion-list">
                {tabFaqs.map((item) => {
                  const isOpen = !!openAccordionIds[item.id];
                  return (
                    <div key={item.id} className="srfq-acc-item">
                      <button
                        type="button"
                        className={`srfq-acc-trigger ${
                          isOpen ? "active" : ""
                        }`}
                        onClick={() => toggleAccordion(item.id)}
                      >
                        <span>{item.question}</span>
                        <span className="srfq-acc-icon">
                          {isOpen ? "−" : "+"}
                        </span>
                      </button>

                      {isOpen && (
                        <div className="srfq-acc-body">
                          <p>
                            {item.answer}
                            {item.link && (
                              <>
                                {" "}
                                <a
                                  href={item.link.href}
                                  target="_blank"
                                  rel="noreferrer noopener"
                                >
                                  {item.link.label}
                                </a>
                                .
                              </>
                            )}
                          </p>

                          {item.bullets && (
                            <ul className="srfq-acc-bullets">
                              {item.bullets.map((b) => (
                                <li key={b}>{b}</li>
                              ))}
                            </ul>
                          )}

                          {item.note && (
                            <p className="srfq-acc-note">
                              <strong>Please Note:</strong> {item.note}
                            </p>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              <aside className="srfq-side-banner">
                <a
                  href="https://app.shiprocket.in/newlogin"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <img
                    src="https://sr-website-01.shiprocket.in/sr-website/faq-right-gRKKeA.webp"
                    alt="Shiprocket FAQ Banner"
                  />
                </a>
              </aside>
            </div>
          </div>
        </section>

        {/* 4. Our Blogs Section */}
        <section className="srfq-blogs">
          <div className="srfq-inner">
            <h2>Our Blogs</h2>

            <div className="srfq-blogs__grid">
              {FAQ_BLOGS.map((b) => (
                <article key={b.url} className="srfq-blog-card">
                  <a href={b.url} className="srfq-blog-card__img">
                    <img src={b.image} alt={b.title} />
                  </a>
                  <div className="srfq-blog-card__body">
                    <div className="srfq-blog-meta">
                      <a href={b.categoryHref}>{b.category}</a>
                      <span>• {b.readTime}</span>
                    </div>
                    <h3>
                      <a href={b.url}>{b.title}</a>
                    </h3>
                    <a href={b.url} className="srfq-blog-link">
                      Explore Article →
                    </a>
                    <div className="srfq-blog-author">
                      {b.avatar && (
                        <a href={b.authorUrl}>
                          <img src={b.avatar} alt={b.author} />
                        </a>
                      )}
                      <div>
                        {b.author && (
                          <p className="srfq-author-name">{b.author}</p>
                        )}
                        <p className="srfq-author-role">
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

        {/* 5. Footer CTA Banner */}
        <section className="srfq-cta">
          <div className="srfq-inner">
            <div className="srfq-cta__box">
              <h2>
                Ship With Shiprocket and <br />
                Reduce Your Shipping Costs by 20%
              </h2>
              <a
                href="https://app.shiprocket.in/newlogin"
                target="_blank"
                rel="noopener noreferrer"
                className="srfq-blue-btn"
              >
                Get Started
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

export default Faq;
