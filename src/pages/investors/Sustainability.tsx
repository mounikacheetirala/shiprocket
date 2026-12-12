import React, { useState } from "react";
import "./Sustainability.css";

interface EsgPillarItem {
  id: string;
  title: string;
  imageSrc: string;
  imageAlt: string;
  cardBg: string;
  imgBg: string;
}

interface EsgCommitteeMember {
  name: string;
  role: string;
  imageSrc: string;
  imageAlt: string;
}

const INVESTOR_ROUTES = {
  announcements: "/pages/investors/announcements",
  disclosure: "/pages/investors/disclosure",
  investorContact: "/pages/investors/investor-contact",
  result: "/pages/investors/result",
  ipoDisclosure: "/pages/investors/IPODisclosure",
  sustainability: "/pages/investors/sustainability",
} as const;

const ESG_PILLARS: EsgPillarItem[] = [
  {
    id: "carbon-footprint",
    title: "Reducing Carbon Footprint",
    imageSrc: "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/p1-1.webp",
    imageAlt: "Reducing Carbon Footprint",
    cardBg: "#e6f7ed",
    imgBg: "#d5f2e1",
  },
  {
    id: "sustainable-materials",
    title: "Use of Sustainable products & Materials",
    imageSrc: "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/p2-1.webp",
    imageAlt: "Use of Sustainable products & Materials",
    cardBg: "#fef2ff",
    imgBg: "#f9e3fc",
  },
  {
    id: "health-safety",
    title: "Hunger, Health and Safety",
    imageSrc: "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/p3-1.webp",
    imageAlt: "Hunger, Health and Safety",
    cardBg: "#fff6e2",
    imgBg: "#feebc4",
  },
  {
    id: "msme-entrepreneurship",
    title: "Promoting MSME Entrepreneurship",
    imageSrc: "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/p4-1.webp",
    imageAlt: "Promoting MSME Entrepreneurship",
    cardBg: "#feeaea",
    imgBg: "#fdd5d5",
  },
  {
    id: "data-privacy",
    title: "Data privacy and Cyber Security",
    imageSrc: "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/p5-1.webp",
    imageAlt: "Data privacy and Cyber Security",
    cardBg: "#e6f4ff",
    imgBg: "#cfeaff",
  },
  {
    id: "governance",
    title: "Governance & Institutionalization",
    imageSrc: "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/p6-1.webp",
    imageAlt: "Governance & Institutionalization",
    cardBg: "#eeedff",
    imgBg: "#dfddff",
  },
];

const ESG_COMMITTEE_MEMBERS: EsgCommitteeMember[] = [
  {
    name: "Saahil Goel",
    role: "Chairman",
    imageSrc: "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/saahil.webp",
    imageAlt: "Saahil Goel",
  },
  {
    name: "Tanmay Kumar",
    role: "Member",
    imageSrc: "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/TanmayKumar.webp",
    imageAlt: "Tanmay Kumar",
  },
];

const FOOTER_COMPANY_LINKS: { label: string; href: string; current?: boolean }[] = [
  { label: "Announcements", href: INVESTOR_ROUTES.announcements },
  { label: "Governance", href: INVESTOR_ROUTES.disclosure },
  { label: "Sustainability", href: INVESTOR_ROUTES.sustainability, current: true },
  { label: "IPO Disclosures", href: INVESTOR_ROUTES.ipoDisclosure },
  { label: "Contact Us", href: INVESTOR_ROUTES.investorContact },
  { label: "Results", href: INVESTOR_ROUTES.result },
];

export default function SustainabilityPage(): React.JSX.Element {
  const [governanceOpen, setGovernanceOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="sr-esg-page submenuEnable">
      {/* Investor Relations Sub-Header */}
      <header className="site-header subMenu sr-esg-header">
        <div className="sr-esg-container">
          <div className="menuWrapper">
            <div className="logo">
              <a href={INVESTOR_ROUTES.sustainability} aria-label="Shiprocket Investor Relations">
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
              <ul className="sr-esg-nav-list">
                <li>
                  <a href={INVESTOR_ROUTES.announcements}>Announcements</a>
                </li>

                <li
                  className={`has-child current-menu-ancestor ${governanceOpen ? "is-open" : ""}`}
                  onMouseEnter={() => setGovernanceOpen(true)}
                  onMouseLeave={() => setGovernanceOpen(false)}
                >
                  <div className="sr-esg-nav-trigger">
                    <a href={INVESTOR_ROUTES.disclosure}>Governance</a>
                    <button
                      type="button"
                      className="sr-esg-chevron-btn"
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

                  <ul className="sr-esg-submenu">
                    <li>
                      <a
                        href={INVESTOR_ROUTES.sustainability}
                        className="is-active"
                        aria-current="page"
                      >
                        Sustainability
                      </a>
                    </li>
                    <li>
                      <a href={INVESTOR_ROUTES.investorContact}>Contact Us</a>
                    </li>
                  </ul>
                </li>

                <li>
                  <a href={INVESTOR_ROUTES.disclosure}>Disclosures under Regulation 46</a>
                </li>
                <li>
                  <a href={INVESTOR_ROUTES.result}>Results</a>
                </li>
                <li>
                  <a href={INVESTOR_ROUTES.ipoDisclosure}>IPO Disclosures</a>
                </li>
              </ul>
            </nav>

            <button
              type="button"
              className="sr-esg-mobile-toggle"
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

      {/* Hero Banner */}
      <section className="headerOne Section gradientBanner rightImageInContainer esgBanner">
        <div className="sr-esg-container">
          <div className="contentWrapper">
            <h1 className="headingText">Shaping the future of eCommerce through ESG</h1>
          </div>
        </div>
      </section>

      {/* Our Commitment */}
      <section className="Section lftafter sr-esg-commitment" id="commitment">
        <div className="sr-esg-container">
          <div className="sr-esg-split">
            <div className="contentWrapper">
              <h2 className="fontSize52 colorDeepCove">
                Our <span>commitment</span>
              </h2>
              <p className="content">
                Shiprocket, as a responsible organization, recognizes that “Sustainability” is an
                integral part of its business strategy, committed to creating long-term value for all
                stakeholders through sustainable business practices. We undertake comprehensive
                initiatives on the Environment, Social, and Governance (ESG) and have established
                ambitious ESG-related goals for ourselves.
              </p>
              <p className="content">
                In order for commerce to thrive in the long run, our merchants, partners, communities,
                and planet must thrive as well. Therefore, we are dedicated to creating and supporting
                an ecosystem of inclusive entrepreneurship, innovation, and growth that makes it
                easier for businesses to start, run, and grow. We believe that the success of
                millions of independent business owners is crucial to global economic prosperity, and
                that every new business contributes more value to the world.
              </p>
              <p className="content">
                Shiprocket’s commitment to ESG is reflected in its efforts to reduce its carbon
                footprint, promote the use of sustainable products and materials, and prioritize hunger,
                health, and safety. The company supports MSME entrepreneurship by creating an
                ecosystem that encourages innovation, growth, and inclusivity.
              </p>
            </div>

            <div className="imageWrapper">
              <img
                decoding="async"
                src="https://sr-website.shiprocket.in/wp-content/uploads/2023/07/2nd-section-64bf6adf86cb7.webp"
                alt="Shiprocket ESG commitment"
              />
            </div>
          </div>

          <div className="sr-esg-commitment-note contentWrapper">
            <p className="content">
              Additionally, Shiprocket places a strong emphasis on data privacy and cyber security to
              ensure that its operations are conducted with the highest ethical and legal standards.
              Through its governance and institutionalization practices, Shiprocket strives to
              maintain transparency and accountability in its operations while promoting sustainability
              and social responsibility. We do all of the above by leveraging our technological
              strength and fostering an eco-system that delivers long term value for all
              stakeholders.
            </p>
          </div>
        </div>
      </section>

      {/* ESG Pillars */}
      <section className="Section pt0 sr-esg-pillars" id="pillars">
        <div className="sr-esg-container">
          <h2 className="fontSize52 colorDeepCove">
            ESG <span>pillars</span>
          </h2>

          <div className="sr-esg-pillars-grid">
            {ESG_PILLARS.map((pillar) => (
              <div
                key={pillar.id}
                className="sr-esg-pillar-card"
                style={{ backgroundColor: pillar.cardBg }}
              >
                <div
                  className="sr-esg-pillar-media"
                  style={{ backgroundColor: pillar.imgBg }}
                >
                  <img
                    decoding="async"
                    src={pillar.imageSrc}
                    alt={pillar.imageAlt}
                  />
                </div>
                <h3 className="fontSize20 colorDeepCove fontWeight500">{pillar.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ESG Committee */}
      <section className="Section sr-esg-committee" id="committee">
        <div className="sr-esg-container">
          <div className="sr-esg-committee-row">
            <div className="contentWrapper">
              <h2 className="fontSize52 text-white">
                ESG <br />
                committee
              </h2>
            </div>

            <div className="list sr-esg-committee-list">
              {ESG_COMMITTEE_MEMBERS.map((member) => (
                <div key={member.name} className="sr-esg-member-card text-white textCenter">
                  <img
                    decoding="async"
                    src={member.imageSrc}
                    alt={member.imageAlt}
                  />
                  <h3>{member.name}</h3>
                  <p>{member.role}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Our Stakeholders */}
      <section className="Section sr-esg-stakeholders" id="stakeholders">
        <div className="sr-esg-container">
          <div className="sr-esg-split">
            <div className="contentWrapper sr-esg-stakeholders-copy">
              <h2 className="fontSize52 colorDeepCove">
                Our <span>stakeholders</span>
              </h2>
              <h3 className="fontSize20 fontWeight500 colorDeepCove">
                Together we are: Bigger, better, stronger
              </h3>
              <p className="content">
                As a sustainable business, we strive to find a harmony between the expectation of our
                stakeholders and the objectives of our company. Our clients, employees, investors,
                partners, vendors, academic institutions, and local communities all have varying
                expectations from us. However, we are able to maintain this equilibrium through our
                sustainability strategy and effective engagement methodology. By constantly engaging in
                responsible and constructive activities and actions, we can extend our efforts towards
                achieving a sustainable future not just for ourselves, but also for our stakeholders
              </p>
            </div>

            <div className="imageWrapper">
              <img
                decoding="async"
                src="https://sr-website.shiprocket.in/wp-content/uploads/2023/07/our-stakeholders.webp"
                alt="Our stakeholders"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="site-footer footerNew sr-esg-footer" role="contentinfo">
        <div className="sr-esg-container">
          <div className="bottomContainer">
            <div>
              <img
                decoding="async"
                width={141}
                height={32}
                src="https://sr-website.shiprocket.in/wp-content/uploads/2024/11/Shiprocket-Logo-White.svg"
                alt="Shiprocket"
                className="sr-esg-footer-logo"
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
                <div className="sr-esg-addr-row">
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
                <div className="sr-esg-addr-row">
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
                <p className="sr-esg-store-row">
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