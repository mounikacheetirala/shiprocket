import React, { useState } from 'react';
import './Fastrr.css';

interface ProductCard {
  name: string;
  tagline: string;
  headline: string;
  image: string;
}

interface ProductStage {
  number: string;
  label: string;
  cards: ProductCard[];
}

interface BusinessCategory {
  number: string;
  title: string;
  description: string;
  image: string;
  icon: 'bag' | 'sparkles' | 'social' | 'shield';
}

interface CaseStudy {
  brand: string;
  image: string;
  heading: string;
  summary: string;
  href: string;
}

interface TestimonialItem {
  brand: string;
  name: string;
  role: string;
  image: string;
}

interface BlogArticle {
  title: string;
  excerpt: string;
  image: string;
  href: string;
}

interface FaqItem {
  question: string;
  answer: string;
}

const NAV_LINKS = [
  { label: 'Home', href: '/products/fastrr', current: true },
  { label: 'Checkout', href: 'https://www.fastrr.ai/checkout/' },
  { label: 'Engage', href: 'https://www.fastrr.ai/engage/' },
  { label: 'Assist', href: 'https://www.fastrr.ai/assist/' },
  { label: 'Blog', href: 'https://www.fastrr.ai/blog/' },
];

const BRAND_LOGOS = [
  { name: 'Innovist', src: 'https://www.fastrr.ai/wp-content/themes/fastrr/assets/fastrr-innovist.webp' },
  { name: 'phitkü', src: 'https://www.fastrr.ai/wp-content/themes/fastrr/assets/fastrr-phitku.webp' },
  { name: 'Renée', src: 'https://www.fastrr.ai/wp-content/themes/fastrr/assets/fastrr-renee.webp' },
  { name: 'Red Tape', src: 'https://www.fastrr.ai/wp-content/themes/fastrr/assets/fastrr-red-tape.webp' },
  { name: 'Avimee Herbal', src: 'https://www.fastrr.ai/wp-content/themes/fastrr/assets/fastrr-avimee-herbal.webp' },
  { name: 'Sammvaad Chai', src: 'https://www.fastrr.ai/wp-content/themes/fastrr/assets/fastrr-sammvaad-chai.webp' },
  { name: 'Shesha Ayurveda', src: 'https://www.fastrr.ai/wp-content/themes/fastrr/assets/fastrr-shesha-ayurveda.webp' },
  { name: 'Sotrue', src: 'https://www.fastrr.ai/wp-content/themes/fastrr/assets/fastrr-sotrue.webp' },
  { name: 'Love of India', src: 'https://www.fastrr.ai/wp-content/themes/fastrr/assets/fastrr-love-of-india.webp' },
  { name: 'Dr. Rashel', src: 'https://www.fastrr.ai/wp-content/themes/fastrr/assets/fastrr-dr-rashel.webp' },
  { name: 'The Wellness Shop', src: 'https://www.fastrr.ai/wp-content/themes/fastrr/assets/fastrr-the-wellness-shop.webp' },
  { name: 'The House of Rare', src: 'https://www.fastrr.ai/wp-content/themes/fastrr/assets/fastrr-the-house-of-rare.webp' },
  { name: 'Mars', src: 'https://www.fastrr.ai/wp-content/themes/fastrr/assets/fastrr-mars.webp' },
  { name: 'Westland Books', src: 'https://www.fastrr.ai/wp-content/themes/fastrr/assets/fastrr-westland-books.webp' },
  { name: 'Isha Life', src: 'https://www.fastrr.ai/wp-content/themes/fastrr/assets/fastrr-isha-life.webp' },
  { name: 'Insight', src: 'https://www.fastrr.ai/wp-content/themes/fastrr/assets/fastrr-insight.webp' },
  { name: 'Car 101', src: 'https://www.fastrr.ai/wp-content/themes/fastrr/assets/fastrr-car-101.webp' },
  { name: 'Fixderma', src: 'https://www.fastrr.ai/wp-content/themes/fastrr/assets/fastrr-fixderma.webp' },
  { name: 'Denver', src: 'https://www.fastrr.ai/wp-content/themes/fastrr/assets/fastrr-denver.webp' },
  { name: 'Anveshan', src: 'https://www.fastrr.ai/wp-content/themes/fastrr/assets/fastrr-anveshan.webp' },
  { name: 'Blackberrys', src: 'https://www.fastrr.ai/wp-content/themes/fastrr/assets/fastrr-blackberrys.webp' },
  { name: 'Hidesign', src: 'https://www.fastrr.ai/wp-content/themes/fastrr/assets/fastrr-hidesign.webp' },
  { name: 'Scrubsy', src: 'https://www.fastrr.ai/wp-content/themes/fastrr/assets/fastrr-scrubsy.webp' },
  { name: 'Palmonas', src: 'https://www.fastrr.ai/wp-content/themes/fastrr/assets/fastrr-palmonas.webp' },
  { name: 'Frido', src: 'https://www.fastrr.ai/wp-content/themes/fastrr/assets/fastrr-frido.webp' },
  { name: 'Jovees Herbal', src: 'https://www.fastrr.ai/wp-content/themes/fastrr/assets/fastrr-jovees-herbal.webp' },
];

const BENTO_TILES = [
  {
    metric: '500M+',
    label: 'SuccessfulCheckouts',
    image: 'https://www.fastrr.ai/wp-content/themes/fastrr/assets/fastrr-1-yFtR5x.webp',
    featured: true,
  },
  {
    metric: '40%',
    label: 'Anonymous TrafficIdentified',
    image: 'https://www.fastrr.ai/wp-content/themes/fastrr/assets/fastrr-2-4U78Gh.webp',
    wide: true,
  },
  {
    metric: '200M+',
    label: 'SubscribersNetwork',
    image: 'https://sr-website-01.shiprocket.in/sr-website/3-NxfsqP-ATMXPh.webp',
  },
  {
    metric: '50M+',
    label: 'Messages Sent',
    image: 'https://www.fastrr.ai/wp-content/themes/fastrr/assets/fastrr-4-1jvwyn.webp',
    bottomAlign: true,
  },
  {
    metric: '500CR',
    label: 'Ad Spends Managed',
    image: 'https://sr-website-01.shiprocket.in/sr-website/5-8fT8Ja-3a3e3W.webp',
    bottomAlign: true,
  },
  {
    metric: '25M+',
    label: 'RTO Analysed',
    image: 'https://www.fastrr.ai/wp-content/themes/fastrr/assets/fastrr-6-zBVqKL.webp',
    bottomAlign: true,
  },
];

const IMPACT_CARDS = [
  {
    tag: 'Acquire',
    value: '25%',
    label: 'Less CAC',
    description: 'Run high-performing Meta & Google Ads on niche data via audience signals.',
    image: 'https://www.fastrr.ai/wp-content/themes/fastrr/assets/fastrr-impact-acquire.webp',
    tint: '#cdb6ff',
  },
  {
    tag: 'Convert',
    value: '60%',
    label: 'More Conversions',
    description:
      'Give the best one-click checkout experience to your buyers with customized solutions.',
    image: 'https://www.fastrr.ai/wp-content/themes/fastrr/assets/fastrr-impact-convert.webp',
    tint: '#a6f2c8',
  },
  {
    tag: 'Retain',
    value: '25%',
    label: 'Increased CLTV',
    description:
      'Convert every intent into revenue with personalised journeys & anonymous traffic identification.',
    image: 'https://www.fastrr.ai/wp-content/themes/fastrr/assets/fastrr-impact-retain.webp',
    tint: '#a9dcff',
  },
];

const PRODUCT_STAGES: ProductStage[] = [
  {
    number: '01',
    label: 'Target',
    cards: [
      {
        name: 'Signals',
        tagline: '300+ Behavioural Signals · 200M+ Shoppers Network',
        headline: 'Make AI powered decisions with 200M+ shopper network',
        image: 'https://www.fastrr.ai/wp-content/themes/fastrr/assets/fastrr-dfdf-ij32FY-S8nW6o.webp',
      },
      {
        name: 'Ads',
        tagline: '15% CAC Reduction · 20% ROAS Uplift',
        headline: 'Do smart targeting for 20% ROAS uplift',
        image: 'https://www.fastrr.ai/wp-content/themes/fastrr/assets/fastrr-ads-EYimie-U2Nxep.webp',
      },
      {
        name: 'Studio',
        tagline: 'Generate 1000+ Reels < 24hrs · AI Creative Intelligence',
        headline: 'Generate affordable trending content',
        image: 'https://www.fastrr.ai/wp-content/themes/fastrr/assets/fastrr-fsd-MYnabv-4geDm6.webp',
      },
    ],
  },
  {
    number: '02',
    label: 'Identify',
    cards: [
      {
        name: 'Identify',
        tagline: '40% Ghost Traffic Identified · Password Less Logins',
        headline: 'Identify 40% of the actionable website visits',
        image: 'https://www.fastrr.ai/wp-content/themes/fastrr/assets/fastrr-dfdf-ij32FY-S8nW6o.webp',
      },
      {
        name: 'Login',
        tagline: 'One Tap Logins · Secure Transactions',
        headline: 'Reduce drop offs with one tap logins',
        image: 'https://www.fastrr.ai/wp-content/themes/fastrr/assets/fastrr-ads-EYimie-U2Nxep.webp',
      },
      {
        name: 'Shield',
        tagline: 'Up to 30% RTO Reduction · High-intent targeting',
        headline: 'Predict RTO with AI Intelligence',
        image: 'https://www.fastrr.ai/wp-content/themes/fastrr/assets/fastrr-fsd-MYnabv-4geDm6.webp',
      },
    ],
  },
  {
    number: '03',
    label: 'Convert',
    cards: [
      {
        name: 'Checkout',
        tagline: '30% Better Conversion · Up to 95% Address Pre-fill',
        headline: 'Try a smooth checkout that already knows your customers',
        image: 'https://www.fastrr.ai/wp-content/themes/fastrr/assets/fastrr-dfdf-ij32FY-S8nW6o.webp',
      },
      {
        name: 'Assist',
        tagline: '30% Higher Order Value · 90% Support Queries Handled',
        headline: 'The answer that becomes an order',
        image: 'https://www.fastrr.ai/wp-content/themes/fastrr/assets/fastrr-ads-EYimie-U2Nxep.webp',
      },
      {
        name: 'Shield',
        tagline: 'COD Intelligence · Risk Scoring',
        headline: 'Increase Prepaid Orders by 20% & cut risky COD',
        image: 'https://www.fastrr.ai/wp-content/themes/fastrr/assets/fastrr-fsd-MYnabv-4geDm6.webp',
      },
    ],
  },
  {
    number: '04',
    label: 'Engage',
    cards: [
      {
        name: 'Broadcast',
        tagline: 'Up to 10X ROAS · 50% Repeat Purchase Rate',
        headline: 'Drive conversions through personalised CRM Activities',
        image: 'https://www.fastrr.ai/wp-content/themes/fastrr/assets/fastrr-dfdf-ij32FY-S8nW6o.webp',
      },
      {
        name: 'Journey',
        tagline: '28% More Cart Recovery · Automated Workflows',
        headline: 'Build multi-step workflows to gain retention',
        image: 'https://www.fastrr.ai/wp-content/themes/fastrr/assets/fastrr-ads-EYimie-U2Nxep.webp',
      },
      {
        name: 'Voice',
        tagline: '24/7 Voice Agents · Automated NDR Follow Ups',
        headline: 'Conversations that keep orders moving',
        image: 'https://www.fastrr.ai/wp-content/themes/fastrr/assets/fastrr-fsd-MYnabv-4geDm6.webp',
      },
    ],
  },
];

const BUSINESS_CATEGORIES: BusinessCategory[] = [
  {
    number: '01',
    title: 'Online Retailers',
    description:
      'Built for D2C brands, traders, and dropshippers selling through their own websites. Use AI tools for ecommerce to automate customer interactions, understand shopper behaviour, and drive conversions.',
    image: 'https://sr-website-01.shiprocket.in/sr-website/1-99h7WT-hDQgfh.webp',
    icon: 'bag',
  },
  {
    number: '02',
    title: 'Marketing Agencies & Freelancers',
    description:
      'Tailored ecommerce technology solutions for agencies and freelancers managing multiple clients. Benefit from dedicated KAM support, ecommerce marketing automation, and actionable shopper insights to improve campaign performance.',
    image: 'https://www.fastrr.ai/wp-content/themes/fastrr/assets/fastrr-2-Ef1Tp2.webp',
    icon: 'sparkles',
  },
  {
    number: '03',
    title: 'Social Sellers',
    description:
      'Built for entrepreneurs selling on Instagram, WhatsApp, and Facebook. Automate conversations, simplify customer engagement, and turn social interactions into sales with effective ecommerce growth solutions.',
    image: 'https://www.fastrr.ai/wp-content/themes/fastrr/assets/fastrr-3-SkVgnN.webp',
    icon: 'social',
  },
  {
    number: '04',
    title: 'Large Teams & Businesses',
    description:
      'Designed for brands managing multiple sales channels, including Shopify, Wix, and WordPress stores. Leverage an AI-powered ecommerce platform to centralise customer interactions, access shopper intelligence, and automate operations.',
    image: 'https://sr-website-01.shiprocket.in/sr-website/largeteam-qfYdYk-NSQ67D.webp',
    icon: 'shield',
  },
];

const MOSAIC_LEFT_ROWS = [
  [
    { name: 'PhonePe', src: 'https://www.fastrr.ai/wp-content/themes/fastrr/assets/fastrr-01.webp' },
    { name: 'Flits', src: 'https://www.fastrr.ai/wp-content/themes/fastrr/assets/fastrr-02.webp' },
    { name: 'Meta', src: 'https://www.fastrr.ai/wp-content/themes/fastrr/assets/fastrr-03.webp' },
    { name: 'Instagram', src: 'https://www.fastrr.ai/wp-content/themes/fastrr/assets/fastrr-04.webp' },
  ],
  [
    { name: 'WhatsApp', src: 'https://www.fastrr.ai/wp-content/themes/fastrr/assets/fastrr-05.webp' },
    { name: 'PayU', src: 'https://www.fastrr.ai/wp-content/themes/fastrr/assets/fastrr-06.webp' },
    { name: 'Razorpay', src: 'https://www.fastrr.ai/wp-content/themes/fastrr/assets/fastrr-07.webp' },
    { name: 'Easebuzz', src: 'https://www.fastrr.ai/wp-content/themes/fastrr/assets/fastrr-08.webp' },
  ],
  [
    { name: 'Decentro', src: 'https://www.fastrr.ai/wp-content/themes/fastrr/assets/fastrr-09.webp' },
    { name: 'Setu by Pine Labs', src: 'https://www.fastrr.ai/wp-content/themes/fastrr/assets/fastrr-10.webp' },
    { name: 'Snapmint', src: 'https://www.fastrr.ai/wp-content/themes/fastrr/assets/fastrr-11.webp' },
    { name: 'Velocity', src: 'https://www.fastrr.ai/wp-content/themes/fastrr/assets/fastrr-12.webp' },
  ],
  [
    { name: 'Nector', src: 'https://www.fastrr.ai/wp-content/themes/fastrr/assets/fastrr-13.webp' },
    { name: 'Partner', src: 'https://www.fastrr.ai/wp-content/themes/fastrr/assets/fastrr-14.webp' },
    { name: 'Easyrewardz', src: 'https://www.fastrr.ai/wp-content/themes/fastrr/assets/fastrr-15.webp' },
    { name: 'Pop', src: 'https://www.fastrr.ai/wp-content/themes/fastrr/assets/fastrr-16.webp' },
  ],
  [
    { name: 'Partner', src: 'https://www.fastrr.ai/wp-content/themes/fastrr/assets/fastrr-17.webp' },
    { name: 'myShiprocket', src: 'https://www.fastrr.ai/wp-content/themes/fastrr/assets/fastrr-18.webp' },
    { name: 'Partner', src: 'https://www.fastrr.ai/wp-content/themes/fastrr/assets/fastrr-19.webp' },
    { name: 'Partner', src: 'https://www.fastrr.ai/wp-content/themes/fastrr/assets/fastrr-20.webp' },
  ],
  [
    { name: 'OpenCart', src: 'https://www.fastrr.ai/wp-content/themes/fastrr/assets/fastrr-21.webp' },
    { name: 'Magento', src: 'https://www.fastrr.ai/wp-content/themes/fastrr/assets/fastrr-22.webp' },
    { name: 'BigCommerce', src: 'https://www.fastrr.ai/wp-content/themes/fastrr/assets/fastrr-23.webp' },
    { name: 'Shopify', src: 'https://www.fastrr.ai/wp-content/themes/fastrr/assets/fastrr-24.webp' },
  ],
];

const MOSAIC_RIGHT_ROWS = [
  [
    { name: 'Flits', src: 'https://www.fastrr.ai/wp-content/themes/fastrr/assets/fastrr-02.webp' },
    { name: 'Razorpay', src: 'https://www.fastrr.ai/wp-content/themes/fastrr/assets/fastrr-07.webp' },
    { name: 'Velocity', src: 'https://www.fastrr.ai/wp-content/themes/fastrr/assets/fastrr-12.webp' },
    { name: 'Partner', src: 'https://www.fastrr.ai/wp-content/themes/fastrr/assets/fastrr-17.webp' },
  ],
  [
    { name: 'Instagram', src: 'https://www.fastrr.ai/wp-content/themes/fastrr/assets/fastrr-04.webp' },
    { name: 'Decentro', src: 'https://www.fastrr.ai/wp-content/themes/fastrr/assets/fastrr-09.webp' },
    { name: 'Partner', src: 'https://www.fastrr.ai/wp-content/themes/fastrr/assets/fastrr-14.webp' },
    { name: 'Partner', src: 'https://www.fastrr.ai/wp-content/themes/fastrr/assets/fastrr-19.webp' },
  ],
  [
    { name: 'PayU', src: 'https://www.fastrr.ai/wp-content/themes/fastrr/assets/fastrr-06.webp' },
    { name: 'Snapmint', src: 'https://www.fastrr.ai/wp-content/themes/fastrr/assets/fastrr-11.webp' },
    { name: 'Pop', src: 'https://www.fastrr.ai/wp-content/themes/fastrr/assets/fastrr-16.webp' },
    { name: 'OpenCart', src: 'https://www.fastrr.ai/wp-content/themes/fastrr/assets/fastrr-21.webp' },
  ],
  [
    { name: 'Easebuzz', src: 'https://www.fastrr.ai/wp-content/themes/fastrr/assets/fastrr-08.webp' },
    { name: 'Nector', src: 'https://www.fastrr.ai/wp-content/themes/fastrr/assets/fastrr-13.webp' },
    { name: 'myShiprocket', src: 'https://www.fastrr.ai/wp-content/themes/fastrr/assets/fastrr-18.webp' },
    { name: 'BigCommerce', src: 'https://www.fastrr.ai/wp-content/themes/fastrr/assets/fastrr-23.webp' },
  ],
  [
    { name: 'Setu by Pine Labs', src: 'https://www.fastrr.ai/wp-content/themes/fastrr/assets/fastrr-10.webp' },
    { name: 'Easyrewardz', src: 'https://www.fastrr.ai/wp-content/themes/fastrr/assets/fastrr-15.webp' },
    { name: 'Partner', src: 'https://www.fastrr.ai/wp-content/themes/fastrr/assets/fastrr-20.webp' },
    { name: 'PhonePe', src: 'https://www.fastrr.ai/wp-content/themes/fastrr/assets/fastrr-01.webp' },
  ],
  [
    { name: 'Velocity', src: 'https://www.fastrr.ai/wp-content/themes/fastrr/assets/fastrr-12.webp' },
    { name: 'Partner', src: 'https://www.fastrr.ai/wp-content/themes/fastrr/assets/fastrr-17.webp' },
    { name: 'Magento', src: 'https://www.fastrr.ai/wp-content/themes/fastrr/assets/fastrr-22.webp' },
    { name: 'Meta', src: 'https://www.fastrr.ai/wp-content/themes/fastrr/assets/fastrr-03.webp' },
  ],
];

const CASE_STUDIES: CaseStudy[] = [
  {
    brand: 'THE HATKE',
    image: 'https://www.fastrr.ai/wp-content/themes/fastrr/assets/fastrr-33-nVbvSx.webp',
    heading: 'How does fastrr support this customer journey?',
    summary:
      'fastrr Identify identifies shoppers, Broadcast triggers calls, Voice automates outreach, and Checkout completes purchases.',
    href: 'https://www.fastrr.ai/blog/how-the-hatke-recovered-1000-abandoned-cart-orders-using-fastrr/',
  },
  {
    brand: 'SHESHA AYURVEDA',
    image: 'https://sr-website-01.shiprocket.in/sr-website/4-nbBxEt-5qEC1q.webp',
    heading: 'How did fastrr help address the challenge?',
    summary:
      'fastrr helped Shesha Ayurveda target, identify, engage and convert shoppers through automated journeys and seamless checkout.',
    href: 'https://www.fastrr.ai/blog/shesha-ayurveda-fastrr-case-study/',
  },
  {
    brand: 'ZOP',
    image: 'https://sr-website-01.shiprocket.in/sr-website/2-ToqdlO-lVwxrU.webp',
    heading: 'How does fastrr Checkout support this customer journey?',
    summary:
      'Zop is exploring headless checkout to shorten purchase journeys, with no measured impact yet.',
    href: 'https://www.fastrr.ai/blog/how-zop-increased-daily-units-sold-with-fastrr-checkout/',
  },
  {
    brand: 'DEYGA',
    image: 'https://www.fastrr.ai/wp-content/themes/fastrr/assets/fastrr-1-hWGdbH.webp',
    heading: 'How fastrr rebuilt the signal layer',
    summary:
      'fastrr Ads helped Deyga improve Meta campaigns through better data tracking, audience targeting, and ad creatives.',
    href: 'https://www.fastrr.ai/blog/how-deyga-reduced-cac-20-percent-increased-roas-22-percent-with-fastrr/',
  },
];

const TESTIMONIALS: TestimonialItem[] = [
  {
    brand: 'WINSTON',
    name: 'Nikita Malhotra',
    role: 'Co-founder · Winston Electronics',
    image: 'https://sr-website-01.shiprocket.in/sr-website/dsd-rGMB9U-htAyqu.webp',
  },
  {
    brand: 'SANDOOK SUTRAS',
    name: 'Deependra Gadkari',
    role: 'Founder · Sandook Sutras',
    image: 'https://sr-website-01.shiprocket.in/sr-website/ss-fXmauy-O0hnoi.webp',
  },
  {
    brand: 'THE HATKE',
    name: 'Mihir Mittal',
    role: 'Founder · The Hatke',
    image: 'https://sr-website-01.shiprocket.in/sr-website/fdfd-5EdaEG-krTOoe.webp',
  },
];

const BLOG_ARTICLES: BlogArticle[] = [
  {
    title: 'How fastrr by Shiprocket Helps D2C Brands Grow Their eCommerce Business',
    excerpt: 'Starting an eCommerce business in India has become more accessible than ever.…',
    image:
      'https://www.fastrr.ai/wp-content/uploads/2026/12/How-fastrr-Helps-D2C-Brands-Grow-1024x512.png',
    href: 'https://www.fastrr.ai/blog/how-fastrr-helps-d2c-brands-grow-ecommerce-business/',
  },
  {
    title: 'Payment Settlement Explained: Importance, Types and Examples',
    excerpt: 'Every digital transaction does not end when a customer makes a payment.…',
    image:
      'https://www.fastrr.ai/wp-content/uploads/2026/12/Payment-Settlement-Simplified-1024x512.webp',
    href: 'https://www.fastrr.ai/blog/payment-settlement-explained/',
  },
  {
    title: 'What Are Customer Expectations? A Complete Guide for Businesses',
    excerpt:
      'Customers today expect smooth experiences, quick responses, personalised interactions, and consistent service…',
    image:
      'https://www.fastrr.ai/wp-content/uploads/2026/12/Understanding-Customer-Expectations-1024x512.webp',
    href: 'https://www.fastrr.ai/blog/customer-expectations/',
  },
];

const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'How does fastrr By Shiprocket help D2C brands grow?',
    answer:
      'fastrr helps D2C brands optimise the customer journey with solutions for marketing, checkout optimisation, shopper engagement, and data-driven growth, helping them improve conversions and customer lifetime value.',
  },
  {
    question: 'Does fastrr By Shiprocket provides all AI tools for ecommerce?',
    answer:
      'Yes. fastrr is an AI powered ecommerce platform which provides D2C growth solutions such as checkout, ghost traffic identification, performance marketing, ad creation, Whatsapp & CLM management.',
  },
  {
    question: 'Which ecommerce platforms does fastrr integrate with?',
    answer:
      'fastrr supports integrations depending on the product and business requirements. Contact the fastrr team to confirm compatibility with your ecommerce platform, payment providers, and existing technology stack.',
  },
  {
    question: 'How can fastrr help reduce customer acquisition costs (CAC)?',
    answer:
      'fastrr helps businesses improve marketing efficiency through audience insights, campaign optimisation, and AI-powered growth solutions. The impact on customer acquisition costs depends on the channels, strategy, and solutions used.',
  },
  {
    question: 'How does fastrr improve ecommerce conversion rates?',
    answer:
      'fastrr helps businesses address friction across the shopping journey through checkout optimisation, personalised experiences, and shopper engagement solutions that make it easier for customers to complete purchases.',
  },
  {
    question: 'Is fastrr suitable for small and growing D2C brands?',
    answer:
      'fastrr is designed to support ecommerce growth across business stages. The most suitable solutions depend on your business size, growth objectives, existing technology, and operational needs.',
  },
  {
    question: 'How do I get started with fastrr By Shiprocket?',
    answer:
      'Book a demo with the fastrr team to discuss your business goals, explore relevant solutions, and understand the implementation requirements for your business.',
  },
];

const ArrowUpRightIcon: React.FC = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M7 7h10v10" />
    <path d="M7 17 17 7" />
  </svg>
);

export const FastrrHomePage: React.FC = () => {
  const [stageIndex, setStageIndex] = useState(0);
  const [activeCardIdx, setActiveCardIdx] = useState(0);
  const [openCategoryIdx, setOpenCategoryIdx] = useState(3);
  const [activeCaseIdx, setActiveCaseIdx] = useState(0);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [demoModalOpen, setDemoModalOpen] = useState(false);
  const [demoSubmitted, setDemoSubmitted] = useState(false);
  const [demoForm, setDemoForm] = useState({
    name: '',
    email: '',
    phone: '',
    website: '',
  });
  const [demoErrors, setDemoErrors] = useState<Record<string, string>>({});

  const currentStage = PRODUCT_STAGES[stageIndex];
  const loopedBrandLogos = [...BRAND_LOGOS, ...BRAND_LOGOS];

  const handleStageSelect = (idx: number) => {
    setStageIndex(idx);
    setActiveCardIdx(0);
  };

  const handleDemoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (demoForm.name.trim().length < 2) errs.name = 'Please enter your full name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(demoForm.email.trim())) {
      errs.email = 'Please enter a valid work email.';
    }
    if (demoForm.phone.replace(/\D/g, '').length < 10) {
      errs.phone = 'Please enter a valid 10-digit phone number.';
    }
    if (!demoForm.website.trim()) errs.website = 'Please enter your store URL.';
    setDemoErrors(errs);
    if (Object.keys(errs).length === 0) {
      setDemoSubmitted(true);
    }
  };

  const openDemo = () => {
    setDemoSubmitted(false);
    setDemoErrors({});
    setDemoModalOpen(true);
  };

  return (
    <div id="fastrr-root" className="fr-site">
      {/* FIXED GLASS HEADER */}
      <header className="fr-header">
        <div className="fr-header-inner">
          <a href="#home" className="fr-brand" aria-label="Fastrr by Shiprocket home">
            <img
              src="https://www.fastrr.ai/wp-content/themes/fastrr/assets/fastrr-fastrr-logo.svg"
              alt="Fastrr by Shiprocket"
            />
          </a>

          <nav className="fr-nav" aria-label="Main navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                aria-current={link.current ? 'page' : undefined}
                className={`fr-nav-link fr-fluid-nav ${link.current ? 'is-current' : ''}`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <button type="button" onClick={openDemo} className="fr-btn fr-btn--sm fr-fluid-btn-sm">
            <span>Book a demo</span>
            <ArrowUpRightIcon />
          </button>
        </div>
      </header>

      <main className="fr-main">
        {/* HERO SECTION */}
        <section className="fr-hero" id="home">
          <div className="fr-tunnel-glow" aria-hidden="true" />
          <div className="fr-tunnel-rings" aria-hidden="true" />

          <div className="fr-hero-copy">
            <h1 className="fr-hero-title fr-fluid-h1">
              India’s First <span className="fr-nowrap">AI-native</span>
              <br />
              Growth Suite for D2C Brands
            </h1>

            <p className="fr-hero-sub fr-fluid-hero-sub">
              fastrr By Shiprocket helps your brand increase
              <br />
              GMV by <b className="fr-hero-num">5X</b>, reduce CAC by{' '}
              <b className="fr-hero-num">25%</b> &amp; improve ROAS by{' '}
              <b className="fr-hero-num">20%</b>
            </p>

            <button type="button" onClick={openDemo} className="fr-btn fr-btn--lg fr-fluid-btn-lg">
              <span>Book A Demo</span>
              <ArrowUpRightIcon />
            </button>
          </div>
        </section>

        {/* BRAND MARQUEE BAND */}
        <div className="fr-brandband">
          <p className="fr-brandband-stat fr-fluid-sm">
            <strong className="fr-fluid-h2">4 Lakh+</strong>
            Brands Are <br />
            Moving <em>fastrr</em> Everyday
          </p>

          <div
            className="fr-brand-marquee"
            role="region"
            aria-label="Brands using fastrr"
          >
            <div className="fr-brand-track">
              {loopedBrandLogos.map((logo, idx) => (
                <div key={`${logo.name}-${idx}`} className="fr-brand-logo">
                  <img src={logo.src} alt={logo.name} loading="lazy" />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* INFRASTRUCTURE & BENTO METRICS */}
        <section className="fr-section fr-bg-black" id="scale">
          <div className="fr-container">
            <div className="fr-infra-top">
              <div>
                <h2 className="fr-heading-metallic fr-fluid-h2">
                  The <i className="fr-wordmark">fastrr</i> <em>Infrastructure</em>
                </h2>
                <h3 className="fr-infra-sub fr-fluid-h3">
                  Powered By One Billion+ Data Points
                  <br />
                  &amp; 200M+ Shoppers Network
                </h3>
              </div>

              <div className="fr-network-art">
                <img
                  src="https://www.fastrr.ai/wp-content/themes/fastrr/assets/fastrr-Group%20268538-2@2x-seWNUR.webp"
                  alt="Shopper intelligence network"
                />
              </div>
            </div>

            <div className="fr-bento-grid">
              {BENTO_TILES.map((tile, idx) => (
                <div
                  key={tile.metric + tile.label}
                  className={`fr-bento-tile fr-bento-tile-${idx} ${
                    tile.featured ? 'is-featured' : ''
                  } ${tile.wide ? 'is-wide' : ''} ${tile.bottomAlign ? 'is-bottom' : ''}`}
                >
                  <img src={tile.image} alt="" className="fr-bento-art" />
                  <h3 className="fr-bento-metric fr-fluid-bento-num">{tile.metric}</h3>
                  <p className="fr-bento-label fr-fluid-body-lg">
                    {tile.label.split('').map((line, i) => (
                      <React.Fragment key={i}>
                        {line}
                        {i === 0 && <br />}
                      </React.Fragment>
                    ))}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* OPTIMIZE EVERY TOUCHPOINT FOR GROWTH */}
        <section
          className="fr-section fr-impact"
          id="impact"
          style={{
            backgroundImage:
              'url(https://sr-website-01.shiprocket.in/sr-website/bg-f3BsG9.webp)',
          }}
        >
          <div className="fr-container">
            <h2 className="fr-heading-metallic fr-center-text fr-fluid-h2 fr-mb-48">
              Optimize Every Touchpoint <em>For Growth</em>
            </h2>

            <div className="fr-impact-grid">
              {IMPACT_CARDS.map((card) => (
                <article
                  key={card.tag}
                  className="fr-impact-card"
                  style={{ backgroundImage: `url(${card.image})` }}
                >
                  <span
                    className="fr-impact-tag fr-fluid-xs"
                    style={{ borderColor: card.tint, color: card.tint }}
                  >
                    {card.tag}
                  </span>
                  <h3 className="fr-impact-stat">
                    <span className="fr-impact-val fr-fluid-bento-num">{card.value}</span>
                    <span className="fr-impact-lbl fr-fluid-h4">{card.label}</span>
                  </h3>
                  <p className="fr-impact-desc fr-fluid-sm">{card.description}</p>
                </article>
              ))}
            </div>

            <div className="fr-center-cta">
              <button type="button" onClick={openDemo} className="fr-btn fr-btn--lg fr-fluid-btn-lg">
                <span>Get Started</span>
                <ArrowUpRightIcon />
              </button>
            </div>
          </div>
        </section>

        {/* PRODUCT CAROUSEL & 4-STAGE RAIL */}
        <section className="fr-section fr-growth" id="products">
          <div className="fr-container">
            <div className="fr-growth-frame">
              <h2 className="fr-heading-metallic fr-center-text fr-fluid-h2 fr-mb-40">
                <span>Your Growth Starts </span>
                <em>Way</em>
                <br />
                <span>Before Your Customer Orders</span>
              </h2>

              <div className="fr-growth-cards">
                {currentStage.cards.map((card, idx) => (
                  <article
                    key={card.name + idx}
                    onClick={() => setActiveCardIdx(idx)}
                    className={`fr-growth-card ${activeCardIdx === idx ? 'is-focused' : ''}`}
                  >
                    <img src={card.image} alt={card.headline} />
                    <div className="fr-growth-overlay">
                      <span className="fr-growth-pill fr-fluid-xs">fastrr {card.name}</span>
                      <h3 className="fr-growth-card-title fr-fluid-h4">{card.headline}</h3>
                      <p className="fr-growth-card-meta fr-fluid-xs">{card.tagline}</p>
                    </div>
                  </article>
                ))}
              </div>

              <div className="fr-growth-rail" role="group" aria-label="Product stages">
                {PRODUCT_STAGES.map((st, idx) => {
                  const isSelected = stageIndex === idx;
                  return (
                    <button
                      key={st.label}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => handleStageSelect(idx)}
                      className={`fr-stage-btn fr-fluid-sm-bold ${isSelected ? 'is-active' : ''}`}
                    >
                      <span className="fr-stage-num">{st.number}</span>
                      <span>{st.label}</span>
                      <span className="fr-stage-plus">{isSelected ? '✓' : '+'}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* BUSINESS CATEGORIES ACCORDION DECK */}
        <section className="fr-section fr-bg-dark" id="solutions">
          <div className="fr-container">
            <div className="fr-center-text fr-mb-48">
              <h2 className="fr-heading-metallic fr-fluid-h2">
                <em>Business Categories</em>
                <br />
                That Can Scale fastrr
              </h2>
              <p className="fr-section-sub fr-fluid-body">
                If your business resonates with any of the below, you are just one step away from
                scaling
              </p>
            </div>

            <div className="fr-bcat-grid">
              {BUSINESS_CATEGORIES.map((cat, idx) => {
                const isOpen = openCategoryIdx === idx;
                return (
                  <article
                    key={cat.title}
                    onClick={() => setOpenCategoryIdx(idx)}
                    className={`fr-bcat-panel ${isOpen ? 'is-open' : ''}`}
                  >
                    <img src={cat.image} alt="" className="fr-bcat-img" />
                    <div className="fr-bcat-top">
                      <span className="fr-bcat-num fr-fluid-xs">{cat.number}</span>
                      <h3 className="fr-bcat-title fr-fluid-h4">{cat.title}</h3>
                      <p className="fr-bcat-desc fr-fluid-sm">{cat.description}</p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* COMMERCE ECOSYSTEM MOSAIC */}
        <section className="fr-section fr-ecosystem" id="integrations">
          <div className="fr-ecosystem-layout">
            <div className="fr-mosaic-col">
              {MOSAIC_LEFT_ROWS.map((row, rIdx) => (
                <div key={rIdx} className="fr-mosaic-row">
                  {row.map((item, iIdx) => (
                    <div key={`${item.name}-${iIdx}`} className="fr-mosaic-cell" title={item.name}>
                      <img src={item.src} alt={item.name} />
                    </div>
                  ))}
                </div>
              ))}
            </div>

            <div className="fr-ecosystem-center">
              <h2 className="fr-heading-metallic fr-fluid-h2">
                Your Entire Commerce
                <br />
                Stack. Connected.
              </h2>
              <p className="fr-section-sub fr-fluid-body">
                Your channels. Your payment partners.
                <br />
                One connected checkout.
              </p>
              <ul className="fr-ecosystem-pills fr-fluid-xs">
                <li>Channels</li>
                <li>Payment Partners</li>
                <li>Unified Checkout</li>
              </ul>
            </div>

            <div className="fr-mosaic-col">
              {MOSAIC_RIGHT_ROWS.map((row, rIdx) => (
                <div key={rIdx} className="fr-mosaic-row">
                  {row.map((item, iIdx) => (
                    <div key={`${item.name}-${iIdx}`} className="fr-mosaic-cell" title={item.name}>
                      <img src={item.src} alt={item.name} />
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* D2C SUCCESS STORIES */}
        <section className="fr-section fr-bg-dark" id="stories">
          <div className="fr-container">
            <h2 className="fr-heading-metallic fr-center-text fr-fluid-h2 fr-mb-36">
              D2C Success Stories <em>That Speak in Numbers</em>
            </h2>

            <div className="fr-case-tabs">
              {CASE_STUDIES.map((cs, idx) => (
                <button
                  key={cs.brand}
                  type="button"
                  onClick={() => setActiveCaseIdx(idx)}
                  className={`fr-case-tab fr-fluid-xs ${activeCaseIdx === idx ? 'is-active' : ''}`}
                >
                  {cs.brand}
                </button>
              ))}
            </div>

            <a
              href={CASE_STUDIES[activeCaseIdx].href}
              target="_blank"
              rel="noreferrer"
              className="fr-case-card"
            >
              <img
                src={CASE_STUDIES[activeCaseIdx].image}
                alt={CASE_STUDIES[activeCaseIdx].brand}
              />
            </a>

            <div className="fr-case-caption">
              <h3 className="fr-case-heading fr-fluid-h4">
                {CASE_STUDIES[activeCaseIdx].heading}
              </h3>
              <p className="fr-case-summary fr-fluid-sm">
                {CASE_STUDIES[activeCaseIdx].summary}
              </p>
              <a
                href={CASE_STUDIES[activeCaseIdx].href}
                target="_blank"
                rel="noreferrer"
                className="fr-case-link fr-fluid-sm-bold"
              >
                <span>Read the full case study</span>
                <ArrowUpRightIcon />
              </a>
            </div>
          </div>
        </section>

        {/* TESTIMONIALS ("Bharat Grows, We Grow") */}
        <section className="fr-section fr-bg-black" id="testimonials">
          <div className="fr-container">
            <div className="fr-center-text fr-mb-48">
              <h2 className="fr-heading-metallic fr-fluid-h2">
                Bharat Grows,
                <br />
                <em>We Grow</em>
              </h2>
              <p className="fr-section-sub fr-fluid-body">
                Top industry leaders trust us for their brand’s growth. Listen to their stories
              </p>
            </div>

            <div className="fr-reels-grid">
              {TESTIMONIALS.map((item) => (
                <button
                  key={item.name}
                  type="button"
                  onClick={openDemo}
                  className="fr-reel-card"
                  aria-label={`Play ${item.name}'s testimonial`}
                >
                  <img src={item.image} alt={item.name} />
                  <span className="fr-reel-brand fr-fluid-xs">{item.brand}</span>
                  <span className="fr-play-circle">▶</span>
                  <span className="fr-reel-caption">
                    <b className="fr-fluid-h4">{item.name}</b>
                    <small className="fr-fluid-xs">{item.role}</small>
                    <span className="fr-reel-watch fr-fluid-xs">
                      Watch their story <ArrowUpRightIcon />
                    </span>
                  </span>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* BLOG ARTICLES */}
        <section className="fr-section fr-bg-dark" id="resources">
          <div className="fr-container">
            <div className="fr-center-text fr-mb-48">
              <h2 className="fr-heading-metallic fr-fluid-h2">
                Read About <em>D2C Growth Solutions</em>
              </h2>
              <p className="fr-section-sub fr-fluid-body">
                Read our blogs for latest updates about the features &amp; industry updates
              </p>
            </div>

            <div className="fr-reading-grid">
              {BLOG_ARTICLES.map((post) => (
                <a key={post.title} href={post.href} className="fr-reading-card">
                  <figure className="fr-reading-art">
                    <img src={post.image} alt={post.title} />
                  </figure>
                  <h3 className="fr-reading-title fr-fluid-h4">{post.title}</h3>
                  <p className="fr-reading-excerpt fr-fluid-sm">{post.excerpt}</p>
                  <span className="fr-reading-more fr-fluid-sm-bold">Read more →</span>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* REPEAT CTA ("It's Time To Get fastrr") */}
        <section className="fr-section fr-repeat-cta" id="get-fastrr">
          <div className="fr-container">
            <div className="fr-cta-panel">
              <h2 className="fr-heading-metallic fr-fluid-h2">
                It’s Time To Get <em>fastrr</em>
              </h2>
              <p className="fr-section-sub fr-fluid-body-lg">
                Connect the moments. Make more of every opportunity.
              </p>
              <button
                type="button"
                onClick={openDemo}
                className="fr-btn fr-btn--lg fr-mt-24 fr-fluid-btn-lg"
              >
                <span>Book a Demo</span>
                <ArrowUpRightIcon />
              </button>

              <div className="fr-cta-pills fr-fluid-xs">
                <span>✓ AI-powered checkout</span>
                <span>✓ Shopper intelligence</span>
                <span>✓ Creative intelligence</span>
                <span>✓ Connected conversations</span>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ ACCORDION */}
        <section className="fr-section fr-bg-black" id="faq">
          <div className="fr-container">
            <div className="fr-faq-layout">
              <div>
                <h2 className="fr-heading-metallic fr-fluid-h2">
                  Frequently Asked
                  <br />
                  <em>Questions</em>
                </h2>
              </div>

              <div className="fr-faq-list">
                {FAQ_ITEMS.map((faq, idx) => {
                  const isOpen = openFaqIdx === idx;
                  return (
                    <div key={faq.question} className="fr-faq-item">
                      <button
                        type="button"
                        onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                        aria-expanded={isOpen}
                        className="fr-faq-trigger fr-fluid-sm-bold"
                      >
                        <span>{faq.question}</span>
                        <span className={`fr-faq-chevron ${isOpen ? 'is-open' : ''}`}>⌄</span>
                      </button>
                      {isOpen && <p className="fr-faq-answer fr-fluid-sm">{faq.answer}</p>}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* SITE FOOTER */}
      <footer className="fr-footer">
        <div className="fr-container">
          <div className="fr-footer-wordmark" aria-hidden="true">
            fastrr
          </div>

          <div className="fr-footer-top">
            <div className="fr-footer-about">
              <h2 className="fr-fluid-h4">About</h2>
              <p className="fr-fluid-sm">
                fastrr by Shiprocket is an AI-powered e-commerce growth platform designed to help
                online businesses increase sales, improve checkout experiences, reduce abandoned
                carts, and minimise delivery losses (RTO).
              </p>
              <p className="fr-fluid-sm">
                In simple terms, it helps an online store convert more website visitors into paying
                customers through AI tools for eCommerce
              </p>

              <div className="fr-footer-social">
                <a
                  href="https://www.linkedin.com/showcase/fastrr-by-shiprocket/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                >
                  in
                </a>
                <a
                  href="https://www.instagram.com/fastrr.ai/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                >
                  IG
                </a>
              </div>
            </div>

            <dl className="fr-footer-contact fr-fluid-sm">
              <div>
                <dt>Seller Care</dt>
                <dd>
                  <a href="mailto:support@fastrr.ai">support@fastrr.ai</a>
                </dd>
              </div>
              <div>
                <dt>Phone No</dt>
                <dd>
                  <a href="tel:+918044319359">08044319359</a>
                </dd>
              </div>
              <div>
                <dt>Registered Address</dt>
                <dd>402, Udyog Vihar, Phase 3, Gurugram, 122008</dd>
              </div>
            </dl>
          </div>

          <nav className="fr-footer-bottom fr-fluid-xs" aria-label="Footer">
            <a href="https://www.fastrr.ai/terms-conditions/">Terms and Conditions</a>
            <a href="https://www.fastrr.ai/privacy-policy/">Privacy Policy</a>
            <span>© 2026 fastrr by Shiprocket. All rights reserved.</span>
          </nav>
        </div>
      </footer>

      {/* BOOK A DEMO MODAL */}
      {demoModalOpen && (
        <div className="fr-modal-overlay" onClick={() => setDemoModalOpen(false)}>
          <div className="fr-modal-card" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              onClick={() => setDemoModalOpen(false)}
              className="fr-modal-close"
              aria-label="Close"
            >
              ×
            </button>

            {!demoSubmitted ? (
              <>
                <h2 className="fr-heading-metallic fr-fluid-h3">Book a Demo</h2>
                <p className="fr-modal-sub fr-fluid-sm">
                  Connect with our D2C growth specialists to unlock higher conversions and lower CAC.
                </p>

                <form onSubmit={handleDemoSubmit} noValidate>
                  <div className="fr-demo-grid">
                    <label className="fr-demo-field">
                      <span className="fr-fluid-xs">Full name *</span>
                      <input
                        type="text"
                        placeholder="Your name"
                        value={demoForm.name}
                        onChange={(e) => setDemoForm({ ...demoForm, name: e.target.value })}
                      />
                      {demoErrors.name && (
                        <small className="fr-field-err">{demoErrors.name}</small>
                      )}
                    </label>

                    <label className="fr-demo-field">
                      <span className="fr-fluid-xs">Work email *</span>
                      <input
                        type="email"
                        placeholder="you@brand.com"
                        value={demoForm.email}
                        onChange={(e) => setDemoForm({ ...demoForm, email: e.target.value })}
                      />
                      {demoErrors.email && (
                        <small className="fr-field-err">{demoErrors.email}</small>
                      )}
                    </label>

                    <label className="fr-demo-field">
                      <span className="fr-fluid-xs">Phone *</span>
                      <input
                        type="tel"
                        placeholder="+91 98765 43210"
                        value={demoForm.phone}
                        onChange={(e) => setDemoForm({ ...demoForm, phone: e.target.value })}
                      />
                      {demoErrors.phone && (
                        <small className="fr-field-err">{demoErrors.phone}</small>
                      )}
                    </label>

                    <label className="fr-demo-field">
                      <span className="fr-fluid-xs">Website *</span>
                      <input
                        type="url"
                        placeholder="https://yourstore.com"
                        value={demoForm.website}
                        onChange={(e) => setDemoForm({ ...demoForm, website: e.target.value })}
                      />
                      {demoErrors.website && (
                        <small className="fr-field-err">{demoErrors.website}</small>
                      )}
                    </label>
                  </div>

                  <button
                    type="submit"
                    className="fr-btn fr-btn--lg fr-w-full fr-mt-24 fr-fluid-btn-lg"
                  >
                    <span>Book my demo</span>
                    <ArrowUpRightIcon />
                  </button>
                </form>
              </>
            ) : (
              <div className="fr-demo-success">
                <div className="fr-success-badge">✓</div>
                <h3 className="fr-fluid-h3">Demo Request Received</h3>
                <p className="fr-fluid-sm">
                  Thank you! A fastrr specialist will reach out to you shortly.
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default FastrrHomePage;
