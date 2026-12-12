import SiteFooter from "../../components/Layout/SiteFooter";
import SiteHeader from "../../components/Layout/SiteHeader";
import React, { useState } from "react";
import "./ShippingRateCalculator.css";

type CalcModeTab = "domestic" | "international" | "cargo" | "quick";

interface QuoteOption {
  courierName: string;
  modeOrVehicle: string;
  pickupBy: string;
  tat: string;
  rateInr: number;
}

interface FactorCardItem {
  title: string;
  icon: string;
  width: number;
  height: number;
}

interface CalcStepItem {
  stepNumber: string;
  text: string;
  image: string;
}

interface BlogTipCard {
  title: string;
  category: string;
  readTime: string;
  date: string;
  author: string;
  role: string;
  avatar: string;
  image: string;
  url: string;
  authorUrl: string;
}

interface CalcFaqItem {
  id: string;
  question: string;
  answerHtml: string;
}

interface FreeToolCard {
  title: string;
  image: string;
  url: string;
}

const FACTOR_CARDS: FactorCardItem[] = [
  {
    title: "Distance between two",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/c1.svg",
    width: 48,
    height: 48,
  },
  {
    title: "Weight of the package",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/c2.svg",
    width: 41,
    height: 48,
  },
  {
    title: "Shipping plan",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/c3.svg",
    width: 51,
    height: 48,
  },
  {
    title: "Shipping mode",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/c4.svg",
    width: 56,
    height: 48,
  },
];

const CARRIER_RING_LOGOS: string[] = [
  "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/lg2.png",
  "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/lg3.png",
  "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/lg4.png",
  "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/lg5.png",
  "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/lg6.png",
  "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/lg7.png",
  "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/lg8.png",
];

const THREE_CALC_STEPS: CalcStepItem[] = [
  {
    stepNumber: "1",
    text: "Enter your 6-digit pick-up area nd delivery area pincode",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/sr-rate-calc-1.webp",
  },
  {
    stepNumber: "2",
    text: "Enter the approximate weight (in Kgs) of your package",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/step2.webp",
  },
  {
    stepNumber: "3",
    text: "Enter the approximate dimensions (in cms) of your package",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/sr-rate-calc-2.webp",
  },
];

const BLOG_TIP_CARDS: BlogTipCard[] = [
  {
    title: "The Playbook for Selling Productized Services at Scale (2026)",
    category: "eCommerce Shipping",
    readTime: "10 min read",
    date: "July 27, 2026",
    author: "Sahil Bajaj",
    role: "Senior Specialist @ Shiprocket",
    avatar:
      "https://sr-website.shiprocket.in/wp-content/uploads/2023/09/saahil-150x150.png",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2026/07/Turn-Your-Service-Into-a-Ready-to-Sell-Package-768x402.webp",
    url: "https://www.shiprocket.in/blog/productised-services/",
    authorUrl: "https://www.shiprocket.in/blog/author/sahil-bajaj/",
  },
  {
    title: "Dropshipping Legal Requirements in India to Follow [2026]",
    category: "eCommerce Shipping",
    readTime: "7 min read",
    date: "May 20, 2026",
    author: "Sahil Bajaj",
    role: "Senior Specialist @ Shiprocket",
    avatar:
      "https://sr-website.shiprocket.in/wp-content/uploads/2023/09/saahil-150x150.png",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2026/05/Dropshipping-Legal-Requirement-768x402.webp",
    url: "https://www.shiprocket.in/blog/dropshipping-legal-requirements/",
    authorUrl: "https://www.shiprocket.in/blog/author/sahil-bajaj/",
  },
  {
    title: "Mobile Marketing for eCommerce: Trends, Strategies & Tips",
    category: "eCommerce Shipping",
    readTime: "6 min read",
    date: "April 3, 2026",
    author: "Sahil Bajaj",
    role: "Senior Specialist @ Shiprocket",
    avatar:
      "https://sr-website.shiprocket.in/wp-content/uploads/2023/09/saahil-150x150.png",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2022/09/9th-Sep-SRpsd-2-768x432.jpg",
    url: "https://www.shiprocket.in/blog/mobile-marketing-for-ecommerce-how-to-capture-more-traffic/",
    authorUrl: "https://www.shiprocket.in/blog/author/sahil-bajaj/",
  },
];

const CALC_FAQS: CalcFaqItem[] = [
  {
    id: "faq-question-1659960477644",
    question: "Can I calculate shipping rates for anywhere in India?",
    answerHtml:
      'Yes. You just need to enter the pickup and delivery pin code along with other details like the weight of the shipment to know the estimated courier charges. <a href="https://support.shiprocket.in/support/solutions/articles/43000664184-explaining-shipping-zones-how-shipment-zones-affect-order-fulfillment-and-rates-" target="_blank" rel="noreferrer noopener">Learn More</a>',
  },
  {
    id: "faq-question-1659960491080",
    question: "How can the rate calculator help me?",
    answerHtml:
      "The rate calculator can help you make informed decisions for your business. By estimating costs beforehand, you can analyze the shipping costs and this can help you with product pricing, discounts, etc.",
  },
  {
    id: "faq-question-1659960492216",
    question: "What are shipping zones in the rate calculator results?",
    answerHtml:
      'Shipping zones are specific areas divided for shipping and the rates are charged according to zones. <a href="https://support.shiprocket.in/support/solutions/articles/43000664184-explaining-shipping-zones-how-shipment-zones-affect-order-fulfillment-and-rates-" target="_blank" rel="noreferrer noopener">Learn More</a>',
  },
  {
    id: "faq-question-1770901874493",
    question: "What are shipping modes available with Shiprocket?",
    answerHtml:
      "Shiprocket offers air and surface mode shipping and you can view the rates for both with the shipping rate calculator.",
  },
];

const FREE_TOOLS_CAROUSEL: FreeToolCard[] = [
  {
    title: "Shipping Rate Calculator",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2024/03/shipping-rate-calculator-65f2e1b0d7813.webp",
    url: "/resources/shipping-rate-calculator",
  },
  {
    title: "Shipping Label Generator",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2024/03/toolsImage-1.webp",
    url: "/shipping-label-generator/",
  },
  {
    title: "Barcode Generator",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2024/03/toolsImage-2.webp",
    url: "/free-online-barcode-generator/",
  },
  {
    title: "Online Invoice Generator",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2024/03/invoice.webp",
    url: "/free-invoice-generator/",
  },
  {
    title: "Emi Calculator",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2024/03/toolsImage-4.webp",
    url: "/business-loan-emi-calculator/",
  },
  {
    title: "GST Calculator Online",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2024/04/tools-image-1.webp",
    url: "/gst-calculator/",
  },
  {
    title: "Discount Calculator",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2024/04/tools-image-2.webp",
    url: "/discount-calculator/",
  },
  {
    title: "Profit Margin Calculator",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2024/04/tools-image-3.webp",
    url: "/profit-margin-calculator/",
  },
  {
    title: "Volumetric Weight Calculator",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2024/04/tools-image-4.webp",
    url: "/resources/volumetric-weight-calculator",
  },
  {
    title: "International Shipping Rate Calculator",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2024/04/tools-image-5.webp",
    url: "/x/shipping-rate-calculator/",
  },
  {
    title: "Product Description Generator",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2024/04/tools-image-6.webp",
    url: "/free-product-description-generator/",
  },
  {
    title: "CBM calculator",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2024/06/cm.webp",
    url: "https://www.shiprocket.in/cbm-calculator/",
  },
  {
    title: "Product Title Generator",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2024/09/tools-rv-1.webp",
    url: "https://www.shiprocket.in/free-product-title-generator/",
  },
  {
    title: "Product Name Generator",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2024/09/tools-rv-3.webp",
    url: "https://www.shiprocket.in/free-product-name-generator/",
  },
  {
    title: "Refund and Return Policy Generator",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2024/09/tools-rv-2.webp",
    url: "https://www.shiprocket.in/return-refund-policy-generator/",
  },
];

const ShippingRateCalculatorPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<CalcModeTab>("domestic");
  const [sortBy, setSortBy] = useState<"price" | "time">("price");

  // Domestic states
  const [domPickup, setDomPickup] = useState<string>("");
  const [domDelivery, setDomDelivery] = useState<string>("");
  const [domWeight, setDomWeight] = useState<string>("0.5");
  const [dimL, setDimL] = useState<string>("");
  const [dimW, setDimW] = useState<string>("");
  const [dimH, setDimH] = useState<string>("");
  const [paymentMode, setPaymentMode] = useState<"0" | "1">("0");
  const [shipmentValue, setShipmentValue] = useState<string>("2000");

  // International states
  const [intPickup, setIntPickup] = useState<string>("");
  const [intCountry, setIntCountry] = useState<string>("United States");
  const [intWeight, setIntWeight] = useState<string>("0.5");

  // Cargo states
  const [cargoPickup, setCargoPickup] = useState<string>("");
  const [cargoDest, setCargoDest] = useState<string>("");
  const [cargoWeight, setCargoWeight] = useState<string>("25");
  const [cargoBoxes, setCargoBoxes] = useState<string>("1");

  // Quick states
  const [quickPickup, setQuickPickup] = useState<string>("");
  const [quickDelivery, setQuickDelivery] = useState<string>("");
  const [vehicleType, setVehicleType] = useState<"2" | "3" | "4">("2");
  const [quickValue, setQuickValue] = useState<string>("");

  const [quotes, setQuotes] = useState<QuoteOption[]>([]);
  const [calcError, setCalcError] = useState<string>("");
  const [toolStartIdx, setToolStartIdx] = useState<number>(0);

  const scrollToCalculator = () => {
    const el = document.getElementById("shipping-calculator-section");
    el?.scrollIntoView({ behavior: "smooth" });
  };

  const computeQuotes = (
    kg: number,
    multiplier: number,
    isCod: boolean,
    modeLabel: string
  ) => {
    const safeKg = Math.max(0.5, kg);
    const slabs = Math.ceil(safeKg / 0.5);
    const baseSurface = Math.round((32 + (slabs - 1) * 22) * multiplier);
    const baseAir = Math.round((54 + (slabs - 1) * 34) * multiplier);
    const codFee = isCod ? 25 : 0;

    const list: QuoteOption[] = [
      {
        courierName: "Xpressbees Surface",
        modeOrVehicle: modeLabel,
        pickupBy: "Tomorrow",
        tat: "3-5 Days",
        rateInr: baseSurface + codFee,
      },
      {
        courierName: "Delhivery Surface",
        modeOrVehicle: modeLabel,
        pickupBy: "Tomorrow",
        tat: "3-6 Days",
        rateInr: baseSurface + 6 + codFee,
      },
      {
        courierName: "Blue Dart Air",
        modeOrVehicle: "Air",
        pickupBy: "Today",
        tat: "1-2 Days",
        rateInr: baseAir + codFee,
      },
    ];

    setQuotes(list);
    setCalcError("");
  };

  const handleCalculate = () => {
    if (activeTab === "domestic") {
      if (domPickup.trim().length !== 6 || domDelivery.trim().length !== 6) {
        setCalcError("Please enter valid 6-digit pickup and delivery pincodes.");
        return;
      }
      const w = parseFloat(domWeight);
      if (Number.isNaN(w) || w <= 0) {
        setCalcError("Please enter a valid package weight in kg.");
        return;
      }
      const diffZone = domPickup[0] !== domDelivery[0] ? 1.28 : 1.0;
      computeQuotes(w, diffZone, paymentMode === "1", "Surface");
      return;
    }

    if (activeTab === "international") {
      if (intPickup.trim().length !== 6 || !intCountry.trim()) {
        setCalcError(
          "Please enter a valid 6-digit pickup pincode and destination country."
        );
        return;
      }
      const w = parseFloat(intWeight);
      if (Number.isNaN(w) || w <= 0) {
        setCalcError("Please enter a valid weight in kg.");
        return;
      }
      computeQuotes(w, 6.5, false, "Air Express");
      return;
    }

    if (activeTab === "cargo") {
      if (cargoPickup.trim().length !== 6 || cargoDest.trim().length !== 6) {
        setCalcError("Please enter valid 6-digit pickup and destination pincodes.");
        return;
      }
      const w = parseFloat(cargoWeight);
      const boxes = parseInt(cargoBoxes, 10) || 1;
      if (Number.isNaN(w) || w <= 0) {
        setCalcError("Please enter a valid total weight in kg.");
        return;
      }
      const ratePerKg = 7.5;
      const boxCharge = boxes * 25;
      setQuotes([
        {
          courierName: "Shiprocket Cargo LTL",
          modeOrVehicle: `${boxes} Box(es) • ${w} kg`,
          pickupBy: "Tomorrow",
          tat: "4-7 Days",
          rateInr: Math.round(w * ratePerKg + boxCharge),
        },
        {
          courierName: "Gati B2B Surface",
          modeOrVehicle: `${boxes} Box(es) • ${w} kg`,
          pickupBy: "Tomorrow",
          tat: "5-8 Days",
          rateInr: Math.round(w * (ratePerKg + 1.2) + boxCharge),
        },
      ]);
      setCalcError("");
      return;
    }

    if (activeTab === "quick") {
      if (!quickPickup.trim() || !quickDelivery.trim()) {
        setCalcError("Please enter pickup and delivery locations.");
        return;
      }
      const vehMap: Record<"2" | "3" | "4", { label: string; base: number }> = {
        "2": { label: "2-Wheeler (Upto 20Kg)", base: 45 },
        "3": { label: "3-Wheeler (Upto 500Kg)", base: 145 },
        "4": { label: "4-Wheeler (Upto 750Kg)", base: 290 },
      };
      const chosen = vehMap[vehicleType];
      setQuotes([
        {
          courierName: "Shiprocket Quick Hyperlocal",
          modeOrVehicle: chosen.label,
          pickupBy: "Within 30 mins",
          tat: "Same Day",
          rateInr: chosen.base,
        },
      ]);
      setCalcError("");
    }
  };

  const handleReset = () => {
    setDomPickup("");
    setDomDelivery("");
    setDomWeight("0.5");
    setDimL("");
    setDimW("");
    setDimH("");
    setPaymentMode("0");
    setShipmentValue("2000");
    setIntPickup("");
    setIntCountry("United States");
    setIntWeight("0.5");
    setCargoPickup("");
    setCargoDest("");
    setCargoWeight("25");
    setCargoBoxes("1");
    setQuickPickup("");
    setQuickDelivery("");
    setVehicleType("2");
    setQuickValue("");
    setQuotes([]);
    setCalcError("");
  };

  const sortedQuotes = [...quotes].sort((a, b) =>
    sortBy === "price"
      ? a.rateInr - b.rateInr
      : a.tat.localeCompare(b.tat)
  );

  const cheapestRate =
    sortedQuotes.length > 0
      ? Math.min(...sortedQuotes.map((q) => q.rateInr))
      : null;

  const visibleTools = Array.from({ length: 4 }, (_, idx) => {
    return FREE_TOOLS_CAROUSEL[
      (toolStartIdx + idx) % FREE_TOOLS_CAROUSEL.length
    ];
  });

  const tabSubtitles: Record<CalcModeTab, string> = {
    domestic: "Compare courier rates for shipments within India.",
    international: "Compare courier rates for shipments from India to the world.",
    cargo: "Get bulk and heavy shipment rates across delivery partners.",
    quick: "Compare hyperlocal delivery rates by vehicle type.",
  };

  return (
    <div id="page" className="src-page">
      {/* Top Promo Strip */}
      <div className="src-top-strip" role="banner">
        <div className="src-inner src-top-strip__inner">
          <p className="src-top-strip__text">
            <img
              src="https://sr-website.shiprocket.in/wp-content/uploads/2023/11/speaker.png"
              alt="icon"
              className="src-speaker-icon"
            />
            Recharge Now for <strong>&nbsp;₹500&nbsp;</strong> &amp; Get
            <strong>&nbsp;₹1000*&nbsp;</strong> In Your Wallet. Use Code:
            <strong>&nbsp;FLAT500&nbsp;</strong> | Limited Period Offer On First
            Recharge
          </p>
          <div className="src-top-strip__cta">
            <span className="src-tc">*T&amp;C Apply.</span>
            <a
              href="/pages/login"
              target="_blank"
              rel="noopener noreferrer"
              className="src-top-strip__link"
            >
              Signup Now
            </a>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <SiteHeader />

      <main className="src-main">
        {/* 1. Hero Banner */}
        <section className="src-hero">
          <div className="src-inner src-hero__grid">
            <div className="src-hero__copy">
              <h1>
                <span className="src-grad-text">Calculate</span> shipping rates
                instantly
              </h1>
              <p>
                Plan your eCommerce shipments in an instant. Estimate courier
                charges using the Shiprocket price calculator.
              </p>
              <button
                type="button"
                onClick={scrollToCalculator}
                className="src-blue-btn"
              >
                Calculate now
              </button>
            </div>
            <div className="src-hero__media">
              <img
                src="https://sr-website.shiprocket.in/wp-content/uploads/2023/07/calcBanner.webp"
                alt="SR Calculator"
              />
            </div>
          </div>
        </section>

        {/* 2. Interactive Shipping Rates Calculator */}
        <section className="src-calc-section" id="shipping-calculator-section">
          <div className="src-inner">
            <h2>
              <span className="src-grad-text">Shipping</span> rates calculator
            </h2>

            <div className="src-calc-card">
              <div className="src-mode-tabs" role="tablist">
                {(
                  [
                    {
                      key: "domestic",
                      label: "Domestic",
                      icon: "https://www.shiprocket.in/wp-content/plugins/sr-shipping-calc/images/domestic.svg",
                    },
                    {
                      key: "international",
                      label: "International",
                      icon: "https://www.shiprocket.in/wp-content/plugins/sr-shipping-calc/images/international.svg",
                    },
                    {
                      key: "cargo",
                      label: "Cargo",
                      icon: "https://www.shiprocket.in/wp-content/plugins/sr-shipping-calc/images/cargo.svg",
                    },
                    {
                      key: "quick",
                      label: "Quick",
                      icon: "https://www.shiprocket.in/wp-content/plugins/sr-shipping-calc/images/quick.svg",
                    },
                  ] as { key: CalcModeTab; label: string; icon: string }[]
                ).map((tab) => (
                  <button
                    key={tab.key}
                    type="button"
                    role="tab"
                    aria-selected={activeTab === tab.key}
                    className={`src-mode-tab ${
                      activeTab === tab.key ? "is-active" : ""
                    }`}
                    onClick={() => {
                      setActiveTab(tab.key);
                      setQuotes([]);
                      setCalcError("");
                    }}
                  >
                    <img src={tab.icon} alt="" aria-hidden="true" />
                    {tab.label}
                  </button>
                ))}
              </div>

              <p className="src-mode-sub">{tabSubtitles[activeTab]}</p>

              <div className="src-split">
                <div className="src-split__form">
                  {activeTab === "domestic" && (
                    <div className="src-fields-grid">
                      <div className="src-field">
                        <label htmlFor="dom-pickup">
                          Pick-up Area Pincode <span>*</span>
                        </label>
                        <input
                          id="dom-pickup"
                          type="number"
                          placeholder="6-digit pincode"
                          value={domPickup}
                          onChange={(e) =>
                            setDomPickup(e.target.value.slice(0, 6))
                          }
                        />
                      </div>

                      <div className="src-field">
                        <label htmlFor="dom-delivery">
                          Delivery Area Pincode <span>*</span>
                        </label>
                        <input
                          id="dom-delivery"
                          type="number"
                          placeholder="6-digit pincode"
                          value={domDelivery}
                          onChange={(e) =>
                            setDomDelivery(e.target.value.slice(0, 6))
                          }
                        />
                      </div>

                      <div className="src-field">
                        <label htmlFor="dom-weight">
                          Weight <span>*</span>
                        </label>
                        <div className="src-input-suffix">
                          <input
                            id="dom-weight"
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
                        <label>Dimensions (optional)</label>
                        <div className="src-dims-row">
                          <input
                            type="number"
                            placeholder="L"
                            value={dimL}
                            onChange={(e) => setDimL(e.target.value)}
                          />
                          <span>×</span>
                          <input
                            type="number"
                            placeholder="W"
                            value={dimW}
                            onChange={(e) => setDimW(e.target.value)}
                          />
                          <span>×</span>
                          <input
                            type="number"
                            placeholder="H"
                            value={dimH}
                            onChange={(e) => setDimH(e.target.value)}
                          />
                          <span className="src-unit">cm</span>
                        </div>
                      </div>

                      <div className="src-field">
                        <label>
                          Payment Mode <span>*</span>
                        </label>
                        <div className="src-radio-row">
                          <label className="src-radio-opt">
                            <input
                              type="radio"
                              name="domPay"
                              checked={paymentMode === "0"}
                              onChange={() => setPaymentMode("0")}
                            />
                            Prepaid
                          </label>
                          <label className="src-radio-opt">
                            <input
                              type="radio"
                              name="domPay"
                              checked={paymentMode === "1"}
                              onChange={() => setPaymentMode("1")}
                            />
                            Cash on Delivery
                          </label>
                        </div>
                      </div>

                      <div className="src-field">
                        <label htmlFor="dom-val">Shipment Value</label>
                        <div className="src-input-suffix">
                          <input
                            id="dom-val"
                            type="number"
                            placeholder="2000"
                            value={shipmentValue}
                            onChange={(e) => setShipmentValue(e.target.value)}
                          />
                          <span>₹</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeTab === "international" && (
                    <div className="src-fields-grid">
                      <div className="src-field">
                        <label htmlFor="int-pickup">
                          Pick-up Area Pincode <span>*</span>
                        </label>
                        <input
                          id="int-pickup"
                          type="number"
                          placeholder="6-digit pincode"
                          value={intPickup}
                          onChange={(e) =>
                            setIntPickup(e.target.value.slice(0, 6))
                          }
                        />
                      </div>
                      <div className="src-field">
                        <label htmlFor="int-country">
                          Destination Country <span>*</span>
                        </label>
                        <input
                          id="int-country"
                          type="text"
                          value={intCountry}
                          onChange={(e) => setIntCountry(e.target.value)}
                        />
                      </div>
                      <div className="src-field">
                        <label htmlFor="int-weight">
                          Weight <span>*</span>
                        </label>
                        <div className="src-input-suffix">
                          <input
                            id="int-weight"
                            type="number"
                            step="0.5"
                            value={intWeight}
                            onChange={(e) => setIntWeight(e.target.value)}
                          />
                          <span>kg</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeTab === "cargo" && (
                    <div className="src-fields-grid">
                      <div className="src-field">
                        <label htmlFor="cargo-pickup">
                          Pickup Pincode <span>*</span>
                        </label>
                        <input
                          id="cargo-pickup"
                          type="number"
                          placeholder="Enter pickup pincode"
                          value={cargoPickup}
                          onChange={(e) =>
                            setCargoPickup(e.target.value.slice(0, 6))
                          }
                        />
                      </div>
                      <div className="src-field">
                        <label htmlFor="cargo-dest">
                          Destination Pincode <span>*</span>
                        </label>
                        <input
                          id="cargo-dest"
                          type="number"
                          placeholder="Enter destination pincode"
                          value={cargoDest}
                          onChange={(e) =>
                            setCargoDest(e.target.value.slice(0, 6))
                          }
                        />
                      </div>
                      <div className="src-field">
                        <label htmlFor="cargo-weight">
                          Total Weight <span>*</span>
                        </label>
                        <div className="src-input-suffix">
                          <input
                            id="cargo-weight"
                            type="number"
                            value={cargoWeight}
                            onChange={(e) => setCargoWeight(e.target.value)}
                          />
                          <span>kg</span>
                        </div>
                      </div>
                      <div className="src-field">
                        <label htmlFor="cargo-boxes">
                          Boxes <span>*</span>
                        </label>
                        <input
                          id="cargo-boxes"
                          type="number"
                          value={cargoBoxes}
                          onChange={(e) => setCargoBoxes(e.target.value)}
                        />
                      </div>
                    </div>
                  )}

                  {activeTab === "quick" && (
                    <div className="src-fields-grid">
                      <div className="src-field">
                        <label htmlFor="quick-pickup">
                          Pick-up Location <span>*</span>
                        </label>
                        <input
                          id="quick-pickup"
                          type="text"
                          placeholder="Enter pick-up location"
                          value={quickPickup}
                          onChange={(e) => setQuickPickup(e.target.value)}
                        />
                      </div>
                      <div className="src-field">
                        <label htmlFor="quick-del">
                          Delivery Location <span>*</span>
                        </label>
                        <input
                          id="quick-del"
                          type="text"
                          placeholder="Enter delivery location"
                          value={quickDelivery}
                          onChange={(e) => setQuickDelivery(e.target.value)}
                        />
                      </div>
                      <div className="src-field">
                        <label htmlFor="quick-veh">Vehicle Type &amp; Weight</label>
                        <select
                          id="quick-veh"
                          value={vehicleType}
                          onChange={(e) =>
                            setVehicleType(e.target.value as "2" | "3" | "4")
                          }
                        >
                          <option value="2">2-Wheeler (Upto 20Kg)</option>
                          <option value="3">3-Wheeler (Upto 500Kg)</option>
                          <option value="4">4-Wheeler (Upto 750Kg)</option>
                        </select>
                      </div>
                      <div className="src-field">
                        <label htmlFor="quick-val">Shipment Value (in INR)</label>
                        <div className="src-input-suffix">
                          <input
                            id="quick-val"
                            type="number"
                            placeholder="Enter amount"
                            value={quickValue}
                            onChange={(e) => setQuickValue(e.target.value)}
                          />
                          <span>₹</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {calcError && <p className="src-error">{calcError}</p>}

                  <div className="src-actions">
                    <button
                      type="button"
                      onClick={handleCalculate}
                      className="src-blue-btn"
                    >
                      Calculate rates
                    </button>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="src-ghost-btn"
                    >
                      Reset
                    </button>
                  </div>
                </div>

                <div className="src-split__results">
                  {sortedQuotes.length === 0 ? (
                    <div className="src-placeholder">
                      <strong>Live rates appear here</strong>
                      <p>
                        Calculate once — after that, prices update automatically
                        as you edit.
                      </p>
                    </div>
                  ) : (
                    <div className="src-quotes-box">
                      <div className="src-quotes-head">
                        <span>
                          {sortedQuotes.length} options • from{" "}
                          <strong>₹{cheapestRate}</strong>
                        </span>
                        <div className="src-sort-btns">
                          <button
                            type="button"
                            className={sortBy === "price" ? "active" : ""}
                            onClick={() => setSortBy("price")}
                          >
                            Price
                          </button>
                          <button
                            type="button"
                            className={sortBy === "time" ? "active" : ""}
                            onClick={() => setSortBy("time")}
                          >
                            Delivery
                          </button>
                        </div>
                      </div>

                      <div className="src-quotes-list">
                        {sortedQuotes.map((q) => (
                          <div
                            key={q.courierName}
                            className={`src-quote-item ${
                              q.rateInr === cheapestRate ? "is-best" : ""
                            }`}
                          >
                            <div>
                              <strong>{q.courierName}</strong>
                              <small>
                                {q.modeOrVehicle} • Pickup: {q.pickupBy} • TAT:{" "}
                                {q.tat}
                              </small>
                            </div>
                            <span className="src-quote-price">₹{q.rateInr}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Weigh all the factors involved */}
        <section className="src-factors">
          <div className="src-inner">
            <h2>
              Weigh all the{" "}
              <span className="src-grad-text">factors involved</span>
            </h2>
            <p className="src-section-sub">
              Don’t let{" "}
              <a href="https://www.shiprocket.in/ecommerce-shipping/">
                eCommerce shipping
              </a>{" "}
              burn a hole in your budget. Our free calculator helps you <br />
              calculate courier charges based on everything that matters:
            </p>

            <div className="src-factors__grid">
              {FACTOR_CARDS.map((fc) => (
                <div key={fc.title} className="src-factor-card">
                  <img
                    src={fc.icon}
                    alt="icon"
                    width={fc.width}
                    height={fc.height}
                  />
                  <h3>{fc.title}</h3>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Get top courier partners at the lowest rates */}
        <section className="src-carriers-band">
          <div className="src-inner">
            <div className="src-carriers-band__head">
              <h2>
                Get top courier partners <br />
                at the <span className="src-grad-text">lowest rates</span>
              </h2>
              <a
                href="https://app.shiprocket.in/newlogin"
                target="_blank"
                rel="noopener noreferrer"
                className="src-blue-btn"
              >
                Start shipping
              </a>
            </div>

            <div className="src-carriers-ring">
              {CARRIER_RING_LOGOS.map((src, idx) => (
                <div key={idx} className="src-carrier-chip">
                  <img src={src} alt="logo" />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Having trouble? follow these easy steps */}
        <section className="src-steps">
          <div className="src-inner">
            <h2>
              Having trouble? follow these{" "}
              <span className="src-grad-text">easy steps</span>
            </h2>
            <p className="src-section-sub">
              Just 3 quick steps to estimate your eCommerce shipping charges.
            </p>

            <div className="src-steps__grid">
              {THREE_CALC_STEPS.map((st) => (
                <div key={st.stepNumber} className="src-step-card">
                  <span className="src-step-num">{st.stepNumber}</span>
                  <img src={st.image} alt="step" />
                  <p>{st.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. Video & Reach Section */}
        <section className="src-video-sec">
          <div className="src-inner src-video-sec__grid">
            <div>
              <h2>
                Calculate shipping <br />
                rates in just a <br />
                <span className="src-grad-text">few clicks</span>
              </h2>
              <p className="src-video-sub">
                Get The Best Rates For Domestic Or{" "}
                <a href="https://www.shiprocket.in/features/international-shipping/">
                  International Shipping
                </a>{" "}
                Quickly
              </p>
              <ul className="src-video-list">
                <li>Reach 19000+ Pin Codes Pan India</li>
                <li>Worldwide Reach Of 220+ countries and territories</li>
                <li>Top Courier Partners At Lowest Rates</li>
              </ul>
            </div>

            <div className="src-video-frame">
              <iframe
                width="100%"
                height="330"
                src="https://www.youtube.com/embed/GJ98fbfZLv0?si=6QmPr7eiIRcWA14z"
                title="YouTube video player"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>
          </div>
        </section>

        {/* 7. Reduce your shipping costs using these tips */}
        <section className="src-blogs">
          <div className="src-inner">
            <h2>
              <span className="src-grad-text">Reduce your shipping</span> costs
              using these tips
            </h2>

            <div className="src-blogs__grid">
              {BLOG_TIP_CARDS.map((b) => (
                <article key={b.title} className="src-blog-card">
                  <a href={b.url} className="src-blog-card__img">
                    <img src={b.image} alt={b.title} />
                  </a>
                  <div className="src-blog-card__body">
                    <div className="src-blog-meta">
                      <span>{b.category}</span>
                      <span>• {b.readTime}</span>
                    </div>
                    <h3>
                      <a href={b.url}>{b.title}</a>
                    </h3>
                    <a href={b.url} className="src-blog-link">
                      Explore Article →
                    </a>
                    <div className="src-blog-author">
                      <a href={b.authorUrl}>
                        <img src={b.avatar} alt={b.author} />
                      </a>
                      <div>
                        <p className="src-author-name">{b.author}</p>
                        <p className="src-author-role">{b.role}</p>
                        <p className="src-author-date">{b.date}</p>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 8. FAQs */}
        <section className="src-faqs">
          <div className="src-inner">
            <h2>
              Frequently Asked <span className="src-grad-text">Questions</span>
            </h2>

            <div className="src-faq-list">
              {CALC_FAQS.map((faq) => (
                <div key={faq.id} id={faq.id} className="src-faq-item">
                  <strong>{faq.question}</strong>
                  <p dangerouslySetInnerHTML={{ __html: faq.answerHtml }} />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 9. Free Online Tools Carousel */}
        <section className="src-tools">
          <div className="src-inner">
            <div className="src-tools__head">
              <h2>
                Check out our full range of{" "}
                <span className="src-grad-text">Free Online Tools</span>
              </h2>
              <div className="src-tools__arrows">
                <button
                  type="button"
                  aria-label="Previous tools"
                  onClick={() =>
                    setToolStartIdx((prev) =>
                      prev === 0 ? FREE_TOOLS_CAROUSEL.length - 1 : prev - 1
                    )
                  }
                >
                  ←
                </button>
                <button
                  type="button"
                  aria-label="Next tools"
                  onClick={() =>
                    setToolStartIdx(
                      (prev) => (prev + 1) % FREE_TOOLS_CAROUSEL.length
                    )
                  }
                >
                  →
                </button>
              </div>
            </div>

            <div className="src-tools__grid">
              {visibleTools.map((tool) => (
                <div key={tool.title} className="src-tool-card">
                  <img src={tool.image} alt={tool.title} />
                  <h3>{tool.title}</h3>
                  <a href={tool.url} className="src-tool-link">
                    Know more →
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 10. Save up to 50% CTA Banner */}
        <section className="src-bottom-cta">
          <div className="src-inner">
            <div className="src-bottom-cta__box">
              <div className="src-bottom-cta__copy">
                <h2>
                  Save up to 50% On <br />
                  your monthly freight bills
                </h2>
                <p>
                  Grow your business by optimizing your order fulfillment process
                  every step of the way, utilizing our state-of-the-art
                  technology &amp; nationwide network.
                </p>
              </div>
              <a
                href="https://app.shiprocket.in/newlogin"
                target="_blank"
                rel="noopener noreferrer"
                className="src-white-btn"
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

export default ShippingRateCalculatorPage;
