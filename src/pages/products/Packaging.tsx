import React, { useEffect, useState } from "react";
import "./Packaging.css";

interface NavSubItem {
  label: string;
  href: string;
}

interface NavColumn {
  title: string;
  href: string;
  links: NavSubItem[];
}

interface CategoryTrayCard {
  name: string;
  count?: string;
  href: string;
  image: string;
}

interface CategoryItem {
  id: string;
  name: string;
  nameColor: string;
  href: string;
  image: string;
  overlay: string;
  comingSoon?: boolean;
  trayItems: CategoryTrayCard[];
  viewAllText?: string;
}

interface ProductItem {
  id: string;
  title: string;
  category?: string;
  href: string;
  image: string;
  price: number;
  compareAtPrice?: number;
  bulkText?: string;
  rating?: string;
  isMto?: boolean;
  isEnquire?: boolean;
  step?: number;
  moq?: number;
}

interface TestimonialItem {
  quote: string;
  author: string;
  rating: number;
  avatarBg: string;
}

const PACKAGING_MENU_COLUMNS: NavColumn[] = [
  {
    title: "Shipping Boxes",
    href: "/collections/corrugated-boxes",
    links: [
      { label: "All Corrugated Boxes", href: "/collections/corrugated-boxes" },
      { label: "Boxes ( 180 GSM )", href: "/collections/premium-corrugated-boxes" },
      { label: "Boxes (140 GSM)", href: "/collections/light-weight-corrugated-boxes" },
      { label: "Emailer Boxes", href: "/collections/emailer-boxes" },
    ],
  },
  {
    title: "Courier Bags",
    href: "/collections/courier-bags",
    links: [
      { label: "Paper Bags", href: "/collections/paper-courier-bag" },
      { label: "Courier Bags 55 Microns", href: "/collections/courier-bags-55-microns" },
      { label: "Courier Bags 75 Microns", href: "/collections/courier-bags-75-microns" },
      { label: "SR Branded Bags", href: "/collections/shiprocket-branded-bags" },
      { label: "Transparent Bags", href: "/collections/ldpe-transparent-bags" },
    ],
  },
  {
    title: "Other Supplies",
    href: "/collections/offers-deals",
    links: [
      { label: "Tapes", href: "/collections/tapes" },
      { label: "Security Seal", href: "/collections/security-seal" },
      { label: "Tape Dispenser", href: "/collections/tape-dispenser" },
      { label: "Hexa Rolls", href: "/collections/honeycomb-papers" },
      { label: "Shrink Film", href: "/collections/stretch-film-rolls" },
      { label: "Bubble Pouches", href: "/collections/bubble-wraps" },
    ],
  },
  {
    title: "Printing Solutions",
    href: "/collections/printing-solution",
    links: [
      { label: "Printer", href: "/collections/printer" },
      { label: "Scanner", href: "/collections/scanner" },
      { label: "Barcode Labels", href: "/collections/barcode-labels" },
      { label: "Wax Resin", href: "/collections/wax-resin" },
      { label: "WAX Ribbon", href: "/collections/wax-ribbon" },
      { label: "POS Roll", href: "/products/pos-roll-thermal-paper-roll-pack-of-6" },
      {
        label: "Fragile Stickers",
        href: "/products/fragile-sticker-self-adhesive-4-4-inches-single-color-pack-of-2",
      },
    ],
  },
  {
    title: "Shop by Weight",
    href: "/collections/offers-deals",
    links: [
      { label: "500 GM", href: "/collections/500-gm" },
      { label: "1 KG", href: "/collections/1-kg" },
      { label: "2 KG", href: "/collections/2-kg" },
      { label: "3 KG +", href: "/collections/3-kg" },
    ],
  },
];

const NEW_LAUNCH_COLUMNS: NavColumn[] = [
  { title: "New Arrivals", href: "/collections/new-launch", links: [] },
  {
    title: "Shiprocket Branded Products",
    href: "/collections/shiprocket-packaging-material",
    links: [],
  },
  { title: "Festive Collection", href: "/collections/festive-collection", links: [] },
];

const TOP_SEARCH_LINKS: NavSubItem[] = [
  { label: "New Arrivals", href: "/collections/new-launch" },
  { label: "Corrugated Boxes", href: "/collections/corrugated-boxes" },
  { label: "Emailer Boxes", href: "/collections/emailer-boxes" },
  { label: "Tapes", href: "/collections/tapes" },
  { label: "Courier Bags", href: "/collections/courier-bags" },
  { label: "Paper Courier Bags", href: "/collections/paper-courier-bags" },
  { label: "Honeycomb Paper", href: "/collections/honeycomb-papers" },
  { label: "Security Seals", href: "/collections/security-seal" },
  { label: "Custom Requirements", href: "/pages/custom-order" },
  { label: "Shiprocket Branded Packaging", href: "/collections/shiprocket-packaging-material" },
];

const CATEGORIES: CategoryItem[] = [
  {
    id: "boxes-flyers",
    name: "Boxes and Flyers",
    nameColor: "#161625",
    href: "/collections/e-commerce-packaging-solutions",
    image:
      "https://packaging.shiprocket.in/cdn/shop/files/E-Commerce_Transit_Mailing.png?v=1778359416&width=500",
    overlay: "linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.05) 100%)",
    viewAllText: "Browse all of Boxes and Flyers",
    trayItems: [
      {
        name: "Corrugated Boxes",
        count: "35 products",
        href: "/collections/corrugated-boxes",
        image:
          "https://packaging.shiprocket.in/cdn/shop/files/l1__corrugated-boxes.png?v=1778913056&width=480",
      },
      {
        name: "Courier Bags & Flyers",
        count: "50 products",
        href: "/collections/e-commerce-packaging-solutions-copy",
        image:
          "https://packaging.shiprocket.in/cdn/shop/files/l1__courier_bags.png?v=1778913369&width=480",
      },
    ],
  },
  {
    id: "labels-equipment",
    name: "Labels & Equipment",
    nameColor: "#1f1e1b",
    href: "/collections/consumables-labels-equipment",
    image:
      "https://packaging.shiprocket.in/cdn/shop/files/Consumables_Labels_Equipment.png?v=1778359650&width=500",
    overlay: "linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.0) 100%)",
    viewAllText: "Browse all of Labels & Equipment",
    trayItems: [
      {
        name: "Tapes & Adhesives",
        count: "18 products",
        href: "/collections/tapes-adhesives",
        image:
          "https://packaging.shiprocket.in/cdn/shop/files/l1__tapes.png?v=1778918530&width=480",
      },
      {
        name: "Labels & Tags",
        count: "8 products",
        href: "/collections/labels-tags",
        image:
          "https://packaging.shiprocket.in/cdn/shop/files/l1__labels.png?v=1778918557&width=480",
      },
      {
        name: "Packaging Equipment & Tools",
        count: "7 products",
        href: "/collections/packaging-equipment-tools",
        image:
          "https://packaging.shiprocket.in/cdn/shop/files/l1__equipment.png?v=1778918588&width=480",
      },
    ],
  },
  {
    id: "protective-void",
    name: "Protective & Void Fill",
    nameColor: "#ffffff",
    href: "/collections/protective-void-fill",
    image:
      "https://packaging.shiprocket.in/cdn/shop/files/Protective_Void_Fill.png?v=1778360610&width=500",
    overlay: "linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.45) 100%)",
    viewAllText: "Browse all of Protective & Void Fill",
    trayItems: [
      {
        name: "Cushioning Materials",
        count: "8 products",
        href: "/collections/cushioning-materials",
        image:
          "https://packaging.shiprocket.in/cdn/shop/files/Protective_Void_Fill_6502f8f0-3597-44b7-b8dc-5da46ed63cfe.png?v=1778918783&width=480",
      },
      {
        name: "Surface & Wrapping Protection",
        count: "5 products",
        href: "/collections/surface-wrapping-protection",
        image:
          "https://packaging.shiprocket.in/cdn/shop/files/l1__surface-wrap.png?v=1778918866&width=480",
      },
    ],
  },
  {
    id: "food-beverage",
    name: "Food & Beverage Packaging",
    nameColor: "#ffffff",
    href: "/collections/food-beverage-packaging",
    image:
      "https://packaging.shiprocket.in/cdn/shop/files/Food_Beverage_QSR.png?v=1778361855&width=500",
    overlay: "linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.3) 100%)",
    viewAllText: "Browse all of Food & Beverage Packaging",
    trayItems: [
      {
        name: "Food Containers",
        count: "3 products",
        href: "/collections/food-containers",
        image:
          "https://packaging.shiprocket.in/cdn/shop/files/l1__food-containers.png?v=1778919080&width=480",
      },
    ],
  },
  {
    id: "branded-packaging",
    name: "Branded Packaging",
    nameColor: "#fdfdfd",
    href: "/collections/mono-cartons-folding-cartons",
    image:
      "https://packaging.shiprocket.in/cdn/shop/files/Gemini_Generated_Image_ev4xoyev4xoyev4x.png?v=1778363455&width=500",
    overlay: "linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.6) 100%)",
    trayItems: [
      {
        name: "Mono Cartons & Folding Cartons",
        href: "/collections/mono-cartons-folding-cartons",
        image:
          "https://packaging.shiprocket.in/cdn/shop/files/l1__mono-cartons.png?v=1778924381&width=480",
      },
      {
        name: "Premium Rigid Boxes",
        href: "/collections/premium-rigid-boxes",
        image:
          "https://packaging.shiprocket.in/cdn/shop/files/l1__rigid-boxes.png?v=1778924416&width=480",
      },
      {
        name: "Jewelry & Accessories Packaging",
        href: "/collections/jewelry-accessories-packaging",
        image:
          "https://packaging.shiprocket.in/cdn/shop/files/l1__jewelry-accessories.png?v=1778924467&width=480",
      },
      {
        name: "Unboxing & Brand Experience",
        href: "/collections/unboxing-brand-experience",
        image:
          "https://packaging.shiprocket.in/cdn/shop/files/l1__unboxing.png?v=1778924493&width=480",
      },
      {
        name: "Flexible Retail Packaging",
        href: "/collections/flexible-retail-packaging",
        image:
          "https://packaging.shiprocket.in/cdn/shop/files/l1__flexible-retail.png?v=1778924513&width=480",
      },
    ],
  },
  {
    id: "cold-chain",
    name: "Cold Chain & Specialty",
    nameColor: "#1f1e1b",
    href: "/collections",
    image:
      "https://packaging.shiprocket.in/cdn/shop/files/Cold_Chain_and_Speciality.png?v=1778362126&width=500",
    overlay: "linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.0) 100%)",
    comingSoon: true,
    trayItems: [],
  },
];

const DEALS_PRODUCTS: ProductItem[] = [
  {
    id: "46143856869562",
    title: "Courier Bag (55 microns, 10 x 14 inches)",
    category: "Courier Bag",
    href: "/products/buy-courier-bag-55-microns-10x14-inches-pack-of-100",
    image: "https://packaging.shiprocket.in/cdn/shop/files/spp2.webp?v=1728354501&width=480",
    price: 4.45,
    compareAtPrice: 5.56,
    bulkText: "Buy 300+ at ₹4.39/pc",
    rating: "4.2",
    step: 100,
  },
  {
    id: "46143855362234",
    title: "Corrugated Box (5 x 5 x 5 inches)",
    category: "Corrugated Box",
    href: "/products/buy-corrugated-boxes-5x5x5-inches-pack-of-100-sr-b18",
    image: "https://packaging.shiprocket.in/cdn/shop/products/SR-B18.jpg?v=1676466221&width=480",
    price: 10.84,
    compareAtPrice: 12.75,
    bulkText: "Buy 300+ at ₹10.68/pc",
    rating: "4.3",
    step: 100,
  },
  {
    id: "46143859622074",
    title: "Shiprocket Branded Premium Courier Bag with POD Sleeve (60 microns, 12 x 16 inches)",
    category: "Courier Bag",
    href: "/products/buy-shiprocket-branded-premium-courier-bags-with-pod-60-microns-12x16-inches-pack-of-100",
    image: "https://packaging.shiprocket.in/cdn/shop/files/polybag-8.png?v=1726798072&width=480",
    price: 7.31,
    compareAtPrice: 9.13,
    bulkText: "Buy 300+ at ₹7.20/pc",
    rating: "4.1",
    step: 100,
  },
  {
    id: "46143858704570",
    title: "Premium Paper Courier Bag (80 gsm, 10 x 14 inches)",
    category: "Courier Bag",
    href: "/products/buy-premium-paper-courier-bag-80-gsm-10x14-inches-pack-of-100",
    image: "https://packaging.shiprocket.in/cdn/shop/files/PAPERBAG.jpg?v=1727240417&width=480",
    price: 6.11,
    compareAtPrice: 7.63,
    bulkText: "Buy 300+ at ₹6.02/pc",
    rating: "4.1",
    step: 100,
  },
  {
    id: "46143856967866",
    title: "Courier Bag (55 microns, 14 x 18 inches)",
    category: "Courier Bag",
    href: "/products/buy-courier-bags-55-microns-14x18-inches-pack-of-100",
    image: "https://packaging.shiprocket.in/cdn/shop/files/spp1.webp?v=1728354436&width=480",
    price: 6.27,
    compareAtPrice: 7.84,
    bulkText: "Buy 300+ at ₹6.19/pc",
    rating: "4.1",
    step: 100,
  },
  {
    id: "46143857655994",
    title: "Courier Bag (55 microns, 8 x 10 inches)",
    category: "Courier Bag",
    href: "/products/buy-courier-bags-55-microns-8x10-inches-pack-of-100",
    image: "https://packaging.shiprocket.in/cdn/shop/files/polybag.jpg?v=1727624265&width=480",
    price: 3.26,
    compareAtPrice: 4.07,
    bulkText: "Buy 300+ at ₹3.22/pc",
    rating: "4.4",
    step: 100,
  },
];

const FESTIVE_PRODUCTS: ProductItem[] = [
  {
    id: "46623312642234",
    title: "Festive Packaging Essentials",
    href: "/products/festive-packaging-essentials",
    image: "https://packaging.shiprocket.in/cdn/shop/files/Festive_image.png?v=1789129633&width=480",
    price: 0,
    isEnquire: true,
  },
  {
    id: "46143863881914",
    title: "Honeycomb Sleeve (300 mm)",
    category: "Honeycomb",
    href: "/products/honeycomb-sleeves-pack-of-100-300-mm",
    image:
      "https://packaging.shiprocket.in/cdn/shop/files/a803b8dc-65f2-476f-a69e-ac3592b818f1.webp?v=1733046266&width=480",
    price: 17.15,
    compareAtPrice: 20.17,
    bulkText: "Buy 300+ at ₹16.89/pc",
    rating: "4.3",
    step: 100,
  },
  {
    id: "45980532572346",
    title: "Thank-You Cards, Welcome Cards & Insert Flyer (2 x 5 inches)",
    category: "Pamphlet",
    href: "/products/thank-you-cards-welcome-cards-insert-flyers-2-5-inches",
    image: "https://packaging.shiprocket.in/cdn/shop/files/Thank-You_Cards.png?v=1781093140&width=480",
    price: 2.11,
    compareAtPrice: 3.01,
    isMto: true,
    moq: 1000,
    step: 100,
  },
  {
    id: "46143845269690",
    title: "Brown Packaging Tape (3 inches x 100 meters)",
    category: "Tapes",
    href: "/products/8-tp-b04",
    image:
      "https://packaging.shiprocket.in/cdn/shop/products/SSR-BR4_8d4950f7-dbff-453a-8ffe-310c91e764ac.jpg?v=1663830141&width=480",
    price: 133.16,
    compareAtPrice: 156.58,
    bulkText: "Buy 12+ at ₹131.17/pc",
    rating: "4.2",
    step: 4,
  },
  {
    id: "45980532506810",
    title: "Brand Sticker Single Colour (2 inches)",
    category: "Sticker",
    href: "/products/brand-stickers-2-inches-single-colour",
    image: "https://packaging.shiprocket.in/cdn/shop/files/Brand-sticker.png?v=1781093823&width=480",
    price: 1.58,
    compareAtPrice: 2.25,
    isMto: true,
    moq: 2000,
    step: 100,
  },
  {
    id: "45980532670650",
    title: "Mailer Box Corrugated & Kraft (10 x 7.1 x 2.6 inches)",
    category: "Corrugated Box",
    href: "/products/mailer-boxes-corrugated-kraft-10-7-1-2-6-inch",
    image:
      "https://packaging.shiprocket.in/cdn/shop/files/Mailer_Boxes_Corrugated_Kraft.png?v=1781093142&width=480",
    price: 18.99,
    compareAtPrice: 27.13,
    isMto: true,
    moq: 3000,
    step: 100,
  },
];

const BUBBLE_WRAP_PRODUCTS: ProductItem[] = [
  {
    id: "46143863161018",
    title: "Honeycomb HexCush (10 inches x 100 meters)",
    category: "Honeycomb",
    href: "/products/honeycomb-hexcush-honeycomb-packaging-paper-bubble-wrap-10-inches-100-meter",
    image:
      "https://packaging.shiprocket.in/cdn/shop/files/HoneycombcopyCOPY.webp?v=1728352694&width=480",
    price: 602.63,
    compareAtPrice: 708.95,
    bulkText: "Buy 6+ at ₹593.60/pc",
    rating: "4.0",
    step: 2,
  },
  {
    id: "44561855971514",
    title: "Bubble Wrap (50 microns, 13 inches x 50 meters)",
    category: "Bubble wrap",
    href: "/products/sr-bubroll01-50-microns-13-50-mtrs",
    image:
      "https://packaging.shiprocket.in/cdn/shop/files/414XxElgBsL._AC_UF1000_1000_QL80.jpg?v=1737114714&width=480",
    price: 1781.05,
    compareAtPrice: 2094.74,
    step: 1,
  },
  {
    id: "46143863259322",
    title: "Honeycomb HexCush (10 inches x 250 meters)",
    category: "Honeycomb",
    href: "/products/honeycomb-hexcush-honeycomb-packaging-paper-bubble-wrap10-inches-250-meter",
    image: "https://packaging.shiprocket.in/cdn/shop/files/Honeycomb3.png?v=1726138738&width=480",
    price: 1342.11,
    compareAtPrice: 1578.95,
    bulkText: "Buy 6+ at ₹1,321.98/pc",
    rating: "4.2",
    step: 2,
  },
  {
    id: "44225670807738",
    title: "White Honeycomb HexCush (10 inches x 100 meters)",
    href: "/products/white-honeycomb-hexcush-honeycomb-packaging-paper-bubble-wrap-10-inches-100-meter-pack-of-1",
    image: "https://packaging.shiprocket.in/cdn/shop/files/HexaWhitePaper.png?v=1727624218&width=480",
    price: 875.79,
    compareAtPrice: 1029.47,
    rating: "4.4",
    step: 1,
  },
  {
    id: "44561900470458",
    title: "Stretch Film (254 mm x 300 meters)",
    href: "/products/sr-sf-03-stretch-film-254mm-300-mtrs-around-1-8-2-kgs-pack-of-1",
    image:
      "https://packaging.shiprocket.in/cdn/shop/files/WhatsAppImage2025-01-17at5.40.13PM.jpg?v=1737115839&width=480",
    price: 587.37,
    compareAtPrice: 690.53,
    rating: "4.1",
    step: 1,
  },
  {
    id: "41849897943226",
    title: "Plastic Stretch Film (460 mm x 500 meters)",
    category: "Stretch Film Rolls",
    href: "/products/8-sr-sf-01",
    image:
      "https://packaging.shiprocket.in/cdn/shop/files/SSR-SF-01_7ab4476a-cbd3-4ad8-b5cd-2360f1fe9991.jpg?v=1725444965&width=480",
    price: 1334.74,
    compareAtPrice: 1569.47,
    rating: "4.3",
    step: 1,
  },
];

const NEW_LAUNCH_PRODUCTS: ProductItem[] = [
  {
    id: "nl-1",
    title: "Mailer Box Corrugated & Kraft (9.1 x 7.8 x 3.2 inches)",
    category: "Corrugated Box",
    href: "/products/mailer-boxes-corrugated-kraft-9-1-7-8-3-2-inch",
    image:
      "https://packaging.shiprocket.in/cdn/shop/files/Mailer_Boxes_Corrugated_Kraft.png?v=1781093142&width=480",
    price: 21.52,
    compareAtPrice: 30.74,
    isMto: true,
    moq: 3000,
    step: 100,
  },
  {
    id: "nl-2",
    title: "Zip-Lock Poly Bag Clear / Frosted (12 x 18 inches)",
    category: "Courier Bag",
    href: "/products/zip-lock-poly-bags-clear-frosted-12-x-18-inches",
    image:
      "https://packaging.shiprocket.in/cdn/shop/files/Zip-Lock_Poly_Bags_Clear_Frosted.png?v=1781093137&width=480",
    price: 11.88,
    compareAtPrice: 16.98,
    isMto: true,
    moq: 1000,
    step: 100,
  },
  {
    id: "nl-3",
    title: "Brand Stamp (2 inches)",
    category: "Stamp",
    href: "/products/brand-stamp-2-inches",
    image:
      "https://packaging.shiprocket.in/cdn/shop/files/Brand_Stamp_2_Inches.png?v=1781093136&width=480",
    price: 526.32,
    compareAtPrice: 751.88,
    isMto: true,
    moq: 1,
    step: 1,
  },
  {
    id: "nl-4",
    title: "Brand Pamphlet Double Colour (200 gsm, 5 x 8 inches)",
    category: "Pamphlet",
    href: "/products/brand-pamphlets-200-gsm-double-colour-5-x-8-inche",
    image:
      "https://packaging.shiprocket.in/cdn/shop/files/Brand_Pamphlets_200_GSM_Double_Colour.png?v=1781093141&width=480",
    price: 6.32,
    compareAtPrice: 9.02,
    isMto: true,
    moq: 1000,
    step: 100,
  },
  {
    id: "nl-5",
    title: "Custom Printed Brand Tape (2 inches x 50 meters)",
    category: "Tapes",
    href: "/products/custom-printed-brand-tape",
    image:
      "https://packaging.shiprocket.in/cdn/shop/files/Custom_printed_brand_tape_SINGLE_COLOUR.png?v=1781093132&width=480",
    price: 89.47,
    compareAtPrice: 127.82,
    isMto: true,
    moq: 720,
    step: 1,
  },
  {
    id: "nl-6",
    title: "Wax Paper / Butter Paper Plain (10 x 10 inches)",
    href: "/products/wax-paper-butter-paper-plain-10-x-10-inche",
    image:
      "https://packaging.shiprocket.in/cdn/shop/files/Wax_Paper_Butter_Paper_Plain.png?v=1781093142&width=480",
    price: 6.32,
    isMto: true,
    moq: 1000,
    step: 100,
  },
];

const MOST_ORDERED_PRODUCTS: ProductItem[] = [
  {
    id: "45848415371450",
    title: "Bhagwati - Rectangle Container 14, Black with Lid (1000 ml)",
    category: "Container",
    href: "/products/sr-fp18-bhagwati-rectangle-container-14-1000-ml-black-with-lid-pack-of-150-mto",
    image: "https://packaging.shiprocket.in/cdn/shop/files/1000ml.jpg?v=1734007311&width=480",
    price: 11.77,
    compareAtPrice: 14.05,
    rating: "4.3",
    isMto: true,
    moq: 500,
    step: 150,
  },
  {
    id: "45848410751162",
    title: "Bhagwati - Rectangle Container 14, Black with Lid (500 ml)",
    category: "Container",
    href: "/products/sr-fp19-bhagwati-rectangle-container-14-500-ml-black-with-lid-pack-of-150-mto",
    image: "https://packaging.shiprocket.in/cdn/shop/files/500ml.jpg?v=1734007190&width=480",
    price: 10.17,
    compareAtPrice: 11.97,
    rating: "4.4",
    isMto: true,
    moq: 500,
    step: 150,
  },
  {
    id: "46143845073082",
    title: "Brown Packaging Tape (2 inches x 100 meters)",
    category: "Tapes",
    href: "/products/8-tp-b02",
    image:
      "https://packaging.shiprocket.in/cdn/shop/products/SSR-BR2_bfb640bc-6441-4b3a-a05e-06db9ce41419.jpg?v=1663830145&width=480",
    price: 89.47,
    compareAtPrice: 105.26,
    bulkText: "Buy 18+ at ₹88.14/pc",
    rating: "4.5",
    step: 6,
  },
  {
    id: "46143844974778",
    title: "Brown Packaging Tape (2 inches x 65 meters)",
    category: "Tapes",
    href: "/products/8-tp-b01",
    image:
      "https://packaging.shiprocket.in/cdn/shop/products/SSR-BR-1_98028867-9333-4e5d-afff-7fe3731dc43c.jpg?v=1663830143&width=480",
    price: 71.58,
    compareAtPrice: 84.21,
    bulkText: "Buy 18+ at ₹70.51/pc",
    rating: "3.9",
    step: 6,
  },
  {
    id: "46143845171386",
    title: "Brown Packaging Tape (3 inches x 65 meters)",
    category: "Tapes",
    href: "/products/8-tp-b03",
    image:
      "https://packaging.shiprocket.in/cdn/shop/products/SSR-BR3_cfb60ca1-6376-4e38-97e4-a7f9be07a6d1.jpg?v=1663830140&width=480",
    price: 108.16,
    compareAtPrice: 127.11,
    bulkText: "Buy 12+ at ₹106.54/pc",
    rating: "4.4",
    step: 4,
  },
  {
    id: "46143853854906",
    title: "Bubble Padded Courier Bag (60 microns, 6 x 8 inches)",
    category: "Courier Bag",
    href: "/products/bubble-padded-courier-bags-6x8-inches-pack-of-100",
    image:
      "https://packaging.shiprocket.in/cdn/shop/files/51Jmq8ofgpL._SX466_1c67f111-0e86-421a-9adb-cc0e19f37658.jpg?v=1742468618&width=480",
    price: 12.42,
    compareAtPrice: 15.49,
    bulkText: "Buy 75+ at ₹12.24/pc",
    rating: "4.4",
    step: 25,
  },
];

const PRINTING_PRODUCTS: ProductItem[] = [
  {
    id: "46143866568890",
    title: "Plastic Seal with Metal Lock White Flat (16 inches)",
    category: "Security Seal",
    href: "/products/plastic-seal-with-metal-lock-16-white-flat-pack-of-100",
    image: "https://packaging.shiprocket.in/cdn/shop/files/img-4.png?v=1726676054&width=480",
    price: 7.4,
    compareAtPrice: 8.69,
    bulkText: "Buy 300+ at ₹7.29/pc",
    step: 100,
  },
  {
    id: "46143866470586",
    title: "Plastic Seal with Metal Lock Yellow Round (12 inches)",
    category: "Security Seal",
    href: "/products/plastic-seal-with-metal-lock-12-yellow-round-pack-of-100",
    image:
      "https://packaging.shiprocket.in/cdn/shop/files/41mwdLsfWbL._AC_UF1000_1000_QL80.jpg?v=1728959653&width=480",
    price: 5.79,
    compareAtPrice: 6.8,
    bulkText: "Buy 300+ at ₹5.71/pc",
    rating: "4.4",
    step: 100,
  },
  {
    id: "46143861555386",
    title: "Container Bottle Seal",
    href: "/products/container-bottle-seal-pack-of-100",
    image: "https://packaging.shiprocket.in/cdn/shop/files/img-1.png?v=1726675920&width=480",
    price: 18.09,
    compareAtPrice: 21.28,
    bulkText: "Buy 300+ at ₹17.83/pc",
    rating: "3.9",
    step: 100,
  },
  {
    id: "42745089228986",
    title: "Newland Scanner HR20",
    category: "Barcode Scanner",
    href: "/products/newland-usb-2d-handheld-barcode-scanner-hr20",
    image: "https://packaging.shiprocket.in/cdn/shop/files/HR20.jpg?v=1682587405&width=480",
    price: 5424.0,
    compareAtPrice: 6381.0,
    rating: "4.3",
    step: 1,
  },
  {
    id: "42632204976314",
    title: "Desktop Thermal Transfer Barcode Label Printer with USB Connectivity 203 DPI",
    category: "Printer",
    href: "/products/tsc-te244-desktop-thermal-transfer-barcode-label-printer-with-usb-connectivity-203-dpi",
    image: "https://packaging.shiprocket.in/cdn/shop/files/TE244-1.jpg?v=1682586995&width=480",
    price: 14222.0,
    compareAtPrice: 16731.0,
    rating: "4.3",
    step: 1,
  },
  {
    id: "46143867977914",
    title: "Wax Resin Ribbon Wax Resin (55 mm x 300 meters)",
    category: "Wax Resin Ribbon",
    href: "/products/wax-resin-55mm-x-300m-wax-resin-pack-of-4",
    image: "https://packaging.shiprocket.in/cdn/shop/files/WaxRibbon.webp?v=1682589826&width=480",
    price: 314.74,
    compareAtPrice: 370.26,
    bulkText: "Buy 12+ at ₹310.02/pc",
    rating: "4.2",
    step: 4,
  },
];

const FOOD_PRODUCTS: ProductItem[] = [
  {
    id: "fp-1",
    title: "Bhagwati - Rectangle Container 14, Black with Lid (500 ml)",
    category: "Container",
    href: "/products/sr-fp19-bhagwati-rectangle-container-14-500-ml-black-with-lid-pack-of-150-mto",
    image: "https://packaging.shiprocket.in/cdn/shop/files/500ml.jpg?v=1734007190&width=480",
    price: 10.17,
    compareAtPrice: 11.97,
    rating: "4.4",
    isMto: true,
    moq: 500,
    step: 150,
  },
  {
    id: "fp-2",
    title: "Damati - Round Container [Tall], Black with Lid (750 ml)",
    category: "Container",
    href: "/products/sr-fp42-damati-round-container-tall-750-ml-black-with-lid-pack-of-150-mto",
    image: "https://packaging.shiprocket.in/cdn/shop/files/750ml.jpg?v=1734007239&width=480",
    price: 10.02,
    compareAtPrice: 11.79,
    rating: "3.9",
    isMto: true,
    moq: 150,
    step: 150,
  },
  {
    id: "fp-3",
    title: "Damati - Round Container, Black with Lid (300 ml)",
    category: "Container",
    href: "/products/sr-fp11-damati-round-container-300-ml-black-with-lid-pack-of-500-mto",
    image: "https://packaging.shiprocket.in/cdn/shop/files/300ml.jpg?v=1734006333&width=480",
    price: 5.64,
    compareAtPrice: 6.64,
    rating: "4.3",
    isMto: true,
    moq: 500,
    step: 150,
  },
  {
    id: "fp-4",
    title: "Bhagwati - Rectangle Container 14, Black with Lid (1000 ml)",
    category: "Container",
    href: "/products/sr-fp18-bhagwati-rectangle-container-14-1000-ml-black-with-lid-pack-of-150-mto",
    image: "https://packaging.shiprocket.in/cdn/shop/files/1000ml.jpg?v=1734007311&width=480",
    price: 11.77,
    compareAtPrice: 14.05,
    rating: "4.3",
    isMto: true,
    moq: 500,
    step: 150,
  },
  {
    id: "fp-5",
    title: "Damati - Rectangle Container, Black with Lid (500 ml)",
    category: "Container",
    href: "/products/sr-fp31-damati-rectangle-container-500-ml-black-with-lid-pack-of-150",
    image: "https://packaging.shiprocket.in/cdn/shop/files/500ml.jpg?v=1734007190&width=480",
    price: 9.87,
    compareAtPrice: 11.62,
    rating: "4.4",
    isMto: true,
    moq: 1000,
    step: 150,
  },
];

const BRAND_LOGOS: { src: string; alt: string }[] = [
  {
    src: "https://packaging.shiprocket.in/cdn/shop/files/sugar.png?v=1717148881&width=240",
    alt: "SUGAR",
  },
  {
    src: "https://packaging.shiprocket.in/cdn/shop/files/burgrill-logo-preview.png?v=1780586425&width=240",
    alt: "Burgrill",
  },
  {
    src: "https://packaging.shiprocket.in/cdn/shop/files/wow-momo-logo.webp?v=1780586199&width=240",
    alt: "Wow Momo",
  },
  {
    src: "https://packaging.shiprocket.in/cdn/shop/files/imageedit_12_2297727759.png?v=1778398177&width=240",
    alt: "Seller Partner",
  },
  {
    src: "https://packaging.shiprocket.in/cdn/shop/files/Cipla.png?v=1712642333&width=240",
    alt: "Cipla",
  },
  {
    src: "https://packaging.shiprocket.in/cdn/shop/files/oziva.png?v=1717148852&width=240",
    alt: "OZiva",
  },
  {
    src: "https://packaging.shiprocket.in/cdn/shop/files/beato.png?v=1712642333&width=240",
    alt: "BeatO",
  },
  {
    src: "https://packaging.shiprocket.in/cdn/shop/files/Giva-logo_5b1b9dc0-39d8-4ac4-b4d5-c9b3c1eab967.png?v=1702967750&width=240",
    alt: "Giva",
  },
  {
    src: "https://packaging.shiprocket.in/cdn/shop/files/Heelium_Logo-19_5344x_96a37822-d76d-47b2-930a-54a61ce79eb4.webp?v=1778398463&width=240",
    alt: "Heelium",
  },
  {
    src: "https://packaging.shiprocket.in/cdn/shop/files/id1RCsNLbs_logos.png?v=1777488171&width=240",
    alt: "Brand Partner",
  },
];

const TESTIMONIALS: TestimonialItem[] = [
  {
    quote:
      "I am writing to express my sincere appreciation for the exceptional packaging services that you and your team have provided to us. Your attention to detail, commitment to quality, and dedication to meeting our specific requirements have truly exceeded our expectations. Thank u so much Shiprocket team",
    author: "Mr Prabhakaran - Giva",
    rating: 5,
    avatarBg: "#1c3020",
  },
  {
    quote:
      "Just wanted to take a moment to extend our gratitude for the custom packaging solutions you've provided us with in the last 1 year. Your knack for timely execution for each aspect with us for our packaging needs with on time deliveries, has truly made a difference for our business and helped us in our supply chain performance optimization.",
    author: "Mr Avnish - Shorea Social",
    rating: 4,
    avatarBg: "#6c2800",
  },
  {
    quote:
      "Shiprocket's green packaging aligns perfectly with our eco-friendly mission. Their durable, eco-friendly materials ensure our products arrive safely, maintaining our high quality standards. The cost-effective and customizable options suit our diverse needs, and our customers love the environmentally responsible packaging.",
    author: "Herbal Joy",
    rating: 5,
    avatarBg: "#045030",
  },
];

interface ProductRailSectionProps {
  eyebrow?: string;
  title: string;
  seeAllHref: string;
  browseLabel: string;
  browseCount: string;
  products: ProductItem[];
  quantities: Record<string, number>;
  onUpdateQty: (item: ProductItem, delta: number) => void;
}

const ProductRailSection: React.FC<ProductRailSectionProps> = ({
  eyebrow,
  title,
  seeAllHref,
  browseLabel,
  browseCount,
  products,
  quantities,
  onUpdateQty,
}) => {
  return (
    <section className="srp-pg" aria-label={title}>
      <header className="srp-pg__header">
        <div className="srp-pg__title-block">
          {eyebrow && <span className="srp-pg__eyebrow">{eyebrow}</span>}
          <h2 className="srp-pg__title">{title}</h2>
        </div>

        <div className="srp-pg__nav-cluster">
          <a href={seeAllHref} className="srp-pg__see-all">
            See all
          </a>
        </div>
      </header>

      <div className="srp-pg__viewport">
        <div className="srp-pg__rail">
          {products.map((item) => {
            const qty = quantities[item.id] || 0;
            return (
              <article key={item.id} className="srp-pcard">
                <a href={item.href} className="srp-pcard__img-link">
                  <div className="srp-pcard__img">
                    {item.isMto && (
                      <div className="srp-flair-mto">Made to order</div>
                    )}
                    {item.rating && (
                      <div
                        className="srp-rating-pill"
                        aria-label={`Rated ${item.rating} out of 5`}
                      >
                        <span className="srp-rating-star">★</span>
                        <span className="srp-rating-num">{item.rating}</span>
                      </div>
                    )}
                    <img src={item.image} alt={item.title} loading="lazy" />
                  </div>
                </a>

                <div className="srp-pcard__body">
                  {item.category && (
                    <span className="srp-pcard__cat">{item.category}</span>
                  )}
                  <a href={item.href} className="srp-pcard__name">
                    {item.title}
                  </a>

                  <div className="srp-pcard__foot">
                    {item.isEnquire ? (
                      <>
                        <span className="srp-pcard__enquire-label">Enquire</span>
                        <a
                          href={item.href}
                          className="srp-pcard__add"
                          aria-label="Enquire"
                        >
                          →
                        </a>
                      </>
                    ) : (
                      <>
                        <div className="srp-pcard__price">
                          <div className="srp-pcard__price-row">
                            <span className="srp-pcard__price-now">
                              ₹{item.price.toLocaleString("en-IN")}
                            </span>
                            {item.compareAtPrice && (
                              <span className="srp-pcard__price-was">
                                ₹{item.compareAtPrice.toLocaleString("en-IN")}
                              </span>
                            )}
                          </div>
                          {item.bulkText && (
                            <span className="srp-pcard__bulk">
                              {item.bulkText}
                            </span>
                          )}
                        </div>

                        {qty === 0 ? (
                          <button
                            type="button"
                            className="srp-pcard__add"
                            aria-label={`Add ${item.title} to cart`}
                            onClick={() => onUpdateQty(item, item.moq || item.step || 1)}
                          >
                            +
                          </button>
                        ) : (
                          <div className="srp-pcard__pill">
                            <button
                              type="button"
                              aria-label="Decrease"
                              onClick={() => onUpdateQty(item, -(item.step || 1))}
                            >
                              −
                            </button>
                            <span>{qty}</span>
                            <button
                              type="button"
                              aria-label="Increase"
                              onClick={() => onUpdateQty(item, item.step || 1)}
                            >
                              +
                            </button>
                          </div>
                        )}
                      </>
                    )}
                  </div>
                </div>
              </article>
            );
          })}

          <a href={seeAllHref} className="srp-pg__view-all-card">
            <div className="srp-pg__view-all-inner">
              <span className="srp-pg__view-all-circle">→</span>
              <span className="srp-pg__view-all-text">
                Browse all
                <br />
                <em>{browseLabel}</em>
              </span>
              <span className="srp-pg__view-all-count">{browseCount}</span>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
};

const PackagingPage: React.FC = () => {
  const [heroIndex, setHeroIndex] = useState<number>(0);
  const [activeCategoryId, setActiveCategoryId] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [cartOpen, setCartOpen] = useState<boolean>(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [newsletterEmail, setNewsletterEmail] = useState<string>("");
  const [newsletterDone, setNewsletterDone] = useState<boolean>(false);

  const ALL_CATALOG = [
    ...DEALS_PRODUCTS,
    ...FESTIVE_PRODUCTS,
    ...BUBBLE_WRAP_PRODUCTS,
    ...NEW_LAUNCH_PRODUCTS,
    ...MOST_ORDERED_PRODUCTS,
    ...PRINTING_PRODUCTS,
    ...FOOD_PRODUCTS,
  ];

  const uniqueProductMap = new Map<string, ProductItem>();
  ALL_CATALOG.forEach((p) => uniqueProductMap.set(p.id, p));

  const cartEntries = Object.entries(quantities)
    .filter(([, q]) => q > 0)
    .map(([id, qty]) => ({
      item: uniqueProductMap.get(id)!,
      qty,
    }))
    .filter((entry) => Boolean(entry.item));

  const totalCount = cartEntries.reduce((acc, e) => acc + e.qty, 0);
  const subtotal = cartEntries.reduce(
    (acc, e) => acc + e.item.price * e.qty,
    0
  );
  const freeShippingThreshold = 499;
  const remainingForFreeShip = Math.max(0, freeShippingThreshold - subtotal);
  const progressPercent = Math.min(100, (subtotal / freeShippingThreshold) * 100);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setHeroIndex((prev) => (prev === 0 ? 1 : 0));
    }, 6000);
    return () => window.clearInterval(timer);
  }, []);

  const handleUpdateQty = (item: ProductItem, delta: number) => {
    setQuantities((prev) => {
      const current = prev[item.id] || 0;
      const next = Math.max(0, current + delta);
      return { ...prev, [item.id]: next };
    });
  };

  const activeCategory = CATEGORIES.find((c) => c.id === activeCategoryId);

  return (
    <div id="page" className="srp-page">
      {/* Top Rotating Announcement Strip */}
      <div className="srp-ann" role="banner" aria-label="Announcement">
        <div className="srp-ann__track">
          <div className="srp-ann__slide">
            <span className="srp-ann__text">
              Free shipping on orders above ₹499
            </span>
          </div>
          <div className="srp-ann__slide">
            <span className="srp-ann__text">Stock Up &amp; Enjoy 10% Off</span>
            <span className="srp-ann__pill">STOCKUP10</span>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className="srp-header">
        <div className="srp-header__inner">
          <button
            type="button"
            className="srp-mobile-burger"
            aria-label="Menu"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
          >
            <span />
            <span />
            <span />
          </button>

          <a
            href="/"
            className="srp-logo-link"
            title="SHIPROCKET LIMITED"
          >
            <img
              src="https://packaging.shiprocket.in/cdn/shop/files/Packaging_1_43ee1bed-2f0c-4143-af99-273e6f7fdbe6.png?v=1726053138&width=400"
              alt="Shiprocket Packaging"
            />
          </a>

          <nav className="srp-nav" aria-label="Primary Navigation">
            <ul className="srp-nav__list">
              <li className="srp-nav__item srp-has-mega">
                <button type="button" className="srp-nav__link">
                  Packaging Products ▾
                </button>
                <div className="srp-mega-menu">
                  <div className="srp-mega-grid">
                    {PACKAGING_MENU_COLUMNS.map((col) => (
                      <div key={col.title} className="srp-mega-col">
                        <a href={col.href} className="srp-mega-heading">
                          {col.title}
                        </a>
                        {col.links.map((lnk) => (
                          <a
                            key={lnk.label}
                            href={lnk.href}
                            className="srp-mega-link"
                          >
                            {lnk.label}
                          </a>
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              </li>

              <li className="srp-nav__item srp-has-mega">
                <button type="button" className="srp-nav__link">
                  New Launch ▾
                </button>
                <div className="srp-mega-menu">
                  <div className="srp-mega-grid srp-mega-grid--3">
                    {NEW_LAUNCH_COLUMNS.map((col) => (
                      <div key={col.title} className="srp-mega-col">
                        <a href={col.href} className="srp-mega-heading">
                          {col.title}
                        </a>
                      </div>
                    ))}
                  </div>
                </div>
              </li>

              <li className="srp-nav__item">
                <a href="/pages/coupons" className="srp-nav__link">
                  Offers
                </a>
              </li>

              <li className="srp-nav__item">
                <a href="/pages/custom-order" className="srp-nav__link">
                  Custom Query
                </a>
              </li>
            </ul>
          </nav>

          <div className="srp-header__actions">
            <button
              type="button"
              className="srp-icon-btn"
              title="Search"
              onClick={() => setSearchOpen((prev) => !prev)}
            >
              🔍
            </button>
            <a href="/account" className="srp-icon-btn" title="Log in">
              👤
            </a>
            <button
              type="button"
              className="srp-icon-btn srp-cart-trigger"
              title="Cart"
              onClick={() => setCartOpen(true)}
            >
              🛒
              {totalCount > 0 && (
                <span className="srp-cart-badge">{totalCount}</span>
              )}
            </button>
          </div>
        </div>

        {/* Search Drawer */}
        {searchOpen && (
          <div className="srp-search-bar">
            <div className="srp-search-bar__inner">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search boxes, courier bags, tapes, labels..."
                autoFocus
              />
              <button
                type="button"
                className="srp-search-close"
                onClick={() => {
                  setSearchOpen(false);
                  setSearchQuery("");
                }}
              >
                ✕
              </button>
            </div>
            <div className="srp-search-recs">
              <strong>Top searches</strong>
              <div className="srp-search-tags">
                {TOP_SEARCH_LINKS.map((s) => (
                  <a key={s.label} href={s.href}>
                    {s.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="srp-mobile-drawer">
          <div className="srp-mobile-drawer__head">
            <span>Menu</span>
            <button type="button" onClick={() => setMobileMenuOpen(false)}>
              ✕
            </button>
          </div>
          <a href="/pages/custom-order" className="srp-mobile-quote">
            <small>Bulk &amp; Bespoke</small>
            <strong>Quote in 24 hours — any size, any quantity</strong>
            <span>Request a quote →</span>
          </a>
          <div className="srp-mobile-links">
            <a href="/collections/corrugated-boxes">Shipping Boxes</a>
            <a href="/collections/courier-bags">Courier Bags</a>
            <a href="/collections/printing-solution">Printing Solutions</a>
            <a href="/collections/new-launch">New Launch</a>
            <a href="/pages/coupons">Offers</a>
            <a href="/pages/custom-order">Custom Query</a>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main id="root" role="main" className="srp-main">
        {/* Hero Carousel */}
        <section className="srp-hero" aria-label="Hero banner">
          <div
            className="srp-hero__slides"
            style={{ transform: `translateX(-${heroIndex * 100}%)` }}
          >
            <div className="srp-hero__slide">
              <img
                className="srp-hero__bg"
                src="https://packaging.shiprocket.in/cdn/shop/files/eos-banner-2.png?v=1796195816&width=2000"
                alt="End of Season Sale Packaging"
              />
              <a
                href="/collections/all"
                className="srp-hero__hit"
                aria-label="Shop all products"
              />
            </div>

            <div className="srp-hero__slide">
              <img
                className="srp-hero__bg"
                src="https://packaging.shiprocket.in/cdn/shop/files/Festive_Branded_Parcel_3x1_c4176c65-8537-4eef-ae54-37a42e461e56.png?v=1793183746&width=2000"
                alt="Custom Packaging"
              />
              <a
                href="/pages/custom-order"
                className="srp-hero__hit"
                aria-label="Your logo - Your size"
              />
              <div className="srp-hero__content">
                <div className="srp-hero__kicker">Custom Packaging</div>
                <h1 className="srp-hero__h1">
                  Your logo - Your size
                  <br />
                  <span>Built to order</span>
                </h1>
              </div>
            </div>
          </div>

          <button
            type="button"
            className="srp-hero__arrow srp-hero__arrow--prev"
            aria-label="Previous slide"
            onClick={() => setHeroIndex((prev) => (prev === 0 ? 1 : 0))}
          >
            ‹
          </button>
          <button
            type="button"
            className="srp-hero__arrow srp-hero__arrow--next"
            aria-label="Next slide"
            onClick={() => setHeroIndex((prev) => (prev === 0 ? 1 : 0))}
          >
            ›
          </button>

          <div className="srp-hero__pips" role="tablist">
            <button
              type="button"
              className={`srp-pip ${heroIndex === 0 ? "active" : ""}`}
              aria-label="Slide 1"
              onClick={() => setHeroIndex(0)}
            />
            <button
              type="button"
              className={`srp-pip ${heroIndex === 1 ? "active" : ""}`}
              aria-label="Slide 2"
              onClick={() => setHeroIndex(1)}
            />
          </div>
        </section>

        {/* Shop By Category Grid */}
        <section className="srp-category-section" aria-label="Shop by category">
          <div className="srp-sh">
            <span className="srp-sh__title">Shop by category</span>
            <a href="/collections" className="srp-sh__link">
              See all
            </a>
          </div>

          <div className="srp-cgrid">
            {CATEGORIES.map((cat) => {
              const isSelected = activeCategoryId === cat.id;
              return (
                <div
                  key={cat.id}
                  className={`srp-cc ${cat.comingSoon ? "srp-cc--muted" : ""} ${
                    isSelected ? "is-selected" : ""
                  }`}
                  role={cat.comingSoon ? undefined : "button"}
                  tabIndex={cat.comingSoon ? undefined : 0}
                  onClick={() => {
                    if (cat.comingSoon) return;
                    setActiveCategoryId((prev) =>
                      prev === cat.id ? null : cat.id
                    );
                  }}
                >
                  <div className="srp-cc__hero">
                    <img
                      className="srp-cc__bg"
                      src={cat.image}
                      alt={cat.name}
                      loading="lazy"
                    />
                    <div
                      className="srp-cc__over"
                      style={{ background: cat.overlay }}
                    />
                    <div className="srp-cc__txt">
                      <span
                        className="srp-cc__name"
                        style={{ color: cat.nameColor }}
                      >
                        {cat.name}
                      </span>
                    </div>
                    {cat.comingSoon ? (
                      <div className="srp-cc__soon">Soon</div>
                    ) : (
                      <div className="srp-cc__chevron">
                        {isSelected ? "▴" : "▾"}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Expanded Category Tray */}
          {activeCategory && activeCategory.trayItems.length > 0 && (
            <div className="srp-l1-tray">
              <div className="srp-l1-tray__grid">
                {activeCategory.trayItems.map((sub) => (
                  <a key={sub.name} href={sub.href} className="srp-l1-card">
                    <div className="srp-l1-card__thumb">
                      <img src={sub.image} alt={sub.name} loading="lazy" />
                    </div>
                    <div className="srp-l1-card__meta">
                      <span className="srp-l1-card__name">{sub.name}</span>
                      {sub.count && (
                        <span className="srp-l1-card__count">{sub.count}</span>
                      )}
                    </div>
                    <span className="srp-l1-card__arrow">→</span>
                  </a>
                ))}
                {activeCategory.viewAllText && (
                  <a href={activeCategory.href} className="srp-l1-viewall">
                    <span>{activeCategory.viewAllText}</span>
                    <span>→</span>
                  </a>
                )}
              </div>
            </div>
          )}
        </section>

        {/* Product Rails */}
        <ProductRailSection
          eyebrow="Deals of the Day"
          title="EXTRA 10% OFF"
          seeAllHref="/collections/deals-of-the-day"
          browseLabel="Deals of the Day"
          browseCount="21 items"
          products={DEALS_PRODUCTS}
          quantities={quantities}
          onUpdateQty={handleUpdateQty}
        />

        <ProductRailSection
          title="Festive Collection"
          seeAllHref="/collections/festive-collection"
          browseLabel="Festive Collection"
          browseCount="35 items"
          products={FESTIVE_PRODUCTS}
          quantities={quantities}
          onUpdateQty={handleUpdateQty}
        />

        <ProductRailSection
          eyebrow="Protect your shipments"
          title="Bubble Wraps & Fillers"
          seeAllHref="/collections/protective-void-fill"
          browseLabel="Protective & Void Fill"
          browseCount="10 items"
          products={BUBBLE_WRAP_PRODUCTS}
          quantities={quantities}
          onUpdateQty={handleUpdateQty}
        />

        {/* Brand Marquee */}
        <section className="srp-bm">
          <div className="srp-bm__head">
            <h2 className="srp-bm__heading">Trusted by India’s top sellers</h2>
            <span className="srp-bm__sub">10,000+ brands</span>
          </div>

          <div className="srp-bm__strip">
            <div className="srp-bm__track">
              {[0, 1, 2].map((setIdx) => (
                <div key={setIdx} className="srp-bm__set">
                  {BRAND_LOGOS.map((logo, idx) => (
                    <div key={`${setIdx}-${idx}`} className="srp-bm__tile">
                      <img src={logo.src} alt={logo.alt} loading="lazy" />
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Triple Custom / Bulk / Consulting CTA */}
        <aside
          className="srp-dcta"
          aria-label="Bulk, consulting, and bespoke options"
        >
          <a
            href="/pages/custom-order"
            className="srp-dcta__panel"
            style={{
              backgroundImage:
                "linear-gradient(135deg, rgba(38,3,66,0.52) 0%, rgba(26,5,48,0.52) 55%, rgba(16,4,31,0.52) 100%), url('https://packaging.shiprocket.in/cdn/shop/files/Gemini_Generated_Image_ox0c89ox0c89ox0c.png?v=1778404326&width=1600')",
            }}
          >
            <div className="srp-dcta__copy">
              <span className="srp-dcta__eyebrow">Bulk · 500+ units</span>
              <span className="srp-dcta__head">Engineered for scale.</span>
              <span className="srp-dcta__sub">Tier pricing · Dedicated AM</span>
            </div>
            <span className="srp-dcta__btn srp-dcta__btn--ghost">
              Request quote →
            </span>
          </a>

          <a
            href="/pages/custom-order?ref=consult"
            className="srp-dcta__panel"
            style={{
              backgroundImage:
                "linear-gradient(135deg, rgba(38,3,66,0.52) 0%, rgba(26,5,48,0.52) 55%, rgba(16,4,31,0.52) 100%), url('https://packaging.shiprocket.in/cdn/shop/files/certification_and_training.png?v=1778925127&width=1600')",
            }}
          >
            <div className="srp-dcta__copy">
              <span className="srp-dcta__eyebrow">
                Consulting · Certifications
              </span>
              <span className="srp-dcta__head">Standards &amp; training.</span>
              <span className="srp-dcta__sub">
                Audits · Compliance · Warehouse training
              </span>
            </div>
            <span className="srp-dcta__btn srp-dcta__btn--ghost">
              Talk to expert →
            </span>
          </a>

          <a
            href="/pages/custom-order"
            className="srp-dcta__panel"
            style={{
              backgroundImage:
                "linear-gradient(135deg, rgba(38,3,66,0.52) 0%, rgba(26,5,48,0.52) 55%, rgba(16,4,31,0.52) 100%), url('https://packaging.shiprocket.in/cdn/shop/files/Gemini_Generated_Image_yd3ljkyd3ljkyd3l.png?v=1778405210&width=1600')",
            }}
          >
            <div className="srp-dcta__copy">
              <span className="srp-dcta__eyebrow">Bespoke · Your brand</span>
              <span className="srp-dcta__head">Your logo. Your size.</span>
              <span className="srp-dcta__sub">Print-ready quote in 24h</span>
            </div>
            <span className="srp-dcta__btn srp-dcta__btn--solid">
              Start customising →
            </span>
          </a>
        </aside>

        <ProductRailSection
          title="New Launch"
          seeAllHref="/collections/new-launch"
          browseLabel="NEW LAUNCH"
          browseCount="66 items"
          products={NEW_LAUNCH_PRODUCTS}
          quantities={quantities}
          onUpdateQty={handleUpdateQty}
        />

        <ProductRailSection
          eyebrow="Trending"
          title="Most ordered this week"
          seeAllHref="/collections/all"
          browseLabel="Products"
          browseCount="179 items"
          products={MOST_ORDERED_PRODUCTS}
          quantities={quantities}
          onUpdateQty={handleUpdateQty}
        />

        <ProductRailSection
          title="Packaging & Printing Solutions"
          seeAllHref="/collections/packaging-equipment-tools"
          browseLabel="Packaging Equipment & Tools"
          browseCount="8 items"
          products={PRINTING_PRODUCTS}
          quantities={quantities}
          onUpdateQty={handleUpdateQty}
        />

        <ProductRailSection
          eyebrow="Made to Order"
          title="Food Packaging"
          seeAllHref="/collections/food-beverage-packaging"
          browseLabel="Food & Beverage Packaging"
          browseCount="5 items"
          products={FOOD_PRODUCTS}
          quantities={quantities}
          onUpdateQty={handleUpdateQty}
        />

        {/* Testimonials */}
        <section className="srp-tm">
          <div className="srp-tm__inner">
            <div className="srp-tm__head">
              <h2 className="srp-tm__heading">
                Backed by India's top sellers
              </h2>
            </div>

            <div className="srp-tm__quotes">
              {TESTIMONIALS.map((t) => (
                <article key={t.author} className="srp-tm__quote">
                  <div className="srp-tm__stars">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <span
                        key={star}
                        className={`srp-tm__star ${
                          star <= t.rating ? "srp-tm__star--on" : ""
                        }`}
                      >
                        ★
                      </span>
                    ))}
                  </div>
                  <blockquote className="srp-tm__q-text">
                    "{t.quote}"
                  </blockquote>
                  <div className="srp-tm__q-by">
                    <span
                      className="srp-tm__q-avatar"
                      style={{ backgroundColor: t.avatarBg }}
                    >
                      {t.author.charAt(0)}
                    </span>
                    <span className="srp-tm__q-name">{t.author}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="srp-footer">
        <div className="srp-footer__main">
          <div className="srp-footer__grid">
            <div className="srp-footer__links">
              <a href="/pages/about-us">About Us</a>
              <a href="/pages/privacy-policy">Privacy Policy</a>
              <a href="/pages/terms-and-conditions">Terms and Conditions</a>
              <a href="/pages/coupons">Offers</a>
              <a href="/blogs/ecommerce-packaging">Blogs</a>
              <a href="/pages/contact-us">Contact Us</a>
              <a href="/pages/track">Track order</a>
              <a href="/pages/refund-and-adjustment-policy">
                Refund &amp; Return
              </a>
            </div>

            <div className="srp-footer__newsletter">
              <p>Subscribe us for better deals</p>
              {newsletterDone ? (
                <p className="srp-footer__thanks">
                  Thank you for subscribing!
                </p>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setNewsletterDone(true);
                  }}
                >
                  <input
                    type="email"
                    placeholder="Enter your email"
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    required
                  />
                  <button type="submit">Subscribe</button>
                </form>
              )}
              <small>
                We will connect on Email &amp; Whatsapp communications
              </small>
            </div>

            <div className="srp-footer__contact">
              <h3>Reach Us At</h3>
              <p>
                416, Udyog Vihar Phase III, Sector 20, Gurugram, Haryana 122008
              </p>
              <p>
                ✉ <a href="mailto:packaging@shiprocket.in">packaging@shiprocket.in</a>
              </p>
              <p>
                📞 <a href="tel:8130669386">8130669386</a>
              </p>
            </div>
          </div>
        </div>

        <div className="srp-footer__bottom">
          <span>
            Powered by Shopify · Copyright 2026 ©. All rights reserved.
          </span>
        </div>
      </footer>

      {/* Slide-out Cart Drawer */}
      {cartOpen && (
        <div className="srp-cart-backdrop" role="dialog" aria-modal="true">
          <div
            className="srp-cart-scrim"
            onClick={() => setCartOpen(false)}
          />
          <aside className="srp-cart-drawer">
            <div className="srp-cart-head">
              <button type="button" onClick={() => setCartOpen(false)}>
                ✕
              </button>
              <span>Cart ({totalCount})</span>
            </div>

            <div className="srp-cart-progress">
              <p>
                {remainingForFreeShip > 0
                  ? `You're ₹${remainingForFreeShip.toFixed(
                      0
                    )} away from free shipping`
                  : "Congrats! You unlocked free shipping."}
              </p>
              <div className="srp-cart-bar">
                <div
                  className="srp-cart-bar__fill"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>

            <div className="srp-cart-body">
              {cartEntries.length === 0 ? (
                <div className="srp-cart-empty">
                  <p>Your cart is empty</p>
                  <a href="/collections/all" className="srp-cart-shop-btn">
                    Shop all
                  </a>
                </div>
              ) : (
                cartEntries.map(({ item, qty }) => (
                  <div key={item.id} className="srp-cart-item">
                    <img src={item.image} alt={item.title} />
                    <div className="srp-cart-item__info">
                      <strong>{item.title}</strong>
                      <span>
                        ₹{(item.price * qty).toLocaleString("en-IN")}
                      </span>
                      <div className="srp-cart-item__qty">
                        <button
                          type="button"
                          onClick={() =>
                            handleUpdateQty(item, -(item.step || 1))
                          }
                        >
                          −
                        </button>
                        <span>{qty}</span>
                        <button
                          type="button"
                          onClick={() => handleUpdateQty(item, item.step || 1)}
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {cartEntries.length > 0 && (
              <div className="srp-cart-foot">
                <div className="srp-cart-total">
                  <span>Total</span>
                  <strong>₹{subtotal.toLocaleString("en-IN")}</strong>
                </div>
                <small>Tax &amp; shipping included.</small>
                <a href="/checkout" className="srp-checkout-btn">
                  BUY NOW →
                </a>
              </div>
            )}
          </aside>
        </div>
      )}
    </div>
  );
};

export default PackagingPage;
