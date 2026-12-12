import React, { useState } from "react";
import "./IPODisclosure.css";

interface OfferDocumentItem {
  id: string;
  title: string;
  meta: string;
  href?: string;
  pdfModalUrl?: string;
  avLang?: "en" | "hi";
  requiresConsent?: "rhp" | "prospectus";
  showPdfIcon?: boolean;
}

interface FinancialYearLink {
  label: string;
  href: string;
}

interface FinancialEntityRow {
  entity: string;
  years: FinancialYearLink[];
}

interface InspectionDocRow {
  name: string;
  href: string;
}

const INVESTOR_ROUTES = {
  announcements: "/pages/investors/announcements",
  disclosure: "/pages/investors/disclosure",
  investorContact: "/pages/investors/investor-contact",
  result: "/pages/investors/result",
  ipoDisclosure: "/pages/investors/IPODisclosure",
  sustainability: "/pages/investors/sustainability",
} as const;

const OFFER_DOCUMENTS: OfferDocumentItem[] = [
  {
    id: "udrhp-1",
    title: "UDRHP – I",
    meta: "PDF • English",
    pdfModalUrl:
      "https://sr-website-01.shiprocket.in/sr-website/Updated-Draft-Red-Herring-Prospectus-4h9tos.pdf",
    showPdfIcon: true,
  },
  {
    id: "rhp",
    title: "Red Herring Prospectus",
    meta: "PDF • English",
    href: "https://sr-website-01.shiprocket.in/sr-website/ShiprocketLimited-RHP-August5,202-QYSXbu.pdf",
    requiresConsent: "rhp",
    showPdfIcon: true,
  },
  {
    id: "abridged-prospectus",
    title: "Abridged Prospectus",
    meta: "PDF • English",
    href: "https://sr-website-01.shiprocket.in/sr-website/AbridgedProspectus-UzZYUL.pdf",
    showPdfIcon: true,
  },
  {
    id: "price-band",
    title: "Price Band Advertisement",
    meta: "PDF • English",
    href: "https://sr-website-01.shiprocket.in/sr-website/ShiprocketPriceBandAdvertisement-jresky.pdf",
    showPdfIcon: true,
  },
  {
    id: "rhp-av-en",
    title: "Shiprocket RHP",
    meta: "Audio Visual • English",
    avLang: "en",
  },
  {
    id: "rhp-av-hi",
    title: "Shiprocket RHP",
    meta: "Audio Visual • Hindi",
    avLang: "hi",
  },
  {
    id: "prospectus",
    title: "Prospectus",
    meta: "PDF • English",
    href: "https://sr-website-01.shiprocket.in/sr-website/Shiprocket-Prospectus-3ELNgq.pdf",
    requiresConsent: "prospectus",
  },
  {
    id: "boa",
    title: "Basis of allotment advertisement",
    meta: "PDF • English",
    href: "https://sr-website-01.shiprocket.in/sr-website/Shiprocket-BoA-MhZhl9.pdf",
    showPdfIcon: true,
  },
  {
    id: "industry-report",
    title: "Industry Report",
    meta: "PDF • English",
    href: "https://sr-website-01.shiprocket.in/sr-website/IndustryReport-KkX5JO.pdf",
    showPdfIcon: true,
  },
];

const FINANCIAL_ROWS: FinancialEntityRow[] = [
  {
    entity: "Shiprocket Consolidated",
    years: [
      {
        label: "Financials FY 25-26",
        href: "https://sr-website-01.shiprocket.in/sr-website/ShiprocketConsolidatedsignedfinancials%20FY26-2flRZ7.pdf",
      },
      {
        label: "Financials FY 24-25",
        href: "https://sr-website-01.shiprocket.in/sr-website/ShiprocketConsolidatedfinancialsFY24-25-YRXLjA.pdf",
      },
      {
        label: "Financials FY 23-24",
        href: "https://sr-website-01.shiprocket.in/sr-website/ShiprocketConsolidatedfinancialsFY23-24-DhOtL4.pdf",
      },
      {
        label: "Financials FY 22-23",
        href: "https://sr-website-01.shiprocket.in/sr-website/ShiprocketConsolidatedfinancials%20FY22-23-IPBQkX.pdf",
      },
    ],
  },
  {
    entity: "Shiprocket Standalone",
    years: [
      {
        label: "Financials FY 25-26",
        href: "https://sr-website-01.shiprocket.in/sr-website/ShiprocketStandaonesignedfinancials%20FY26-H9GB6L.pdf",
      },
      {
        label: "Financials FY 24-25",
        href: "https://sr-website-01.shiprocket.in/sr-website/1.%20Shiprocket%20Standalone%20financials%20FY%2024-25-ulD9o9.pdf",
      },
      {
        label: "Financials FY 23-24",
        href: "https://sr-website-01.shiprocket.in/sr-website/ShiprocketStandalonefinancialsFY23-24-Hi5pew.pdf",
      },
      {
        label: "Financials FY 22-23",
        href: "https://sr-website-01.shiprocket.in/sr-website/ShiprocketStandalonefinancialsFY22-23-ip1zuu.pdf",
      },
    ],
  },
  {
    entity: "Pickrr Technologies",
    years: [
      {
        label: "Financials FY 25-26",
        href: "https://sr-website-01.shiprocket.in/sr-website/PickrrSignedFinancialsFY26_compressed-s59jFK.pdf",
      },
      {
        label: "Financials FY 24-25",
        href: "https://sr-website-01.shiprocket.in/sr-website/PickrrfinancialsFY24-25_compressed-OLpBwI.pdf",
      },
      {
        label: "Financials FY 23-24",
        href: "https://sr-website-01.shiprocket.in/sr-website/2.%20Pickrr%20financials%20FY%2023-24-D32J2k.pdf",
      },
      {
        label: "Financials FY 22-23",
        href: "https://sr-website-01.shiprocket.in/sr-website/Pickrr%20financials%20FY%2022-23_compressed-pYil7E.pdf",
      },
    ],
  },
  {
    entity: "Shiprocket Omuni",
    years: [
      {
        label: "Financials FY 25-26",
        href: "https://sr-website-01.shiprocket.in/sr-website/ShiprocketOmuni%20SignedFinancialsFY26-fnNd4d.pdf",
      },
      {
        label: "Financials FY 24-25",
        href: "https://sr-website-01.shiprocket.in/sr-website/1.%20Omuni%20financials%20FY%2024-25-S3GRx3.pdf",
      },
      {
        label: "Financials FY 23-24",
        href: "https://sr-website-01.shiprocket.in/sr-website/2.%20Omuni%20financials%20FY%2023-24_compressed-M6bQMb.pdf",
      },
      {
        label: "Financials FY 22-23",
        href: "https://sr-website-01.shiprocket.in/sr-website/3.%20Omuni%20financials%20FY%2022-23_compressed-AIMpVw.pdf",
      },
    ],
  },
];

const MATERIAL_CONTRACTS: InspectionDocRow[] = [
  {
    name: "Offer Agreement dated May 19, 2025 read with the amendment to the Offer Agreement dated July 28, 2026 between our Company, the Selling Shareholders and the BRLMs",
    href: "https://sr-website-01.shiprocket.in/sr-website/OfferAgreement-TFGZxN.pdf",
  },
  {
    name: "Registrar Agreement dated May 19, 2025 between our Company, the Selling Shareholders and the Registrar to the Offer",
    href: "https://sr-website-01.shiprocket.in/sr-website/2-oBQdck.pdf",
  },
  {
    name: "Cash Escrow and Sponsor Bank Agreement dated August 3, 2026 between our Company, the Selling Shareholders, the Registrar to the Offer, the BRLMs, the Syndicate Members, the Escrow Collection Bank(s) and the Refund Bank(s)",
    href: "https://sr-website-01.shiprocket.in/sr-website/3-QdPm4R.pdf",
  },
  {
    name: "Share Escrow Agreement dated July 28, 2026 between the Selling Shareholders, our Company and the Share Escrow Agent",
    href: "https://sr-website-01.shiprocket.in/sr-website/ShareEscrowAgreementdatedJuly28,2026-HGO1bi.pdf",
  },
  {
    name: "Syndicate Agreement dated August 3, 2026 between our Company, the Selling Shareholders, the BRLMs, the Registrar and the Syndicate Members.",
    href: "https://sr-website-01.shiprocket.in/sr-website/5-jtBX7c.pdf",
  },
  {
    name: "Monitoring Agency Agreement dated August 3, 2026 between our Company and the Monitoring Agency",
    href: "https://sr-website-01.shiprocket.in/sr-website/MoniteringAgencyAgreementdatedAugust3,2026-VSEdie.pdf",
  },
  {
    name: "Underwriting Agreement dated August 14, 2026 between our Company, the Selling Shareholders and the Underwriters",
    href: "https://sr-website-01.shiprocket.in/sr-website/UnderwritingAgreement%20(Executed)-b0mrE3.pdf",
  },
];

const MATERIAL_DOCUMENTS: InspectionDocRow[] = [
  {
    name: "Certified copies of the Memorandum and Articles of Association of our Company, as amended from time to time",
    href: "https://sr-website-01.shiprocket.in/sr-website/MOAandAOA-SeGM6v.pdf",
  },
  {
    name: "Certificate of incorporation dated September 28, 2011, in the name of ‘Bigfoot Retail Solutions Private Limited’",
    href: "https://sr-website-01.shiprocket.in/sr-website/COI_bigfoot-EHzL4o.pdf",
  },
  {
    name: "Certificate of incorporation dated July 19, 2024, for change in name of our Company to ‘Shiprocket Private Limited’",
    href: "https://sr-website-01.shiprocket.in/sr-website/COI_BigfoottoShiprocket%20-3PZUSL.pdf",
  },
  {
    name: "Fresh certificate of incorporation dated February 18, 2025, issued pursuant to conversion from a private to a public company",
    href: "https://sr-website-01.shiprocket.in/sr-website/FreshCOIpostconversion-WGQTXE.pdf",
  },
  {
    name: "Resolutions of the Board of Directors and Shareholders dated April 24, 2025 and April 26, 2025, authorising the Offer and the Fresh Issue, respectively, and other related matters",
    href: "https://sr-website-01.shiprocket.in/sr-website/5-5eAzgX.pdf",
  },
  {
    name: "Resolution of the Board of Directors dated December 12, 2025, approving the Updated Draft Red Herring Prospectus – I",
    href: "https://sr-website-01.shiprocket.in/sr-website/6-4808z9.pdf",
  },
  {
    name: "Resolution of the IPO Committee dated December 12, 2025, approving the Updated Draft Red Herring Prospectus – I",
    href: "https://sr-website-01.shiprocket.in/sr-website/7-6gEjGT.pdf",
  },
  {
    name: "Resolution of the Board of Directors dated August 5, 2026, approving the Red Herring Prospectus",
    href: "https://sr-website-01.shiprocket.in/sr-website/8-kdDDPh.pdf",
  },
  {
    name: "Copies of the annual reports of our Company for the Financial Years 2025, 2024 and 2023",
    href: "https://sr-cdn-1.shiprocket.in/shiprocket/AnnualReport.pdf",
  },
  {
    name: "Resolution of our Board of Directors dated July 27, 2026 taking on record the consent of the Selling Shareholders for their participation in the Offer for Sale in relation to their respective Offered Shares",
    href: "https://sr-website-01.shiprocket.in/sr-website/10-cyPb0Q.pdf",
  },
  {
    name: "Consent letters received from each of the Selling Shareholders, as applicable, authorising their respective participation in the Offer",
    href: "https://sr-website-01.shiprocket.in/sr-website/11-Xv83MB.pdf",
  },
  {
    name: "The report titled “Report on India E-commerce Enablement Opportunity” dated July 27, 2026, prepared by Redseer, commissioned by and paid for by our Company pursuant to an engagement letter with Redseer dated December 26, 2024, exclusively for the purposes of the Offer",
    href: "https://sr-website-01.shiprocket.in/sr-website/12-8AQ8bY.pdf",
  },
  {
    name: "Consent letter dated July 27, 2026 from Redseer, in relation to the Redseer Report",
    href: "https://sr-website-01.shiprocket.in/sr-website/13-s6Vgji.pdf",
  },
  {
    name: "The examination report of the Statutory Auditors dated July 27, 2026, on our Company’s Restated Consolidated Financial Information, included in the Red Herring Prospectus",
    href: "https://sr-website-01.shiprocket.in/sr-website/14-G7ZDev.pdf",
  },
  {
    name: "The report on statement of special tax benefits dated July 27, 2026 from S.R. Batliboi & Associates LLP, Chartered Accountants",
    href: "https://sr-website-01.shiprocket.in/sr-website/15-KBHXqY.pdf",
  },
  {
    name: "Consent of the Directors, the BRLMs, the Syndicate Members, Domestic Legal Counsel to our Company, Registrar to the Offer, Escrow Collection Bank(s), Public Offer Account Bank(s), Refund Bank(s), Sponsor Bank(s), Monitoring Agency, Bankers to our Company, independent chartered accountant, practicing company secretary, Indian legal counsel to the Company, and Company Secretary and Compliance Officer, as referred to in their specific capacities",
    href: "https://sr-website-01.shiprocket.in/sr-website/16-BUwLcv.pdf",
  },
  {
    name: "Certificate dated August 14, 2026 issued by B.B. & Associates, Chartered Accountants, with respect to the key performance indicators",
    href: "https://sr-website-01.shiprocket.in/sr-website/17-dUePvu.pdf",
  },
  {
    name: "Certificates, each dated August 14, 2026, issued by B.B. & Associates, Chartered Accountants, with respect to (a) the transactions in Specified Securities and basis for Offer Price; (b) the weighted average price, average cost of acquisition and price at which Equity Shares were acquired; (c) financial indebtedness of the Company; (d) outstanding dues to creditors; and (e) tax litigation",
    href: "https://sr-website-01.shiprocket.in/sr-website/18-XSlQ1J.pdf",
  },
  {
    name: "Resolution dated August 14, 2026 passed by the Audit Committee approving the Key Performance Indicators for disclosure",
    href: "https://sr-website-01.shiprocket.in/sr-website/19-7rrDIX.pdf",
  },
  {
    name: "Written consent dated August 14, 2026 from S.R. Batliboi & Associates LLP, Chartered Accountants, to include their name under Section 26(1) of the Companies Act, 2013 read with the SEBI ICDR Regulations and as an “expert” under Section 2(38) of the Companies Act, 2013, in their capacity as our Statutory Auditors",
    href: "https://sr-website-01.shiprocket.in/sr-website/20-WbpA7t.pdf",
  },
  {
    name: "Written consent dated August 14, 2026 from VR Consulting, certifying information in relation to the information technology systems employed by the Company for the financial years ended March 31, 2026, March 31, 2025 and March 31, 2024, in their capacity as an independent chartered engineer",
    href: "https://sr-website-01.shiprocket.in/sr-website/VRConsulting-yFlQjF.pdf",
  },
  {
    name: "Written consent dated August 14, 2026 from Ankit Tiwari & Co., practicing company secretary, to include their name as an ‘expert’ under Section 2(38) of the Companies Act, 2013 in respect of the certificates issued by them",
    href: "https://sr-website-01.shiprocket.in/sr-website/22-FoKFht.pdf",
  },
  {
    name: "Written consent dated May 19, 2025 from Shirin Bhatt & Associates, practicing company secretary, to include their name as an ‘expert’ under Section 2(38) of the Companies Act, 2013 in respect of the certificates issued by them",
    href: "https://sr-website-01.shiprocket.in/sr-website/23-JgqZws.pdf",
  },
  {
    name: "Shareholders’ agreement dated August 12, 2024 (including the deeds of accession and deeds of adherence executed in terms thereof) entered into by and among our Company and SHA Parties",
    href: "https://sr-website-01.shiprocket.in/sr-website/24-lLYbGG.pdf",
  },
  {
    name: "Addendum Cum Amendment Agreement dated December 19, 2024 to the Shareholders’ Agreement dated August 12, 2024, entered into by and among our Company and SHA Parties",
    href: "https://sr-website-01.shiprocket.in/sr-website/25-1A6zq1.pdf",
  },
  {
    name: "Waiver Cum Amendment Agreement dated May 10, 2025 to the Shareholders’ Agreement dated August 12, 2024",
    href: "https://sr-website-01.shiprocket.in/sr-website/WaiverCumAmendmentagreementdatedMay10,2025-EsfSLX.pdf",
  },
  {
    name: "Management rights letter dated June 18, 2021 entered into between our Company, Saahil Goel, Gautam Kapoor, Akshay Ghulati, Vishesh Khurana and Tribe Capital III, LLC – Series 7, along with termination letter dated May 10, 2025",
    href: "https://sr-website-01.shiprocket.in/sr-website/27-mY4oDK.pdf",
  },
  {
    name: "Management rights letter dated August 12, 2024 entered into between our Company, Saahil Goel, Gautam Kapoor, Akshay Ghulati, Vishesh Khurana and PayPal Inc, along with termination letter dated May 10, 2025",
    href: "https://sr-website-01.shiprocket.in/sr-website/28-QxtIon.pdf",
  },
  {
    name: "Right to subscribe agreement dated December 6, 2019 entered into between Innoven Capital India Private Limited and our Company, along with settlement and cancellation agreement dated March 19, 2025",
    href: "https://sr-website-01.shiprocket.in/sr-website/RighttoSubscribeandsettlement&Cancellation-Rpioop.pdf",
  },
  {
    name: "Waiver letter dated May 10, 2025 entered into between our Company and the Pickrr Founders",
    href: "https://sr-website-01.shiprocket.in/sr-website/30-E1Xefb.pdf",
  },
  {
    name: "Resolutions dated November 18, 2025 and November 21, 2025 passed by the Board and Shareholders, respectively, approving the terms of appointment and remuneration of our Managing Director",
    href: "https://sr-website-01.shiprocket.in/sr-website/CTCforMD-KFZCin.pdf",
  },
  {
    name: "Employment agreement dated April 10, 2025 entered into between our Company and Saahil Goel, our Managing Director and Chief Executive Officer",
    href: "https://sr-website-01.shiprocket.in/sr-website/EmploymentagreementdatedApril10,%202025-EBFXMO.pdf",
  },
  {
    name: "Employment agreement dated April 10, 2025 entered into between our Company and Gautam Kapoor, our Executive Director and Chief Operating Officer",
    href: "https://sr-website-01.shiprocket.in/sr-website/EmploymentagreementdatedApril102025-IlgEFd.pdf",
  },
  {
    name: "Employment agreement dated April 10, 2025 entered into between our Company and Akshay Ghulati, one of our Senior Management Personnel",
    href: "https://sr-website-01.shiprocket.in/sr-website/Employment%20agreementdated%20April10,2025%20%5BAkshay%5D-XBWGuI.pdf",
  },
  {
    name: "Amendment agreement dated June 15, 2022 to the share purchase agreement dated June 9, 2022, between our Company, Pickrr, Rhitiman Majumder, Gaurav Mangla and Ankit Kaushik",
    href: "https://sr-website-01.shiprocket.in/sr-website/35-TCfV71.pdf",
  },
  {
    name: "Second amendment agreement dated June 21, 2022 to the share purchase agreement dated June 9, 2022, between our Company, Pickrr, Rhitiman Majumder, Gaurav Mangla and Ankit Kaushik",
    href: "https://sr-website-01.shiprocket.in/sr-website/SecondAmendmenttoSPAdatedJune21,2022-SnaUne.pdf",
  },
  {
    name: "Share purchase agreement dated June 9, 2022, between our Company, Pickrr, and the erstwhile investors and shareholders of Pickrr",
    href: "https://sr-website-01.shiprocket.in/sr-website/37-aDS4DF.pdf",
  },
  {
    name: "Share purchase agreement dated June 9, 2022, between our Company, Pickrr, and Pickrr Holding LLC",
    href: "https://sr-website-01.shiprocket.in/sr-website/38-lv1wlS.pdf",
  },
  {
    name: "Share purchase agreement dated June 9, 2022, between our Company, Pickrr, and ON Mauritius",
    href: "https://sr-website-01.shiprocket.in/sr-website/39-nOClr5.pdf",
  },
  {
    name: "Valuation report by Sundae Capital Advisors Private Limited dated June 3, 2022, in relation to the acquisition of Pickrr by our Company",
    href: "https://sr-website-01.shiprocket.in/sr-website/Valuationreport%20by%20SundaedatedJune3,%202022-7Kfzxj.pdf",
  },
  {
    name: "Valuation report by N.S. Kumar & Co., Chartered Accountants, dated October 6, 2023, in relation to the acquisition of Pickrr by our Company",
    href: "https://sr-website-01.shiprocket.in/sr-website/ValuationreportbyN.S.KumardatedOctober6,2023-Osoz4x.pdf",
  },
  {
    name: "Share purchase agreement dated July 19, 2022, between our Company, Shiprocket Omuni, Arvind Limited and the erstwhile shareholders of Shiprocket Omuni, being the nominees of Arvind Limited",
    href: "https://sr-website-01.shiprocket.in/sr-website/42-kQ6Wmn.pdf",
  },
  {
    name: "Amendment agreement dated September 29, 2022 to the share purchase agreement dated July 19, 2022, between our Company, Shiprocket Omuni, Arvind Limited and the erstwhile shareholders of Shiprocket Omuni, being the nominees of Arvind Limited",
    href: "https://sr-website-01.shiprocket.in/sr-website/43-zRId7f.pdf",
  },
  {
    name: "Valuation report by N.S. Kumar & Co., Chartered Accountants, dated September 26, 2022, in relation to the acquisition of Shiprocket Omuni by our Company",
    href: "https://sr-website-01.shiprocket.in/sr-website/ValuationreportbyN.S.KumardatedSeptember26,2022-0YdlXy.pdf",
  },
  {
    name: "Scheme of arrangement between our Company and Glaucus",
    href: "https://sr-website-01.shiprocket.in/sr-website/SchemeofAmalgamationGlauccus-EI6bp7.pdf",
  },
  {
    name: "Valuation report by Niranjan Kumar, Registered Valuer, dated March 12, 2022, in relation to the scheme of arrangement between Glaucus and our Company",
    href: "https://sr-website-01.shiprocket.in/sr-website/Valuationreport%20byN.S.KumardateMarch12,2022-FMtMKY.pdf",
  },
  {
    name: "Scheme of arrangement between our Company and Pickrr",
    href: "https://sr-website-01.shiprocket.in/sr-website/SchemeofarrangementbetweenCompanyandPickrr.-cyEyXK.pdf",
  },
  {
    name: "Valuation report by Niranjan Kumar, Registered Valuer, dated June 30, 2023, in relation to the scheme of arrangement between Pickrr and our Company",
    href: "https://sr-website-01.shiprocket.in/sr-website/Valuationreportby%20N.S.KumardatedJune30,2023-CSm4X8.pdf",
  },
  {
    name: "Due diligence certificate dated May 19, 2025 addressed to SEBI from the BRLMs",
    href: "https://sr-website-01.shiprocket.in/sr-website/BLRMsDDCertificatedated19%20July2022-yY8bk3.pdf",
  },
  {
    name: "In-principle listing approvals pursuant to letters each dated October 24, 2025, issued by BSE and NSE",
    href: "https://sr-website-01.shiprocket.in/sr-website/InPrincipleApprovlBySE-tlL65Q.pdf",
  },
  {
    name: "Tripartite agreement dated February 17, 2025, between our Company, NSDL and the Registrar to the Offer",
    href: "https://sr-website-01.shiprocket.in/sr-website/TPAdated%20February17,2025%5BNSDL%5D-40bFOV.pdf",
  },
  {
    name: "Tripartite agreement dated February 17, 2025, between our Company, CDSL and the Registrar to the Offer",
    href: "https://sr-website-01.shiprocket.in/sr-website/52-eHggus.pdf",
  },
  {
    name: "SEBI final observation letter dated October 31, 2025",
    href: "https://sr-website-01.shiprocket.in/sr-website/SEBIfinalobservationletterdatedOctober31,2025-SczIm3.pdf",
  },
];

const FOOTER_COMPANY_LINKS: { label: string; href: string; current?: boolean }[] = [
  { label: "Announcements", href: INVESTOR_ROUTES.announcements },
  { label: "Governance", href: INVESTOR_ROUTES.disclosure },
  { label: "Sustainability", href: INVESTOR_ROUTES.sustainability },
  { label: "IPO Disclosures", href: INVESTOR_ROUTES.ipoDisclosure, current: true },
  { label: "Contact Us", href: INVESTOR_ROUTES.investorContact },
  { label: "Results", href: INVESTOR_ROUTES.result },
];

const PDF_ICON_SRC = "https://sr-website-01.shiprocket.in/sr-website/Container-WmYDUe.svg";

const AV_SOURCES: Record<"en" | "hi", string> = {
  en: "https://sr-cdn-1.shiprocket.in/shiprocket/Shiprocket+Mandatory+RHP+AV+(English)+High+Res+.mp4",
  hi: "https://sr-cdn-1.shiprocket.in/shiprocket/Shiprocket+Mandatory+RHP+AV+(Hindi)+High+Res+.mp4",
};

export default function IpoDisclosuresPage(): React.JSX.Element {
  const [governanceOpen, setGovernanceOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<"offer" | "financials">("offer");

  // Accordions
  const [creditorsOpen, setCreditorsOpen] = useState(true);
  const [inspectionOpen, setInspectionOpen] = useState(false);
  const [contractsOpen, setContractsOpen] = useState(false);
  const [materialDocsOpen, setMaterialDocsOpen] = useState(false);

  // Legal Disclaimer Modal for UDRHP / RHP / Prospectus / AV
  const [disclaimerOpen, setDisclaimerOpen] = useState(false);
  const [disclaimerMode, setDisclaimerMode] = useState<"pdf" | "av" | null>(null);
  const [pendingPdfUrl, setPendingPdfUrl] = useState<string | null>(null);
  const [pendingAvLang, setPendingAvLang] = useState<"en" | "hi" | null>(null);
  const [disclaimerScrolled, setDisclaimerScrolled] = useState(false);
  const [disclaimerChecked, setDisclaimerChecked] = useState(false);

  // AV Video Modal
  const [avModalLang, setAvModalLang] = useState<"en" | "hi" | null>(null);

  const openDisclaimerForPdf = (url: string) => {
    setPendingPdfUrl(url);
    setPendingAvLang(null);
    setDisclaimerMode("pdf");
    setDisclaimerScrolled(false);
    setDisclaimerChecked(false);
    setDisclaimerOpen(true);
  };

  const openDisclaimerForAv = (lang: "en" | "hi") => {
    setPendingAvLang(lang);
    setPendingPdfUrl(null);
    setDisclaimerMode("av");
    setDisclaimerScrolled(false);
    setDisclaimerChecked(false);
    setDisclaimerOpen(true);
  };

  const closeDisclaimer = () => {
    setDisclaimerOpen(false);
    setDisclaimerMode(null);
    setPendingPdfUrl(null);
    setPendingAvLang(null);
    setDisclaimerChecked(false);
  };

  const handleConfirmDisclaimer = () => {
    if (!disclaimerChecked) return;
    if (disclaimerMode === "pdf" && pendingPdfUrl) {
      window.open(pendingPdfUrl, "_blank", "noopener,noreferrer");
      closeDisclaimer();
    } else if (disclaimerMode === "av" && pendingAvLang) {
      const lang = pendingAvLang;
      closeDisclaimer();
      setAvModalLang(lang);
    }
  };

  const handleDisclaimerScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    if (el.scrollTop + el.clientHeight >= el.scrollHeight - 12) {
      setDisclaimerScrolled(true);
    }
  };

  return (
    <div className="sr-ipo-page submenuEnable">
      {/* Investor Relations Sub-Header */}
      <header className="site-header subMenu sr-ipo-header">
        <div className="sr-ipo-container">
          <div className="menuWrapper">
            <div className="logo">
              <a href={INVESTOR_ROUTES.ipoDisclosure} aria-label="Shiprocket Investor Relations">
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
              <ul className="sr-ipo-nav-list">
                <li>
                  <a href={INVESTOR_ROUTES.announcements}>Announcements</a>
                </li>

                <li
                  className={`has-child ${governanceOpen ? "is-open" : ""}`}
                  onMouseEnter={() => setGovernanceOpen(true)}
                  onMouseLeave={() => setGovernanceOpen(false)}
                >
                  <div className="sr-ipo-nav-trigger">
                    <a href={INVESTOR_ROUTES.disclosure}>Governance</a>
                    <button
                      type="button"
                      className="sr-ipo-chevron-btn"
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

                  <ul className="sr-ipo-submenu">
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
                  <a href={INVESTOR_ROUTES.result}>Results</a>
                </li>
                <li>
                  <a
                    href={INVESTOR_ROUTES.ipoDisclosure}
                    className="is-active"
                    aria-current="page"
                  >
                    IPO Disclosures
                  </a>
                </li>
              </ul>
            </nav>

            <button
              type="button"
              className="sr-ipo-mobile-toggle"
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
      <section className="headerOne sr-ipo-hero">
        <div className="sr-ipo-container">
          <div className="contentWrapper">
            <h1 className="color-141413">IPO Disclosures</h1>
          </div>
        </div>
      </section>

      {/* Offer Documents & Financials Tabs */}
      <section className="Section sr-ipo-docs-section">
        <div className="sr-ipo-container">
          <div className="mainTabWrapper" role="tablist" aria-label="IPO Disclosures Sections">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "offer"}
              className={`singleTabWrapper ${activeTab === "offer" ? "fillColor" : ""}`}
              onClick={() => setActiveTab("offer")}
            >
              <p className="m0">Offer Documents</p>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "financials"}
              className={`singleTabWrapper ${activeTab === "financials" ? "fillColor" : ""}`}
              onClick={() => setActiveTab("financials")}
            >
              <p className="m0">Financials</p>
            </button>
          </div>

          <div className="sliderCardWrapperBigCard mt-xl">
            {activeTab === "offer" && (
              <div className="pdf-grid">
                {OFFER_DOCUMENTS.map((doc) => (
                  <article key={doc.id} className="pdf-card">
                    <div>
                      <h3>{doc.title}</h3>
                      <p className="meta">{doc.meta}</p>
                    </div>

                    <div className="sr-ipo-card-footer">
                      {doc.pdfModalUrl ? (
                        <button
                          type="button"
                          className="view-link"
                          onClick={() => openDisclaimerForPdf(doc.pdfModalUrl!)}
                        >
                          Click to view →
                        </button>
                      ) : doc.avLang ? (
                        <button
                          type="button"
                          className="sravc-link"
                          onClick={() => openDisclaimerForAv(doc.avLang!)}
                        >
                          Click to view →
                        </button>
                      ) : doc.requiresConsent && doc.href ? (
                        <button
                          type="button"
                          className="view-link"
                          onClick={() => openDisclaimerForPdf(doc.href!)}
                        >
                          Click to view →
                        </button>
                      ) : (
                        <a
                          href={doc.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="view-link"
                        >
                          Click to view →
                        </a>
                      )}

                      {doc.showPdfIcon && (
                        <img
                          decoding="async"
                          src={PDF_ICON_SRC}
                          alt="PDF document"
                          className="sr-ipo-pdf-icon"
                        />
                      )}
                    </div>
                  </article>
                ))}
              </div>
            )}

            {activeTab === "financials" && (
              <div className="tableMAin">
                <table>
                  <tbody>
                    {FINANCIAL_ROWS.map((row) => (
                      <tr key={row.entity}>
                        <td>
                          <strong>{row.entity}</strong>
                        </td>
                        {row.years.map((yr) => (
                          <td key={yr.label}>
                            <a href={yr.href} target="_blank" rel="noopener noreferrer">
                              {yr.label}
                              <img decoding="async" src={PDF_ICON_SRC} alt="" />
                            </a>
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Material Creditors & Material Contracts Accordions */}
      <section className="Section sr-ipo-inspection-section">
        <div className="sr-ipo-container">
          <div className="mcAccordion">
            {/* Material Creditors */}
            <div className="mcAccordion-item">
              <button
                className="mcAccordion-trigger"
                type="button"
                aria-expanded={creditorsOpen}
                onClick={() => setCreditorsOpen((prev) => !prev)}
              >
                <span>
                  <h2 className="color-141413">Material Creditors</h2>
                  <p className="fontSize18">List of Material Creditors as on March 31, 2026</p>
                </span>
                <span className="mcAccordion-icon" aria-hidden="true" />
              </button>

              {creditorsOpen && (
                <div className="mcAccordion-panel">
                  <div className="mcAccordion-panelInner">
                    <div className="tableMAin">
                      <table>
                        <thead>
                          <tr>
                            <th>Name of the Material Creditor</th>
                            <th>Amount payable (in millions)</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>Busybees Logistics Solutions Private Limited</td>
                            <td>303.16</td>
                          </tr>
                          <tr className="total-row">
                            <td>Total</td>
                            <td>303.16</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Material Contracts and Documents for Inspection */}
            <div className="mcAccordion-item">
              <button
                className="mcAccordion-trigger"
                type="button"
                aria-expanded={inspectionOpen}
                onClick={() => setInspectionOpen((prev) => !prev)}
              >
                <span>
                  <h2 className="color-141413">Material Contracts and Documents for Inspection</h2>
                </span>
                <span className="mcAccordion-icon" aria-hidden="true" />
              </button>

              {inspectionOpen && (
                <div className="mcAccordion-panel">
                  <div className="mcAccordion-panelInner">
                    <div className="mcAccordion mcAccordion--sub">
                      {/* Sub 1 */}
                      <div className="mcAccordion-item">
                        <button
                          className="mcAccordion-trigger mcAccordion-trigger--sub"
                          type="button"
                          aria-expanded={contractsOpen}
                          onClick={() => setContractsOpen((prev) => !prev)}
                        >
                          <span>
                            <h3>Material Contracts to the Offer</h3>
                          </span>
                          <span className="mcAccordion-icon" aria-hidden="true" />
                        </button>

                        {contractsOpen && (
                          <div className="mcAccordion-panel">
                            <div className="mcAccordion-panelInner">
                              <div className="tableMAin">
                                <table>
                                  <thead>
                                    <tr>
                                      <th>Document Name</th>
                                      <th style={{ width: 120 }}>Document</th>
                                    </tr>
                                  </thead>
                                  <tbody>
                                    {MATERIAL_CONTRACTS.map((item) => (
                                      <tr key={item.name}>
                                        <td>{item.name}</td>
                                        <td>
                                          <a
                                            href={item.href}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                          >
                                            View
                                          </a>
                                        </td>
                                      </tr>
                                    ))}
                                  </tbody>
                                </table>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Sub 2 */}
                      <div className="mcAccordion-item">
                        <button
                          className="mcAccordion-trigger mcAccordion-trigger--sub"
                          type="button"
                          aria-expanded={materialDocsOpen}
                          onClick={() => setMaterialDocsOpen((prev) => !prev)}
                        >
                          <span>
                            <h3>Material Documents to the Offer</h3>
                          </span>
                          <span className="mcAccordion-icon" aria-hidden="true" />
                        </button>

                        {materialDocsOpen && (
                          <div className="mcAccordion-panel">
                            <div className="mcAccordion-panelInner">
                              <div className="tableMAin">
                                <table>
                                  <thead>
                                    <tr>
                                      <th>Document Name</th>
                                      <th style={{ width: 120 }}>Document</th>
                                    </tr>
                                  </thead>
                                  <tbody>
                                    {MATERIAL_DOCUMENTS.map((item) => (
                                      <tr key={item.name}>
                                        <td>{item.name}</td>
                                        <td>
                                          <a
                                            href={item.href}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                          >
                                            View
                                          </a>
                                        </td>
                                      </tr>
                                    ))}
                                  </tbody>
                                </table>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Legal Disclaimer Modal */}
      {disclaimerOpen && (
        <div
          className="rhpc-overlay is-open"
          role="dialog"
          aria-modal="true"
          aria-labelledby="rhpcModalTitle"
        >
          <div className="rhpc-modal">
            <div className="rhpc-head">
              <h2 id="rhpcModalTitle">Legal Disclaimer – Important</h2>
              <p>Please read this notice in full. Scroll to the end to continue.</p>
            </div>

            <div className="rhpc-body" tabIndex={0} onScroll={handleDisclaimerScroll}>
              <p className="bold">
                NOT FOR ACCESS IN OR BY, OR DISTRIBUTION OR TRANSMISSION IN, INTO OR TO, DIRECTLY OR
                INDIRECTLY, THE UNITED STATES OF AMERICA (INCLUDING ITS TERRITORIES AND POSSESSIONS),
                ANY STATE OF THE UNITED STATES AND THE DISTRICT OF COLUMBIA (THE “UNITED STATES”) OR
                ANY OTHER JURISDICTION WHERE IT IS UNLAWFUL TO DO SO.
              </p>
              <p>
                THESE MATERIALS ARE NOT DIRECTED AT OR INTENDED TO BE ACCESSED BY PERSONS LOCATED
                OUTSIDE INDIA. VIEWING THIS INFORMATION MAY NOT BE LAWFUL IN CERTAIN JURISDICTIONS.
              </p>
              <p>
                <strong>IMPORTANT:</strong> You must read and agree with the terms and conditions of
                the following disclaimer before continuing.
              </p>
              <p>
                The documentation contained in these pages is posted solely to comply with Indian
                legal and regulatory requirements, including the Securities and Exchange Board of
                India (Issue of Capital and Disclosure Requirements) Regulations, 2018, as amended.
                In accessing these materials, you agree to be bound by the terms and conditions set
                forth in the offer documents / audio-visual disclosures of Shiprocket Limited.
              </p>
              <p>
                The Equity Shares have not been and will not be registered under the United States
                Securities Act of 1933, as amended, or any United States state securities laws and
                may not be offered or sold within the United States except pursuant to an exemption
                from, or in a transaction not subject to, the registration requirements of the U.S.
                Securities Act.
              </p>
              <p>
                To access this information, you must confirm, by clicking on the button marked “I
                Confirm”, that at the time of access, you are located in India. If you cannot make
                this confirmation, you must click “I Do Not Confirm”.
              </p>
            </div>

            <div className="rhpc-foot">
              <label className="rhpc-check">
                <input
                  type="checkbox"
                  disabled={!disclaimerScrolled}
                  checked={disclaimerChecked}
                  onChange={(e) => setDisclaimerChecked(e.target.checked)}
                />
                <span>
                  I have read the disclaimer in full and I confirm that, at the time of access, I am
                  located in India.
                </span>
              </label>
              {!disclaimerScrolled && (
                <p className="rhpc-note">Scroll to the end of the notice to enable confirmation.</p>
              )}

              <div className="rhpc-actions">
                <button
                  type="button"
                  className="rhpc-btn rhpc-decline"
                  onClick={closeDisclaimer}
                >
                  I Do Not Confirm
                </button>
                <button
                  type="button"
                  className="rhpc-btn rhpc-agree"
                  disabled={!disclaimerChecked}
                  onClick={handleConfirmDisclaimer}
                >
                  I Confirm
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Audio Visual Player Modal */}
      {avModalLang && (
        <div
          className="sravc-overlay is-open"
          role="dialog"
          aria-modal="true"
          aria-label={`Shiprocket IPO AV (${avModalLang === "hi" ? "Hindi" : "English"})`}
        >
          <div className="sravc-vwrap">
            <button
              type="button"
              className="sravc-vclose"
              aria-label="Close"
              onClick={() => setAvModalLang(null)}
            >
              ✕
            </button>
            <video
              className="sravc-video"
              controls
              playsInline
              autoPlay
              controlsList="nodownload noplaybackrate noremoteplayback"
              disablePictureInPicture
              onContextMenu={(e) => e.preventDefault()}
              src={AV_SOURCES[avModalLang]}
            >
              Your browser does not support the video tag.
            </video>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="site-footer footerNew sr-ipo-footer" role="contentinfo">
        <div className="sr-ipo-container">
          <div className="bottomContainer">
            <div>
              <img
                decoding="async"
                width={141}
                height={32}
                src="https://sr-website.shiprocket.in/wp-content/uploads/2024/11/Shiprocket-Logo-White.svg"
                alt="Shiprocket"
                className="sr-ipo-footer-logo"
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
                <div className="sr-ipo-addr-row">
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
                <div className="sr-ipo-addr-row">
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
                <p className="sr-ipo-store-row">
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