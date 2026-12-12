import SiteFooter from "../../components/Layout/SiteFooter";
import SiteHeader from "../../components/Layout/SiteHeader";
import React, {  } from "react";
import "./Ebook.css";

interface EbookFeatureSection {
  title: string;
  description: string;
  readMoreHref: string;
  image: string;
  imageAlt: string;
  themeClass: "yellowBg" | "greenBg" | "blueBg" | "peachBg";
  reverse?: boolean;
  showTopHeader?: boolean;
}

interface EbookBlogItem {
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

const EBOOK_SECTIONS: EbookFeatureSection[] = [
  {
    title: "Cross-Border trade & expansion opportunities",
    description:
      "This eBook takes you on a tour of the current export landscape of India. Know about the global expansion opportunities for your eCommerce business.",
    readMoreHref: "/ebooks/state-of-cross-border-trade-ebook/",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/e1-1.webp",
    imageAlt: "ebook SR",
    themeClass: "yellowBg",
    showTopHeader: true,
  },
  {
    title: "Order fulfillment",
    description:
      "Order fulfillment plays a crucial role in your eCommerce business. Learn which processes are included in the order fulfillment chain and how to ace them.",
    readMoreHref: "/ebooks/order-fulfillment/",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/e2-1.webp",
    imageAlt: "ebooks SR",
    themeClass: "greenBg",
    reverse: true,
  },
  {
    title: "eCommerce business management",
    description:
      "Get your hands on exclusive techniques and expert ideas about how to manage your eCommerce business efficiently.",
    readMoreHref: "/ebooks/ecommerce-business-management/",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/e3-1.webp",
    imageAlt: "ebook SR",
    themeClass: "blueBg",
  },
  {
    title: "Get started with hyperlocal delivery",
    description:
      "The pandemic brought about a drastic shift in the buying process. People now shop online even for basic requirements. Learn about hyperlocal deliveries and how you can start with them.",
    readMoreHref: "/ebooks/hyperlocal-delivery/",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/e4-1.webp",
    imageAlt: "ebook SR",
    themeClass: "peachBg",
    reverse: true,
  },
];

const EBOOK_BLOGS: EbookBlogItem[] = [
  {
    title: "10 Effective Tips to Draft a Compelling eCommerce Newsletter",
    category: "eCommerce Shipping",
    categoryHref: "https://www.shiprocket.in/blog/category/ecommerce-shipping/",
    readTime: "9 min read",
    date: "December 30, 2020",
    author: "Srishti Arora",
    role: "Content Writer @ Shiprocket",
    avatar:
      "https://sr-website.shiprocket.in/wp-content/uploads/2022/12/Srishti-arora-content-writer.png",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2020/12/Draft-a-Compelling-Newsletter-With-These-Tips-1-768x432.jpg",
    url: "https://www.shiprocket.in/blog/ecommerce-newsletter/",
    authorUrl: "https://www.shiprocket.in/blog/author/srishti/",
  },
  {
    title: "10 Early Stage Online Business Challenges",
    category: "eCommerce",
    categoryHref: "https://www.shiprocket.in/blog/category/ecommerce/",
    readTime: "6 min read",
    date: "February 21, 2018",
    author: "Puneet Bhalla",
    role: "Assoc Dir – Marketing @ Shiprocket",
    avatar:
      "https://sr-website.shiprocket.in/wp-content/uploads/2022/12/Puneet-Bhalla-150x150.jpg",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2018/02/challenges-faced-by-eCommerce-business-1-768x432.jpg",
    url: "https://www.shiprocket.in/blog/online-business-challenges-and-solutions/",
    authorUrl: "https://www.shiprocket.in/blog/author/puneet-bhalla/",
  },
  {
    title: "10 Evergreen eCommerce Marketing Strategies [Infographic]",
    category: "eCommerce Marketing",
    categoryHref:
      "https://www.shiprocket.in/blog/category/ecommerce-marketing/",
    readTime: "1 min read",
    date: "November 20, 2017",
    author: "Puneet Bhalla",
    role: "Assoc Dir – Marketing @ Shiprocket",
    avatar:
      "https://sr-website.shiprocket.in/wp-content/uploads/2022/12/Puneet-Bhalla-150x150.jpg",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2017/11/ecommerce-marketing-strategies-768x384.jpg",
    url: "https://www.shiprocket.in/blog/evergreeen-ecommerce-marketing-strategies-infographic/",
    authorUrl: "https://www.shiprocket.in/blog/author/puneet-bhalla/",
  },
];

const Ebook: React.FC = () => {

  const handleStartReading = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const target = document.getElementById("learnMore");
    target?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div id="page" className="sreb-page">
      {/* Top Promo Strip */}
      <div className="sreb-top-strip" role="banner">
        <div className="sreb-inner sreb-top-strip__inner">
          <p className="sreb-top-strip__text">
            <img
              src="https://sr-website.shiprocket.in/wp-content/uploads/2023/11/speaker.png"
              alt="icon"
              className="sreb-speaker-icon"
            />
            Recharge Now for <strong>&nbsp;₹500&nbsp;</strong> &amp; Get
            <strong>&nbsp;₹1000*&nbsp;</strong> In Your Wallet. Use Code:
            <strong>&nbsp;FLAT500&nbsp;</strong> | Limited Period Offer On First
            Recharge
          </p>
          <div className="sreb-top-strip__cta">
            <span className="sreb-tc">*T&amp;C Apply.</span>
            <a
              href="/pages/login"
              target="_blank"
              rel="noopener noreferrer"
              className="sreb-top-strip__link"
            >
              Signup Now
            </a>
          </div>
        </div>
      </div>

      {/* Sticky Main Header */}
      <SiteHeader />

      <main className="sreb-main">
        {/* 1. Hero Banner */}
        <section className="sreb-hero">
          <div className="sreb-inner sreb-hero__grid">
            <div className="sreb-hero__copy">
              <h1>
                Grow your <br />
                knowledge to <br />
                <span className="sreb-grad-text">grow your business</span>
              </h1>
              <p>
                Get your hands on our eBooks and learn about everything required
                to <br />
                grow your business. Be it marketing, sales, logistics, or social
                media.
                <br />
                Access the A to Z guides for guaranteed business growth.
              </p>
              <a
                href="#learnMore"
                id="scrollToBottom"
                onClick={handleStartReading}
                className="sreb-blue-btn"
              >
                Start reading
              </a>
            </div>

            <div className="sreb-hero__media">
              <img
                src="https://sr-website.shiprocket.in/wp-content/uploads/2023/07/ebooksBanner.webp"
                alt="Shiprocket eBooks"
              />
            </div>
          </div>
        </section>

        {/* 2. Alternating Color-Coded eBook Feature Sections */}
        {EBOOK_SECTIONS.map((sec) => (
          <section
            key={sec.title}
            id={sec.showTopHeader ? "learnMore" : undefined}
            className={`sreb-ebook-sec sreb-theme--${sec.themeClass}`}
          >
            <div className="sreb-inner">
              {sec.showTopHeader && (
                <div className="sreb-sec-header">
                  <h2>
                    Learn on the go with{" "}
                    <span className="sreb-grad-text">Shiprocket eBooks</span>
                  </h2>
                  <p>
                    Browse through all of Shiprocket eBooks for free in one place.
                  </p>
                </div>
              )}

              <div
                className={`sreb-ebook-card ${
                  sec.reverse ? "sreb-ebook-card--reverse" : ""
                }`}
              >
                <div className="sreb-ebook-card__copy">
                  <h3>{sec.title}</h3>
                  <p>{sec.description}</p>
                  <a href={sec.readMoreHref} className="sreb-blue-btn">
                    Read more ↗
                  </a>
                </div>

                <div className="sreb-ebook-card__cover">
                  <img
                    src={sec.image}
                    alt={sec.imageAlt}
                    width={770}
                    height={854}
                  />
                </div>
              </div>
            </div>
          </section>
        ))}

        {/* 3. Check out our blog */}
        <section className="sreb-blogs">
          <div className="sreb-inner">
            <h2>
              Check out our <span className="sreb-grad-text">blog</span>
            </h2>

            <div className="sreb-blogs__grid">
              {EBOOK_BLOGS.map((b) => (
                <article key={b.url} className="sreb-blog-card">
                  <a href={b.url} className="sreb-blog-card__img">
                    <img src={b.image} alt={b.title} />
                  </a>
                  <div className="sreb-blog-card__body">
                    <div className="sreb-blog-meta">
                      <a href={b.categoryHref}>{b.category}</a>
                      <span>• {b.readTime}</span>
                    </div>
                    <h3>
                      <a href={b.url}>{b.title}</a>
                    </h3>
                    <a href={b.url} className="sreb-blog-link">
                      Explore Article →
                    </a>
                    <div className="sreb-blog-author">
                      <a href={b.authorUrl}>
                        <img src={b.avatar} alt={b.author} />
                      </a>
                      <div>
                        <p className="sreb-author-name">{b.author}</p>
                        <p className="sreb-author-role">{b.role}</p>
                        <p className="sreb-author-date">{b.date}</p>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Bottom CTA Banner */}
        <section className="sreb-bottom-cta">
          <div className="sreb-inner">
            <div className="sreb-bottom-cta__box">
              <h2>Ready to streamline your shipping?</h2>
              <p>
                Start shipping for free. No platform fee, no hidden charges.
              </p>
              <a
                href="https://app.shiprocket.in/newlogin"
                target="_blank"
                rel="noopener noreferrer"
                className="sreb-white-btn"
              >
                Sign up for free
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

export default Ebook;