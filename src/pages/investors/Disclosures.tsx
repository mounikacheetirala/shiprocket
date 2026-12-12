import React, { useState } from "react";
import "./Disclosures.css";

interface DirectDisclosureRow {
  id: string;
  label: string;
  href: string;
  ariaLabel: string;
  external?: boolean;
}

interface DocLinkRow {
  label: string;
  href: string;
  ariaLabel: string;
  external?: boolean;
}

interface BoardMeetingRow {
  quarter: string;
  document: string;
  date: string;
  href: string;
  ariaLabel: string;
}

const DIRECT_ROWS_PART_1: DirectDisclosureRow[] = [
  {
    id: "reg46-entry-0",
    label: "Details of Business",
    href: "/",
    ariaLabel: "Details of Business",
  },
  {
    id: "reg46-entry-1",
    label: "Memorandum of Association and Articles of Association",
    href: "https://sr-website-01.shiprocket.in/sr-website/MOA&AOA-5MyNem.pdf",
    ariaLabel: "Memorandum of Association and Articles of Association — opens in a new tab",
    external: true,
  },
  {
    id: "reg46-entry-2",
    label: "Terms & Conditions of Appointment of Independent Directors",
    href: "https://sr-website-01.shiprocket.in/sr-website/Terms-and-Conditions-of-Appointment_of_Independent_Director-laRNB3.pdf",
    ariaLabel: "Terms and Conditions of Appointment of Independent Directors — opens in a new tab",
    external: true,
  },
  {
    id: "reg46-entry-3",
    label: "Brief Profile of Board of Directors",
    href: "/investors",
    ariaLabel: "Brief Profile of Board of Directors",
  },
  {
    id: "reg46-entry-4",
    label: "Committees of Board of Directors",
    href: "/investors",
    ariaLabel: "Committees of Board of Directors",
  },
  {
    id: "reg46-entry-5",
    label: "Code of Conduct for Board of Directors and Senior Management",
    href: "https://sr-website-01.shiprocket.in/sr-website/Code-of-Conduct-YqZQbS.pdf",
    ariaLabel: "Code of Conduct for Board of Directors and Senior Management — opens in a new tab",
    external: true,
  },
  {
    id: "reg46-entry-6",
    label: "Whistle Blower Policy",
    href: "https://sr-website-01.shiprocket.in/sr-website/Whistle-Blower-Policy-Bs7eDT.pdf",
    ariaLabel: "Establishment of Vigil Mechanism and Whistle Blower Policy — opens in a new tab",
    external: true,
  },
  {
    id: "reg46-entry-7",
    label: "Criteria of Making Payments to Non-Executive Directors",
    href: "https://sr-website-01.shiprocket.in/sr-website/Nomination-and-remuneration-Policy-sMWD8u.pdf",
    ariaLabel: "Criteria of Making Payments to Non-Executive Directors — opens in a new tab",
    external: true,
  },
  {
    id: "reg46-entry-8",
    label: "Policy on Dealing with Related Party Transactions",
    href: "https://sr-website-01.shiprocket.in/sr-website/Policy-on-Related-Party-Transactions-yZpxpa.pdf",
    ariaLabel: "Policy on Dealing with Related Party Transactions — opens in a new tab",
    external: true,
  },
  {
    id: "reg46-entry-9",
    label: "Policy for Determining Material Subsidiaries",
    href: "https://sr-website-01.shiprocket.in/sr-website/Policy-on-Determining-Material-Subsidiaries-1akbMu.pdf",
    ariaLabel: "Policy for Determining Material Subsidiaries — opens in a new tab",
    external: true,
  },
  {
    id: "reg46-entry-10",
    label: "Familiarization Program for Independent Directors",
    href: "https://sr-website-01.shiprocket.in/sr-website/K.FamiliarizationprogrammeforIndependentDirectors-zNNtZk.pdf",
    ariaLabel: "Familiarization Program for Independent Directors — opens in a new tab",
    external: true,
  },
  {
    id: "reg46-entry-11",
    label: "Email Address for Grievance Redressal and Other Relevant Details",
    href: "/resources/blog",
    ariaLabel: "Email Address for Grievance Redressal and Other Relevant Details",
  },
  {
    id: "reg46-entry-12",
    label:
      "Contact information of the designated officials of the listed entity who are responsible for assisting and handling investor grievances",
    href: "/resources/blog",
    ariaLabel: "Contact information of designated officials for investor grievances",
  },
  {
    id: "reg46-entry-13",
    label: "Financial Results",
    href: "/investors",
    ariaLabel: "Financial Results",
  },
  {
    id: "reg46-entry-14",
    label: "Annual Returns",
    href: "/investors",
    ariaLabel: "Annual Returns",
  },
];

const INVESTOR_MEET_DOCS: DocLinkRow[] = [
  {
    label: "Schedule of Investors Meet - December 15, 2026",
    href: "https://www.shiprocket.in/wp-content/uploads/2026/12/Schedule-of-Investor-Meet-December-15%2C2026-Shiprocket.pdf",
    ariaLabel: "Schedule of Investors Meet, December 15, 2026 — opens in a new tab",
    external: true,
  },
  {
    label:
      "Schedule of Investors/Analysts Meet - Avendus Spark Small Cap Investor Conference 2026 - December 10, 2026",
    href: "https://www.shiprocket.in/wp-content/uploads/2026/12/SE_Investor_Meet_Avendus_Spark_Dec_2026.pdf",
    ariaLabel:
      "Schedule of Investors and Analysts Meet, Avendus Spark Small Cap Investor Conference 2026, December 10, 2026 — opens in a new tab",
    external: true,
  },
  {
    label: "Schedule of Investors/Analysts Conference Call - Thursday, November 05, 2026",
    href: "https://www.shiprocket.in/wp-content/uploads/2026/11/2_Earnings_Call_Q2FY27_Schedule_30Oct2026.pdf",
    ariaLabel: "Schedule of Investors and Analysts Conference Call, November 05, 2026 — opens in a new tab",
    external: true,
  },
  {
    label: "Revised Intimation of Earnings Call for the quarter ended June 30, 2026",
    href: "https://www.shiprocket.in/wp-content/uploads/2026/11/7_Revised_Earnings_Call_Intimation_07Sep2026.pdf",
    ariaLabel: "Revised Intimation of Earnings Call for the quarter ended June 30, 2026 — opens in a new tab",
    external: true,
  },
  {
    label: "Presentations, call recordings and transcripts",
    href: "/investors",
    ariaLabel: "Presentations, call recordings and transcripts",
  },
];

const REG30_DOCS: DocLinkRow[] = [
  {
    label: "Intimation of Grant of ESOP under ESOP Scheme, 2016",
    href: "https://www.shiprocket.in/wp-content/uploads/2026/11/SE_Intimation_Grant-of-ESOP-under-ESOP-Scheme-2016.pdf",
    ariaLabel: "Intimation of Grant of ESOP under ESOP Scheme, 2016 — opens in a new tab",
    external: true,
  },
  {
    label:
      "Outcome of Board Meeting held on November 05, 2026 (including the Unaudited Financial Results for the quarter and half year ended September 30, 2026, the resignation and appointment of the Company Secretary (CS), and the Monitoring Agency Report.)",
    href: "https://www.shiprocket.in/wp-content/uploads/2026/11/Outcome_of_Board_Meeting_05Nov2026.pdf",
    ariaLabel:
      "Outcome of Board Meeting held on November 05, 2026, including Unaudited Financial Results for the quarter and half year ended September 30, 2026 — opens in a new tab",
    external: true,
  },
  {
    label:
      "Certificate under Regulation 74(5) of SEBI (Depositories and Participants) Regulations, 2018 for the quarter ended September 30, 2026",
    href: "https://www.shiprocket.in/wp-content/uploads/2026/11/3_Certificate_Reg_74_5_SEBI_DP_13Oct2026.pdf",
    ariaLabel: "Certificate under Regulation 74(5) for the quarter ended September 30, 2026 — opens in a new tab",
    external: true,
  },
  {
    label: "Intimation about change in Corporate Identification Number (CIN) of the Company",
    href: "https://www.shiprocket.in/wp-content/uploads/2026/11/4_Intimation_Change_in_CIN_12Oct2026.pdf",
    ariaLabel: "Intimation about change in Corporate Identification Number of the Company — opens in a new tab",
    external: true,
  },
  {
    label:
      "Intimation of Voting Results and Scrutinizer Report of the 15th Annual General Meeting held on September 30, 2026",
    href: "https://shiprocket.in/wp-content/uploads/2026/10/Intimation-of-voting-result-and-scrutinizer-report%20_15th%20AGM.pdf",
    ariaLabel: "Intimation of Voting Results and Scrutinizer Report of the 15th AGM — opens in a new tab",
    external: true,
  },
  {
    label: "Proceedings of the 15th Annual General Meeting held on September 30, 2026",
    href: "https://www.shiprocket.in/wp-content/uploads/2026/11/5_Proceedings_15th_AGM_30Sep2026.pdf",
    ariaLabel: "Proceedings of the 15th Annual General Meeting held on September 30, 2026 — opens in a new tab",
    external: true,
  },
  {
    label:
      "Outcome of Board Meeting held on September 07, 2026 (including change in Statutory Auditor and Secretarial Auditor)",
    href: "https://www.shiprocket.in/wp-content/uploads/2026/11/6_Outcome_of_Board_Meeting_07Sep2026_incl_Change_in_Auditors.pdf",
    ariaLabel:
      "Outcome of Board Meeting held on September 07, 2026, including change in Statutory Auditor and Secretarial Auditor — opens in a new tab",
    external: true,
  },
  {
    label: "Appointment of Company Secretary and Compliance Officer",
    href: "https://sr-website-01.shiprocket.in/sr-website/Appointment%20of%20Company%20Secretary%20and%20Compliance%20Officer-BruHHg.pdf",
    ariaLabel: "Appointment of Company Secretary and Compliance Officer — opens in a new tab",
    external: true,
  },
  {
    label: "Details of Authorised Person for Materiality Regulation 30",
    href: "https://sr-website-01.shiprocket.in/sr-website/Details%20of%20Authoriszed%20person%20for%20Materiality_Regn%2030-2sI60u.pdf",
    ariaLabel: "Details of Authorised Person for Materiality under Regulation 30 — opens in a new tab",
    external: true,
  },
  {
    label: "Intimation under Regulation 8",
    href: "https://sr-website-01.shiprocket.in/sr-website/Intimation%20under%20Regulation%208-QS7sMw.pdf",
    ariaLabel: "Intimation under Regulation 8 — opens in a new tab",
    external: true,
  },
  {
    label: "RTA Appointment — Regulation 7",
    href: "https://sr-website-01.shiprocket.in/sr-website/RTA%20Appointment_Regulation%207-lHBDqW.pdf",
    ariaLabel: "RTA Appointment under Regulation 7 — opens in a new tab",
    external: true,
  },
];

const TRADING_WINDOW_DOCS: DocLinkRow[] = [
  {
    label: "Trading Window Closure - June 30, 2026",
    href: "https://sr-website-01.shiprocket.in/sr-website/Intimation%20for%20closure%20of%20trading%20window-PNgxsd.pdf",
    ariaLabel: "Trading Window Closure - June 30, 2026 — opens in a new tab",
    external: true,
  },
  {
    label: "Trading Window Closure - September 30, 2026",
    href: "https://www.shiprocket.in/wp-content/uploads/2026/09/SHIPROCKET2011_29092026122518_SE_Intimation_for_Trading_Window_Closure.pdf",
    ariaLabel: "Trading Window Closure - September 30, 2026 — opens in a new tab",
    external: true,
  },
];

const NEWSPAPER_ADS: DirectDisclosureRow[] = [
  {
    id: "reg46-entry-19",
    label: "Newspaper Advertisement — Unaudited Financial Results Q2 FY 2026-27",
    href: "https://sr-website-01.shiprocket.in/sr-website/Reg-47_Newspaper-Adv-Svyzcf.pdf",
    ariaLabel: "Newspaper advertisement for the unaudited financial results, Q2 FY 2026-27 — opens in a new tab",
    external: true,
  },
  {
    id: "reg46-entry-20",
    label: "Newspaper Advertisement — Unaudited Financial Results Q1 FY 2026-27",
    href: "https://www.shiprocket.in/wp-content/uploads/2026/09/Newspaper-Advertisement-Unauduted-Financial-Result-Q1-26-27.pdf",
    ariaLabel: "Newspaper advertisement for the unaudited financial results, Q1 FY 2026-27 — opens in a new tab",
    external: true,
  },
  {
    id: "reg46-entry-21",
    label: "Shareholder Letter under Regulation 36(1)(b)",
    href: "https://www.shiprocket.in/wp-content/uploads/2026/09/Shareholder-letter-under-Reg36%281%29%28b%29.pdf",
    ariaLabel: "Shareholder letter under Regulation 36(1)(b) — opens in a new tab",
    external: true,
  },
  {
    id: "reg46-entry-22",
    label: "Newspaper Advertisement — Pre-dispatch of AGM Notice",
    href: "https://www.shiprocket.in/wp-content/uploads/2026/09/Newspaper-Advertisement-Predispatch-of-AGM-notice.pdf",
    ariaLabel: "Newspaper advertisement for the pre-dispatch of the AGM notice — opens in a new tab",
    external: true,
  },
  {
    id: "reg46-entry-23",
    label: "Newspaper Advertisement- Postdispatch of AGM notice",
    href: "https://shiprocket.in/wp-content/uploads/2026/09/Newspaper-Advertisement-Postdispatch-of-AGM-notice.pdf",
    ariaLabel: "Newspaper advertisement for the post-dispatch of the AGM notice — opens in a new tab",
    external: true,
  },
];

const BOARD_MEETING_ROWS: BoardMeetingRow[] = [
  {
    quarter: "Quarter 2",
    document:
      "Intimation of Board Meeting - Unaudited Financial Results for the quarter and half year ended September 30, 2026",
    date: "5 November 2026",
    href: "https://www.shiprocket.in/wp-content/uploads/2026/11/1_Board_Meeting_Intimation_05Nov2026_29Oct2026.pdf",
    ariaLabel: "Intimation of Board Meeting on 5 November 2026 — opens in a new tab",
  },
  {
    quarter: "Quarter 1",
    document: "Intimation of Board Meeting",
    date: "7 September 2026",
    href: "https://sr-website-01.shiprocket.in/sr-website/BoardMeetingIntimate-POqBlp.pdf",
    ariaLabel: "Intimation of Board Meeting dated 7 September 2026 — opens in a new tab",
  },
];

const FOOTER_COMPANY_LINKS: { label: string; href: string; current?: boolean }[] = [
  { label: "Announcements", href: "/pages/investors/announcements" },
  { label: "Governance", href: "/investors" },
  { label: "Sustainability", href: "/sustainability/" },
  { label: "IPO Disclosures", href: "/investors" },
  { label: "Resources", href: "/resources/blog", current: true },
];

const ARROW_SRC = "https://sr-website.shiprocket.in/wp-content/uploads/2024/11/purpelArrow.svg";

export default function DisclosuresReg46Page(): React.JSX.Element {
  const [governanceOpen, setGovernanceOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openPanels, setOpenPanels] = useState<Record<string, boolean>>({});
  const [devYear, setDevYear] = useState<string>("2026-27");
  const [bmYear, setBmYear] = useState<string>("2026-27");

  const togglePanel = (key: string) => {
    setOpenPanels((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="sr-reg46-page submenuEnable">
      {/* Investor Relations Sub-Header */}
      <header className="site-header subMenu sr-reg46-header">
        <div className="sr-reg46-container">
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
              <ul className="sr-reg46-nav-list">
                <li>
                  <a href="/pages/investors/announcements">Announcements</a>
                </li>

                <li
                  className={`has-child ${governanceOpen ? "is-open" : ""}`}
                  onMouseEnter={() => setGovernanceOpen(true)}
                  onMouseLeave={() => setGovernanceOpen(false)}
                >
                  <div className="sr-reg46-nav-trigger">
                    <a href="/investors">Governance</a>
                    <button
                      type="button"
                      className="sr-reg46-chevron-btn"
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

                  <ul className="sr-reg46-submenu">
                    <li>
                      <a href="/pages/investors/sustainability/">Sustainability</a>
                    </li>
                    <li>
                      <a href="/resources/blog">Resources</a>
                    </li>
                  </ul>
                </li>

                <li>
                  <a
                    href="/pages/investors/disclosure"
                    className="is-active"
                    aria-current="page"
                  >
                    Disclosures under Regulation 46
                  </a>
                </li>
                <li>
                  <a href="/pages/investors/result">Results</a>
                </li>
                <li>
                  <a href="/pages/investors/IPODisclosure">IPO Disclosures</a>
                </li>
              </ul>
            </nav>

            <button
              type="button"
              className="sr-reg46-mobile-toggle"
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

      <div className="reg46Page">
        {/* Hero */}
        <section className="headerOne sr-reg46-hero">
          <div className="sr-reg46-container">
            <div className="contentWrapper">
              <h1 className="color-141413">Disclosures under Regulation 46</h1>
            </div>
          </div>
        </section>

        {/* Main Disclosures List */}
        <section className="Section pt-20 reg46">
          <div className="sr-reg46-container">
            <h2 className="reg46__srOnly">Disclosures under Regulation 46</h2>

            <div className="reg46__list">
              {DIRECT_ROWS_PART_1.map((row) => (
                <div className="fYear justifyContentSpaceBetween reg46__row" id={row.id} key={row.id}>
                  <div className="flex flexFlowCol">
                    <p className="color-141413 m0">{row.label}</p>
                  </div>
                  <a
                    className="link"
                    href={row.href}
                    target={row.external ? "_blank" : undefined}
                    rel={row.external ? "noopener noreferrer" : undefined}
                    aria-label={row.ariaLabel}
                  >
                    Click here
                    <img decoding="async" src={ARROW_SRC} alt="" />
                  </a>
                </div>
              ))}

              {/* Shareholding Pattern Accordion */}
              <div className="reg46__acc">
                <h3 className="reg46__accHeading">
                  <button
                    type="button"
                    className="reg46__accTrigger"
                    id="reg46-shareholding-btn"
                    aria-expanded={Boolean(openPanels.shareholding)}
                    aria-controls="reg46-shareholding"
                    onClick={() => togglePanel("shareholding")}
                  >
                    <span className="reg46__accTitle color-141413">Shareholding Pattern</span>
                    <span className="link reg46__accCta">
                      <span className="reg46Badge" aria-hidden="true">
                        1 document
                      </span>
                      Click here
                      <img decoding="async" src={ARROW_SRC} alt="" />
                    </span>
                  </button>
                </h3>
                <div
                  className="reg46__accPanel"
                  id="reg46-shareholding"
                  role="region"
                  aria-labelledby="reg46-shareholding-btn"
                  hidden={!openPanels.shareholding}
                >
                  <div className="reg46__accInner">
                    <div className="reg46Scroll" role="region" tabIndex={0} aria-label="Shareholding pattern by quarter">
                      <table className="reg46__table">
                        <caption className="reg46__srOnly">
                          Shareholding pattern, financial year and quarter wise
                        </caption>
                        <thead>
                          <tr>
                            <th scope="col">Financial Year</th>
                            <th scope="col">Q1 Apr–Jun</th>
                            <th scope="col">Q2 Jul–Sep</th>
                            <th scope="col">Q3 Oct–Dec</th>
                            <th scope="col">Q4 Jan–Mar</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <th scope="row">FY 2026-27</th>
                            <td>
                              <span className="reg46__pending">Not yet published</span>
                            </td>
                            <td>
                              <a
                                className="link"
                                href="https://www.shiprocket.in/wp-content/uploads/2026/11/Shiprocket_Shareholding_Pattern-30092026.pdf"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Shareholding Pattern as on September 30, 2026 — opens in a new tab"
                              >
                                Click here
                                <img decoding="async" src={ARROW_SRC} alt="" />
                              </a>
                            </td>
                            <td>
                              <span className="reg46__pending">Not yet published</span>
                            </td>
                            <td>
                              <span className="reg46__pending">Not yet published</span>
                            </td>
                          </tr>
                          <tr>
                            <th scope="row">FY 2025-26</th>
                            <td>
                              <span className="reg46__na">NA</span>
                            </td>
                            <td>
                              <span className="reg46__na">NA</span>
                            </td>
                            <td>
                              <span className="reg46__na">NA</span>
                            </td>
                            <td>
                              <span className="reg46__na">NA</span>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                    <p className="reg46__hint colorScorpion">
                      Each quarter is filed as its own document. Replace a cell with a “Click here”
                      link when the filing for that quarter is uploaded.
                    </p>
                  </div>
                </div>
              </div>

              {/* Investor Meet / Presentation Accordion */}
              <div className="reg46__acc">
                <h3 className="reg46__accHeading">
                  <button
                    type="button"
                    className="reg46__accTrigger"
                    id="reg46-investormeet-btn"
                    aria-expanded={Boolean(openPanels.investormeet)}
                    aria-controls="reg46-investormeet"
                    onClick={() => togglePanel("investormeet")}
                  >
                    <span className="reg46__accTitle color-141413">
                      Investor Meet / Presentation
                    </span>
                    <span className="link reg46__accCta">
                      <span className="reg46Badge" aria-hidden="true">
                        5 documents
                      </span>
                      Click here
                      <img decoding="async" src={ARROW_SRC} alt="" />
                    </span>
                  </button>
                </h3>
                <div
                  className="reg46__accPanel"
                  id="reg46-investormeet"
                  role="region"
                  aria-labelledby="reg46-investormeet-btn"
                  hidden={!openPanels.investormeet}
                >
                  <div className="reg46__accInner">
                    <ul className="reg46__docList">
                      {INVESTOR_MEET_DOCS.map((doc) => (
                        <li key={doc.label}>
                          <span className="colorScorpion">{doc.label}</span>
                          <a
                            className="link"
                            href={doc.href}
                            target={doc.external ? "_blank" : undefined}
                            rel={doc.external ? "noopener noreferrer" : undefined}
                            aria-label={doc.ariaLabel}
                          >
                            Click here
                            <img decoding="async" src={ARROW_SRC} alt="" />
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* New Name and Old Name */}
              <div className="fYear justifyContentSpaceBetween reg46__row" id="reg46-entry-17">
                <div className="flex flexFlowCol">
                  <p className="color-141413 m0">New Name and the Old Name of the Listed Entity</p>
                </div>
                <a
                  className="link"
                  href="/resources/blog"
                  aria-label="New Name and the Old Name of the Listed Entity"
                >
                  Click here
                  <img decoding="async" src={ARROW_SRC} alt="" />
                </a>
              </div>

              {/* Newspaper Advertisement Accordion */}
              <div className="reg46__acc">
                <h3 className="reg46__accHeading">
                  <button
                    type="button"
                    className="reg46__accTrigger"
                    id="reg46-newspaper-btn"
                    aria-expanded={Boolean(openPanels.newspaper)}
                    aria-controls="reg46-newspaper"
                    onClick={() => togglePanel("newspaper")}
                  >
                    <span className="reg46__accTitle color-141413">Newspaper Advertisement</span>
                    <span className="link reg46__accCta">
                      <span className="reg46Badge" aria-hidden="true">
                        5 documents
                      </span>
                      Click here
                      <img decoding="async" src={ARROW_SRC} alt="" />
                    </span>
                  </button>
                </h3>
                <div
                  className="reg46__accPanel"
                  id="reg46-newspaper"
                  role="region"
                  aria-labelledby="reg46-newspaper-btn"
                  hidden={!openPanels.newspaper}
                >
                  <div className="reg46__accInner">
                    {NEWSPAPER_ADS.map((ad) => (
                      <div className="fYear justifyContentSpaceBetween reg46__row" id={ad.id} key={ad.id}>
                        <div className="flex flexFlowCol">
                          <p className="color-141413 m0">{ad.label}</p>
                        </div>
                        <a
                          className="link"
                          href={ad.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={ad.ariaLabel}
                        >
                          Click here
                          <img decoding="async" src={ARROW_SRC} alt="" />
                        </a>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Subsidiaries Financials */}
              <div className="fYear justifyContentSpaceBetween reg46__row" id="reg46-entry-24">
                <div className="flex flexFlowCol">
                  <p className="color-141413 m0">Subsidiaries Financials</p>
                </div>
                <a className="link" href="/investors" aria-label="Subsidiaries Financials">
                  Click here
                  <img decoding="async" src={ARROW_SRC} alt="" />
                </a>
              </div>

              {/* Secretarial Compliance Reports Accordion */}
              <div className="reg46__acc">
                <h3 className="reg46__accHeading">
                  <button
                    type="button"
                    className="reg46__accTrigger"
                    id="reg46-secretarial-btn"
                    aria-expanded={Boolean(openPanels.secretarial)}
                    aria-controls="reg46-secretarial"
                    onClick={() => togglePanel("secretarial")}
                  >
                    <span className="reg46__accTitle color-141413">
                      Secretarial Compliance Reports
                    </span>
                    <span className="link reg46__accCta">
                      Click here
                      <img decoding="async" src={ARROW_SRC} alt="" />
                    </span>
                  </button>
                </h3>
                <div
                  className="reg46__accPanel"
                  id="reg46-secretarial"
                  role="region"
                  aria-labelledby="reg46-secretarial-btn"
                  hidden={!openPanels.secretarial}
                >
                  <div className="reg46__accInner">
                    <p className="reg46__empty">
                      No secretarial compliance reports have been published yet.
                    </p>
                    <p className="reg46__hint colorScorpion">
                      Each financial year gets its own report and its own link. If a report is
                      reissued, title it as “Revised” and keep the earlier version listed.
                    </p>
                  </div>
                </div>
              </div>

              {/* Materiality Policy */}
              <div className="fYear justifyContentSpaceBetween reg46__row" id="reg46-entry-26">
                <div className="flex flexFlowCol">
                  <p className="color-141413 m0">
                    Policy for determination of Materiality of Events
                  </p>
                </div>
                <a
                  className="link"
                  href="https://sr-website-01.shiprocket.in/sr-website/Policy-On-Determination-of-materiality-of-Events-And-Information-For-Disclosures-B9xdP0.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Materiality Policy as per Regulation 30 — opens in a new tab"
                >
                  Click here
                  <img decoding="async" src={ARROW_SRC} alt="" />
                </a>
              </div>

              {/* KMP Authorised for Materiality Accordion */}
              <div className="reg46__acc">
                <h3 className="reg46__accHeading">
                  <button
                    type="button"
                    className="reg46__accTrigger"
                    id="reg46-officials-btn"
                    aria-expanded={Boolean(openPanels.officials)}
                    aria-controls="reg46-officials"
                    onClick={() => togglePanel("officials")}
                  >
                    <span className="reg46__accTitle color-141413">
                      Contact details of key managerial personnel who are authorized for the purpose
                      of determining materiality of an event or information
                    </span>
                    <span className="link reg46__accCta">
                      <span className="reg46Badge" aria-hidden="true">
                        1 document
                      </span>
                      Click here
                      <img decoding="async" src={ARROW_SRC} alt="" />
                    </span>
                  </button>
                </h3>
                <div
                  className="reg46__accPanel"
                  id="reg46-officials"
                  role="region"
                  aria-labelledby="reg46-officials-btn"
                  hidden={!openPanels.officials}
                >
                  <div className="reg46__accInner">
                    <div
                      className="reg46Scroll"
                      role="region"
                      tabIndex={0}
                      aria-label="Key Managerial Personnel authorised for determination of materiality"
                    >
                      <table className="reg46__table">
                        <caption className="reg46__srOnly">
                          Key Managerial Personnel authorised for determination of materiality
                        </caption>
                        <thead>
                          <tr>
                            <th scope="col">Name</th>
                            <th scope="col">Designation</th>
                            <th scope="col">Email</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>
                              1. Saahil Goel
                              <br />
                              2. Tanmay Kumar
                              <br />
                              3. Anil Kumar
                            </td>
                            <td>
                              1. Managing Director &amp; CEO
                              <br />
                              2. Chief Financial Officer
                              <br />
                              3. AVP, Company Secretary and Compliance Officer
                            </td>
                            <td>
                              <a
                                className="reg46__mail"
                                href="mailto:companysecretary@shiprocket.com"
                              >
                                companysecretary@shiprocket.com
                              </a>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              </div>

              {/* Regulation 30 Disclosures Accordion */}
              <div className="reg46__acc">
                <h3 className="reg46__accHeading">
                  <button
                    type="button"
                    className="reg46__accTrigger"
                    id="reg46-reg30-btn"
                    aria-expanded={Boolean(openPanels.reg30)}
                    aria-controls="reg46-reg30"
                    onClick={() => togglePanel("reg30")}
                  >
                    <span className="reg46__accTitle color-141413">
                      Disclosure of material events under Regulation 30
                    </span>
                    <span className="link reg46__accCta">
                      <span className="reg46Badge" aria-hidden="true">
                        13 documents
                      </span>
                      Click here
                      <img decoding="async" src={ARROW_SRC} alt="" />
                    </span>
                  </button>
                </h3>
                <div
                  className="reg46__accPanel"
                  id="reg46-reg30"
                  role="region"
                  aria-labelledby="reg46-reg30-btn"
                  hidden={!openPanels.reg30}
                >
                  <div className="reg46__accInner">
                    <ul className="reg46__docList">
                      {REG30_DOCS.map((doc) => (
                        <li key={doc.label}>
                          <span className="colorScorpion">{doc.label}</span>
                          <a
                            className="link"
                            href={doc.href}
                            target={doc.external ? "_blank" : undefined}
                            rel={doc.external ? "noopener noreferrer" : undefined}
                            aria-label={doc.ariaLabel}
                          >
                            Click here
                            <img decoding="async" src={ARROW_SRC} alt="" />
                          </a>
                        </li>
                      ))}

                      <li className="reg46__docGroup">
                        <span className="colorScorpion">
                          Intimation for Closure of Trading Window
                        </span>
                        <ul className="reg46__subList">
                          {TRADING_WINDOW_DOCS.map((tw) => (
                            <li key={tw.label}>
                              <span className="colorScorpion">{tw.label}</span>
                              <a
                                className="link"
                                href={tw.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={tw.ariaLabel}
                              >
                                Click here
                                <img decoding="async" src={ARROW_SRC} alt="" />
                              </a>
                            </li>
                          ))}
                        </ul>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Statements of Deviation(s) or Variation(s) Accordion */}
              <div className="reg46__acc">
                <h3 className="reg46__accHeading">
                  <button
                    type="button"
                    className="reg46__accTrigger"
                    id="reg46-deviation-btn"
                    aria-expanded={Boolean(openPanels.deviation)}
                    aria-controls="reg46-deviation"
                    onClick={() => togglePanel("deviation")}
                  >
                    <span className="reg46__accTitle color-141413">
                      Statements of Deviation(s) or Variation(s)
                    </span>
                    <span className="link reg46__accCta">
                      Click here
                      <img decoding="async" src={ARROW_SRC} alt="" />
                    </span>
                  </button>
                </h3>
                <div
                  className="reg46__accPanel"
                  id="reg46-deviation"
                  role="region"
                  aria-labelledby="reg46-deviation-btn"
                  hidden={!openPanels.deviation}
                >
                  <div className="reg46__accInner">
                    <div className="reg46__filter">
                      <label className="reg46__filterLabel" htmlFor="reg46-dev-year">
                        Select Financial Year
                      </label>
                      <select
                        className="reg46__select"
                        id="reg46-dev-year"
                        value={devYear}
                        onChange={(e) => setDevYear(e.target.value)}
                      >
                        <option value="2026-27">FY 2026-27</option>
                        <option value="2025-26">FY 2025-26</option>
                      </select>
                    </div>

                    <p className="reg46__empty">
                      No statements have been published for FY {devYear} yet.
                    </p>
                  </div>
                </div>
              </div>

              {/* Dividend Distribution Policy */}
              <div className="fYear justifyContentSpaceBetween reg46__row" id="reg46-entry-30">
                <div className="flex flexFlowCol">
                  <p className="color-141413 m0">Dividend Distribution Policy</p>
                </div>
                <a
                  className="link"
                  href="https://sr-website-01.shiprocket.in/sr-website/Dividend-Distribution-Policy-4eAc3A.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Dividend Distribution Policy — opens in a new tab"
                >
                  Click here
                  <img decoding="async" src={ARROW_SRC} alt="" />
                </a>
              </div>

              {/* Intimation of Board Meeting Accordion */}
              <div className="reg46__acc">
                <h3 className="reg46__accHeading">
                  <button
                    type="button"
                    className="reg46__accTrigger"
                    id="reg46-boardmeeting-btn"
                    aria-expanded={Boolean(openPanels.boardmeeting)}
                    aria-controls="reg46-boardmeeting"
                    onClick={() => togglePanel("boardmeeting")}
                  >
                    <span className="reg46__accTitle color-141413">
                      Intimation of Board Meeting
                    </span>
                    <span className="link reg46__accCta">
                      <span className="reg46Badge" aria-hidden="true">
                        2 documents
                      </span>
                      Click here
                      <img decoding="async" src={ARROW_SRC} alt="" />
                    </span>
                  </button>
                </h3>
                <div
                  className="reg46__accPanel"
                  id="reg46-boardmeeting"
                  role="region"
                  aria-labelledby="reg46-boardmeeting-btn"
                  hidden={!openPanels.boardmeeting}
                >
                  <div className="reg46__accInner">
                    <div className="reg46__filter">
                      <label className="reg46__filterLabel" htmlFor="reg46-bm-year">
                        Select Financial Year
                      </label>
                      <select
                        className="reg46__select"
                        id="reg46-bm-year"
                        value={bmYear}
                        onChange={(e) => setBmYear(e.target.value)}
                      >
                        <option value="2026-27">FY 2026-27</option>
                      </select>
                    </div>

                    <div
                      className="reg46Scroll"
                      role="region"
                      tabIndex={0}
                      aria-label={`Intimation of board meetings for FY ${bmYear}, quarter wise`}
                    >
                      <table className="reg46__table">
                        <caption className="reg46__srOnly">
                          Intimation of board meetings for FY {bmYear}, quarter wise
                        </caption>
                        <thead>
                          <tr>
                            <th scope="col">Quarter</th>
                            <th scope="col">Document</th>
                            <th scope="col">Date</th>
                            <th scope="col">Action</th>
                          </tr>
                        </thead>
                        <tbody>
                          {BOARD_MEETING_ROWS.map((item) => (
                            <tr key={item.quarter}>
                              <th scope="row" className="reg46__fyCell">
                                {item.quarter}
                              </th>
                              <td>{item.document}</td>
                              <td>{item.date}</td>
                              <td>
                                <a
                                  className="link"
                                  href={item.href}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  aria-label={item.ariaLabel}
                                >
                                  Read more
                                </a>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              </div>

              {/* Stock Option Plan Accordion */}
              <div className="reg46__acc">
                <h3 className="reg46__accHeading">
                  <button
                    type="button"
                    className="reg46__accTrigger"
                    id="reg46-esop-btn"
                    aria-expanded={Boolean(openPanels.esop)}
                    aria-controls="reg46-esop"
                    onClick={() => togglePanel("esop")}
                  >
                    <span className="reg46__accTitle color-141413">Stock Option Plan</span>
                    <span className="link reg46__accCta">
                      Click here
                      <img decoding="async" src={ARROW_SRC} alt="" />
                    </span>
                  </button>
                </h3>
                <div
                  className="reg46__accPanel"
                  id="reg46-esop"
                  role="region"
                  aria-labelledby="reg46-esop-btn"
                  hidden={!openPanels.esop}
                >
                  <div className="reg46__accInner">
                    <p className="reg46__empty">
                      No employee stock option plans have been published yet.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Footer */}
      <footer className="site-footer footerNew sr-reg46-footer" role="contentinfo">
        <div className="sr-reg46-container">
          <div className="bottomContainer">
            <div>
              <img
                decoding="async"
                width={141}
                height={32}
                src="https://sr-website.shiprocket.in/wp-content/uploads/2024/11/Shiprocket-Logo-White.svg"
                alt="Shiprocket"
                className="sr-reg46-footer-logo"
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
                <div className="sr-reg46-addr-row">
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
                <div className="sr-reg46-addr-row">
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
                <p className="sr-reg46-store-row">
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
