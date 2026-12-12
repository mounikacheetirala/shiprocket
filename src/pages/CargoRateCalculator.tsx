import SiteFooter from "../components/Layout/SiteFooter";
import SiteHeader from "../components/Layout/SiteHeader";
import React, { useState } from "react";
import "../styles/CargoRateCalculator.css";

interface ReachStatCard {
  icon: string;
  title: string;
}

interface CargoBlogItem {
  title: string;
  categories: { name: string; href: string }[];
  image: string;
  url: string;
}

interface CargoFaqItem {
  id: string;
  question: string;
  answer: string;
}

interface CargoRateOption {
  partner: string;
  mode: string;
  pickupBy: string;
  tat: string;
  rate: number;
}

const REACH_STATS: ReachStatCard[] = [
  {
    icon: "https://cargo.shiprocket.in/wp-content/uploads/2024/09/Frame-9.svg",
    title: "₹6/kg initial rates*",
  },
  {
    icon: "https://cargo.shiprocket.in/wp-content/uploads/2024/09/Pan-India-network.svg",
    title: "24,000+ pin codes covered",
  },
  {
    icon: "https://cargo.shiprocket.in/wp-content/uploads/2024/09/Frame-10.svg",
    title: "Upto 40% reduction in cost",
  },
  {
    icon: "https://cargo.shiprocket.in/wp-content/uploads/2024/09/Cheap-Rates.svg",
    title: "50K+ tonnes PTL delivered",
  },
  {
    icon: "https://cargo.shiprocket.in/wp-content/uploads/2024/09/Personalized-experiences-for-your-buyer.svg",
    title: "2,000+ happy clients",
  },
];

const PARTNER_LOGOS: string[] = [
  "https://cargo.shiprocket.in/wp-content/uploads/2024/01/fpl-icon-1.webp",
  "https://cargo.shiprocket.in/wp-content/uploads/2024/01/fpl-icon-2.webp",
  "https://cargo.shiprocket.in/wp-content/uploads/2024/01/fpl-icon-3.webp",
  "https://cargo.shiprocket.in/wp-content/uploads/2024/01/fpl-icon-4.webp",
  "https://cargo.shiprocket.in/wp-content/uploads/2024/01/fpl-icon-5.webp",
  "https://cargo.shiprocket.in/wp-content/uploads/2024/01/fpl-icon-6.webp",
  "https://cargo.shiprocket.in/wp-content/uploads/2024/01/fpl-icon-7.webp",
  "https://cargo.shiprocket.in/wp-content/uploads/2024/01/fpl-icon-8.webp",
  "https://cargo.shiprocket.in/wp-content/uploads/2024/01/fpl-icon-9.webp",
  "https://cargo.shiprocket.in/wp-content/uploads/2024/01/fpl-icon-10.webp",
  "https://cargo.shiprocket.in/wp-content/uploads/2024/01/fpl-icon-11.webp",
  "https://cargo.shiprocket.in/wp-content/uploads/2024/01/fpl-icon-12.webp",
  "https://cargo.shiprocket.in/wp-content/uploads/2024/01/fpl-icon-13.webp",
];

const TRANSFORM_BULLETS: string[] = [
  "Tech-enabled shipping solution",
  "Extensive coverage",
  "Upto 40% savings",
  "Smart AI recommendations",
  "Diverse carrier options",
  "Real-time tracking",
];

const CARGO_BLOGS: CargoBlogItem[] = [
  {
    title: "5 Best Sites to Ship Bulk Orders",
    categories: [
      {
        name: "B2B Bulk Shipping",
        href: "https://cargo.shiprocket.in/blog/category/b2b-bulk-shipping/",
      },
    ],
    image: "https://cargo.shiprocket.in/wp-content/uploads/2023/05/2.webp",
    url: "https://cargo.shiprocket.in/blog/best-sites-to-ship-bulk-orders-strong/",
  },
  {
    title: "5 Common B2B Shipping Mistakes That Businesses Must Avoid",
    categories: [
      {
        name: "B2B Shipping",
        href: "https://cargo.shiprocket.in/blog/category/b2b-shipping/",
      },
      {
        name: "Cargo Shipping",
        href: "https://cargo.shiprocket.in/blog/category/cargo-shipping/",
      },
    ],
    image: "https://cargo.shiprocket.in/wp-content/uploads/2022/12/23.webp",
    url: "https://cargo.shiprocket.in/blog/b2b-shipping-mistakes/",
  },
  {
    title: "5 B2B Logistics Technology Trends to Lookout for in 2026 [UPDATED]",
    categories: [
      {
        name: "B2B Logistics",
        href: "https://cargo.shiprocket.in/blog/category/b2b-logistics/",
      },
      {
        name: "B2B Trends",
        href: "https://cargo.shiprocket.in/blog/category/b2b-trends/",
      },
    ],
    image:
      "https://cargo.shiprocket.in/wp-content/uploads/2022/11/B2B-Logistics-Technology-Trends.webp",
    url: "https://cargo.shiprocket.in/blog/b2b-logistics-technology/",
  },
];

const CARGO_FAQS: CargoFaqItem[] = [
  {
    id: "faq-question-1772174308136",
    question: "What is Shiprocket Cargo?",
    answer:
      "A product of Shiprocket, Shiprocket Cargo offers bulk and cargo shipping services to eCommerce sellers.",
  },
  {
    id: "faq-question-1772174346023",
    question: "How can I start shipping with Shiprocket Cargo?",
    answer:
      "Login on the Shiprocket panel using your phone number and choose Shiprocket Cargo from the app switcher to start shipping with us.",
  },
  {
    id: "faq-question-1772174365382",
    question: "Do I have to pay for the Shiprocket panel?",
    answer:
      "No, our panel is free of cost. You will just have to pay for the shipping services that you use.",
  },
  {
    id: "faq-question-1772174385822",
    question: "Can I track my shipments with Shiprocket Cargo?",
    answer:
      "Yes, you can track your shipments on our panel. You can also send shipping updates to the receiver.",
  },
  {
    id: "faq-question-1772174404590",
    question: "How can I contact customer support of Shiprocket Cargo?",
    answer:
      "You can connect with our customer support team on 9211040202 or via email at cargosupport@shiprocket.com.",
  },
];

type CalcTabKey = "cargo" | "domestic" | "international" | "quick";

const CargoRatesCalculator: React.FC = () => {
  const [activeTab, setActiveTab] = useState<CalcTabKey>("cargo");

  // Cargo tab state
  const [cargoPickup, setCargoPickup] = useState<string>("");
  const [cargoDestination, setCargoDestination] = useState<string>("");
  const [cargoWeight, setCargoWeight] = useState<string>("");
  const [cargoBoxes, setCargoBoxes] = useState<string>("1");
  const [cargoResults, setCargoResults] = useState<CargoRateOption[] | null>(
    null
  );
  const [cargoSortBy, setCargoSortBy] = useState<"price" | "time">("price");

  // Domestic tab state
  const [domPickup, setDomPickup] = useState<string>("");
  const [domDestination, setDomDestination] = useState<string>("");
  const [domWeight, setDomWeight] = useState<string>("");
  const [domPayMode, setDomPayMode] = useState<"0" | "1">("0");
  const [domValue, setDomValue] = useState<string>("2000");
  const [domResults, setDomResults] = useState<CargoRateOption[] | null>(null);

  // International tab state
  const [intPickup, setIntPickup] = useState<string>("");
  const [intCountry, setIntCountry] = useState<string>("United States");
  const [intWeight, setIntWeight] = useState<string>("");
  const [intLength, setIntLength] = useState<string>("");
  const [intWidth, setIntWidth] = useState<string>("");
  const [intHeight, setIntHeight] = useState<string>("");
  const [intResults, setIntResults] = useState<CargoRateOption[] | null>(null);

  // Quick tab state
  const [quickPickup, setQuickPickup] = useState<string>("");
  const [quickDelivery, setQuickDelivery] = useState<string>("");
  const [quickVehicle, setQuickVehicle] = useState<string>("2");
  const [quickValue, setQuickValue] = useState<string>("");
  const [quickResults, setQuickResults] = useState<CargoRateOption[] | null>(
    null
  );

  const [openFaqId, setOpenFaqId] = useState<string>(CARGO_FAQS[0].id);

  const handleCalculateCargo = () => {
    const kg = Math.max(20, parseFloat(cargoWeight) || 25);
    const boxes = Math.max(1, parseInt(cargoBoxes, 10) || 1);
    const basePerKg = Math.max(6, 11 - Math.min(4, Math.floor(kg / 100)));
    const options: CargoRateOption[] = [
      {
        partner: "Shiprocket Cargo PTL",
        mode: "Surface",
        pickupBy: "Tomorrow",
        tat: "3-5 Days",
        rate: Math.round(kg * basePerKg + boxes * 25),
      },
      {
        partner: "Delhivery Freight",
        mode: "Surface",
        pickupBy: "Tomorrow",
        tat: "4-6 Days",
        rate: Math.round(kg * (basePerKg + 1.2) + boxes * 30),
      },
      {
        partner: "Blue Dart Cargo",
        mode: "Express Surface",
        pickupBy: "Same Day",
        tat: "2-3 Days",
        rate: Math.round(kg * (basePerKg + 3.5) + boxes * 40),
      },
      {
        partner: "Gati B2B Express",
        mode: "Surface",
        pickupBy: "Tomorrow",
        tat: "3-4 Days",
        rate: Math.round(kg * (basePerKg + 0.8) + boxes * 20),
      },
    ];
    setCargoResults(options);
  };

  const handleResetCargo = () => {
    setCargoPickup("");
    setCargoDestination("");
    setCargoWeight("");
    setCargoBoxes("1");
    setCargoResults(null);
  };

  const handleCalculateDomestic = () => {
    const kg = Math.max(0.5, parseFloat(domWeight) || 0.5);
    const codFee = domPayMode === "1" ? 35 : 0;
    setDomResults([
      {
        partner: "Xpressbees Surface",
        mode: "Surface",
        pickupBy: "Tomorrow",
        tat: "2-4 Days",
        rate: Math.round(62 + kg * 26 + codFee),
      },
      {
        partner: "Delhivery Surface",
        mode: "Surface",
        pickupBy: "Tomorrow",
        tat: "2-3 Days",
        rate: Math.round(68 + kg * 28 + codFee),
      },
      {
        partner: "Blue Dart Air",
        mode: "Air",
        pickupBy: "Today",
        tat: "1-2 Days",
        rate: Math.round(96 + kg * 48 + codFee),
      },
    ]);
  };

  const handleCalculateInternational = () => {
    const actual = Math.max(0.5, parseFloat(intWeight) || 0.5);
    const l = parseFloat(intLength) || 0;
    const w = parseFloat(intWidth) || 0;
    const h = parseFloat(intHeight) || 0;
    const vol = l > 0 && w > 0 && h > 0 ? (l * w * h) / 5000 : 0;
    const chargeable = Math.max(actual, vol);
    setIntResults([
      {
        partner: "ShiprocketX Economy",
        mode: "Air",
        pickupBy: "Tomorrow",
        tat: "6-9 Days",
        rate: Math.round(1450 + chargeable * 780),
      },
      {
        partner: "DHL Express Worldwide",
        mode: "Air",
        pickupBy: "Same Day",
        tat: "3-5 Days",
        rate: Math.round(1950 + chargeable * 1040),
      },
    ]);
  };

  const handleCalculateQuick = () => {
    const vMult =
      quickVehicle === "4" ? 185 : quickVehicle === "3" ? 115 : 48;
    setQuickResults([
      {
        partner: "Shiprocket Quick Express",
        mode: "Hyperlocal",
        pickupBy: "15 mins",
        tat: "Same Day",
        rate: vMult,
      },
      {
        partner: "Shadowfax Hyperlocal",
        mode: "Hyperlocal",
        pickupBy: "20 mins",
        tat: "Same Day",
        rate: Math.round(vMult * 1.12),
      },
    ]);
  };

  const sortedCargoOptions = cargoResults
    ? [...cargoResults].sort((a, b) =>
        cargoSortBy === "price" ? a.rate - b.rate : a.tat.localeCompare(b.tat)
      )
    : null;

  return (
    <div id="page" className="src-page submenuEnable">
      {/* Primary Top Header */}
      <SiteHeader />

      {/* Sticky Sub-Navigation Bar for Shiprocket Cargo */}
      <div className="src-subbar">
        <div className="sra-inner src-subbar__inner">
          <a href="/products/cargo" className="src-subbar__brand">
            <img
              src="https://cargo.shiprocket.in/wp-content/uploads/2023/11/sr-cargo.svg"
              alt="sr-cargo"
              width={146}
              height={62}
            />
          </a>
          <nav className="src-subbar__nav" aria-label="Cargo Navigation">
            <a href="https://cargo.shiprocket.in/blog/">Blog</a>
            <a
              href="/cargo-rate-calculator"
              className="is-active"
              aria-current="page"
            >
              Rate Calculator
            </a>
            <a href="/track-cargo">Track Cargo</a>
            <a
              href="https://app.shiprocket.in/login?source=rb"
              target="_blank"
              rel="noopener noreferrer"
              className="src-subbar__login"
            >
              Login
            </a>
          </nav>
        </div>
      </div>

      <main className="src-main">
        {/* 1. Hero Banner + Tabbed Rate Calculator */}
        <section className="src-hero">
          <div className="sra-inner src-hero__copy">
            <h1>
              <span className="src-gradient-text">
                Get Accurate Shipping
              </span>{" "}
              Rates Instantly
            </h1>
            <p>
              Easily estimate shipping charges for your heavy and bulk shipments
              using our comprehensive bulk shipping rate calculator.
            </p>
          </div>
        </section>

        <section className="src-calc-wrap">
          <div className="sra-inner">
            <div className="src-calc-box">
              <div className="src-tabs" role="tablist">
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === "cargo"}
                  className={`src-tab ${activeTab === "cargo" ? "is-active" : ""}`}
                  onClick={() => setActiveTab("cargo")}
                >
                  <img
                    src="https://cargo.shiprocket.in/wp-content/plugins/sr-shipping-calc/images/cargo.svg"
                    alt="img"
                  />
                  Cargo
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === "domestic"}
                  className={`src-tab ${
                    activeTab === "domestic" ? "is-active" : ""
                  }`}
                  onClick={() => setActiveTab("domestic")}
                >
                  <img
                    src="https://cargo.shiprocket.in/wp-content/plugins/sr-shipping-calc/images/domestic.svg"
                    alt="img"
                  />
                  Domestic
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === "international"}
                  className={`src-tab ${
                    activeTab === "international" ? "is-active" : ""
                  }`}
                  onClick={() => setActiveTab("international")}
                >
                  <img
                    src="https://cargo.shiprocket.in/wp-content/plugins/sr-shipping-calc/images/international.svg"
                    alt="img"
                  />
                  International
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === "quick"}
                  className={`src-tab ${activeTab === "quick" ? "is-active" : ""}`}
                  onClick={() => setActiveTab("quick")}
                >
                  <img
                    src="https://cargo.shiprocket.in/wp-content/plugins/sr-shipping-calc/images/quick.svg"
                    alt="img"
                  />
                  Quick
                </button>
              </div>

              <p className="src-tab-sub">
                {activeTab === "cargo" &&
                  "Get bulk and heavy shipment rates across delivery partners."}
                {activeTab === "domestic" &&
                  "Compare courier rates for shipments within India."}
                {activeTab === "international" &&
                  "Compare courier rates for shipments from India to the world."}
                {activeTab === "quick" &&
                  "Compare hyperlocal delivery rates by vehicle type."}
              </p>

              {/* Cargo Tab Panel */}
              {activeTab === "cargo" && (
                <div className="src-panel">
                  <div className="src-form-side">
                    <div className="src-grid">
                      <div className="src-field">
                        <label>
                          Pickup Pincode <span>*</span>
                        </label>
                        <input
                          type="number"
                          placeholder="Enter pickup pincode"
                          value={cargoPickup}
                          onChange={(e) =>
                            setCargoPickup(e.target.value.slice(0, 6))
                          }
                        />
                      </div>

                      <div className="src-field">
                        <label>
                          Destination Pincode <span>*</span>
                        </label>
                        <input
                          type="number"
                          placeholder="Enter destination pincode"
                          value={cargoDestination}
                          onChange={(e) =>
                            setCargoDestination(e.target.value.slice(0, 6))
                          }
                        />
                      </div>

                      <div className="src-field">
                        <label>
                          Total Weight <span>*</span>
                        </label>
                        <div className="src-suffix">
                          <input
                            type="number"
                            placeholder="Enter total weight"
                            min={0.5}
                            max={6000}
                            value={cargoWeight}
                            onChange={(e) => setCargoWeight(e.target.value)}
                          />
                          <span>kg</span>
                        </div>
                      </div>

                      <div className="src-field">
                        <label>
                          Boxes <span>*</span>
                        </label>
                        <input
                          type="number"
                          placeholder="Number of boxes"
                          min={1}
                          max={1000}
                          value={cargoBoxes}
                          onChange={(e) => setCargoBoxes(e.target.value)}
                        />
                      </div>
                    </div>

                    <div className="src-actions">
                      <button
                        type="button"
                        className="src-primary-btn"
                        onClick={handleCalculateCargo}
                      >
                        Calculate rates
                      </button>
                      <button
                        type="button"
                        className="src-ghost-btn"
                        onClick={handleResetCargo}
                      >
                        Reset
                      </button>
                    </div>
                  </div>

                  <div className="src-result-side">
                    {sortedCargoOptions ? (
                      <div className="src-results-list">
                        <div className="src-results-bar">
                          <span>
                            {sortedCargoOptions.length} cargo options · from{" "}
                            <strong>
                              ₹
                              {Math.min(
                                ...sortedCargoOptions.map((o) => o.rate)
                              )}
                            </strong>
                          </span>
                          <div className="src-sort-btns">
                            <button
                              type="button"
                              className={
                                cargoSortBy === "price" ? "active" : ""
                              }
                              onClick={() => setCargoSortBy("price")}
                            >
                              Price
                            </button>
                            <button
                              type="button"
                              className={cargoSortBy === "time" ? "active" : ""}
                              onClick={() => setCargoSortBy("time")}
                            >
                              Delivery
                            </button>
                          </div>
                        </div>
                        {sortedCargoOptions.map((opt) => (
                          <div key={opt.partner} className="src-result-card">
                            <div>
                              <strong>{opt.partner}</strong>
                              <small>{opt.mode}</small>
                            </div>
                            <div className="src-result-meta">
                              <span>Pickup: {opt.pickupBy}</span>
                              <span>TAT: {opt.tat}</span>
                              <strong>₹{opt.rate}</strong>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="src-placeholder">
                        <strong>Live rates appear here</strong>
                        <p>
                          Calculate once — after that, prices update
                          automatically as you edit.
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Domestic Tab Panel */}
              {activeTab === "domestic" && (
                <div className="src-panel">
                  <div className="src-form-side">
                    <div className="src-grid">
                      <div className="src-field">
                        <label>
                          Pick-up Area Pincode <span>*</span>
                        </label>
                        <input
                          type="number"
                          placeholder="6-digit pincode"
                          value={domPickup}
                          onChange={(e) =>
                            setDomPickup(e.target.value.slice(0, 6))
                          }
                        />
                      </div>
                      <div className="src-field">
                        <label>
                          Delivery Area Pincode <span>*</span>
                        </label>
                        <input
                          type="number"
                          placeholder="6-digit pincode"
                          value={domDestination}
                          onChange={(e) =>
                            setDomDestination(e.target.value.slice(0, 6))
                          }
                        />
                      </div>
                      <div className="src-field">
                        <label>
                          Weight <span>*</span>
                        </label>
                        <div className="src-suffix">
                          <input
                            type="number"
                            step="0.1"
                            placeholder="Enter weight"
                            value={domWeight}
                            onChange={(e) => setDomWeight(e.target.value)}
                          />
                          <span>kg</span>
                        </div>
                      </div>
                      <div className="src-field">
                        <label>
                          Payment Mode <span>*</span>
                        </label>
                        <div className="src-radio-row">
                          <label>
                            <input
                              type="radio"
                              name="domPay"
                              checked={domPayMode === "0"}
                              onChange={() => setDomPayMode("0")}
                            />
                            <span>Prepaid</span>
                          </label>
                          <label>
                            <input
                              type="radio"
                              name="domPay"
                              checked={domPayMode === "1"}
                              onChange={() => setDomPayMode("1")}
                            />
                            <span>Cash on Delivery</span>
                          </label>
                        </div>
                      </div>
                      <div className="src-field">
                        <label>Shipment Value</label>
                        <div className="src-suffix">
                          <input
                            type="number"
                            placeholder="2000"
                            value={domValue}
                            onChange={(e) => setDomValue(e.target.value)}
                          />
                          <span>₹</span>
                        </div>
                      </div>
                    </div>
                    <div className="src-actions">
                      <button
                        type="button"
                        className="src-primary-btn"
                        onClick={handleCalculateDomestic}
                      >
                        Calculate rates
                      </button>
                      <button
                        type="button"
                        className="src-ghost-btn"
                        onClick={() => setDomResults(null)}
                      >
                        Reset
                      </button>
                    </div>
                  </div>
                  <div className="src-result-side">
                    {domResults ? (
                      <div className="src-results-list">
                        {domResults.map((opt) => (
                          <div key={opt.partner} className="src-result-card">
                            <div>
                              <strong>{opt.partner}</strong>
                              <small>{opt.mode}</small>
                            </div>
                            <div className="src-result-meta">
                              <span>TAT: {opt.tat}</span>
                              <strong>₹{opt.rate}</strong>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="src-placeholder">
                        <strong>Live rates appear here</strong>
                        <p>
                          Calculate once — after that, prices update
                          automatically as you edit.
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* International Tab Panel */}
              {activeTab === "international" && (
                <div className="src-panel">
                  <div className="src-form-side">
                    <div className="src-grid">
                      <div className="src-field">
                        <label>
                          Pick-up Area Pincode <span>*</span>
                        </label>
                        <input
                          type="number"
                          placeholder="6-digit pincode"
                          value={intPickup}
                          onChange={(e) =>
                            setIntPickup(e.target.value.slice(0, 6))
                          }
                        />
                      </div>
                      <div className="src-field">
                        <label>
                          Destination Country <span>*</span>
                        </label>
                        <input
                          type="text"
                          placeholder="Search country"
                          value={intCountry}
                          onChange={(e) => setIntCountry(e.target.value)}
                        />
                      </div>
                      <div className="src-field">
                        <label>
                          Weight <span>*</span>
                        </label>
                        <div className="src-suffix">
                          <input
                            type="number"
                            step="0.1"
                            placeholder="Enter weight"
                            value={intWeight}
                            onChange={(e) => setIntWeight(e.target.value)}
                          />
                          <span>kg</span>
                        </div>
                      </div>
                      <div className="src-field">
                        <label>Dimensions (optional)</label>
                        <div className="src-dims">
                          <input
                            type="number"
                            placeholder="L"
                            value={intLength}
                            onChange={(e) => setIntLength(e.target.value)}
                          />
                          <span>×</span>
                          <input
                            type="number"
                            placeholder="W"
                            value={intWidth}
                            onChange={(e) => setIntWidth(e.target.value)}
                          />
                          <span>×</span>
                          <input
                            type="number"
                            placeholder="H"
                            value={intHeight}
                            onChange={(e) => setIntHeight(e.target.value)}
                          />
                          <small>cm</small>
                        </div>
                      </div>
                    </div>
                    <div className="src-actions">
                      <button
                        type="button"
                        className="src-primary-btn"
                        onClick={handleCalculateInternational}
                      >
                        Calculate rates
                      </button>
                      <button
                        type="button"
                        className="src-ghost-btn"
                        onClick={() => setIntResults(null)}
                      >
                        Reset
                      </button>
                    </div>
                  </div>
                  <div className="src-result-side">
                    {intResults ? (
                      <div className="src-results-list">
                        {intResults.map((opt) => (
                          <div key={opt.partner} className="src-result-card">
                            <div>
                              <strong>{opt.partner}</strong>
                              <small>{opt.mode}</small>
                            </div>
                            <div className="src-result-meta">
                              <span>TAT: {opt.tat}</span>
                              <strong>₹{opt.rate}</strong>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="src-placeholder">
                        <strong>Live rates appear here</strong>
                        <p>
                          Calculate once — after that, prices update
                          automatically as you edit.
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Quick Tab Panel */}
              {activeTab === "quick" && (
                <div className="src-panel">
                  <div className="src-form-side">
                    <div className="src-grid">
                      <div className="src-field">
                        <label>
                          Pick-up Location <span>*</span>
                        </label>
                        <input
                          type="text"
                          placeholder="Enter pick-up location"
                          value={quickPickup}
                          onChange={(e) => setQuickPickup(e.target.value)}
                        />
                      </div>
                      <div className="src-field">
                        <label>
                          Delivery Location <span>*</span>
                        </label>
                        <input
                          type="text"
                          placeholder="Enter delivery location"
                          value={quickDelivery}
                          onChange={(e) => setQuickDelivery(e.target.value)}
                        />
                      </div>
                      <div className="src-field">
                        <label>Vehicle Type &amp; Weight</label>
                        <select
                          value={quickVehicle}
                          onChange={(e) => setQuickVehicle(e.target.value)}
                        >
                          <option value="2">2-Wheeler (Upto 20Kg)</option>
                          <option value="3">3-Wheeler (Upto 500Kg)</option>
                          <option value="4">4-Wheeler (Upto 750Kg)</option>
                        </select>
                      </div>
                      <div className="src-field">
                        <label>Shipment Value (in INR)</label>
                        <div className="src-suffix">
                          <input
                            type="number"
                            placeholder="Enter amount"
                            value={quickValue}
                            onChange={(e) => setQuickValue(e.target.value)}
                          />
                          <span>₹</span>
                        </div>
                      </div>
                    </div>
                    <div className="src-actions">
                      <button
                        type="button"
                        className="src-primary-btn"
                        onClick={handleCalculateQuick}
                      >
                        Calculate rates
                      </button>
                      <button
                        type="button"
                        className="src-ghost-btn"
                        onClick={() => setQuickResults(null)}
                      >
                        Reset
                      </button>
                    </div>
                  </div>
                  <div className="src-result-side">
                    {quickResults ? (
                      <div className="src-results-list">
                        {quickResults.map((opt) => (
                          <div key={opt.partner} className="src-result-card">
                            <div>
                              <strong>{opt.partner}</strong>
                              <small>{opt.mode}</small>
                            </div>
                            <div className="src-result-meta">
                              <span>Pickup: {opt.pickupBy}</span>
                              <strong>₹{opt.rate}</strong>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="src-placeholder">
                        <strong>Live rates appear here</strong>
                        <p>
                          Calculate once — after that, prices update
                          automatically as you edit.
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* 2. Expand Your Business Reach */}
        <section className="src-reach">
          <div className="sra-inner">
            <h2>
              Expand Your{" "}
              <span className="src-gradient-text">Business Reach</span>
            </h2>
            <p className="src-sec-sub">
              Grow your business without breaking the bank with our competitive
              cargo rates and use our Cargo Rate Calculator for bulk and heavy
              shipments.
            </p>
            <div className="src-reach__grid">
              {REACH_STATS.map((item) => (
                <div key={item.title} className="src-reach-card">
                  <img src={item.icon} alt="img" width={48} height={48} />
                  <h3>{item.title}</h3>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Our Trusted Partners */}
        <section className="src-partners">
          <div className="sra-inner">
            <h2>
              Our <span className="src-gradient-text">Trusted Partners</span>
            </h2>
            <p className="src-sec-sub">
              We collaborate with industry-leading partners to bring you the best
              solutions and services.
            </p>
            <div className="src-partners__grid">
              {PARTNER_LOGOS.map((src, idx) => (
                <div key={`${src}-${idx}`} className="src-partner-tile">
                  <img src={src} alt="img" />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Transform Your Heavy & Bulk Shipping Experience */}
        <section className="src-transform">
          <div className="sra-inner src-transform__grid">
            <div className="src-transform__img">
              <img
                src="https://cargo.shiprocket.in/wp-content/uploads/2024/09/calcFeat2.webp"
                alt="img"
              />
            </div>
            <div className="src-transform__copy">
              <h2>
                <span className="src-gradient-text">
                  Transform Your Heavy &amp;
                </span>{" "}
                <br />
                Bulk Shipping Experience
              </h2>
              <p>Unlock the full potential of Shiprocket Cargo with:</p>
              <ul>
                {TRANSFORM_BULLETS.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 5. Explore Our Blogs */}
        <section className="src-blogs">
          <div className="sra-inner">
            <h2>
              Explore our <span className="src-gradient-text">blogs</span>
            </h2>
            <div className="src-blogs__grid">
              {CARGO_BLOGS.map((blog) => (
                <article key={blog.url} className="src-blog-card">
                  <a href={blog.url} className="src-blog-card__img">
                    <img src={blog.image} alt={blog.title} />
                  </a>
                  <div className="src-blog-card__body">
                    <div className="src-blog-cats">
                      {blog.categories.map((c) => (
                        <a key={c.href} href={c.href}>
                          {c.name}
                        </a>
                      ))}
                    </div>
                    <h3>
                      <a href={blog.url}>{blog.title}</a>
                    </h3>
                    <a href={blog.url} className="src-blog-link">
                      Know more ↗
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 6. CTA Banner */}
        <section className="src-cta-band">
          <div className="sra-inner">
            <div className="src-cta-card">
              <div className="src-cta-card__copy">
                <h2>
                  Hassle-free Bulk Shipping <br />
                  Starts Here
                </h2>
                <p>Manage your shipments with ease and accuracy.</p>
                <a
                  href="https://app.shiprocket.in/register?source=rb"
                  className="sra-white-btn"
                >
                  Sign up for free
                </a>
              </div>
              <div className="src-cta-card__img">
                <img
                  src="https://cargo.shiprocket.in/wp-content/uploads/2024/09/footerRV.webp"
                  alt="img"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 7. Frequently Asked Questions */}
        <section className="src-faqs">
          <div className="sra-inner">
            <h2>Frequently asked questions</h2>
            <div className="src-faq-list">
              {CARGO_FAQS.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div
                    key={faq.id}
                    id={faq.id}
                    className={`src-faq-item ${isOpen ? "is-open" : ""}`}
                  >
                    <button
                      type="button"
                      className="src-faq-trigger"
                      aria-expanded={isOpen}
                      onClick={() =>
                        setOpenFaqId(isOpen ? "" : faq.id)
                      }
                    >
                      <span>{faq.question}</span>
                      <span>{isOpen ? "−" : "+"}</span>
                    </button>
                    {isOpen && <p className="src-faq-answer">{faq.answer}</p>}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <SiteFooter />
    </div>
  );
};

export default CargoRatesCalculator;
