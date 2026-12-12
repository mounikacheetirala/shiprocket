import React, { useState } from "react";
import "./Announcements.css";

interface HeadlineItem {
  id: string;
  title: string;
  summary: string;
  imageSrc: string;
  imageAlt: string;
  href: string;
}

interface CorporateNoticeItem {
  dateLabel: string;
  title: string;
  href: string;
}

const HEADLINE_ITEMS: HeadlineItem[] = [
  {
    id: "praful-poddar",
    title:
      "Exclusive Video Interview with Praful Poddar, Chief Product Officer, Shiprocket – Express Computer",
    summary:
      "E-commerce platforms are not just new shopping malls but also a doorway to a plethora of business opportunities.",
    imageSrc:
      "https://sr-website.shiprocket.in/wp-content/uploads/2023/10/cpo.png",
    imageAlt: "Praful Poddar interview",
    href: "https://www.expresscomputer.in/videos/excl-interviews/exclusive-video-interview-with-praful-poddar-chief-product-officer-shiprocket/99687/",
  },
  {
    id: "eotf-2023",
    title:
      "Employer of the Future 2023 by Leadup Universe & Work Universe receives overwhelming response",
    summary:
      "Leadup Universe, Asia’s Leading career acceleration organization, in association with Work Universe, presented an extraordinary showcase of India Inc.’s performance and preparedness for the future of work with their flagship event, “Employer of the Future (EOTF) 2023”.",
    imageSrc:
      "https://sr-website.shiprocket.in/wp-content/uploads/2023/10/ANI-20230531105903.png",
    imageAlt: "Employer of the Future 2023",
    href: "https://theprint.in/ani-press-releases/employer-of-the-future-2023-by-leadup-universe-work-universe-receives-overwhelming-response/1604489/",
  },
  {
    id: "saahil-podcast",
    title:
      "E133 – Building India’s Largest E-Commerce Enabler w/Shiprocket’s Saahil Goel",
    summary:
      "Shiprocket is building India’s largest E-Commerce Enabler, with the wedge of being the leading player in logistics and now expanding into other ancillary categories that simplify the lives of independent e-commerce merchants.",
    imageSrc:
      "https://sr-website.shiprocket.in/wp-content/uploads/2023/10/ab67656300005f1fb93fcf8fd8b36d45d3eb1c86.jpeg",
    imageAlt: "Saahil Goel podcast episode",
    href: "https://open.spotify.com/episode/6GiwBXJ4aSAFfotBZmpnV1?si=6okDjJHeRuy7_Rd31-NCwQ",
  },
  {
    id: "saahil-outlook",
    title:
      "Better To Consolidate Energy With Competitors Than Waste It In Competition, Says Shiprocket Founder Saahil Goel",
    summary:
      "The e-commerce enabler, which recently partnered with the India Post, aims to set up a new model with post offices in rural areas to tack them back into e-commerce",
    imageSrc:
      "https://sr-website.shiprocket.in/wp-content/uploads/2023/10/sahil.webp",
    imageAlt: "Saahil Goel Outlook interview",
    href: "https://startup.outlookindia.com/analysis/consolidating-energy-with-competitors-is-better-than-wasting-them-in-competition-says-shiprocket-founder-saahil-goel-news-8032",
  },
];

const CORPORATE_NOTICES: CorporateNoticeItem[] = [
  { dateLabel: "November 2024", title: "Notice Equity Shareholders", href: "/investors" },
  { dateLabel: "November 2024", title: "Notice Preference Shareholders", href: "/investors" },
  { dateLabel: "November 2024", title: "Notice Unsecured Creditors", href: "/investors" },
  { dateLabel: "November 2024", title: "Notice Secured Creditors", href: "/investors" },
];

const IR_NAV_LINKS: { label: string; href: string; active?: boolean }[] = [
  { label: "Announcements", href: "/pages/investors/announcements", active: true },
  { label: "Governance", href: "/investors" },
  { label: "Disclosures under Regulation 46", href: "/pages/investors/disclosure" },
  { label: "Results", href: "/pages/investors/result" },
  { label: "IPO Disclosures", href: "/pages/investors/IPODisclosure" },
];

const FOOTER_COMPANY_LINKS: { label: string; href: string; current?: boolean }[] = [
  { label: "Announcements", href: "/pages/investors/announcements/" },
  { label: "Governance", href: "/investors" },
  { label: "Sustainability", href: "/pages/investors/sustainability" },
  { label: "IPO Disclosures", href: "/pages/investors/IPODisclosure" },
  { label: "Resources", href: "/resources/blog", current: true },
];

export default function AnnouncementsPage(): React.JSX.Element {
  const [governanceOpen, setGovernanceOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="sr-ann-page">
      {/* Investor Relations Sub-Header */}
      <header className="site-header subMenu sr-ann-header">
        <div className="sr-ann-container">
          <div className="menuWrapper">
            <div className="logo">
              <a href="/investors" aria-label="Shiprocket Investor Relations">
                <img
                  decoding="async"
                  width={290}
                  height={32}
                  src="https://sr-website.shiprocket.in/wp-content/uploads/2025/01/investor-relations-logo.svg"
                  alt="investor relations"
                />
              </a>
            </div>

            <nav
              className={`mainMenu ${mobileMenuOpen ? "is-mobile-open" : ""}`}
              aria-label="Investor Relations Navigation"
            >
              <ul className="sr-ann-nav-list">
                <li>
                  <a href={IR_NAV_LINKS[0].href} className="is-active" aria-current="page">
                    {IR_NAV_LINKS[0].label}
                  </a>
                </li>

                <li
                  className={`has-child ${governanceOpen ? "is-open" : ""}`}
                  onMouseEnter={() => setGovernanceOpen(true)}
                  onMouseLeave={() => setGovernanceOpen(false)}
                >
                  <div className="sr-ann-nav-trigger">
                    <a href="/investors">Governance</a>
                    <button
                      type="button"
                      className="sr-ann-chevron-btn"
                      aria-label="Governance submenu"
                      aria-expanded={governanceOpen}
                      onClick={() => setGovernanceOpen((prev) => !prev)}
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="12"
                        height="12"
                        viewBox="0 0 12 12"
                        fill="none"
                        aria-hidden="true"
                      >
                        <path d="M1.50002 4L6.00002 8L10.5 4" stroke="currentColor" strokeWidth="1.5" />
                      </svg>
                    </button>
                  </div>

                  <ul className="sr-ann-submenu">
                    <li>
                      <a href="/pages/investors/sustainability">Sustainability</a>
                    </li>
                    <li>
                      <a href="/resources/blog">Resources</a>
                    </li>
                  </ul>
                </li>

                <li>
                  <a href="/pages/investors/disclosure">Disclosures under Regulation 46</a>
                </li>
                <li>
                  <a href="/pages/investors/reults">Results</a>
                </li>
                <li>
                  <a href="/investors">IPO Disclosures</a>
                </li>
              </ul>
            </nav>

            <button
              type="button"
              className="sr-ann-mobile-toggle"
              aria-label="Toggle navigation"
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="headerOne sr-ann-hero">
        <div className="sr-ann-container">
          <div className="contentWrapper">
            <h1 className="color-141413">Announcements</h1>
          </div>
        </div>
      </section>

      {/* Making the Headlines Section */}
      <section className="Section pressRelase middle sr-ann-headlines">
        <div className="sr-ann-container">
          <div className="contentWrapper mb-60">
            <h2 className="color-141413 m0">Making the headlines</h2>
          </div>

          <div className="inner-library">
            {HEADLINE_ITEMS.map((item) => (
              <article key={item.id} className="library-singles">
                <div className="thumbImage">
                  <img
                    decoding="async"
                    src={item.imageSrc}
                    alt={item.imageAlt}
                  />
                </div>
                <div className="contentWrapper">
                  <h3 className="fontSize18 colorBlack">{item.title}</h3>
                  <p className="colorBlack mb">{item.summary}</p>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="linkBtn"
                  >
                    Know More
                    <img
                      decoding="async"
                      src="https://sr-website.shiprocket.in/wp-content/uploads/2024/11/purpelArrow.svg"
                      alt=""
                      className="sr-ann-arrow-icon"
                    />
                  </a>
                </div>
              </article>
            ))}
          </div>

          <div className="textCenter sr-ann-view-more">
            <a href="/resources/blog" className="blueBtn">
              View more
            </a>
          </div>
        </div>
      </section>

      {/* Corporate Announcements Section */}
      <section className="Section sr-ann-corp-section">
        <div className="sr-ann-container">
          <div className="contentWrapper">
            <h2 className="color-141413 m0">
              Corporate <br />
              Announcements
            </h2>

            <ul className="sr-ann-corp-list mobScrollX">
              {CORPORATE_NOTICES.map((notice) => (
                <li key={notice.title} className="wrapper wrapper4">
                  <span>{notice.dateLabel}</span>
                  <p className="color-141413 fontSize18 m0">{notice.title}</p>
                  <a href={notice.href} className="link">
                    Read more
                    <img
                      decoding="async"
                      src="https://sr-website.shiprocket.in/wp-content/uploads/2024/11/purpelArrow.svg"
                      alt=""
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Investor Relations Footer */}
      <footer className="site-footer footerNew sr-ann-footer" role="contentinfo">
        <div className="sr-ann-container">
          <div className="bottomContainer">
            <div>
              <img
                decoding="async"
                width={141}
                height={32}
                src="https://sr-website.shiprocket.in/wp-content/uploads/2024/11/Shiprocket-Logo-White.svg"
                alt="Shiprocket"
                className="sr-ann-footer-logo"
              />

              <div className="socialIcons">
                <ul>
                  <li>
                    <a
                      href="https://www.facebook.com/shiprocket"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Facebook"
                    >
                      <img
                        width={20}
                        height={20}
                        decoding="async"
                        src="https://sr-website.shiprocket.in/wp-content/uploads/2023/07/icon1.svg"
                        alt="Facebook"
                      />
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://twitter.com/shiprocketindia"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="X"
                    >
                      <img
                        width={20}
                        height={20}
                        decoding="async"
                        src="https://sr-website.shiprocket.in/wp-content/uploads/2023/09/twitter-x-logo-black-round-20851.svg"
                        alt="X"
                      />
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://www.instagram.com/shiprocket.in"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Instagram"
                    >
                      <img
                        width={20}
                        height={20}
                        decoding="async"
                        src="https://sr-website.shiprocket.in/wp-content/uploads/2023/07/icon3.svg"
                        alt="Instagram"
                      />
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://www.youtube.com/c/Shiprocketdotin"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="YouTube"
                    >
                      <img
                        width={20}
                        height={20}
                        decoding="async"
                        src="https://sr-website.shiprocket.in/wp-content/uploads/2023/07/icon4.svg"
                        alt="YouTube"
                      />
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://in.linkedin.com/company/shiprocket"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="LinkedIn"
                    >
                      <img
                        width={20}
                        height={20}
                        decoding="async"
                        src="https://sr-website.shiprocket.in/wp-content/uploads/2023/07/icon5.svg"
                        alt="LinkedIn"
                      />
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            <div>
              <div className="addressBox">
                <h3 className="widget-title">reach us at</h3>
                <div>
                  <img
                    width={24}
                    height={20}
                    decoding="async"
                    src="https://sr-website.shiprocket.in/wp-content/uploads/2022/09/email.png"
                    alt="email"
                  />
                  <a href="mailto:Investors@shiprocket.com">Investors@shiprocket.com</a>
                </div>
                <div className="sr-ann-addr-row">
                  <img
                    width={22}
                    height={22}
                    decoding="async"
                    src="https://sr-website.shiprocket.in/wp-content/uploads/2022/09/location.png"
                    alt="location"
                  />
                  <p>
                    <span>Registered Office Address:</span> Plot No. B, Khasra No. 360, M.G. Road,
                    Sultanpur, Gadaipur, Mehrauli, South Delhi 110030
                  </p>
                </div>
                <div className="sr-ann-addr-row">
                  <img
                    width={22}
                    height={22}
                    decoding="async"
                    src="https://sr-website.shiprocket.in/wp-content/uploads/2022/09/location.png"
                    alt="location"
                  />
                  <p>
                    <span>Corporate Office Address:</span> Shiprocket 416, Udyog Vihar III, Sector
                    20, Gurugram, Haryana 122008
                  </p>
                </div>
              </div>
            </div>

            <div>
              <div className="downloads">
                <h3 className="widget-title">Download App</h3>
                <p className="sr-ann-store-row">
                  <a
                    href="https://play.google.com/store/apps/details?id=com.shiprocket.shiprocket"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="androidApp"
                  >
                    <img
                      decoding="async"
                      src="https://shiprocket.in/wp-content/uploads/2024/11/android.png"
                      alt="Android App"
                    />
                  </a>
                  <a
                    href="https://apps.apple.com/in/app/shiprocket/id1444055257?ls=1&mt=8"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="iosApp"
                  >
                    <img
                      decoding="async"
                      src="https://shiprocket.in/wp-content/uploads/2024/11/IOS.png"
                      alt="iOS App"
                    />
                  </a>
                </p>
              </div>
            </div>

            <div>
              <h3 className="widget-title">Company</h3>
              <ul className="menu">
                {FOOTER_COMPANY_LINKS.map((item) => (
                  <li key={item.label} className={item.current ? "current-menu-item" : undefined}>
                    <a href={item.href} aria-current={item.current ? "page" : undefined}>
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="copyrightRow">
            <p className="footer_copyright">© 2026 Shiprocket. All rights reserved.</p>
            <div className="linksFooter">
              <a href="/shiprocketx/terms" className="copyrightLinks">
                Terms &amp; Conditions
              </a>
              <a href="/shiprocketx/terms" className="copyrightLinks">
                Privacy Policy
              </a>
              <a href="/shiprocketx/prohibited-items" className="copyrightLinks">
                Compliance
              </a>
              <a href="/products/returns" className="copyrightLinks">
                Refund &amp; Cancellation Policy
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
