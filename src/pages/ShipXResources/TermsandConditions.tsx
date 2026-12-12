import SiteFooter from "../../components/Layout/SiteFooter";
import SiteHeader from "../../components/Layout/SiteHeader";
import React, { useEffect, useState } from "react";
import "./TermsandConditions.css";

interface SrxSubItem {
  label: string;
  href: string;
  isCurrent?: boolean;
  children?: { label: string; href: string }[];
}

interface LiabilityRow {
  sno: number;
  categoryLabel: string;
  logoSrc?: string;
  lossLiability: string;
}

const SRX_SUB_ITEMS: SrxSubItem[] = [
  { label: "Overview", href: "/products/shiprocketx" },
  {
    label: "Channel Integrations",
    href: "/shiprocketx/channel-integrations",
  },
  {
    label: "Resources",
    href: "#",
    children: [
      { label: "Blog", href: "/shiprocketx/blog" },
      { label: "Prohibited Goods", href: "/shiprocketx/prohibited-items" },
      {
        label: "Integrating Marketplace & eCommerce Store",
        href: "/shiprocketx/integration-guide",
      },
      { label: "Getting Started", href: "/shiprocketx/getting-started" },
      {
        label: "Book and Process Shipments",
        href: "/x/guides/how-to-book-and-process-shipments/",
      },
      {
        label: "Terms & Conditions",
        href: "/shiprocketx/terms",
        isCurrent: true,
      } as SrxSubItem,
    ],
  },
  {
    label: "Top Location",
    href: "#",
    children: [
      {
        label: "India To UK",
        href: "/shiprocketx/india-to-uk",
      },
      {
        label: "India To USA",
        href: "https://www.shiprocket.in/shipping-from-india-to-usa/",
      },
      {
        label: "India To Australia",
        href: "https://www.shiprocket.in/shipping-from-india-to-australia/",
      },
      {
        label: "India To Canada",
        href: "/shiprocketx/india-to-canada",
      },
      {
        label: "India To Germany",
        href: "https://www.shiprocket.in/shipping-from-india-to-germany/",
      },
      {
        label: "India To UAE",
        href: "https://www.shiprocket.in/shipping-from-india-to-uae/",
      },
      {
        label: "India To Russia",
        href: "/shiprocketx/india-to-russia",
      },
      {
        label: "India To Singapore",
        href: "https://www.shiprocket.in/shipping-from-india-to-singapore/",
      },
      {
        label: "India To New Zealand",
        href: "https://www.shiprocket.in/shipping-from-india-to-new-zealand/",
      },
    ],
  },
  {
    label: "Shipping Rate Calculator",
    href: "/x/shipping-rate-calculator/",
  },
  { label: "Try for free", href: "/products/shiprocketx" },
];

const ACCOUNT_TERMS: string[] = [
  "You must be 18 years or older to use this Service.",
  "You must provide your full legal name, current address, a valid email address, and any other information needed in order to complete the signup process.",
  "You are responsible for keeping your password secure.",
  "ShipRocket™ cannot and will not be liable for any loss or damage from your failure to maintain the security of your account and password.",
  "You may not use the ShipRocket™ international service ShiprocketX for any illegal or unauthorized purpose nor may you, in the use of the Service, violate any laws in your jurisdiction (including but not limited to copyright laws) as well as the laws of India.",
  "You are responsible for all activity and content (data, graphics, photos, links) that is uploaded under your ShipRocket™ account.",
  "You must not transmit any worms or viruses or any code of a destructive nature.",
  "A breach or violation of any of the Account Terms as determined in the sole discretion of ShipRocket™ will result in an immediate termination of your services.",
];

const GENERAL_CONDITIONS: { label: string; text: string }[] = [
  {
    label: "Proof Of Delivery",
    text: "No proof of delivery will be provided in case of international shipments. The final status shared by SHIPROCKET will be considered as the terminal status. No investigation based on proof of delivery will be entertained.",
  },
  {
    label: "Returns",
    text: "There is no provision of Returns in international shipments. Undelivered shipments will be disposed off after a certain cut off time, as decided by SHIPROCKET.",
  },
  {
    label: "Delivery",
    text: "In some cases, there will be chances that physical delivery to buyer won’t be possible. In such cases, shipment will be delivered on open porch or mailbox or either buyer has to do self-collection from access pickup point of carrier, and these cases will be closed as delivered on system.",
  },
  {
    label: "Packaging",
    text: "The packaging of the User documents of goods for transportation is the User’s sole responsibility, including the placing of the goods or documents in any container which may be supplied by the User to SHIPROCKET. SHIPROCKET accepts no responsibility for loss or damage to the documents, goods due to inappropriate packaging.",
  },
  {
    label: "Negligence",
    text: "The User will be responsible for all losses to the shipments due to failure to comply with it’s obligations.",
  },
  {
    label: "Charges",
    text: "The User will be liable to pay all charges – customs, airport fees, surcharges that is incurred by SHIPROCKET in the process of enabling the movement of the User’s shipment.",
  },
  {
    label: "Dangerous goods",
    text: "Dangerous or restricted items such as aerosols, alcohol-based fragrances, flammable batteries, seeds, live plants, etc. are not allowed to be shipped.For more information of dangerous goods list, please visit here.",
  },
  {
    label: "Misdeclaration of goods",
    text: "Misdeclaration of product information is liable for penal provisions for misutilisation of our services and will result in shipment abandonment at the destination port. Any charges that are imposed on us due to this by the destination country’s customs shall also be charged to the shipping party.",
  },
];

const SHIPROCKET_LIABILITY_ROWS: LiabilityRow[] = [
  {
    sno: 1,
    categoryLabel: "Economy",
    logoSrc: "/wp-content/uploads/2024/05/Economy.svg",
    lossLiability: "No Liability (All Countries)",
  },
  {
    sno: 2,
    categoryLabel: "Premium",
    logoSrc: "/wp-content/uploads/2024/05/Premium.svg",
    lossLiability:
      "INR 1000/- or 50% Invoice Value whichever is lower (All Countries)",
  },
  {
    sno: 3,
    categoryLabel: "Premium Plus",
    logoSrc: "/wp-content/uploads/2024/05/Premium-Plus.svg",
    lossLiability:
      "INR 1000/- or 50% Invoice Value whichever is lower (All Countries)",
  },
  {
    sno: 4,
    categoryLabel: "Premium Books",
    logoSrc: "/wp-content/uploads/2024/05/Premium-Books.svg",
    lossLiability:
      "INR 1000/- or 50% Invoice Value whichever is lower (All Countries)",
  },
  {
    sno: 5,
    categoryLabel: "Priority",
    logoSrc: "/wp-content/uploads/2024/05/Priority.svg",
    lossLiability:
      "INR 5000/- or 100% Invoice Value whichever is lower (All Countries)",
  },
];

const THIRD_PARTY_LIABILITY_ROWS: LiabilityRow[] = [
  {
    sno: 1,
    categoryLabel: "India Post All Services",
    lossLiability:
      "Claim to be directly submitted with India Post as per the applicable liability clause for respective services",
  },
  {
    sno: 2,
    categoryLabel: "Aramex EPX/ GPX",
    lossLiability: "No liability, INR 0 (All Countries)",
  },
  {
    sno: 3,
    categoryLabel: "Aramex PPX",
    lossLiability:
      "INR 5000 or 100% of invoice value, whichever is lower (All Countries)",
  },
  {
    sno: 4,
    categoryLabel: "UPS DAP",
    lossLiability: "50$ or invoice value whichever lower",
  },
];

const ShiprocketXTermsPage: React.FC = () => {
  const [openSubMenu, setOpenSubMenu] = useState<string | null>(null);

  useEffect(() => {
    document.title = "Terms & Conditions - Shiprocket";
  }, []);

  return (
    <div id="page" className="srx-tc-page submenuEnable">
      {/* Sticky Main Header */}
      <SiteHeader />

      {/* ShiprocketX Sub-Navigation Bar */}
      <div className="srx-tc-subbar">
        <div className="sra-inner srx-tc-subbar__inner">
          <a href="/products/shiprocketx" className="srx-tc-subbar__brand">
            <img
              src="https://sr-website.shiprocket.in/wp-content/uploads/2024/05/SRX-1.svg"
              alt="SRX"
              width={1713}
              height={401}
            />
          </a>

          <nav
            className="srx-tc-subbar__nav"
            aria-label="ShiprocketX Terms Navigation"
          >
            {SRX_SUB_ITEMS.map((item) =>
              item.children ? (
                <div
                  key={item.label}
                  className={`srx-tc-subbar__dropdown ${
                    openSubMenu === item.label ? "is-open" : ""
                  }`}
                  onMouseEnter={() => setOpenSubMenu(item.label)}
                  onMouseLeave={() => setOpenSubMenu(null)}
                >
                  <button
                    type="button"
                    aria-expanded={openSubMenu === item.label}
                    onClick={() =>
                      setOpenSubMenu((prev) =>
                        prev === item.label ? null : item.label
                      )
                    }
                  >
                    <span>{item.label}</span>
                    <span>▾</span>
                  </button>
                  {openSubMenu === item.label && (
                    <div className="srx-tc-subbar__menu">
                      {item.children.map((sub) => (
                        <a
                          key={sub.href}
                          href={sub.href}
                          className={
                            (sub as SrxSubItem).isCurrent
                              ? "is-current"
                              : undefined
                          }
                        >
                          {sub.label}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <a key={item.href + item.label} href={item.href}>
                  {item.label}
                </a>
              )
            )}
          </nav>
        </div>
      </div>

      <main className="srx-tc-main">
        {/* 1. Hero Banner */}
        <section className="srx-tc-hero">
          <div className="sra-inner">
            <h1>
              Legal Terms <br />
              Conditions
            </h1>
            <a href="#termsOfService" className="srx-tc-purple-btn">
              Read Terms of Service
            </a>
          </div>
        </section>

        {/* 2. Terms of Service Body */}
        <section id="termsOfService" className="srx-tc-body">
          <div className="sra-inner srx-tc-body__inner">
            <h2>TERMS OF SERVICE</h2>

            <div className="srx-tc-block">
              <h3>Account Terms</h3>
              <ul className="srx-tc-list">
                {ACCOUNT_TERMS.map((term) => (
                  <li key={term}>{term}</li>
                ))}
              </ul>
            </div>

            <div className="srx-tc-block">
              <h3>General Conditions</h3>
              <ul className="srx-tc-list">
                {GENERAL_CONDITIONS.map((cond) => (
                  <li key={cond.label}>
                    <strong>{cond.label}:</strong> {cond.text}
                  </li>
                ))}
              </ul>
            </div>

            <div className="srx-tc-block">
              <h3>Payment Terms</h3>
              <ul className="srx-tc-list">
                <li>
                  <strong>Cash on Delivery:</strong> Cash on Delivery facility is
                  not available for international shipments. Seller has to provide
                  alternate on case to case basis in aid of clearing the shipment
                  in manner to close them, In absence of revert and hold limit
                  cross shipment will be destroyed and all charges will be
                  billed to the seller account if applicable.
                </li>
              </ul>
            </div>

            <div className="srx-tc-block">
              <h3>Liability Terms</h3>
              <ul className="srx-tc-list">
                <li>
                  SHIPROCKET liability for the shipment shall be as per below
                  table. There is no liability for damaged shipments. User will
                  be liable to accept the final status of the shipment as given
                  by SHIPROCKET.
                </li>
              </ul>

              <div className="srx-tc-table-wrap">
                <table className="srx-tc-table">
                  <thead>
                    <tr>
                      <th>S. No</th>
                      <th>Merchant Category</th>
                      <th>Loss Liability</th>
                    </tr>
                  </thead>
                  <tbody>
                    {SHIPROCKET_LIABILITY_ROWS.map((row) => (
                      <tr key={row.sno}>
                        <td>{row.sno}</td>
                        <td>
                          <div className="srx-tc-cat-cell">
                            {row.logoSrc && (
                              <img src={row.logoSrc} alt={row.categoryLabel} />
                            )}
                            <span>{row.categoryLabel}</span>
                          </div>
                        </td>
                        <td>{row.lossLiability}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <h4 className="srx-tc-subhead">3PL Liability</h4>
              <div className="srx-tc-table-wrap">
                <table className="srx-tc-table">
                  <thead>
                    <tr>
                      <th>S. No</th>
                      <th>Merchant Category</th>
                      <th>Loss Liability</th>
                    </tr>
                  </thead>
                  <tbody>
                    {THIRD_PARTY_LIABILITY_ROWS.map((row) => (
                      <tr key={row.sno}>
                        <td>{row.sno}</td>
                        <td>{row.categoryLabel}</td>
                        <td>{row.lossLiability}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <ul className="srx-tc-list srx-tc-mt-md">
                <li>
                  <strong>SecureX:</strong> The User may secure the shipments
                  being shipped through Shiprocket by availing SecureX services
                  by paying certain additional charges as visible on the Merchant
                  panel. Further, the User shall note that the Terms &amp;
                  Conditions available under the SecureX services shall be
                  binding on the User and all cases and claims shall be governed
                  as per the Terms &amp; Conditions. In case the Claim is
                  rejected for any reason whatsoever, Shiprocket shall not be
                  liable for any loss claim.
                </li>
              </ul>
            </div>

            <div className="srx-tc-block">
              <h3>Miscellaneous</h3>
              <p>
                In addition to the above, SHIPROCKET shall have a right to
                add/modify the SOPs and SLAs as per its courier/logistic
                vendor’s requirements to the User (from time to time), which
                shall be strictly followed by the User. For avoidance of doubt, it
                is clarified that the referred SOPs and SLAs shall form an
                integral part of this Agreement and any breach thereof will be
                construed as a breach of this Agreement.
              </p>
            </div>

            <div className="srx-tc-download">
              <a
                href="https://www.shiprocket.in/wp-content/uploads/2025/02/Shiprocket-Merchant-Agreement-CBT.pdf"
                className="srx-tc-purple-btn"
                target="_blank"
                rel="noopener noreferrer"
              >
                Download Shiprocket Agreement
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

export default ShiprocketXTermsPage;
