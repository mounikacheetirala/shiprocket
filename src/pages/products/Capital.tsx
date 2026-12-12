import CompactFooter from "../../components/Layout/CompactFooter";
import CompactHeader from "../../components/Layout/CompactHeader";
import React, { useState, useRef } from 'react';
import './Capital.css';

interface UseCasePoint {
  title: string;
  description: string;
}

interface CategoryTile {
  title: string;
  icon: string;
}

interface StepItem {
  number: number;
  title: string;
  description: string;
}

interface CreditPartner {
  id: string;
  name: string;
  website: string;
  logo: string;
  logoMaxWidth?: number;
  gro: string;
  phone?: string;
  phoneNote?: string;
  email: string;
  address: string;
}

interface DlgRow {
  no: number;
  portfolio: string;
  amount: string;
}

interface TestimonialItem {
  quote: string;
  name: string;
  role: string;
  logo: string;
  logoAlt: string;
  image: string;
  imageAlt: string;
}

interface FaqItem {
  question: string;
  paragraphs: string[];
  disclaimer?: string;
}

const HERO_BENEFITS = [
  'Revenue-based financing',
  'No equity dilution',
  'One-time flat fee',
  'Easy repayment terms',
  'Quick Disbursal',
];

const GROWTH_USE_CASES: UseCasePoint[] = [
  {
    title: 'Ramp up inventory',
    description: 'Revitalise your inventory and cater to more customers.',
  },
  {
    title: 'Intensify marketing efforts',
    description: 'Fuel your marketing efforts and extend your brand presence.',
  },
  {
    title: 'Boost manufacturing',
    description: 'Elevate your production efficiently and never run out of stock.',
  },
  {
    title: 'Expand into new markets',
    description: 'Venture into new territories and explore boundless opportunities.',
  },
];

const CATEGORY_TILES: CategoryTile[] = [
  {
    title: 'Consumer electronics',
    icon: 'https://sr-website.shiprocket.in/wp-content/uploads/2023/07/Consumer-electronics.webp',
  },
  {
    title: 'Apparel and footwear',
    icon: 'https://sr-website.shiprocket.in/wp-content/uploads/2023/07/Apparel-and-footwear.webp',
  },
  {
    title: 'Home and kitchen',
    icon: 'https://sr-website.shiprocket.in/wp-content/uploads/2023/07/Home-and-kitchen.webp',
  },
  {
    title: 'Artificial jewellery',
    icon: 'https://sr-website.shiprocket.in/wp-content/uploads/2023/07/Artificial-jewellery.webp',
  },
  {
    title: 'Beauty and personal care',
    icon: 'https://sr-website.shiprocket.in/wp-content/uploads/2023/07/Beauty-and-personal-care.webp',
  },
  {
    title: 'Other eCommerce businesses',
    icon: 'https://sr-website.shiprocket.in/wp-content/uploads/2023/07/Other-eCommerce-businesses.webp',
  },
];

const ONBOARDING_STEPS: StepItem[] = [
  {
    number: 1,
    title: 'Submit the form',
    description: 'Fill out the application form to show your interest.',
  },
  {
    number: 2,
    title: 'Share documents',
    description: 'Provide your documents and revenue details with 100% data security.',
  },
  {
    number: 3,
    title: 'Secure funds',
    description: 'Receive capital based on your profile and start undertaking growth initiatives.',
  },
];

const TRUSTED_BRANDS = [
  { bold: 'Mokobara Lifestyle', rest: 'Private Limited' },
  { bold: 'Marketing King', rest: 'Online Private Limited' },
  { bold: 'Asear Healthcare', rest: 'Private Limited' },
  { bold: 'Ke Healthcare', rest: 'Private Limited' },
];

const CREDIT_PARTNERS: CreditPartner[] = [
  {
    id: 'cp-gro-oxyzo',
    name: 'Oxyzo',
    website: 'https://www.oxyzo.in',
    logo: 'https://sr-website.shiprocket.in/wp-content/uploads/2025/08/Oxyzo.png',
    gro: 'Mr Abhishek Goyal',
    phone: '0124-4006603 / +91-7353013499 / 011-41054262',
    email: 'getsupport@oxyzo.in',
    address: '1st Floor, Tower A, Global Business Park, Gurugram – 122002',
  },
  {
    id: 'cp-gro-ugro',
    name: 'UGRO',
    website: 'https://www.ugrocapital.com/',
    logo: 'https://sr-website.shiprocket.in/wp-content/uploads/2025/08/ugro-logo.webp',
    gro: 'Mr. Satyabrata Mohapatra',
    phone: '022-6826 9135',
    email: 'grievance@ugrocapital.com',
    address:
      'UGRO Capital, B-17, Fourth Floor, Art Guild House, Phoenix Market City, Lal Bahadur Shastri Marg, Kurla (West), Mumbai, Maharashtra – 400070',
  },
  {
    id: 'cp-gro-gmc',
    name: 'Grow Money Capital',
    website: 'https://www.growmoneycapital.com/',
    logo: 'https://sr-website.shiprocket.in/wp-content/uploads/2025/08/GMC.png',
    gro: 'Piyush Khandelwal',
    phone: '+91 9667900421',
    email: 'support@growmoneycapital.com',
    address: 'A-5, Sector-3, Noida, 201301, Uttar Pradesh, India.',
  },
  {
    id: 'cp-gro-payu',
    name: 'PayU',
    website: 'https://payufin.in/',
    logo: 'https://sr-website-01.shiprocket.in/sr-website/payufin-wAgZnT.avif',
    logoMaxWidth: 140,
    gro: 'Caroline Dharmaraj',
    phone: '+91 22 6982 1144',
    phoneNote: '(Monday to Friday between 10 AM – 7 PM)',
    email: 'grievance.smbpaytm@payufin.com',
    address:
      'Wallace Towers, Second Floor, Crossing of Sahar Road, Vile Parle East, Mumbai, Maharashtra 400057, India.',
  },
  {
    id: 'cp-gro-epaylater',
    name: 'ePayLater',
    website: 'https://epaylater.in',
    logo: 'https://sr-website.shiprocket.in/wp-content/uploads/2025/08/epaylater.webp',
    logoMaxWidth: 140,
    gro: 'Pranesh Acharya',
    phone: '+91 9324735062',
    email: 'grievanceofficer@epaylater.in',
    address:
      '91springboard Business Hub Pvt Ltd, Godrej & Boyce, Gate No 2, Plant No. 6, LBS Marg, Opposite Vikhroli Bus Depot, Vikhroli West, Mumbai, Maharashtra 400079.',
  },
  {
    id: 'cp-gro-gromor',
    name: 'Gromor Finance',
    website: 'https://gromor.in',
    logo: 'https://sr-website.shiprocket.in/wp-content/uploads/2025/08/Gromor_White.webp',
    logoMaxWidth: 140,
    gro: 'Ms. Rashi Kataria',
    phone: '+91-9589078309',
    email: 'rashi.kataria@gromor.in',
    address: 'Gromor Finance Pvt Ltd, 503 Prince’s Center, 6/3 New Palasia, Indore',
  },
  {
    id: 'cp-gro-incred',
    name: 'InCred',
    website: 'https://www.incred.com',
    logo: 'https://sr-website.shiprocket.in/wp-content/uploads/2023/07/cplogo-2.png',
    gro: 'Mr. Vaidyanathan Ramamoorthy',
    phone: '022-42117799',
    email: 'incred.grievance@incred.com',
    address:
      'InCred Housing Finance Private Limited, Unit No.1203, 12th Floor, The Capital, C-70, G Block, Bandra Kurla Complex, Bandra (E), Mumbai 400051, Maharashtra',
  },
  {
    id: 'cp-gro-indifi',
    name: 'Indifi',
    website: 'https://www.indifi.com',
    logo: 'https://sr-website.shiprocket.in/wp-content/uploads/2023/07/cplogo-3.png',
    gro: 'Naresh Kumar',
    phone: '+91 8448895332',
    email: 'grievances@indifi.com',
    address:
      'Plot-19, Ground Floor & 3rd Floor, Sewa Tower, Sector-18, Phase-4, Udyog Vihar, Gurugram-122015',
  },
  {
    id: 'cp-gro-stride',
    name: 'Stride One',
    website: 'https://strideone.in/',
    logo: 'https://sr-website.shiprocket.in/wp-content/uploads/2023/07/cplogo-6.png',
    gro: 'Mr. Tarun Chaudhary',
    email: 'care@strideone.in',
    address:
      'Stride One Capital Private Limited, Block 3A, Ground Floor, DLF Corporate Park, DLF City, Phase – III, MG Road, Gurugram 122002, India',
  },
  {
    id: 'cp-gro-stashfin',
    name: 'Stashfin',
    website: 'https://web.stashfin.com',
    logo: 'https://sr-website.shiprocket.in/wp-content/uploads/2025/03/stashfinLogo-cropped.svg',
    gro: 'Mr. Aditya Verma',
    phone: '0124-6981222',
    email: 'grievance.officer@stashfin.com',
    address:
      'Unit Nos.1801-1805, 1806A, 1806B, 1807A, 1807B and 1815, 18th Floor, Magnum Global Park 2, Golf Course Ext Road, Sector 58, Gurgaon – 122011',
  },
  {
    id: 'cp-gro-flexiloans',
    name: 'FlexiLoans',
    website: 'https://flexiloans.com',
    logo: 'https://sr-website.shiprocket.in/wp-content/uploads/2025/01/fl.png',
    logoMaxWidth: 140,
    gro: 'Ms. Pranaali Sawant',
    phone: '8879758863',
    email: 'nodal.grievance@epimoney.com',
    address:
      'Epimoney Private Limited (FlexiLoans), 6th Floor, South Annexe, Tower 2, One World Centre, 841, Senapati Bapat Marg, Lower Parel, Mumbai, Maharashtra – 400 013',
  },
];

const DLG_PORTFOLIOS: DlgRow[] = [
  { no: 1, portfolio: 'Portfolio 1', amount: '5.12' },
  { no: 2, portfolio: 'Portfolio 2', amount: '2.16' },
  { no: 3, portfolio: 'Portfolio 3', amount: '5.55' },
];

const TESTIMONIALS: TestimonialItem[] = [
  {
    quote:
      'The whole process is quick and easy. SR Capital helped us secure a business loan in the easiest manner. What mattered the most was the convenience and how their team guided us at every step. Great job, SR Capital!',
    name: 'Vivek Chaudhary,',
    role: 'Co-Founder, Fifth Sense Naturals',
    logo: 'https://sr-website.shiprocket.in/wp-content/uploads/2023/07/maate.webp',
    logoAlt: 'maate',
    image:
      'https://sr-website.shiprocket.in/wp-content/uploads/2023/07/Co-Founder-Fifth-Sense-Naturals.webp',
    imageAlt: 'Vivek Chaudhary',
  },
  {
    quote:
      'SR Capital helped me get the funding for my business in record time. We were growing and needed flexible funds to ensure our business continued on the growth path. Their fee is reasonable, and the process is smooth and quick. SR Capital is amazing!',
    name: 'Ritesh Barbhaya,',
    role: 'Founder, Jewelmaze',
    logo: 'https://sr-website.shiprocket.in/wp-content/uploads/2023/07/Jewelmaze-Brnad-logo.jpg',
    logoAlt: 'Jewelmaze',
    image: 'https://sr-website.shiprocket.in/wp-content/uploads/2023/07/Ritish-Image.jpg',
    imageAlt: 'Ritesh Barbhaya',
  },
  {
    quote:
      'SR Capital was great for support for inventory procurement during the Spring and Summer of 2023. Their team helped us by processing our financing in the quickest possible time. SR Capital helped us raise capital when we needed it the most. I can’t thank them enough.',
    name: 'Ankit Bajpai,',
    role: 'Founder & Partner, Pannkh',
    logo: 'https://sr-website.shiprocket.in/wp-content/uploads/2023/07/Pannkh.jpg',
    logoAlt: 'Pannkh',
    image: 'https://sr-website.shiprocket.in/wp-content/uploads/2023/07/Ankit-Bajpai.jpg',
    imageAlt: 'Ankit Bajpai',
  },
  {
    quote:
      'We tried various ways to secure funds to expand our business, but none were successful. SR Capital proved to be a hero for us. They helped us secure financing with no collateral and easy repayment options. I don’t think we could have found a better deal.',
    name: 'Shivam Mishra,',
    role: 'Founder, Attitudist',
    logo:
      'https://sr-website.shiprocket.in/wp-content/uploads/2023/07/Marketing-King-Online-Attitudist.jpg',
    logoAlt: 'Attitudist',
    image:
      'https://sr-website.shiprocket.in/wp-content/uploads/2023/07/Shivam-Mishra-Attitudist.jpg',
    imageAlt: 'Shivam Mishra',
  },
];

const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'What is Shiprocket Capital?',
    paragraphs: [
      'Shiprocket Capital is a revolutionary revenue-based financing platform. Shiprocket helps eCommerce with easy and fast growth capital in collaboration with India’s leading Non-Banking Financial Companies (NBFCs).',
    ],
    disclaimer: 'Shiprocket does not disburse loans of any kind.',
  },
  {
    question: 'What does Shiprocket Capital offer?',
    paragraphs: [
      'Shiprocket Capital assists emerging eCommerce businesses to grow with easy, quick, and accessible funding. eCommerce businesses registered with Shiprocket can raise revenue-based financing of upto ₹30 Crores.',
      'Entrepreneurs and founders can access capital without diluting their equity. Also, these funds remain collateral-free and liability-free.',
    ],
  },
  {
    question: 'Who is eligible to avail of funds?',
    paragraphs: ['All brands associated with Shiprocket can apply for our revenue-based financing.'],
  },
  {
    question: 'What are the steps to secure funds?',
    paragraphs: [
      'Availing capital with Shiprocket is easy. You just need to follow the following steps to get funded:',
      '1. Submit the form',
      '2. Share documents',
      '3. Receive funds',
    ],
  },
  {
    question:
      'How does Shiprocket Capital’s non-dilutive financing differ from traditional financing options?',
    paragraphs: [
      'Traditional financing options:',
      'Primarily, there are two traditional financing options— bank loans and venture capital funds.',
      '1. Bank loans: Generally, banks provide loans against collateral and require personal guarantees. Usually, banks have long turnaround times, which may not be the best option for many entrepreneurs.',
      '2. Venture capital funds: This involves equity dilution resulting in losing full control of the company. Raising venture capital funds is often time-consuming.',
      'Shiprocket Capital’s revenue-based financing: It is easy, quick, collateral-free and liability-free.',
    ],
  },
  {
    question: 'How long will the entire process take?',
    paragraphs: [
      'After you fill out the form, our team will get back to you within 2 hours. Fund disbursal happens within 2 days after document submission.',
    ],
  },
  {
    question: 'Where can I use this capital?',
    paragraphs: [
      'You are absolutely free to use funds raised through Shiprocket Capital wherever you feel it is in the best interest of your business. From ramping up inventory to boosting your marketing efforts, you can use funds to take your business to the next level.',
    ],
  },
  {
    question: 'Which type of business can apply for revenue-based financing?',
    paragraphs: [
      'Businesses operating in the categories include fashion, consumer electronics, beauty and personal care, home and kitchen and jewellery and accessories.',
    ],
  },
  {
    question: 'What are the repayment terms?',
    paragraphs: [
      'Repayment terms are flexible and tied to a one-time flat fee and a percentage of revenue the business generates.',
    ],
  },
  {
    question: 'What are the names of the NBFCs you have collaborated with?',
    paragraphs: [
      'Here is the list of some of the NBFCs:',
      '1. InCred',
      '2. Indifi',
      '3. Klub',
      '4. Stride',
      '5. Vedfin',
      '6. Velocity',
      '7. GetVantage',
    ],
  },
];

const HEAR_ABOUT_OPTIONS = [
  'SMS',
  'Email',
  'Referral',
  'Account Manager',
  'Social Media',
  'Other',
];

export const ShiprocketCapitalPage: React.FC = () => {
  const [testiIndex, setTestiIndex] = useState(0);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [fullDisclaimerOpen, setFullDisclaimerOpen] = useState(false);

  const [formData, setFormData] = useState({
    fullName: '',
    businessName: '',
    email: '',
    phone: '',
    source: 'SMS',
    existingUser: 'Yes',
    consent: true,
  });
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const formRef = useRef<HTMLElement | null>(null);

  const scrollToForm = () => {
    formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleNameChange = (val: string) => {
    const cleaned = val.replace(/[^a-zA-Z\s]/g, '');
    setFormData((prev) => ({ ...prev, fullName: cleaned }));
    if (cleaned !== val) {
      setFormErrors((prev) => ({
        ...prev,
        fullName: 'Please enter a valid name with no special characters.',
      }));
    } else {
      setFormErrors((prev) => {
        const next = { ...prev };
        delete next.fullName;
        return next;
      });
    }
  };

  const handleBusinessChange = (val: string) => {
    const cleaned = val.replace(/[^a-zA-Z\s]/g, '');
    setFormData((prev) => ({ ...prev, businessName: cleaned }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (!formData.fullName.trim()) errs.fullName = 'Full Name is required.';
    if (!formData.businessName.trim()) errs.businessName = 'Business Name is required.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(formData.email.trim())) {
      errs.email = 'Please enter a valid email address.';
    }
    if (formData.phone.replace(/\D/g, '').length !== 10) {
      errs.phone = 'Please enter a valid 10-digit phone number.';
    }
    if (!formData.consent) {
      errs.consent = 'Please agree to the terms & conditions to continue.';
    }
    setFormErrors(errs);
    if (Object.keys(errs).length === 0) {
      setSubmitted(true);
    }
  };

  const activeTestimonial = TESTIMONIALS[testiIndex];

  return (
    <div id="page" className="srcap-site">
      {/* MAIN GLOBAL HEADER */}
      <CompactHeader />

      {/* SHIPROCKET CAPITAL SUB-HEADER */}
      <div className="srcap-sub-header">
        <div className="srcap-container">
          <div className="srcap-sub-row">
            <a href="/products/capital" className="srcap-sub-logo">
              <img
                src="https://sr-website.shiprocket.in/wp-content/uploads/2023/07/srCapital.svg"
                alt="Shiprocket Capital"
              />
            </a>

            <nav className="srcap-sub-nav" aria-label="Shiprocket Capital Navigation">
              <a
                href="/products/capital"
                aria-current="page"
                className="srcap-sub-link is-current srcap-fluid-nav"
              >
                Overview
              </a>
              <a
                href="https://sachet.rbi.org.in/"
                target="_blank"
                rel="noreferrer"
                className="srcap-sub-link srcap-fluid-nav"
              >
                RBI’s Sachet Portal
              </a>
              <button
                type="button"
                onClick={scrollToForm}
                className="srcap-sub-cta srcap-fluid-nav"
              >
                Get Started
              </button>
            </nav>
          </div>
        </div>
      </div>

      <main id="primary" className="srcap-main">
        {/* HERO BANNER */}
        <section className="srcap-hero">
          <div className="srcap-container">
            <div className="srcap-hero-grid">
              <div className="srcap-hero-copy">
                <h1 className="srcap-hero-title srcap-fluid-h1">
                  Get flexible capital <br />
                  upto <span className="srcap-gold-purple-grad">₹5 crores</span>
                  <br />
                  <span className="srcap-hero-subhead srcap-fluid-h2">in just 2 days</span>
                </h1>

                <ul className="srcap-tick-grid">
                  {HERO_BENEFITS.map((item) => (
                    <li key={item} className="srcap-tick-item srcap-fluid-sm">
                      <img
                        src="https://sr-website.shiprocket.in/wp-content/uploads/2023/07/right-tick2x.webp"
                        alt=""
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={scrollToForm}
                  className="srcap-blue-btn srcap-fluid-btn"
                >
                  Apply now
                </button>

                <p className="srcap-hero-note srcap-fluid-xs">
                  *Shiprocket Capital is a Lending Service Provider and not a Regulated Entity
                </p>
                <p className="srcap-hero-note srcap-fluid-xs">
                  Shiprocket Lending{' '}
                  <a href="https://www.shiprocket.in/capital/privacypolicy/">Privacy Policy</a>
                </p>
              </div>

              <div className="srcap-hero-media">
                <img
                  src="https://sr-website.shiprocket.in/wp-content/uploads/2023/10/capitalBanner.webp"
                  alt="Flexible capital upto 5 crores"
                />
              </div>
            </div>
          </div>
        </section>

        {/* UNLOCK LIMITLESS GROWTH */}
        <section className="srcap-section srcap-bg-white">
          <div className="srcap-container">
            <div className="srcap-intro-head">
              <h2 className="srcap-h2 srcap-fluid-h2">
                <span className="srcap-gold-purple-grad">Unlock limitless growth</span> for your
                eCommerce business
              </h2>
              <p className="srcap-lead srcap-fluid-body">
                Secure easy and quick financing from top providers, manage your operations
                efficiently and skyrocket your business growth.
              </p>
            </div>

            <div className="srcap-growth-grid">
              <div className="srcap-points-grid">
                {GROWTH_USE_CASES.map((pt) => (
                  <div key={pt.title} className="srcap-point-item">
                    <h3 className="srcap-point-title srcap-fluid-h4">{pt.title}</h3>
                    <p className="srcap-point-desc srcap-fluid-sm">{pt.description}</p>
                  </div>
                ))}
              </div>

              <div className="srcap-growth-media">
                <img
                  src="https://sr-website.shiprocket.in/wp-content/uploads/2023/07/eCommerce-business.webp"
                  alt="eCommerce business"
                />
              </div>
            </div>
          </div>
        </section>

        {/* TAILORED FOR ECOMMERCE (6 CATEGORY TILES) */}
        <section className="srcap-section srcap-bg-white srcap-pt-20">
          <div className="srcap-container">
            <div className="srcap-intro-head">
              <h2 className="srcap-h2 srcap-fluid-h2">
                Tailored for <span className="srcap-gold-purple-grad">eCommerce</span>
              </h2>
              <p className="srcap-lead srcap-fluid-body">
                Shiprocket Capital provides fast and flexible growth funds exclusively curated for
                Shiprocket customers running online businesses across categories.
              </p>
            </div>

            <div className="srcap-categories-grid">
              {CATEGORY_TILES.map((cat) => (
                <div key={cat.title} className="srcap-cat-card">
                  <img src={cat.icon} alt={cat.title} />
                  <h3 className="srcap-cat-title srcap-fluid-h4">{cat.title}</h3>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* START IN 3 EASY STEPS TIMELINE */}
        <section className="srcap-timeline-section">
          <div className="srcap-container">
            <div className="srcap-timeline-grid">
              <div className="srcap-timeline-media">
                <img
                  src="https://sr-website.shiprocket.in/wp-content/uploads/2023/07/Start-in.webp"
                  alt="Start in 3 easy steps"
                />
              </div>

              <div className="srcap-timeline-col">
                <h2 className="srcap-h2 srcap-fluid-h2 srcap-mb-32">
                  Start in <span className="srcap-gold-purple-grad">3 easy steps</span>
                </h2>

                <div className="srcap-steps-stack">
                  {ONBOARDING_STEPS.map((st, idx) => {
                    const isLast = idx === ONBOARDING_STEPS.length - 1;
                    return (
                      <div key={st.number} className="srcap-step-row">
                        <div className={`srcap-count-wrap ${isLast ? 'is-last' : ''}`}>
                          <span className="srcap-count-circle srcap-fluid-sm-bold">
                            {st.number}
                          </span>
                        </div>
                        <div className="srcap-step-copy">
                          <h5 className="srcap-step-title srcap-fluid-h4">{st.title}</h5>
                          <p className="srcap-step-desc srcap-fluid-body">{st.description}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="srcap-mt-32">
                  <button
                    type="button"
                    onClick={scrollToForm}
                    className="srcap-blue-btn srcap-fluid-btn"
                  >
                    Get Funded
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* TRUSTED BY 50+ BRANDS */}
        <section className="srcap-section srcap-bg-white">
          <div className="srcap-container">
            <div className="srcap-brands-grid">
              <div>
                <h2 className="srcap-h2 srcap-fluid-h2">
                  <span className="srcap-gold-purple-grad">Trusted by</span> 50+ brands
                </h2>
                <p className="srcap-lead srcap-fluid-body">
                  Some of India’s emerging eCommerce brands have opted for this easy and fast
                  revenue-based financing to acquire new customers and scale their business.
                </p>

                <ul className="srcap-star-grid">
                  {TRUSTED_BRANDS.map((brand) => (
                    <li key={brand.bold} className="srcap-star-item srcap-fluid-sm">
                      <img
                        src="https://sr-website.shiprocket.in/wp-content/uploads/2023/07/Icon-awesome-star.webp"
                        alt=""
                      />
                      <span>
                        <strong>{brand.bold}</strong> {brand.rest}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="srcap-brands-media">
                <img
                  src="https://sr-website.shiprocket.in/wp-content/uploads/2023/07/50-brands.png"
                  alt="Trusted by 50+ brands"
                />
              </div>
            </div>
          </div>
        </section>

        {/* OUR CREDIT PARTNERS & GRO DIRECTORY */}
        <section className="srcap-section srcap-bg-slate" id="credit-partner-grievance">
          <div className="srcap-container">
            <h2 className="srcap-h2 srcap-fluid-h2">
              Our <span className="srcap-gold-purple-grad">credit partners</span>
            </h2>
            <p className="srcap-lead srcap-fluid-body">
              Access up to ₹5 Crores of hassle-free and prompt capital from leading financing
              providers.
            </p>

            <div className="srcap-cp-grid">
              {CREDIT_PARTNERS.map((partner) => (
                <div key={partner.id} id={partner.id} className="srcap-cp-card">
                  <div className="srcap-cp-head">
                    <a
                      href={partner.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="srcap-cp-brand"
                      aria-label={`Visit ${partner.name} website`}
                    >
                      <img
                        src={partner.logo}
                        alt={partner.name}
                        className="srcap-cp-logo"
                        style={
                          partner.logoMaxWidth ? { maxWidth: `${partner.logoMaxWidth}px` } : undefined
                        }
                      />
                      <span className="srcap-cp-visit srcap-fluid-xs">Visit website</span>
                    </a>
                  </div>

                  <div className="srcap-cp-body srcap-fluid-xs">
                    <p>
                      <strong>GRO:</strong> {partner.gro}
                    </p>
                    {partner.phone && (
                      <p>
                        <strong>Phone:</strong> {partner.phone}
                        {partner.phoneNote && (
                          <>
                            <br />
                            <small>{partner.phoneNote}</small>
                          </>
                        )}
                      </p>
                    )}
                    <p>
                      <strong>Email:</strong>{' '}
                      <a href={`mailto:${partner.email}`}>{partner.email}</a>
                    </p>
                    <p>
                      <strong>Address:</strong> {partner.address}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SHIPROCKET GRIEVANCE REDRESSAL */}
        <section className="srcap-section srcap-bg-white">
          <div className="srcap-container">
            <h2 className="srcap-h2 srcap-fluid-h2 srcap-mb-28">
              Shiprocket <span className="srcap-gold-purple-grad">Grievance Redressal</span>
            </h2>

            <div className="srcap-gro-banner">
              <div>
                <div className="srcap-gro-role srcap-fluid-h4">
                  Grievance Redressal Officer (GRO)
                </div>
                <div className="srcap-gro-name srcap-fluid-body">Ashish Sabharwal</div>
              </div>

              <a
                href="mailto:grievance@shiprocket.com"
                className="srcap-blue-btn srcap-fluid-btn"
              >
                Email: grievance@shiprocket.com
              </a>
            </div>
          </div>
        </section>

        {/* DLG PORTFOLIO OUTSTANDING DISCLOSURE (NOV'26) */}
        <section className="srcap-section srcap-bg-slate">
          <div className="srcap-container">
            <h2 className="srcap-h2 srcap-fluid-h2 srcap-mb-28">
              DLG Portfolio Outstanding Disclosure{' '}
              <span className="srcap-gold-purple-grad">(Nov’26)</span>
            </h2>

            <div className="srcap-table-wrap">
              <table className="srcap-dlg-table srcap-fluid-sm">
                <thead>
                  <tr>
                    <th>No.</th>
                    <th>Portfolio</th>
                    <th>Amount (INR in Cr)</th>
                  </tr>
                </thead>
                <tbody>
                  {DLG_PORTFOLIOS.map((row) => (
                    <tr key={row.no}>
                      <td>{row.no}</td>
                      <td>{row.portfolio}</td>
                      <td>{row.amount}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* LOVED BY INDUSTRY LEADERS TESTIMONIAL CAROUSEL */}
        <section className="srcap-section srcap-bg-white">
          <div className="srcap-container">
            <h2 className="srcap-h2 srcap-fluid-h2 srcap-mb-36">
              Loved by <span className="srcap-gold-purple-grad">industry leaders</span>
            </h2>

            <div className="srcap-testi-card">
              <div className="srcap-testi-copy">
                <img
                  src="https://sr-website.shiprocket.in/wp-content/uploads/2023/07/quote-left.webp"
                  alt=""
                  className="srcap-quote-icon"
                />
                <p className="srcap-testi-quote srcap-fluid-body-lg">{activeTestimonial.quote}</p>
                <p className="srcap-testi-name srcap-fluid-h4">
                  <em>{activeTestimonial.name}</em>
                </p>
                <p className="srcap-testi-role srcap-fluid-sm">{activeTestimonial.role}</p>
                <img
                  src={activeTestimonial.logo}
                  alt={activeTestimonial.logoAlt}
                  className="srcap-testi-brand-logo"
                />
              </div>

              <div className="srcap-testi-media">
                <img src={activeTestimonial.image} alt={activeTestimonial.imageAlt} />
              </div>
            </div>

            <div className="srcap-testi-nav">
              <button
                type="button"
                aria-label="Previous testimonial"
                onClick={() =>
                  setTestiIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)
                }
                className="srcap-nav-circle"
              >
                ‹
              </button>
              <button
                type="button"
                aria-label="Next testimonial"
                onClick={() => setTestiIndex((prev) => (prev + 1) % TESTIMONIALS.length)}
                className="srcap-nav-circle"
              >
                ›
              </button>
            </div>
          </div>
        </section>

        {/* TURBOCHARGE YOUR ECOMMERCE BUSINESS CTA */}
        <section className="srcap-cta-section">
          <div className="srcap-container">
            <div className="srcap-cta-banner">
              <div>
                <h2 className="srcap-cta-heading srcap-fluid-h2">
                  Turbocharge your <br /> eCommerce business
                </h2>
                <p className="srcap-cta-sub srcap-fluid-body">
                  Secure revenue-based funding and grow your eCommerce business <br /> without
                  giving up equity.
                </p>
              </div>

              <div className="srcap-cta-right">
                <img
                  src="https://sr-website.shiprocket.in/wp-content/uploads/2023/07/curver-arrow-1.webp"
                  alt=""
                  className="srcap-cta-arrow"
                />
                <button
                  type="button"
                  onClick={scrollToForm}
                  className="srcap-white-btn srcap-fluid-btn"
                >
                  Get Started
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* FREQUENTLY ASKED QUESTIONS */}
        <section className="srcap-section srcap-bg-white">
          <div className="srcap-container">
            <h2 className="srcap-h2 srcap-fluid-h2 srcap-mb-32">Frequently asked questions</h2>

            <div className="srcap-faq-list">
              {FAQ_ITEMS.map((faq, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div
                    key={faq.question}
                    className={`srcap-faq-item ${isOpen ? 'is-open' : ''}`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="srcap-faq-question srcap-fluid-h4"
                    >
                      <strong>{faq.question}</strong>
                      <span className="srcap-faq-toggle">{isOpen ? '−' : '+'}</span>
                    </button>

                    {isOpen && (
                      <div className="srcap-faq-answer srcap-fluid-body">
                        {faq.paragraphs.map((p, pIdx) => (
                          <p key={pIdx}>{p}</p>
                        ))}
                        {faq.disclaimer && (
                          <p>
                            <strong>Disclaimer:</strong> {faq.disclaimer}
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* LEAD APPLICATION FORM SECTION */}
        <section ref={formRef} id="leadForm" className="srcap-form-section">
          <div className="srcap-container">
            <div className="srcap-form-grid">
              <div className="srcap-form-left">
                <h2 className="srcap-h2 srcap-fluid-h2">
                  Get started with a <br />
                  simple <span className="srcap-gold-purple-grad">application form</span>
                </h2>

                <img
                  src="https://sr-website.shiprocket.in/wp-content/uploads/2023/07/man-on-Couch.webp"
                  alt="Apply for Shiprocket Capital"
                  className="srcap-couch-img"
                />
              </div>

              <div className="srcap-form-card">
                {!submitted ? (
                  <form onSubmit={handleSubmit} noValidate>
                    <div className="srcap-fields-grid">
                      <label className="srcap-field">
                        <span className="srcap-fluid-sm-bold">Full Name</span>
                        <input
                          type="text"
                          placeholder="John Doe"
                          value={formData.fullName}
                          onChange={(e) => handleNameChange(e.target.value)}
                          className="srcap-input srcap-fluid-sm"
                        />
                        {formErrors.fullName && (
                          <small className="srcap-err">{formErrors.fullName}</small>
                        )}
                      </label>

                      <label className="srcap-field">
                        <span className="srcap-fluid-sm-bold">Business Name</span>
                        <input
                          type="text"
                          placeholder="Your Business Name"
                          value={formData.businessName}
                          onChange={(e) => handleBusinessChange(e.target.value)}
                          className="srcap-input srcap-fluid-sm"
                        />
                        {formErrors.businessName && (
                          <small className="srcap-err">{formErrors.businessName}</small>
                        )}
                      </label>

                      <label className="srcap-field">
                        <span className="srcap-fluid-sm-bold">Email</span>
                        <input
                          type="email"
                          placeholder="Enter Email"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="srcap-input srcap-fluid-sm"
                        />
                        {formErrors.email && (
                          <small className="srcap-err">{formErrors.email}</small>
                        )}
                      </label>

                      <label className="srcap-field">
                        <span className="srcap-fluid-sm-bold">Phone</span>
                        <input
                          type="tel"
                          maxLength={10}
                          placeholder="Your Phone Number"
                          value={formData.phone}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              phone: e.target.value.replace(/\D/g, '').slice(0, 10),
                            })
                          }
                          className="srcap-input srcap-fluid-sm"
                        />
                        {formErrors.phone && (
                          <small className="srcap-err">{formErrors.phone}</small>
                        )}
                      </label>

                      <label className="srcap-field is-full">
                        <span className="srcap-fluid-sm-bold">How did you hear about us?</span>
                        <select
                          value={formData.source}
                          onChange={(e) => setFormData({ ...formData, source: e.target.value })}
                          className="srcap-select srcap-fluid-sm"
                        >
                          {HEAR_ABOUT_OPTIONS.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      </label>

                      <div className="srcap-field is-full">
                        <span className="srcap-fluid-sm-bold">
                          Are you a current Shiprocket user?
                        </span>
                        <div className="srcap-radio-row srcap-fluid-sm">
                          <label className="srcap-radio-label">
                            <input
                              type="radio"
                              name="user-YN"
                              value="Yes"
                              checked={formData.existingUser === 'Yes'}
                              onChange={() => setFormData({ ...formData, existingUser: 'Yes' })}
                            />
                            <span>Yes</span>
                          </label>
                          <label className="srcap-radio-label">
                            <input
                              type="radio"
                              name="user-YN"
                              value="No"
                              checked={formData.existingUser === 'No'}
                              onChange={() => setFormData({ ...formData, existingUser: 'No' })}
                            />
                            <span>No</span>
                          </label>
                        </div>
                      </div>

                      <div className="srcap-field is-full">
                        <label className="srcap-checkbox-label srcap-fluid-xs">
                          <input
                            type="checkbox"
                            checked={formData.consent}
                            onChange={(e) =>
                              setFormData({ ...formData, consent: e.target.checked })
                            }
                          />
                          <span>
                            I agree with all terms &amp; conditions and share my consent for
                            Shiprocket&apos;s NBFC partners to contact me.
                          </span>
                        </label>
                        {formErrors.consent && (
                          <small className="srcap-err">{formErrors.consent}</small>
                        )}
                      </div>
                    </div>

                    <button type="submit" className="srcap-submit-btn srcap-fluid-btn">
                      Submit
                    </button>

                    <div className="srcap-disclaimer srcap-fluid-xs">
                      <strong>Disclaimer:</strong>
                      <p>
                        Shiprocket Capital is not a lender and does not provide loans or credit
                        facilities.{' '}
                        {!fullDisclaimerOpen ? (
                          <button
                            type="button"
                            onClick={() => setFullDisclaimerOpen(true)}
                            className="srcap-read-more"
                          >
                            Read More
                          </button>
                        ) : (
                          <span>
                            We act solely as a distribution partner, facilitating access to
                            financial products offered by registered banks and NBFCs. All loan
                            approvals, terms, and disbursements are at the sole discretion of the
                            respective lending partners. Borrowers are advised to carefully review
                            the{' '}
                            <a href="https://www.shiprocket.in/terms-conditions/">
                              terms and conditions
                            </a>{' '}
                            of the respective lenders before availing of any financial product.
                          </span>
                        )}
                      </p>
                    </div>
                  </form>
                ) : (
                  <div className="srcap-success-box">
                    <div className="srcap-success-icon">✓</div>
                    <h3 className="srcap-fluid-h3">Application Submitted</h3>
                    <p className="srcap-fluid-body">
                      Thank you! Our Shiprocket Capital team will contact you within 2 hours.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FULL 5-COLUMN FOOTER */}
      <CompactFooter />
    </div>
  );
};

export default ShiprocketCapitalPage;
