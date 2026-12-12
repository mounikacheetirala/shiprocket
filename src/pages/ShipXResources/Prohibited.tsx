import SiteFooter from "../../components/Layout/SiteFooter";
import SiteHeader from "../../components/Layout/SiteHeader";
import React, { useEffect, useState } from "react";
import "./Prohibited.css";

interface SrxSubItem {
  label: string;
  href: string;
  isCurrent?: boolean;
  children?: { label: string; href: string }[];
}

interface ProhibitedGoodItem {
  id: string;
  name: string;
  details: string;
  iconSrc: string;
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
      {
        label: "Prohibited Goods",
        href: "/shiprocketx/prohibited-items",
      },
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
      },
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

const PROHIBITED_ITEMS: ProhibitedGoodItem[] = [
  {
    id: "aerosols",
    name: "Aerosols",
    details: "Spray paints, air fresheners, etc",
    iconSrc: "/wp-content/uploads/2023/04/Aerosols2x.png",
  },
  {
    id: "alcohol",
    name: "Alcoholic beverages",
    details: "containing more than 70% alcohol by volume (ABV)",
    iconSrc: "/wp-content/uploads/2023/04/Image-2.png",
  },
  {
    id: "ammunition",
    name: "Ammunition",
    details:
      "Excluding lead pellets and other airgun and airsoft projectiles",
    iconSrc: "/wp-content/uploads/2023/04/Ammunition2x.png",
  },
  {
    id: "batteries",
    name: "Batteries",
    details:
      "Including wet spillable lead acid/lead alkaline batteries (such as car batteries)",
    iconSrc: "/wp-content/uploads/2023/04/Batteries2x.png",
  },
  {
    id: "biological",
    name: "Biological Specimens",
    details:
      "Diagnostic specimens including urine, blood, faeces and animal remains",
    iconSrc: "/wp-content/uploads/2023/04/Biological-Specimens2x.png",
  },
  {
    id: "clinical-waste",
    name: "Clinical & Medical Waste",
    details: "E.g. contaminated dressings, bandages and needles",
    iconSrc: "/wp-content/uploads/2023/04/Clinical-Medical-Waste2x.png",
  },
  {
    id: "controlled-drugs",
    name: "Controlled drugs and narcotics",
    details: "Such as cannabis, cocaine, heroin, LSD, opium and amyl nitrate",
    iconSrc:
      "/wp-content/uploads/2023/04/Controlled-drugs-and-narcotics2x.png",
  },
  {
    id: "corrosives",
    name: "Corrosives",
    details:
      "Including dyes, acids, corrosive paint and rust removers, caustic soda, mercury and gallium metal",
    iconSrc: "/wp-content/uploads/2023/04/Corrosives2x.png",
  },
  {
    id: "environmental-waste",
    name: "Environmental waste",
    details: "Including used batteries and used engine oil",
    iconSrc: "/wp-content/uploads/2023/04/Environmental-waste2x.png",
  },
  {
    id: "explosives",
    name: "Explosives",
    details: "Including fireworks, flares, blasting caps, party poppers",
    iconSrc: "/wp-content/uploads/2023/04/explosives2x.png",
  },
  {
    id: "flammable-liquids",
    name: "Flammable liquids",
    details:
      "Including petroleum, lighter fluid, certain adhesives, solvent based paints, wood varnish, enamels, acetone & all nail varnish removers",
    iconSrc: "/wp-content/uploads/2023/04/Flammable-liquids2x.png",
  },
  {
    id: "flammable-solids",
    name: "Flammable solids",
    details:
      "Including magnesium, phosphorous, potassium, sodium, zinc powder and firelighters",
    iconSrc: "/wp-content/uploads/2023/04/flammable-combustible2x.png",
  },
  {
    id: "gases",
    name: "Gases",
    details:
      "Including new, used and empty gas cylinders, ethane, butane, refills for lighters, fire extinguishers and scuba tanks, life jackets, nitrogen dioxide and carbon dioxide canisters including culinary foaming devices and soda stream",
    iconSrc: "/wp-content/uploads/2023/04/Gases2x.png",
  },
  {
    id: "hoverboards",
    name: "Hoverboards",
    details:
      "Including any type of rechargeable battery-powered: self-balancing scooter, mono-wheel, stand-up unicycle or electric skateboard",
    iconSrc: "/wp-content/uploads/2023/04/hoverboards@2x.png",
  },
  {
    id: "infectious-substances",
    name: "Infectious substances and pathogens",
    details:
      "As classified in latest edition of the Technical Instructions for Safe Transport of Dangerous Goods by Air published by the International Civil Aviation Organization",
    iconSrc:
      "/wp-content/uploads/2023/04/Infectious-substances-and-pathogens2x.png",
  },
  {
    id: "lighters",
    name: "Lighters and refills",
    details:
      "Containing flammable liquid or gas (Including used butane, petrol cigar and cigarette lighters)",
    iconSrc: "/wp-content/uploads/2023/04/Lighters-and-refills2x.png",
  },
  {
    id: "magnetised",
    name: "Magnetised material",
    details:
      "With a field strength of 0.418A/metre or more at a distance of 4.6 metres from the outside of the package",
    iconSrc: "/wp-content/uploads/2023/04/Magnet2x.png",
  },
  {
    id: "oxidizing",
    name: "Oxidizing materials or organic peroxides",
    details:
      "Including disinfectants, nitrates and hair dyes or colourants containing peroxide",
    iconSrc:
      "/wp-content/uploads/2023/04/Oxidizing-materials-or-organic2x.png",
  },
  {
    id: "pesticides",
    name: "Pesticides",
    details:
      "E.g. weedkiller and any chemical used to kill pests and insects including fly sprays",
    iconSrc: "/wp-content/uploads/2023/04/fertilizers-pesticides@2x.png",
  },
  {
    id: "perishable-food",
    name: "Foodstuff/ Perishable",
    details:
      "Food & beverages requiring refrigeration and other environmental control.",
    iconSrc: "/wp-content/uploads/2023/04/perishable-food@2x.png",
  },
  {
    id: "gambling",
    name: "Gambling Devices",
    details:
      "Lottery tickets and gambling devices where prohibited by national, provincial, state or local law",
    iconSrc: "/wp-content/uploads/2023/04/gambling@2x.png",
  },
  {
    id: "remains",
    name: "Remains",
    details: "Corpses, cremated or disinterred remains",
    iconSrc: "/wp-content/uploads/2023/04/human-remains@2x.png",
  },
  {
    id: "perfumes",
    name: "Perfumes and aftershaves",
    details: "Including eau de parfum and eau de toilette",
    iconSrc: "/wp-content/uploads/2023/04/Perfumes-and-aftershaves2x.png",
  },
  {
    id: "pornographic",
    name: "Pornographic Materials",
    details: "In any digital or analog form (CD, Cassettes, magazines and USBs)",
    iconSrc: "/wp-content/uploads/2023/04/Pornographic-Materials2x.png",
  },
  {
    id: "radioactive",
    name: "Radioactive materials & samples",
    details: "Classified as dangerous goods such as luminous dials from aircraft",
    iconSrc:
      "/wp-content/uploads/2023/04/Radioactive-materials-samples2x.png",
  },
  {
    id: "weapons",
    name: "Weapons",
    details:
      "Including Section 5 firearms, CS gas and pepper sprays, flick knives and other knives that are banned under UK laws, tasers and stun guns",
    iconSrc: "/wp-content/uploads/2023/04/Weapons2x.png",
  },
  {
    id: "solvent-based",
    name: "Solvent-based solutions",
    details: "Paints, wood varnishes and enamels",
    iconSrc: "/wp-content/uploads/2023/04/Solvent-based-solutions2x.png",
  },
  {
    id: "poisons",
    name: "Poisons",
    details:
      "Toxic liquids, solids and gases including substances that are liable to cause death or injury if swallowed or inhaled or by skin contact, including arsenic, cyanide, fluorine, rat poison",
    iconSrc: "/wp-content/uploads/2023/04/poison2x.png",
  },
];

const Prohibited: React.FC = () => {
  const [openSubMenu, setOpenSubMenu] = useState<string | null>(null);
  const [selectedItem, setSelectedItem] = useState<ProhibitedGoodItem | null>(
    null
  );

  useEffect(() => {
    document.title = "Prohibited Goods in eCommerce Exports - Shiprocket X";
  }, []);

  const scrollToProducts = () => {
    const el = document.getElementById("srxProductsSection");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div id="page" className="srx-pi-page submenuEnable">
      {/* Sticky Main Header */}
      <SiteHeader />

      {/* ShiprocketX Sub-Navigation Bar */}
      <div className="srx-pi-subbar">
        <div className="sra-inner srx-pi-subbar__inner">
          <a href="/products/shiprocketx" className="srx-pi-subbar__brand">
            <img
              src="https://sr-website.shiprocket.in/wp-content/uploads/2024/05/SRX-1.svg"
              alt="SRX"
              width={1713}
              height={401}
            />
          </a>

          <nav
            className="srx-pi-subbar__nav"
            aria-label="ShiprocketX Navigation"
          >
            {SRX_SUB_ITEMS.map((item) =>
              item.children ? (
                <div
                  key={item.label}
                  className={`srx-pi-subbar__dropdown ${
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
                    <div className="srx-pi-subbar__menu">
                      {item.children.map((sub) => (
                        <a key={sub.href} href={sub.href}>
                          {sub.label}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <a
                  key={item.href + item.label}
                  href={item.href}
                  className={item.isCurrent ? "is-current" : undefined}
                  aria-current={item.isCurrent ? "page" : undefined}
                >
                  {item.label}
                </a>
              )
            )}
          </nav>
        </div>
      </div>

      <main className="srx-pi-main">
        {/* 1. Hero Banner */}
        <section className="srx-pi-hero">
          <div className="sra-inner srx-pi-hero__grid">
            <div className="srx-pi-hero__copy">
              <h1>
                <span>Prohibited</span> And Restricted <span>Items</span>
              </h1>
              <h5>
                <span>
                  Products Not Allowed To Export Across Borders From India
                </span>
              </h5>
              <button
                type="button"
                className="srx-pi-purple-btn"
                onClick={scrollToProducts}
              >
                View Products
              </button>
            </div>
            <div className="srx-pi-hero__media">
              <img
                src="/wp-content/uploads/2023/04/bgBannerXProhibited.png"
                alt="Prohibited and restricted items"
              />
            </div>
          </div>
        </section>

        {/* 2. Policy Overview */}
        <section className="srx-pi-about">
          <div className="sra-inner">
            <p>
              The following items and any similar items to the ones listed are
              prohibited from shipping internationally to foreign countries. In
              case of shipping any of these can result in prosecution, heavy
              fines or imprisonment. All dangerous goods as defined by the
              International Air Transport Association (IATA) are prohibited from
              exporting, unless received special allowance in advance.
            </p>
            <p>
              Please note that this list is not exhaustive and has been compiled
              as per updates from our carrier partners, but the regulations
              regarding cross-border restrictions are always subject to changes.
            </p>
            <p className="srx-pi-updated">
              <strong>Last Updated: 25 July 2022</strong>
            </p>
          </div>
        </section>

        {/* 3. Prohibited Items Cards Grid */}
        <section id="srxProductsSection" className="srx-pi-products">
          <div className="sra-inner">
            <ul className="srx-pi-grid">
              {PROHIBITED_ITEMS.map((item) => {
                const active = selectedItem?.id === item.id;
                return (
                  <li
                    key={item.id}
                    className={`srx-pi-card ${active ? "is-selected" : ""}`}
                    onClick={() =>
                      setSelectedItem((prev) =>
                        prev?.id === item.id ? null : item
                      )
                    }
                  >
                    <img src={item.iconSrc} alt="" />
                    <h3>{item.name}</h3>
                    <p className="srx-pi-card__hint">{item.details}</p>
                  </li>
                );
              })}
            </ul>

            {selectedItem && (
              <div className="srx-pi-detail-bar" role="status">
                <div>
                  <strong>{selectedItem.name}:</strong> {selectedItem.details}
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedItem(null)}
                >
                  Dismiss ✕
                </button>
              </div>
            )}
          </div>
        </section>

        {/* 4. Customs & Restricted Goods Note */}
        <section className="srx-pi-note">
          <div className="sra-inner">
            <div className="srx-pi-note__box">
              <strong>Note:</strong>
              <p>
                Shipment of some items may depend on the customs of the country
                you are shipping to. Additionally, goods made in overseas
                prisons, counterfeit goods; vulnerable goods such as ceramics,
                china, crystal, glass, mirrors, porcelain, marble are also
                prohibited from shipping.
              </p>
            </div>
          </div>
        </section>

        {/* 5. CTA Section */}
        <section className="srx-pi-cta">
          <div className="sra-inner">
            <div className="srx-pi-cta__box">
              <h2>
                Have Further <br />
                Concerns?
              </h2>
              <a
                href="/products/shiprocketx"
                className="srx-pi-grad-btn"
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

export default Prohibited;
