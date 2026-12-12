import React, { useState } from "react";
import "./InvestorContactPage.css";

interface ContactCardDetail {
  id: string;
  label: string;
  value: string;
  href?: string;
  iconSrc: string;
  iconAlt: string;
  strongPrefix?: string;
}

const INVESTOR_ROUTES = {
  announcements: "/pages/investors/announcements",
  disclosure: "/pages/investors/disclosure",
  investorContact: "/pages/investors/investor-contact",
  result: "/pages/investors/result",
  ipoDisclosure: "/pages/investors/IPODisclosure",
  sustainability: "/pages/investors/sustainability",
} as const;

const IR_DETAILS: ContactCardDetail[] = [
  {
    id: "ir-corp-office",
    label: "Corporate Office",
    value: "Plot 416, Phase III, Udyog Vihar, Sector 19, Gurugram, Haryana 122002",
    iconSrc: "https://sr-website.shiprocket.in/wp-content/uploads/2024/12/i2.svg",
    iconAlt: "Corporate office icon",
  },
  {
    id: "ir-email",
    label: "Email",
    value: "Investors@shiprocket.com",
    href: "mailto:investors@shiprocket.com",
    iconSrc: "https://sr-website.shiprocket.in/wp-content/uploads/2024/12/i3.svg",
    iconAlt: "Email icon",
  },
];

const GRIEVANCE_DETAILS: ContactCardDetail[] = [
  {
    id: "gr-reg-office",
    label: "Registered Office",
    value: "Plot No.B, Khasra – 360, Mehrauli- Gurgaon Rd, Sultanpur, New Delhi, Delhi 110030",
    iconSrc: "https://sr-website.shiprocket.in/wp-content/uploads/2024/12/i1.svg",
    iconAlt: "Registered office icon",
  },
  {
    id: "gr-cin",
    label: "CIN",
    value: "L72900DL2011PLC225614",
    iconSrc: "https://sr-website.shiprocket.in/wp-content/uploads/2024/12/i4.svg",
    iconAlt: "CIN icon",
  },
  {
    id: "gr-email",
    label: "Email",
    value: "companysecretary@shiprocket.com",
    href: "mailto:companysecretary@shiprocket.com",
    iconSrc: "https://sr-website.shiprocket.in/wp-content/uploads/2024/12/i3.svg",
    iconAlt: "Company secretary email icon",
  },
  {
    id: "gr-company-info",
    label: "Company Details",
    strongPrefix: "Shiprocket Limited",
    value:
      " (formerly known as Shiprocket Private Limited and originally known as Bigfoot Retail Solutions Private Limited )",
    iconSrc: "https://sr-website.shiprocket.in/wp-content/uploads/2024/12/i4.svg",
    iconAlt: "Company details icon",
  },
];

const FOOTER_COMPANY_LINKS: { label: string; href: string; current?: boolean }[] = [
  { label: "Announcements", href: INVESTOR_ROUTES.announcements },
  { label: "Governance", href: INVESTOR_ROUTES.disclosure },
  { label: "Sustainability", href: INVESTOR_ROUTES.sustainability },
  { label: "IPO Disclosures", href: INVESTOR_ROUTES.ipoDisclosure },
  { label: "Contact Us", href: INVESTOR_ROUTES.investorContact, current: true },
  { label: "Results", href: INVESTOR_ROUTES.result },
];

export default function InvestorContactPage(): React.JSX.Element {
  const [governanceOpen, setGovernanceOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="sr-ir-contact-page submenuEnable">
      {/* Investor Relations Sub-Header */}
      <header className="site-header subMenu sr-ir-contact-header">
        <div className="sr-ir-contact-container">
          <div className="menuWrapper">
            <div className="logo">
              <a href={INVESTOR_ROUTES.investorContact} aria-label="Shiprocket Investor Relations">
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
              <ul className="sr-ir-contact-nav-list">
                <li>
                  <a href={INVESTOR_ROUTES.announcements}>Announcements</a>
                </li>

                <li
                  className={`has-child current-menu-ancestor ${governanceOpen ? "is-open" : ""}`}
                  onMouseEnter={() => setGovernanceOpen(true)}
                  onMouseLeave={() => setGovernanceOpen(false)}
                >
                  <div className="sr-ir-contact-nav-trigger">
                    <a href={INVESTOR_ROUTES.disclosure}>Governance</a>
                    <button
                      type="button"
                      className="sr-ir-contact-chevron-btn"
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

                  <ul className="sr-ir-contact-submenu">
                    <li>
                      <a href={INVESTOR_ROUTES.sustainability}>Sustainability</a>
                    </li>
                    <li>
                      <a
                        href={INVESTOR_ROUTES.investorContact}
                        className="is-active"
                        aria-current="page"
                      >
                        Contact Us
                      </a>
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
              className="sr-ir-contact-mobile-toggle"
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
      <section className="headerOne sr-ir-contact-hero">
        <div className="sr-ir-contact-container">
          <div className="contentWrapper">
            <h1 className="color-141413">Contact Us</h1>
          </div>
        </div>
      </section>

      {/* Investor Relations & Grievance Redressal */}
      <section className="Section sr-ir-contact-body">
        <div className="sr-ir-contact-container">
          <h2 className="color-141413 fontSize32 mb-xl">Investor Relations</h2>

          <div className="sr-ir-contact-block mb-60">
            <div className="wrapper sr-ir-officer-card">
              <img
                fetchpriority="high"
                decoding="async"
                width={300}
                height={300}
                src="https://sr-website.shiprocket.in/wp-content/uploads/2024/12/Group-1685-1.png"
                alt="Tanmay Kumar"
              />
              <h3 className="fontSize20 color-141413 m0">Tanmay Kumar</h3>
              <small className="colorScorpion m0">Chief Financial Officer</small>
            </div>

            <ul className="logoWrapper">
              {IR_DETAILS.map((detail) => (
                <li key={detail.id} className="wrapper2">
                  <img decoding="async" src={detail.iconSrc} alt={detail.iconAlt} />
                  <div className="sr-ir-detail-copy">
                    <p className="colorBlack m0">{detail.label}</p>
                    {detail.href ? (
                      <a href={detail.href} className="link">
                        <small>{detail.value}</small>
                      </a>
                    ) : (
                      <small>{detail.value}</small>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <h2 className="color-141413 fontSize32 mb-xl">Queries and Grievance Redressal</h2>

          <div className="sr-ir-contact-block">
            <div className="wrapper sr-ir-officer-card">
              <img
                decoding="async"
                width={300}
                height={300}
                src="https://sr-website-01.shiprocket.in/sr-website/Anil-Kumar-KMP-Pby7Ox.png"
                alt="Anil Kumar"
              />
              <h3 className="fontSize20 color-141413 m0">Anil Kumar</h3>
              <small className="colorScorpion m0">
                AVP, Company Secretary and Compliance Officer
              </small>
            </div>

            <ul className="logoWrapper">
              {GRIEVANCE_DETAILS.map((detail) => (
                <li key={detail.id} className="wrapper2">
                  <img decoding="async" src={detail.iconSrc} alt={detail.iconAlt} />
                  <div className="sr-ir-detail-copy">
                    <p className="colorBlack m0">{detail.label}</p>
                    {detail.href ? (
                      <a href={detail.href} className="link">
                        <small>{detail.value}</small>
                      </a>
                    ) : (
                      <small>
                        {detail.strongPrefix && <strong>{detail.strongPrefix}</strong>}
                        {detail.value}
                      </small>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="site-footer footerNew sr-ir-contact-footer" role="contentinfo">
        <div className="sr-ir-contact-container">
          <div className="bottomContainer">
            <div>
              <img
                decoding="async"
                width={141}
                height={32}
                src="https://sr-website.shiprocket.in/wp-content/uploads/2024/11/Shiprocket-Logo-White.svg"
                alt="Shiprocket"
                className="sr-ir-contact-footer-logo"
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
                <div className="sr-ir-contact-addr-row">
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
                <div className="sr-ir-contact-addr-row">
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
                <p className="sr-ir-contact-store-row">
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