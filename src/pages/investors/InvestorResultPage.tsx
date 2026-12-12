import React, { useState } from "react";
import "./InvestorResultPage.css";

interface AnnualReportRow {
  fy: string;
  annualReportHref: string;
  annualReportAria: string;
  agmNoticeHref: string;
  agmNoticeAria: string;
  brsrHref: string;
  brsrAria: string;
}

interface QuarterlyResultRow {
  quarter: string;
  inviteHref: string;
  inviteAria: string;
  financialsHref: string;
  financialsAria: string;
  pressReleaseHref: string;
  pressReleaseAria: string;
  advertisementHref: string;
  advertisementAria: string;
  presentationHref: string;
  presentationAria: string;
  recordingHref: string;
  recordingAria: string;
  transcriptHref: string;
  transcriptAria: string;
}

interface SingleDocItem {
  label: string;
  href: string;
  ariaLabel: string;
}

interface FinancialStatementRow {
  fy: string;
  consolidatedHref: string;
  consolidatedAria: string;
  standaloneHref: string;
  standaloneAria: string;
}

const INVESTOR_ROUTES = {
  announcements: "/pages/investors/announcements",
  disclosure: "/pages/investors/disclosure",
  investorContact: "/pages/investors/investor-contact",
  result: "/pages/investors/result",
  ipoDisclosure: "/pages/investors/IPODisclosure",
  sustainability: "/pages/investors/sustainability",
} as const;

const ANNUAL_REPORTS: AnnualReportRow[] = [
  {
    fy: "FY 2025-26",
    annualReportHref:
      "https://www.shiprocket.in/wp-content/uploads/2026/09/Annual-Report-FY-2025-26.pdf",
    annualReportAria: "Download Annual Report, FY 2025-26",
    agmNoticeHref:
      "https://www.shiprocket.in/wp-content/uploads/2026/09/Notice-of-AGM-30.09.2026.pdf",
    agmNoticeAria: "Download Notice of AGM, FY 2025-26",
    brsrHref:
      "https://www.shiprocket.in/wp-content/uploads/2026/09/Shiprocket-BRSR-FY26.pdf",
    brsrAria: "Download Business Responsibility and Sustainability Report, FY 2025-26",
  },
];

const QUARTERLY_RESULTS: QuarterlyResultRow[] = [
  {
    quarter: "Q2 FY 2026-27",
    inviteHref:
      "https://www.shiprocket.in/wp-content/uploads/2026/11/2_Earnings_Call_Q2FY27_Schedule_30Oct2026.pdf",
    inviteAria: "Download Investor Call Invite, Q2 FY 2026-27",
    financialsHref:
      "https://www.shiprocket.in/wp-content/uploads/2026/11/Outcome_of_Board_Meeting_05Nov2026.pdf",
    financialsAria: "Download Financial Results, Q2 FY 2026-27",
    pressReleaseHref:
      "https://www.shiprocket.in/wp-content/uploads/2026/11/Shiprocket_Q2FY27_Press_Release_Revised.pdf",
    pressReleaseAria: "Download Press Release, Q2 FY 2026-27",
    advertisementHref:
      "https://sr-website-01.shiprocket.in/sr-website/Reg-47_Newspaper-Adv-Svyzcf.pdf",
    advertisementAria: "Download Result Advertisement, Q2 FY 2026-27",
    presentationHref:
      "https://www.shiprocket.in/wp-content/uploads/2026/11/Investor_Presentation_Q2FY27.pdf",
    presentationAria: "Download IR Presentation, Q2 FY 2026-27",
    recordingHref:
      "https://www.shiprocket.in/wp-content/uploads/2026/11/10048312.mp3",
    recordingAria: "Play Investor Call Recording, Q2 FY 2026-27",
    transcriptHref:
      "https://www.shiprocket.in/wp-content/uploads/2026/11/Intimation-of-Investor-Meet-Transcript-FY%2027_Q2.pdf",
    transcriptAria: "Download Investor Call Transcript, Q2 FY 2026-27",
  },
  {
    quarter: "Q1 FY 2026-27",
    inviteHref:
      "https://www.shiprocket.in/wp-content/uploads/2026/09/IntemiationforEarningcall.pdf",
    inviteAria: "Download Investor Call Invite, Q1 FY 2026-27",
    financialsHref:
      "https://www.shiprocket.in/wp-content/uploads/2026/09/Unaudited-Financial-Results-for-the-quarter-ended-June-30-2026.pdf",
    financialsAria: "Download Financial Results, Q1 FY 2026-27",
    pressReleaseHref:
      "https://www.shiprocket.in/wp-content/uploads/2026/09/SR-Press-Release.pdf",
    pressReleaseAria: "Download Press Release, Q1 FY 2026-27",
    advertisementHref:
      "https://www.shiprocket.in/wp-content/uploads/2026/09/Newspaper-Advertisement-Unauduted-Financial-Result-Q1-26-27.pdf",
    advertisementAria: "Download Result Advertisement, Q1 FY 2026-27",
    presentationHref:
      "https://www.shiprocket.in/wp-content/uploads/2026/09/Shiprocket-Earnings-Presentation-FY-2026-27.pdf",
    presentationAria: "Download IR Presentation, Q1 FY 2026-27",
    recordingHref:
      "https://www.shiprocket.in/wp-content/uploads/2026/09/investor-call-recording.mp3",
    recordingAria: "Play Investor Call Recording, Q1 FY 2026-27",
    transcriptHref:
      "https://www.shiprocket.in/wp-content/uploads/2026/09/SE-Investor-Meet-Transcript.pdf",
    transcriptAria: "Download Investor Call Transcript, Q1 FY 2026-27",
  },
];

const ANNUAL_RETURNS: SingleDocItem[] = [
  {
    label: "FY 2025-26",
    href: "https://www.shiprocket.in/wp-content/uploads/2026/09/MGT-7_Shiprocket_AC5494135.pdf",
    ariaLabel: "Download FY 2025-26",
  },
  {
    label: "FY 2024-25",
    href: "https://sr-website-01.shiprocket.in/sr-website/FormMGT-7_24-25-p55wIr.pdf",
    ariaLabel: "Download FY 2024-25",
  },
  {
    label: "FY 2023-24",
    href: "https://sr-website-01.shiprocket.in/sr-website/AnnualReturn2023-2024-ydPjaH.pdf",
    ariaLabel: "Download FY 2023-24",
  },
  {
    label: "FY 2022-23",
    href: "https://sr-website-01.shiprocket.in/sr-website/AnnualReturn2022-2023-5SykbJ.pdf",
    ariaLabel: "Download FY 2022-23",
  },
];

const FINANCIAL_STATEMENTS: FinancialStatementRow[] = [
  {
    fy: "FY 2025-26",
    consolidatedHref:
      "https://sr-website-01.shiprocket.in/sr-website/ShiprocketConsolidatedsignedfinancials%20FY26-2flRZ7.pdf",
    consolidatedAria: "Download Consolidated, FY 2025-26",
    standaloneHref:
      "https://sr-website-01.shiprocket.in/sr-website/ShiprocketStandaonesignedfinancials%20FY26-H9GB6L.pdf",
    standaloneAria: "Download Standalone, FY 2025-26",
  },
  {
    fy: "FY 2024-25",
    consolidatedHref:
      "https://sr-website-01.shiprocket.in/sr-website/ShiprocketConsolidatedfinancialsFY24-25-YRXLjA.pdf",
    consolidatedAria: "Download Consolidated, FY 2024-25",
    standaloneHref:
      "https://sr-website-01.shiprocket.in/sr-website/1.%20Shiprocket%20Standalone%20financials%20FY%2024-25-ulD9o9.pdf",
    standaloneAria: "Download Standalone, FY 2024-25",
  },
  {
    fy: "FY 2023-24",
    consolidatedHref:
      "https://sr-website-01.shiprocket.in/sr-website/ShiprocketConsolidatedfinancialsFY23-24-DhOtL4.pdf",
    consolidatedAria: "Download Consolidated, FY 2023-24",
    standaloneHref:
      "https://sr-website-01.shiprocket.in/sr-website/ShiprocketStandalonefinancialsFY23-24-Hi5pew.pdf",
    standaloneAria: "Download Standalone, FY 2023-24",
  },
  {
    fy: "FY 2022-23",
    consolidatedHref:
      "https://sr-website-01.shiprocket.in/sr-website/ShiprocketConsolidatedfinancials%20FY22-23-IPBQkX.pdf",
    consolidatedAria: "Download Consolidated, FY 2022-23",
    standaloneHref:
      "https://sr-website-01.shiprocket.in/sr-website/ShiprocketStandalonefinancialsFY22-23-ip1zuu.pdf",
    standaloneAria: "Download Standalone, FY 2022-23",
  },
];

const SUBSIDIARIES_FINANCIALS: SingleDocItem[] = [
  {
    label: "FY 2025-26",
    href: "https://www.shiprocket.in/wp-content/uploads/2026/09/SubsidiariesFinancials.zip",
    ariaLabel: "Download FY 2025-26",
  },
];

const FOOTER_COMPANY_LINKS: { label: string; href: string; current?: boolean }[] = [
  { label: "Announcements", href: INVESTOR_ROUTES.announcements },
  { label: "Governance", href: INVESTOR_ROUTES.disclosure },
  { label: "Sustainability", href: INVESTOR_ROUTES.sustainability },
  { label: "IPO Disclosures", href: INVESTOR_ROUTES.ipoDisclosure },
  { label: "Contact Us", href: INVESTOR_ROUTES.investorContact },
  { label: "Results", href: INVESTOR_ROUTES.result, current: true },
];

export default function InvestorResultsPage(): React.JSX.Element {
  const [governanceOpen, setGovernanceOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({
    "annual-reports": true,
    "quarterly-results": true,
    "annual-returns": true,
    "agm-transcript": true,
    "financial-statements": true,
    "subsidiaries-financials": true,
  });

  const toggleSection = (id: string) => {
    setOpenSections((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="sr-results-page submenuEnable sr-results">
      {/* Investor Relations Sub-Header */}
      <header className="site-header subMenu sr-results-header">
        <div className="sr-results-container">
          <div className="menuWrapper">
            <div className="logo">
              <a href={INVESTOR_ROUTES.result} aria-label="Shiprocket Investor Relations">
                <img
                  width={290}
                  height={32}
                  src="https://sr-website.shiprocket.in/wp-content/uploads/2025/01/investor-relations-logo.svg"
                  alt="investor relations"
                  decoding="async"
                />
              </a>
            </div>

            <nav
              className={`mainMenu ${mobileMenuOpen ? "is-mobile-open" : ""}`}
              aria-label="Investor Relations Navigation"
            >
              <ul className="sr-results-nav-list">
                <li>
                  <a href={INVESTOR_ROUTES.announcements}>Announcements</a>
                </li>

                <li
                  className={`has-child ${governanceOpen ? "is-open" : ""}`}
                  onMouseEnter={() => setGovernanceOpen(true)}
                  onMouseLeave={() => setGovernanceOpen(false)}
                >
                  <div className="sr-results-nav-trigger">
                    <a href={INVESTOR_ROUTES.disclosure}>Governance</a>
                    <button
                      type="button"
                      className="sr-results-chevron-btn"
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

                  <ul className="sr-results-submenu">
                    <li>
                      <a href={INVESTOR_ROUTES.sustainability}>Sustainability</a>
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
                  <a
                    href={INVESTOR_ROUTES.result}
                    className="is-active"
                    aria-current="page"
                  >
                    Results
                  </a>
                </li>
                <li>
                  <a href={INVESTOR_ROUTES.ipoDisclosure}>IPO Disclosures</a>
                </li>
              </ul>
            </nav>

            <button
              type="button"
              className="sr-results-mobile-toggle"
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

      <div className="srResults">
        {/* Hero */}
        <section className="headerOne sr-results-hero">
          <div className="sr-results-container">
            <div className="contentWrapper">
              <h1 className="color-141413">Results</h1>
            </div>
          </div>
        </section>

        {/* Results Accordions */}
        <div className="Section pt-20 srResults__body">
          <div className="sr-results-container">
            {/* 1. Annual Reports */}
            <section className="srResults__section" id="annual-reports">
              <h2 className="srResults__title">
                <button
                  type="button"
                  className="srResults__toggle"
                  aria-expanded={Boolean(openSections["annual-reports"])}
                  aria-controls="annual-reports-panel"
                  onClick={() => toggleSection("annual-reports")}
                >
                  <span>Annual Reports</span>
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    aria-hidden="true"
                  >
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <line className="srResults__plusV" x1="12" y1="5" x2="12" y2="19" />
                  </svg>
                </button>
              </h2>

              <div
                className="srResults__panel"
                id="annual-reports-panel"
                hidden={!openSections["annual-reports"]}
              >
                <div className="srResults__scroll" role="region" tabIndex={0} aria-label="Annual Reports">
                  <table className="srResults__table">
                    <thead>
                      <tr>
                        <th scope="col">Financial Year</th>
                        <th scope="col" className="srResults__doc">
                          Annual Report
                        </th>
                        <th scope="col" className="srResults__doc">
                          Notice of AGM
                        </th>
                        <th scope="col" className="srResults__doc">
                          Business Responsibility and Sustainability Report
                        </th>
                        <th scope="col" className="srResults__rest" />
                      </tr>
                    </thead>
                    <tbody>
                      {ANNUAL_REPORTS.map((row) => (
                        <tr key={row.fy}>
                          <th scope="row" className="srResults__rowLabel">
                            {row.fy}
                          </th>
                          <td className="srResults__doc">
                            <a
                              className="srResults__btn"
                              href={row.annualReportHref}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={row.annualReportAria}
                            >
                              Download
                            </a>
                          </td>
                          <td className="srResults__doc">
                            <a
                              className="srResults__btn"
                              href={row.agmNoticeHref}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={row.agmNoticeAria}
                            >
                              Download
                            </a>
                          </td>
                          <td className="srResults__doc">
                            <a
                              className="srResults__btn"
                              href={row.brsrHref}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={row.brsrAria}
                            >
                              Download
                            </a>
                          </td>
                          <td className="srResults__rest" />
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </section>

            {/* 2. Quarterly Results */}
            <section className="srResults__section" id="quarterly-results">
              <h2 className="srResults__title">
                <button
                  type="button"
                  className="srResults__toggle"
                  aria-expanded={Boolean(openSections["quarterly-results"])}
                  aria-controls="quarterly-results-panel"
                  onClick={() => toggleSection("quarterly-results")}
                >
                  <span>Quarterly Results</span>
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    aria-hidden="true"
                  >
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <line className="srResults__plusV" x1="12" y1="5" x2="12" y2="19" />
                  </svg>
                </button>
              </h2>

              <div
                className="srResults__panel"
                id="quarterly-results-panel"
                hidden={!openSections["quarterly-results"]}
              >
                <div className="srResults__scroll" role="region" tabIndex={0} aria-label="Quarterly Results">
                  <table className="srResults__table">
                    <thead>
                      <tr>
                        <th scope="col">Quarter</th>
                        <th scope="col" className="srResults__doc">
                          Investor Call Invite
                        </th>
                        <th scope="col" className="srResults__doc">
                          Financial Results
                        </th>
                        <th scope="col" className="srResults__doc">
                          Press Release
                        </th>
                        <th scope="col" className="srResults__doc">
                          Result Advertisement
                        </th>
                        <th scope="col" className="srResults__doc">
                          IR Presentation
                        </th>
                        <th scope="col" className="srResults__doc">
                          Investor Call Recording
                        </th>
                        <th scope="col" className="srResults__doc">
                          Investor Call Transcript
                        </th>
                        <th scope="col" className="srResults__rest" />
                      </tr>
                    </thead>
                    <tbody>
                      {QUARTERLY_RESULTS.map((row) => (
                        <tr key={row.quarter}>
                          <th scope="row" className="srResults__rowLabel">
                            {row.quarter}
                          </th>
                          <td className="srResults__doc">
                            <a
                              className="srResults__btn"
                              href={row.inviteHref}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={row.inviteAria}
                            >
                              Download
                            </a>
                          </td>
                          <td className="srResults__doc">
                            <a
                              className="srResults__btn"
                              href={row.financialsHref}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={row.financialsAria}
                            >
                              Download
                            </a>
                          </td>
                          <td className="srResults__doc">
                            <a
                              className="srResults__btn"
                              href={row.pressReleaseHref}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={row.pressReleaseAria}
                            >
                              Download
                            </a>
                          </td>
                          <td className="srResults__doc">
                            <a
                              className="srResults__btn"
                              href={row.advertisementHref}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={row.advertisementAria}
                            >
                              Download
                            </a>
                          </td>
                          <td className="srResults__doc">
                            <a
                              className="srResults__btn"
                              href={row.presentationHref}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={row.presentationAria}
                            >
                              Download
                            </a>
                          </td>
                          <td className="srResults__doc">
                            <a
                              className="srResults__btn"
                              href={row.recordingHref}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={row.recordingAria}
                            >
                              Play
                            </a>
                          </td>
                          <td className="srResults__doc">
                            <a
                              className="srResults__btn"
                              href={row.transcriptHref}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={row.transcriptAria}
                            >
                              Download
                            </a>
                          </td>
                          <td className="srResults__rest" />
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </section>

            {/* 3. Annual Returns */}
            <section className="srResults__section" id="annual-returns">
              <h2 className="srResults__title">
                <button
                  type="button"
                  className="srResults__toggle"
                  aria-expanded={Boolean(openSections["annual-returns"])}
                  aria-controls="annual-returns-panel"
                  onClick={() => toggleSection("annual-returns")}
                >
                  <span>Annual Returns</span>
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    aria-hidden="true"
                  >
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <line className="srResults__plusV" x1="12" y1="5" x2="12" y2="19" />
                  </svg>
                </button>
              </h2>

              <div
                className="srResults__panel"
                id="annual-returns-panel"
                hidden={!openSections["annual-returns"]}
              >
                <div className="srResults__rows">
                  {ANNUAL_RETURNS.map((item) => (
                    <div className="srResults__row" key={item.label}>
                      <span className="srResults__rowName">{item.label}</span>
                      <a
                        className="srResults__btn"
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={item.ariaLabel}
                      >
                        Download
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* 4. AGM Transcript */}
            <section className="srResults__section" id="agm-transcript">
              <h2 className="srResults__title">
                <button
                  type="button"
                  className="srResults__toggle"
                  aria-expanded={Boolean(openSections["agm-transcript"])}
                  aria-controls="agm-transcript-panel"
                  onClick={() => toggleSection("agm-transcript")}
                >
                  <span>AGM Transcript</span>
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    aria-hidden="true"
                  >
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <line className="srResults__plusV" x1="12" y1="5" x2="12" y2="19" />
                  </svg>
                </button>
              </h2>

              <div
                className="srResults__panel"
                id="agm-transcript-panel"
                hidden={!openSections["agm-transcript"]}
              >
                <p className="srResults__empty">No AGM transcripts have been published yet.</p>
              </div>
            </section>

            {/* 5. Financial Statements */}
            <section className="srResults__section" id="financial-statements">
              <h2 className="srResults__title">
                <button
                  type="button"
                  className="srResults__toggle"
                  aria-expanded={Boolean(openSections["financial-statements"])}
                  aria-controls="financial-statements-panel"
                  onClick={() => toggleSection("financial-statements")}
                >
                  <span>Financial Statements</span>
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    aria-hidden="true"
                  >
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <line className="srResults__plusV" x1="12" y1="5" x2="12" y2="19" />
                  </svg>
                </button>
              </h2>

              <div
                className="srResults__panel"
                id="financial-statements-panel"
                hidden={!openSections["financial-statements"]}
              >
                <div
                  className="srResults__scroll"
                  role="region"
                  tabIndex={0}
                  aria-label="Financial Statements"
                >
                  <table className="srResults__table">
                    <thead>
                      <tr>
                        <th scope="col">Financial Year</th>
                        <th scope="col" className="srResults__doc">
                          Consolidated
                        </th>
                        <th scope="col" className="srResults__doc">
                          Standalone
                        </th>
                        <th scope="col" className="srResults__rest" />
                      </tr>
                    </thead>
                    <tbody>
                      {FINANCIAL_STATEMENTS.map((row) => (
                        <tr key={row.fy}>
                          <th scope="row" className="srResults__rowLabel">
                            {row.fy}
                          </th>
                          <td className="srResults__doc">
                            <a
                              className="srResults__btn"
                              href={row.consolidatedHref}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={row.consolidatedAria}
                            >
                              Download
                            </a>
                          </td>
                          <td className="srResults__doc">
                            <a
                              className="srResults__btn"
                              href={row.standaloneHref}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={row.standaloneAria}
                            >
                              Download
                            </a>
                          </td>
                          <td className="srResults__rest" />
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </section>

            {/* 6. Subsidiaries Financials */}
            <section className="srResults__section" id="subsidiaries-financials">
              <h2 className="srResults__title">
                <button
                  type="button"
                  className="srResults__toggle"
                  aria-expanded={Boolean(openSections["subsidiaries-financials"])}
                  aria-controls="subsidiaries-financials-panel"
                  onClick={() => toggleSection("subsidiaries-financials")}
                >
                  <span>Subsidiaries Financials</span>
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    aria-hidden="true"
                  >
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <line className="srResults__plusV" x1="12" y1="5" x2="12" y2="19" />
                  </svg>
                </button>
              </h2>

              <div
                className="srResults__panel"
                id="subsidiaries-financials-panel"
                hidden={!openSections["subsidiaries-financials"]}
              >
                <div className="srResults__rows">
                  {SUBSIDIARIES_FINANCIALS.map((item) => (
                    <div className="srResults__row" key={item.label}>
                      <span className="srResults__rowName">{item.label}</span>
                      <a
                        className="srResults__btn"
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={item.ariaLabel}
                      >
                        Download
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="site-footer footerNew sr-results-footer" role="contentinfo">
        <div className="sr-results-container">
          <div className="bottomContainer">
            <div>
              <img
                decoding="async"
                width={141}
                height={32}
                src="https://sr-website.shiprocket.in/wp-content/uploads/2024/11/Shiprocket-Logo-White.svg"
                alt="Shiprocket"
                className="sr-results-footer-logo"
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
                <div className="sr-results-addr-row">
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
                <div className="sr-results-addr-row">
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
                <p className="sr-results-store-row">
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