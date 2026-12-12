import React, { useState, useEffect, useRef } from 'react';
import './Quick.css';
import CompactHeader from '../../components/Layout/CompactHeader';

interface BrandLogo {
  src: string;
  alt: string;
}

interface PlatformCard {
  desktopImg: string;
  mobileImg: string;
  title: string;
  desc: string;
  ctaLabel: string;
  ctaHref: string;
  isScrollTop?: boolean;
}

interface FeatureCard {
  img: string;
  alt: string;
  title: string;
  desc: string;
}

interface QuickStep {
  title: string;
  desc: string;
  img: string;
}

interface FleetItem {
  icon: string;
  alt: string;
  title: string;
  desc: string;
}

interface CityItem {
  name: string;
  href: string;
  img: string;
}

interface BlogPost {
  title: string;
  href: string;
  img: string;
  category: string;
  categoryHref: string;
  readTime: string;
  author: string;
  authorHref: string;
  avatar: string;
  role: string;
  date: string;
}

interface FaqEntry {
  question: string;
  answer: string;
}

const BRAND_LOGOS: BrandLogo[] = [
  { src: 'https://sr-website-01.shiprocket.in/sr-website/quick-logo-1-gBXMKw.svg', alt: 'Quick Partner 1' },
  { src: 'https://sr-website-01.shiprocket.in/sr-website/quick-logo-2-GlTXut.svg', alt: 'Quick Partner 2' },
  { src: 'https://sr-website-01.shiprocket.in/sr-website/quick-logo-3-h7tnCE.svg', alt: 'Quick Partner 3' },
  { src: 'https://sr-website-01.shiprocket.in/sr-website/quick-logo-4-0Jn5C4.svg', alt: 'Quick Partner 4' },
  { src: 'https://sr-website-01.shiprocket.in/sr-website/quick-logo-5-GQeke4.svg', alt: 'Quick Partner 5' },
];

const PLATFORM_CARDS: PlatformCard[] = [
  {
    desktopImg: 'https://sr-website-01.shiprocket.in/sr-website/Quick-webdeshboard-B3MLtK.webp',
    mobileImg: 'https://sr-website-01.shiprocket.in/sr-website/new-mobile-img-CEcSIC.webp',
    title: 'Web Dashboard',
    desc: 'Quick access from any browser to create shipments and track deliveries',
    ctaLabel: 'Web Link',
    ctaHref: '#otp-form',
    isScrollTop: true,
  },
  {
    desktopImg: 'https://sr-website-01.shiprocket.in/sr-website/Quick-mobile-app-aOBMLe.webp',
    mobileImg: 'https://sr-website-01.shiprocket.in/sr-website/Mobile-app-8ug9YQ.webp',
    title: 'Mobile App',
    desc: 'Manage orders, track riders, and recharge on the go.',
    ctaLabel: 'Download the App',
    ctaHref: 'https://srquick.app.link/Quick_Weblink',
  },
  {
    desktopImg: 'https://sr-website-01.shiprocket.in/sr-website/Quick-api-integration-PUBGRB.webp',
    mobileImg: 'https://sr-website-01.shiprocket.in/sr-website/Mobile-api-ik3tBZ.webp',
    title: 'API Integration',
    desc: 'Connect your store or ERP for fully automated hyperlocal shipping.',
    ctaLabel: 'Get API Access',
    ctaHref: '#otp-form',
    isScrollTop: true,
  },
];

const FEATURE_CARDS: FeatureCard[] = [
  {
    img: 'https://sr-website-01.shiprocket.in/sr-website/Quick-multiple-vehile-uKqTJv.webp',
    alt: 'Multiple Vehicle Modes',
    title: 'Multiple Vehicle Modes',
    desc: 'Choose 2, 3, or 4-wheelers for every delivery size and need.',
  },
  {
    img: 'https://sr-website-01.shiprocket.in/sr-website/Quick-multiple-payment-ijH18S.webp',
    alt: 'Multiple Payment Modes',
    title: 'Multiple Payment Modes',
    desc: 'Pay your way with cash, UPI, wallets, or cards – simple and secure.',
  },
  {
    img: 'https://sr-website-01.shiprocket.in/sr-website/Quick-Single-pickup-MlaOfp.webp',
    alt: 'Single Pick Up, Multi-Location Drops',
    title: 'Single Pick Up, Multi-Location Drops',
    desc: 'Collect once and deliver to many addresses in a single trip.',
  },
  {
    img: 'https://sr-website-01.shiprocket.in/sr-website/Quick-24-by-seven-Uv2lhF.webp',
    alt: '24/7 Business Support',
    title: '24/7 Business Support',
    desc: 'Get round-the-clock assistance whenever your business needs help.',
  },
  {
    img: 'https://sr-website-01.shiprocket.in/sr-website/Change-Shipping-R7X6Cc.webp',
    alt: 'Multiple Couriers Options',
    title: 'Multiple Couriers Options',
    desc: 'Pick from trusted courier partners for faster and reliable shipping.',
  },
  {
    img: 'https://sr-website-01.shiprocket.in/sr-website/Quick-no-serge-price-Y2DNHd.webp',
    alt: 'No Surge Pricing',
    title: 'No Surge Pricing',
    desc: 'Enjoy consistent delivery rates, even during peak demand.',
  },
];

const QUICK_STEPS: QuickStep[] = [
  {
    title: 'Enter Pickup & Drop Details',
    desc: 'Add your pickup and drop address in seconds. Need more stops? Simply add them to your route.',
    img: 'https://sr-website-01.shiprocket.in/sr-website/Quick-pickup-drop-detail-CiMFrf.webp',
  },
  {
    title: 'Select Your Payment Mode',
    desc: 'Pay your way with multiple payment options, from digital wallets to cash.',
    img: 'https://sr-website-01.shiprocket.in/sr-website/Quick-payment-mode-3YM3cZ.webp',
  },
  {
    title: 'Choose Your Vehicle',
    desc: 'Pick the right ride for your load — 2-wheelers, 3-wheelers, or 4-wheelers available in select cities.',
    img: 'https://sr-website-01.shiprocket.in/sr-website/Quick-vhoose-your-vehicle-Nuu2N9.webp',
  },
  {
    title: 'Pick a Delivery Partner',
    desc: 'Select from trusted courier partners to get the best fit for your delivery needs.',
    img: 'https://sr-website-01.shiprocket.in/sr-website/change-img-nnsvAE.webp',
  },
  {
    title: 'Book & Relax',
    desc: 'Hit “Book Now” and we’ll assign a rider instantly — your delivery is already on the move!',
    img: 'https://sr-website-01.shiprocket.in/sr-website/Quick-book-andrelax-uoTmjf.webp',
  },
];

const FLEET_ITEMS: FleetItem[] = [
  {
    icon: 'https://sr-website-01.shiprocket.in/sr-website/2-wheelar-qinQbt.svg',
    alt: '2-Wheelers',
    title: '2-Wheelers',
    desc: 'Fast for small parcels, food & pharmacy deliveries.',
  },
  {
    icon: 'https://sr-website-01.shiprocket.in/sr-website/3-wheelar-ZQjntL.svg',
    alt: '3-Wheelers',
    title: '3-Wheelers',
    desc: 'Perfect for grocery loads & medium consignments.',
  },
  {
    icon: 'https://sr-website-01.shiprocket.in/sr-website/four-wheelar-rJUepL.svg',
    alt: '4-Wheelers',
    title: '4-Wheelers',
    desc: 'Mini trucks for large shipments & heavy packages.',
  },
];

const CITIES: CityItem[] = [
  {
    name: 'Delhi',
    href: 'https://www.shiprocket.in/quick/bike-parcel-delivery-delhi/',
    img: 'https://sr-website-01.shiprocket.in/sr-website/Delhi-nfi7hL.webp',
  },
  {
    name: 'Mumbai',
    href: 'https://www.shiprocket.in/quick/bike-parcel-delivery-mumbai/',
    img: 'https://sr-website-01.shiprocket.in/sr-website/Mumbai-KxbMqH.webp',
  },
  {
    name: 'Bangalore',
    href: 'https://www.shiprocket.in/quick/bike-parcel-delivery-bangalore/',
    img: 'https://sr-website-01.shiprocket.in/sr-website/bangalore-B7sY3q.webp',
  },
  {
    name: 'Pune',
    href: 'https://www.shiprocket.in/quick/bike-parcel-delivery-pune/',
    img: 'https://sr-website-01.shiprocket.in/sr-website/pune-lpKUzq.webp',
  },
  {
    name: 'Hyderabad',
    href: 'https://www.shiprocket.in/quick/bike-parcel-delivery-hyderabad/',
    img: 'https://sr-website-01.shiprocket.in/sr-website/hyderabad-cssUik.webp',
  },
  {
    name: 'Chennai',
    href: 'https://www.shiprocket.in/quick/bike-parcel-delivery-chennai/',
    img: 'https://sr-website-01.shiprocket.in/sr-website/chennai-Knkwh2.webp',
  },
  {
    name: 'Ahmedabad',
    href: 'https://www.shiprocket.in/quick/bike-parcel-delivery-ahmedabad/',
    img: 'https://sr-website-01.shiprocket.in/sr-website/Ahmedabad-iTAD1G.webp',
  },
];

const BLOG_POSTS: BlogPost[] = [
  {
    title: 'Automated Loyalty Programme: Proven Strategies to Retain Customers and Grow Sales',
    href: 'https://www.shiprocket.in/blog/automated-loyalty-programme/',
    img: 'https://sr-website.shiprocket.in/wp-content/uploads/2026/12/Loyalty-programme-768x402.webp',
    category: 'Shiprocket Quick',
    categoryHref: 'https://www.shiprocket.in/blog/category/shiprocket-quick/',
    readTime: '9 min read',
    author: 'Sanjay Kumar Negi',
    authorHref: 'https://www.shiprocket.in/blog/author/sanjay-negi/',
    avatar: 'https://sr-website.shiprocket.in/wp-content/uploads/2022/12/Sanjay-Negi.jpeg',
    role: 'Assoc Dir @',
    date: 'December 9, 2026',
  },
  {
    title: 'How to Choose a Business Location That Attracts the Right Customers',
    href: 'https://www.shiprocket.in/blog/choose-business-location/',
    img: 'https://sr-website.shiprocket.in/wp-content/uploads/2026/11/Choosing-the-Perfect-Business-Location-768x402.webp',
    category: 'Shiprocket Quick',
    categoryHref: 'https://www.shiprocket.in/blog/category/shiprocket-quick/',
    readTime: '7 min read',
    author: 'Sahil Bajaj',
    authorHref: 'https://www.shiprocket.in/blog/author/sahil-bajaj/',
    avatar: 'https://sr-website.shiprocket.in/wp-content/uploads/2023/09/saahil-150x150.png',
    role: 'Senior Specialist @',
    date: 'November 29, 2026',
  },
  {
    title: 'Franchise Business in India: A Complete Guide for Entrepreneurs',
    href: 'https://www.shiprocket.in/blog/franchise-business-in-india/',
    img: 'https://sr-website.shiprocket.in/wp-content/uploads/2026/11/Franchising-768x402.webp',
    category: 'Shiprocket Quick',
    categoryHref: 'https://www.shiprocket.in/blog/category/shiprocket-quick/',
    readTime: '9 min read',
    author: 'Sanjay Kumar Negi',
    authorHref: 'https://www.shiprocket.in/blog/author/sanjay-negi/',
    avatar: 'https://sr-website.shiprocket.in/wp-content/uploads/2022/12/Sanjay-Negi.jpeg',
    role: 'Assoc Dir @',
    date: 'November 23, 2026',
  },
];

const FAQ_ENTRIES: FaqEntry[] = [
  {
    question: 'What courier partners can I choose from for my local deliveries?',
    answer: 'You can select from a range of reliable courier partners including Ola, Flash, LoadShare Networks, & Borzo.',
  },
  {
    question: 'How do I ensure that my local order is picked up?',
    answer:
      'It’s very simple. You can easily track your order pickup by using our live real-time shipment tracking feature. This tool allows you to monitor your order’s status from order placement to delivery, ensuring you stay informed throughout the process.',
  },
  {
    question: 'Is there a minimum delivery distance for using Shiprocket Quick?',
    answer:
      'No, there’s no minimum delivery distance for using Shiprocket Quick. Whether you’re sending packages across town or just a few blocks away, our local delivery service is designed to handle it all efficiently.',
  },
  {
    question: 'Does Shiprocket Quick support cash on delivery (COD) orders?',
    answer:
      'Yes, Shiprocket Quick offers a “Pay on Delivery” option, allowing you to pay for your orders at the time of delivery.',
  },
  {
    question: 'Can I send deliveries to multiple locations from one pickup point?',
    answer:
      'No, currently Shiprocket Quick does not support sending deliveries to multiple locations from one pickup point.',
  },
  {
    question: 'What kind of support is available if I have concerns about my shipment?',
    answer:
      'We offer chat and on-call support to address any concerns you may have. Our team is available to assist you promptly and ensure your needs are met.',
  },
  {
    question: 'Does Shiprocket offer insurance for shipments?',
    answer:
      'Yes, Shiprocket provides insurance for shipments. If your item is lost or damaged and costs more than ₹2,500, we will refund the money. For items costing less than ₹2,500, a refund will be initiated based on the invoice value.',
  },
];

const FOOTER_PRODUCTS = [
  { label: 'Shiprocket Shipping', href: '/shipping/' },
  { label: 'ShiprocketX', href: '/products/shiprocketx' },
  { label: 'Shiprocket Cargo', href: '/products/cargo' },
  { label: 'fastrr By Shiprocket', href: '/products/fastrr' },
  { label: 'Shiprocket Quick', href: '/products/quick' },
  { label: 'Shiprocket Fulfillment', href: '/products/fulfillment' },
  { label: 'Shiprocket Capital', href: '/products/capital' },
  { label: 'Shiprocket Packaging', href: '/products/packaging' },
  { label: 'Shiprocket Omuni', href: 'https://omuni.com/' },
  { label: 'Shiprocket Promise', href: '/products/promise' },
  { label: 'Shiprocket Amplify', href: 'https://www.shiprocket.in/amplify/' },
  { label: 'Delivery Boost', href: '/products/delivery-boost' },
  { label: 'Shiprocket Sense', href: '/products/sense' },
  { label: 'Shiprocket Trends', href: '/products/trends' },
];

const FOOTER_FEATURES = [
  { label: 'Cash on Delivery', href: '/platform/cash-on-delivery' },
  { label: 'Serviceable Pin Codes', href: '/platform/serviceable-pincodes' },
  { label: 'API Integration', href: '/platform/api-integration' },
  { label: 'Multiple Pickup Locations', href: '/platform/multiple-pickup' },
  { label: 'Print Shipping Labels', href: '/platform/print-shipping-labels' },
  { label: 'Email & SMS Notifications', href: '/platform/email-sms-notification' },
  { label: 'Amazon Self-Ship', href: '/platform/amazon-self-ship' },
  { label: 'All Features', href: '/platform/all-features' },
];

const FOOTER_PARTNERS = [
  { label: 'Carrier', href: '/partners/carrier-integrations' },
  { label: 'Technology', href: '/partners/channel-integrations' },
  { label: 'Become a Partner', href: '/partners/become-a-partner' },
];

const FOOTER_RESOURCES = [
  { label: 'Shipping Rate Calculator', href: '/resources/shipping-rate-calculator' },
  { label: 'Volumetric Weight Calculator', href: '/resources/volumetric-weight-calculator' },
  { label: 'Free eCommerce Tools', href: '/resources/free-ecommerce-tools' },
  { label: 'Knowledge Base', href: 'https://support.shiprocket.in/support/home' },
  { label: 'Coupons', href: '/coupons/' },
  { label: "FAQ's", href: '/resources/faq' },
  { label: 'Developers', href: '/resources/developers' },
  { label: 'Blog', href: '/resources/blog' },
  { label: 'Web Stories', href: 'https://www.shiprocket.in/web-stories/' },
  { label: 'Ebook', href: '/resources/ebooks' },
  { label: 'Encyclopedia', href: '/resources/encyclopedia' },
  { label: 'Videos and Podcast', href: '/resources/videos-and-podcasts' },
  { label: 'Showcase Your Brand', href: '/showcase-your-brand/' },
  { label: 'Tech Sphere', href: 'https://www.shiprocket.in/techsphere/' },
  { label: 'Data Lens', href: 'https://datalens.shiprocket.in' },
];

const FOOTER_COMPANY = [
  { label: 'About Us', href: '/about-us/' },
  { label: 'Contact Us', href: '/contact/' },
  { label: 'Customers', href: 'https://www.shiprocket.in/customers/' },
  { label: 'Careers', href: 'https://careers.shiprocket.in/' },
  { label: 'Investor Relations', href: '/investors' },
];

export default function ShiprocketQuickPage() {
  // Sticky sub-navbar state
  const [isSubNavSticky, setIsSubNavSticky] = useState(false);
  const [subMobileMenuOpen, setSubMobileMenuOpen] = useState(false);

  // Hero OTP form state
  const [step, setStep] = useState<'mobile' | 'otp'>('mobile');
  const [mobile, setMobile] = useState('');
  const [mobileError, setMobileError] = useState('');
  const [otp, setOtp] = useState<string[]>(['', '', '', '', '', '']);
  const [otpError, setOtpError] = useState('');
  const [timer, setTimer] = useState(20);
  const otpInputsRef = useRef<(HTMLInputElement | null)[]>([]);

  // Rate calculator state
  const [activeCalcTab, setActiveCalcTab] = useState<'quick' | 'domestic' | 'international' | 'cargo'>('quick');
  const [pickupLoc, setPickupLoc] = useState('');
  const [deliveryLoc, setDeliveryLoc] = useState('');
  const [vehicleType, setVehicleType] = useState('2');
  const [quickValue, setQuickValue] = useState('');
  const [calcMessage, setCalcMessage] = useState('');

  // How It Works step state
  const [activeStepIdx, setActiveStepIdx] = useState(0);
  const [isMobileScreen, setIsMobileScreen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsSubNavSticky(window.scrollY > 70);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onResize = () => setIsMobileScreen(window.innerWidth <= 767);
    onResize();
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    if (isMobileScreen) return;
    const interval = setInterval(() => {
      setActiveStepIdx((prev) => (prev + 1) % QUICK_STEPS.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [isMobileScreen]);

  useEffect(() => {
    if (step !== 'otp' || timer <= 0) return;
    const countdown = setInterval(() => {
      setTimer((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(countdown);
  }, [step, timer]);

  const scrollToOtpForm = (e: React.MouseEvent) => {
    e.preventDefault();
    const target = document.getElementById('otp-form');
    if (target) {
      const offset = 135;
      const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  const handleSendOtp = () => {
    if (!/^[6-9]\d{9}$/.test(mobile)) {
      setMobileError('Please enter a valid 10-digit mobile number.');
      return;
    }
    setMobileError('');
    setTimer(20);
    setStep('otp');
  };

  const handleOtpInput = (idx: number, val: string) => {
    if (!/^\d*$/.test(val)) return;
    const updated = [...otp];
    updated[idx] = val.slice(-1);
    setOtp(updated);
    if (val && idx < 5) {
      otpInputsRef.current[idx + 1]?.focus();
    }
  };

  const handleOtpKeyDown = (idx: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !otp[idx] && idx > 0) {
      otpInputsRef.current[idx - 1]?.focus();
    }
  };

  const handleVerifyOtp = () => {
    if (otp.join('').length < 6) {
      setOtpError('Please enter the 6-digit OTP.');
      return;
    }
    setOtpError('');
  };

  const handleQuickRateCalc = () => {
    if (!pickupLoc.trim() || !deliveryLoc.trim()) {
      setCalcMessage('Please enter both pick-up and delivery locations to estimate hyperlocal rates.');
      return;
    }
    const baseRates: Record<string, string> = {
      '2': '₹29 onwards (2-Wheeler, up to 20 kg)',
      '3': '₹79 onwards (3-Wheeler, up to 500 kg)',
      '4': '₹199 onwards (4-Wheeler, up to 750 kg)',
    };
    setCalcMessage(
      `Estimated ${activeCalcTab.toUpperCase()} rate from "${pickupLoc}" to "${deliveryLoc}": ${
        baseRates[vehicleType] || '₹29 onwards'
      }${quickValue ? ` for value ₹${quickValue}` : ''}.`
    );
  };

  const handleResetCalc = () => {
    setPickupLoc('');
    setDeliveryLoc('');
    setVehicleType('2');
    setQuickValue('');
    setCalcMessage('');
  };

  return (
    <div className="sr-quick-page-shell">
      {/* 1. PRIMARY TOP HEADER */}
      <CompactHeader />

      {/* 2. STICKY QUICK SUB-NAVBAR */}
      <header className={`sr-quick-sub-header ${isSubNavSticky ? 'is-sticky' : ''}`}>
        <div className="sr-quick-container sr-quick-sub-inner">
          <a href="/products/quick" className="sr-quick-sub-logo" aria-label="Quick logo">
            <img
              src="https://sr-website.shiprocket.in/wp-content/uploads/2025/05/Quick-logo.svg"
              alt="Quick logo"
            />
          </a>

          <button
            type="button"
            className="sr-quick-burger"
            aria-label="Toggle Quick Menu"
            aria-expanded={subMobileMenuOpen}
            onClick={() => setSubMobileMenuOpen((prev) => !prev)}
          >
            <span />
            <span />
            <span />
          </button>

          <nav className={`sr-quick-sub-nav ${subMobileMenuOpen ? 'is-open' : ''}`} aria-label="Quick Sub Navigation">
            <a href="/quick-blog">Blog</a>
            <div className="sr-quick-sub-dropdown">
              <a href="#features">Services ▾</a>
              <div className="sr-quick-sub-menu">
                <a href="/quick-services/document-delivery">Document Delivery</a>
                <a href="/quick-services/laptop-delivery">Laptop Delivery</a>
                <a href="https://www.shiprocket.in/quick/luggage-delivery-services/">Luggage Delivery</a>
                <a href="https://www.shiprocket.in/quick/furniture-delivery-services/">Furniture Delivery</a>
                <a href="https://www.shiprocket.in/quick/food-delivery-services/">Food Delivery</a>
                <a href="https://www.shiprocket.in/quick/grocery-delivery-services/">Grocery Delivery</a>
                <a href="https://www.shiprocket.in/quick/medicine-delivery-services/">Medicine Delivery</a>
                <a href="https://www.shiprocket.in/quick/flower-delivery-services/">Flower Delivery</a>
                <a href="https://www.shiprocket.in/quick/instant-gift-delivery-services/">Gift Delivery</a>
              </div>
            </div>
            <a href="https://www.shiprocket.in/quick/rider/">Become a Rider</a>
          </nav>
        </div>
      </header>

      {/* 3. MAIN CONTENT */}
      <main id="primary" className="sr-quick-main">
        {/* HERO & OTP SIGNUP */}
        <section className="sr-quick-hero">
          <div className="sr-quick-container">
            <div className="sr-quick-hero-grid">
              <div className="sr-quick-hero-copy">
                <h1>
                  Deliver Locally at
                  <br />
                  the Lowest Rates
                  <br />
                  with QUICK
                </h1>
                <p>The fastest and most reliable local delivery app.</p>
              </div>

              <div className="sr-quick-hero-form">
                <div id="otp-form" className="sr-quick-otp-box">
                  {step === 'mobile' && (
                    <div id="mobile-section">
                      <h2>Sign Up for Exclusive Discounts</h2>
                      <div className="sr-quick-field">
                        <div className="sr-quick-phone-input">
                          <span>+91</span>
                          <input
                            type="tel"
                            id="mobile"
                            placeholder="Phone Number"
                            maxLength={10}
                            value={mobile}
                            onChange={(e) => setMobile(e.target.value.replace(/\D/g, ''))}
                          />
                        </div>
                        {mobileError && <div className="sr-quick-error">{mobileError}</div>}
                      </div>

                      <p className="sr-quick-terms">
                        By signing up, you agree to our{' '}
                        <a href="https://www.shiprocket.in/privacy-policy/" target="_blank" rel="noreferrer">
                          Privacy policy
                        </a>{' '}
                        &amp;{' '}
                        <a href="https://www.shiprocket.in/terms-conditions/" target="_blank" rel="noreferrer">
                          T&amp;C
                        </a>
                      </p>

                      <button
                        id="quick-request-otp-btn"
                        type="button"
                        disabled={mobile.length < 10}
                        onClick={handleSendOtp}
                      >
                        Signup
                      </button>
                    </div>
                  )}

                  {step === 'otp' && (
                    <div id="otp-section">
                      <h2>Verify Your Phone Number</h2>
                      <p className="sr-quick-otp-sub">Enter the 6 digit OTP sent to mobile number</p>
                      <div className="sr-quick-mobile-badge">
                        <span>+91 {mobile}</span>
                        <button type="button" onClick={() => setStep('mobile')} title="Edit Mobile Number">
                          ✏️
                        </button>
                      </div>

                      <div className="sr-quick-otp-row">
                        {otp.map((digit, idx) => (
                          <input
                            key={idx}
                            ref={(el) => {
                              otpInputsRef.current[idx] = el;
                            }}
                            type="text"
                            inputMode="numeric"
                            maxLength={1}
                            className="sr-quick-otp-cell"
                            value={digit}
                            onChange={(e) => handleOtpInput(idx, e.target.value)}
                            onKeyDown={(e) => handleOtpKeyDown(idx, e)}
                          />
                        ))}
                      </div>

                      <p className="sr-quick-resend">
                        {timer > 0 ? (
                          <>
                            Didn’t receive OTP? Resend in{' '}
                            <span>0 : {timer < 10 ? `0${timer}` : timer}</span>
                          </>
                        ) : (
                          <button type="button" onClick={() => setTimer(20)}>
                            Resend OTP
                          </button>
                        )}
                      </p>

                      <button
                        id="quick-verify-otp-btn"
                        type="button"
                        disabled={otp.join('').length < 6}
                        onClick={handleVerifyOtp}
                      >
                        Verify Number
                      </button>

                      {otpError && <div className="sr-quick-error">{otpError}</div>}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* BRANDS WHO TRUST US */}
        <section className="sr-quick-section sr-quick-brands">
          <div className="sr-quick-container">
            <h2 className="sr-quick-h2">Brands Who Trust Us</h2>
            <div className="sr-quick-marquee">
              <div className="sr-quick-marquee-track">
                {[...BRAND_LOGOS, ...BRAND_LOGOS, ...BRAND_LOGOS].map((logo, idx) => (
                  <div className="sr-quick-marquee-item" key={idx}>
                    <img decoding="async" src={logo.src} alt={logo.alt} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* RATE CALCULATOR */}
        <section className="sr-quick-section sr-quick-calc-sec">
          <div className="sr-quick-container">
            <h2 className="sr-quick-h2">Instantly calculate your shipping rates</h2>

            <div className="sr-quick-calc-card">
              <div className="sr-quick-calc-tabs">
                <button
                  type="button"
                  className={activeCalcTab === 'quick' ? 'is-active' : ''}
                  onClick={() => setActiveCalcTab('quick')}
                >
                  <img
                    src="https://www.shiprocket.in/wp-content/plugins/sr-shipping-calc/images/quick.svg"
                    alt=""
                    aria-hidden="true"
                  />
                  Quick
                </button>
                <button
                  type="button"
                  className={activeCalcTab === 'domestic' ? 'is-active' : ''}
                  onClick={() => setActiveCalcTab('domestic')}
                >
                  <img
                    src="https://www.shiprocket.in/wp-content/plugins/sr-shipping-calc/images/domestic.svg"
                    alt=""
                    aria-hidden="true"
                  />
                  Domestic
                </button>
                <button
                  type="button"
                  className={activeCalcTab === 'international' ? 'is-active' : ''}
                  onClick={() => setActiveCalcTab('international')}
                >
                  <img
                    src="https://www.shiprocket.in/wp-content/plugins/sr-shipping-calc/images/international.svg"
                    alt=""
                    aria-hidden="true"
                  />
                  International
                </button>
                <button
                  type="button"
                  className={activeCalcTab === 'cargo' ? 'is-active' : ''}
                  onClick={() => setActiveCalcTab('cargo')}
                >
                  <img
                    src="https://www.shiprocket.in/wp-content/plugins/sr-shipping-calc/images/cargo.svg"
                    alt=""
                    aria-hidden="true"
                  />
                  Cargo
                </button>
              </div>

              <div className="sr-quick-calc-split">
                <div className="sr-quick-calc-form">
                  <p className="sr-quick-calc-sub">Compare hyperlocal delivery rates by vehicle type.</p>
                  <div className="sr-quick-calc-grid">
                    <div className="sr-quick-input-group">
                      <label htmlFor="quickPickup">
                        Pick-up Location <span>*</span>
                      </label>
                      <input
                        id="quickPickup"
                        type="text"
                        placeholder="Enter pick-up location"
                        value={pickupLoc}
                        onChange={(e) => setPickupLoc(e.target.value)}
                      />
                    </div>

                    <div className="sr-quick-input-group">
                      <label htmlFor="quickDelivery">
                        Delivery Location <span>*</span>
                      </label>
                      <input
                        id="quickDelivery"
                        type="text"
                        placeholder="Enter delivery location"
                        value={deliveryLoc}
                        onChange={(e) => setDeliveryLoc(e.target.value)}
                      />
                    </div>

                    <div className="sr-quick-input-group">
                      <label htmlFor="quickVehicle">Vehicle Type &amp; Weight</label>
                      <select
                        id="quickVehicle"
                        value={vehicleType}
                        onChange={(e) => setVehicleType(e.target.value)}
                      >
                        <option value="2">2-Wheeler (Upto 20Kg)</option>
                        <option value="3">3-Wheeler (Upto 500Kg)</option>
                        <option value="4">4-Wheeler (Upto 750Kg)</option>
                      </select>
                    </div>

                    <div className="sr-quick-input-group">
                      <label htmlFor="quickAmount">Shipment Value (in INR)</label>
                      <div className="sr-quick-suffix-wrap">
                        <input
                          id="quickAmount"
                          type="number"
                          placeholder="Enter amount"
                          min="1"
                          value={quickValue}
                          onChange={(e) => setQuickValue(e.target.value)}
                        />
                        <span>₹</span>
                      </div>
                    </div>
                  </div>

                  <div className="sr-quick-calc-actions">
                    <button type="button" className="sr-quick-btn-primary" onClick={handleQuickRateCalc}>
                      Calculate rates
                    </button>
                    <button type="button" className="sr-quick-btn-ghost" onClick={handleResetCalc}>
                      Reset
                    </button>
                  </div>
                </div>

                <div className="sr-quick-calc-result">
                  {calcMessage ? (
                    <div className="sr-quick-calc-quote">
                      <strong>Rate Estimate</strong>
                      <p>{calcMessage}</p>
                      <a href="/products/quick" onClick={scrollToOtpForm}>
                        Signup Now →
                      </a>
                    </div>
                  ) : (
                    <div className="sr-quick-calc-placeholder">
                      <strong>Live rates appear here</strong>
                      <span>Calculate once — after that, prices update automatically as you edit.</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* THREE POWERFUL WAYS TO SHIP */}
        <section className="sr-quick-section sr-quick-platforms">
          <div className="sr-quick-container">
            <h2 className="sr-quick-h2">
              Three Powerful Ways to Ship <br />
              with Shiprocket Quick
            </h2>
            <p className="sr-quick-lead">
              Based on your business needs and convenience, choose your preferred login platform.
            </p>

            <div className="sr-quick-three-grid">
              {PLATFORM_CARDS.map((card) => (
                <div className="sr-quick-platform-card" key={card.title}>
                  <picture>
                    <source media="(min-width: 768px)" srcSet={card.desktopImg} />
                    <img decoding="async" src={card.mobileImg} alt={card.title} />
                  </picture>
                  <div className="sr-quick-platform-body">
                    <h3>{card.title}</h3>
                    <p>{card.desc}</p>
                    <a
                      href={card.ctaHref}
                      onClick={card.isScrollTop ? scrollToOtpForm : undefined}
                      className="sr-quick-text-cta"
                    >
                      {card.ctaLabel}
                      <img
                        decoding="async"
                        src="https://sr-website.shiprocket.in/wp-content/uploads/2024/11/purpelArrow.svg"
                        alt=""
                      />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* EVERYTHING YOUR BUSINESS NEEDS */}
        <section className="sr-quick-section sr-quick-features" id="features">
          <div className="sr-quick-container">
            <h2 className="sr-quick-h2">
              Everything Your Business Needs to <br />
              Deliver Faster &amp; Smarter
            </h2>

            <div className="sr-quick-six-grid">
              {FEATURE_CARDS.map((feat) => (
                <div className="sr-quick-feat-card" key={feat.title}>
                  <div className="sr-quick-feat-img">
                    <img decoding="async" src={feat.img} alt={feat.alt} />
                  </div>
                  <div className="sr-quick-feat-body">
                    <h3>{feat.title}</h3>
                    <p>{feat.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="sr-quick-center-btn">
              <a href="/pages/login" onClick={scrollToOtpForm} className="sr-quick-btn-primary">
                Start Shipping Now
              </a>
            </div>
          </div>
        </section>

        {/* HOW DOES SHIPROCKET'S HYPERLOCAL DELIVERY WORK */}
        <section className="sr-quick-section sr-quick-steps-sec" id="how-quick-works">
          <div className="sr-quick-container">
            <h2 className="sr-quick-h2">How Does Shiprocket’s Hyperlocal Delivery Work?</h2>
            <p className="sr-quick-lead">
              After signup, booking a delivery is quick and simple, just follow a few easy steps to get your order moving in minutes.
            </p>

            <div className="sr-quick-steps-grid">
              <div className="sr-quick-steps-media">
                {QUICK_STEPS.map((st, idx) => (
                  <img
                    key={st.title}
                    decoding="async"
                    src={st.img}
                    alt={st.title}
                    className={activeStepIdx === idx ? 'is-active' : ''}
                  />
                ))}
              </div>

              <div className="sr-quick-steps-list">
                {QUICK_STEPS.map((st, idx) => {
                  const active = activeStepIdx === idx;
                  return (
                    <div
                      key={st.title}
                      className={`sr-quick-step-row ${active ? 'is-active' : ''}`}
                      onClick={() => setActiveStepIdx(idx)}
                    >
                      <h3>{st.title}</h3>
                      <p>{st.desc}</p>
                      <div className="sr-quick-progress">
                        <span
                          style={{
                            width: active ? '100%' : '0%',
                            transition: active && !isMobileScreen ? 'width 2.8s linear' : 'none',
                          }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="sr-quick-center-btn">
              <a href="/pages/login" onClick={scrollToOtpForm} className="sr-quick-btn-primary">
                Start Shipping Now
              </a>
            </div>
          </div>
        </section>

        {/* OUR FLEET */}
        <section className="sr-quick-section sr-quick-fleet">
          <div className="sr-quick-container">
            <h2 className="sr-quick-h2">Our Fleet, Ready for Every Delivery Need</h2>
            <p className="sr-quick-lead">
              From small parcels to bulk goods, Shiprocket Quick deploys the right vehicle to meet every business requirement.
            </p>

            <div className="sr-quick-fleet-grid">
              {FLEET_ITEMS.map((item) => (
                <div className="sr-quick-fleet-card" key={item.title}>
                  <img decoding="async" src={item.icon} alt={item.alt} />
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="sr-quick-center-btn">
              <a href="#otp-form" onClick={scrollToOtpForm} className="sr-quick-btn-primary">
                Book Now
              </a>
            </div>
          </div>
        </section>

        {/* CITIES WHERE WE SERVE */}
        <section className="sr-quick-section sr-quick-cities" id="cities">
          <div className="sr-quick-container">
            <h2 className="sr-quick-h2">Cities Where We Serve</h2>
            <div className="sr-quick-cities-grid">
              {CITIES.map((city) => (
                <a href={city.href} className="sr-quick-city-card" key={city.name}>
                  <div className="sr-quick-city-img">
                    <img decoding="async" src={city.img} alt={city.name} />
                  </div>
                  <p>{city.name}</p>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* QUICK BLOGS */}
        <section className="sr-quick-section sr-quick-blogs" id="quick-blogs">
          <div className="sr-quick-container">
            <h2 className="sr-quick-h2">Quick Blogs: Insights to Power Your Local Deliveries</h2>

            <div className="sr-quick-blogs-grid">
              {BLOG_POSTS.map((post) => (
                <article className="sr-quick-blog-card" key={post.title}>
                  <a href={post.href} className="sr-quick-blog-thumb">
                    <img decoding="async" src={post.img} alt={post.title} />
                  </a>
                  <div className="sr-quick-blog-content">
                    <div className="sr-quick-blog-meta-top">
                      <a href={post.categoryHref} className="sr-quick-blog-cat">
                        {post.category}
                      </a>
                      <span className="sr-quick-read-time">{post.readTime}</span>
                    </div>
                    <a href={post.href}>
                      <h3>{post.title}</h3>
                    </a>
                    <a href={post.href} className="sr-quick-explore-link">
                      Explore Article →
                    </a>
                    <div className="sr-quick-author-footer">
                      <div className="sr-quick-author-info">
                        <img decoding="async" src={post.avatar} alt={post.author} />
                        <div>
                          <p className="sr-quick-author-name">{post.author}</p>
                          <p className="sr-quick-author-role">
                            {post.role} <a href="/">Shiprocket</a>
                          </p>
                        </div>
                      </div>
                      <span className="sr-quick-post-date">{post.date}</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div className="sr-quick-center-btn">
              <a
                href="/quick-blog"
                className="sr-quick-btn-primary"
              >
                Read more blogs →
              </a>
            </div>
          </div>
        </section>

        {/* BOTTOM CTA */}
        <section className="sr-quick-bottom-cta">
          <div className="sr-quick-container sr-quick-cta-flex">
            <div className="sr-quick-cta-text">
              <h2>
                Get Started with QUICK
                <br />
                in under 30 Seconds
              </h2>
              <p>And just like that, it’s done!</p>
            </div>
            <div className="sr-quick-cta-visual">
              <picture>
                <source
                  media="(min-width: 768px)"
                  srcSet="https://sr-website-01.shiprocket.in/sr-website/cta-right-img-i7l9MG.webp"
                />
                <img
                  decoding="async"
                  src="https://sr-website-01.shiprocket.in/sr-website/mobile-cta-right-JjBxD5.webp"
                  alt="Get Started with Quick"
                />
              </picture>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="sr-quick-section sr-quick-faq">
          <div className="sr-quick-container">
            <h2 className="sr-quick-h2">Frequently Asked Questions</h2>
            <div className="sr-quick-faq-list">
              {FAQ_ENTRIES.map((faq) => (
                <div className="sr-quick-faq-item" key={faq.question}>
                  <h3>{faq.question}</h3>
                  <p>{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* 4. FULL-WIDTH FOOTER */}
      <footer className="sr-quick-footer" role="contentinfo">
        <div className="sr-quick-container">
          <div className="sr-quick-footer-grid">
            <div className="sr-quick-footer-brand">
              <a href="/" className="sr-quick-footer-logo">
                <img
                  decoding="async"
                  src="https://sr-website.shiprocket.in/wp-content/uploads/2024/11/Shiprocket-Logo-White.svg"
                  alt="Shiprocket"
                />
              </a>

              <div className="sr-quick-footer-socials">
                <a href="https://www.facebook.com/shiprocket" target="_blank" rel="noreferrer" aria-label="Facebook">
                  <img decoding="async" src="https://sr-website.shiprocket.in/wp-content/uploads/2023/07/icon1.svg" alt="Facebook" />
                </a>
                <a href="https://twitter.com/shiprocketindia" target="_blank" rel="noreferrer" aria-label="Twitter">
                  <img decoding="async" src="https://sr-website.shiprocket.in/wp-content/uploads/2023/09/twitter-x-logo-black-round-20851.svg" alt="Twitter" />
                </a>
                <a href="https://www.instagram.com/shiprocket.in" target="_blank" rel="noreferrer" aria-label="Instagram">
                  <img decoding="async" src="https://sr-website.shiprocket.in/wp-content/uploads/2023/07/icon3.svg" alt="Instagram" />
                </a>
                <a href="https://www.youtube.com/c/Shiprocketdotin" target="_blank" rel="noreferrer" aria-label="YouTube">
                  <img decoding="async" src="https://sr-website.shiprocket.in/wp-content/uploads/2023/07/icon4.svg" alt="YouTube" />
                </a>
                <a href="https://in.linkedin.com/company/shiprocket" target="_blank" rel="noreferrer" aria-label="LinkedIn">
                  <img decoding="async" src="https://sr-website.shiprocket.in/wp-content/uploads/2023/07/icon5.svg" alt="LinkedIn" />
                </a>
              </div>

              <div className="sr-quick-footer-contact">
                <h3>reach us at</h3>
                <p>
                  <a href="mailto:support@shiprocket.com">support@shiprocket.com</a>
                </p>
                <p>
                  <a href="mailto:sales@shiprocket.com">sales@shiprocket.com</a>
                </p>
                <p>
                  <span>Registered Office Address:</span> Plot No. B, Khasra No. 360, M.G. Road, Sultanpur, Gadaipur,
                  Mehrauli, South Delhi 110030
                </p>
                <p>
                  <span>Corporate Office Address:</span> Shiprocket 416, Udyog Vihar III, Sector 20, Gurugram, Haryana
                  122008
                </p>
              </div>

              <div className="sr-quick-footer-apps">
                <h3>Download App</h3>
                <div>
                  <a
                    href="https://play.google.com/store/apps/details?id=com.shiprocket.shiprocket"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <img decoding="async" src="https://shiprocket.in/wp-content/uploads/2024/11/android.png" alt="Android App" />
                  </a>
                  <a
                    href="https://apps.apple.com/in/app/shiprocket/id1444055257?ls=1&mt=8"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <img decoding="async" src="https://shiprocket.in/wp-content/uploads/2024/11/IOS.png" alt="iOS App" />
                  </a>
                </div>
              </div>
            </div>

            <div className="sr-quick-footer-col">
              <h3>Products</h3>
              <ul>
                {FOOTER_PRODUCTS.map((item) => (
                  <li key={item.label}>
                    <a href={item.href}>{item.label}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="sr-quick-footer-col">
              <h3>Features</h3>
              <ul>
                {FOOTER_FEATURES.map((item) => (
                  <li key={item.label}>
                    <a href={item.href}>{item.label}</a>
                  </li>
                ))}
              </ul>
              <h3 className="sr-quick-footer-gap-head">Partner</h3>
              <ul>
                {FOOTER_PARTNERS.map((item) => (
                  <li key={item.label}>
                    <a href={item.href}>{item.label}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="sr-quick-footer-col">
              <h3>Resources</h3>
              <ul>
                {FOOTER_RESOURCES.map((item) => (
                  <li key={item.label}>
                    <a href={item.href}>{item.label}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="sr-quick-footer-col">
              <h3>Company</h3>
              <ul>
                {FOOTER_COMPANY.map((item) => (
                  <li key={item.label}>
                    <a href={item.href}>{item.label}</a>
                  </li>
                ))}
              </ul>
              <h3 className="sr-quick-footer-gap-head">Support</h3>
              <ul>
                <li>
                  <a href="https://support.shiprocket.in/support/home">Help Center</a>
                </li>
              </ul>
            </div>
          </div>

          <div className="sr-quick-footer-bottom">
            <p>© 2026 Shiprocket. All rights reserved.</p>
            <div className="sr-quick-footer-links">
              <a href="https://www.shiprocket.in/terms-conditions/">Terms &amp; Conditions</a>
              <a href="https://www.shiprocket.in/privacy-policy/">Privacy Policy</a>
              <a href="https://www.shiprocket.in/policy-compliance/">Compliance</a>
              <a href="https://www.shiprocket.in/refund-cancellation-policy/">Refund &amp; Cancellation Policy</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}