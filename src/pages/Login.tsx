import React, { useState } from 'react';
import '../styles/login.css';

interface BrandLogo {
  src: string;
  alt: string;
}

interface PillarCard {
  name: string;
  icon: string;
  image: string;
  desc: string;
  infoUrl: string;
  signupUrl: string;
}

interface PillarItem {
  num: string;
  title: string;
  gradient: string;
  icon: string;
  cards: PillarCard[];
  calculator?: {
    label: string;
    url: string;
  };
}

interface SegmentProductLink {
  name: string;
  url: string;
}

interface SegmentStat {
  label: string;
  value: string;
}

interface BusinessSegment {
  title: string;
  desc: string;
  gradient: string;
  image: string;
  products: SegmentProductLink[];
  stats: SegmentStat[];
}

interface TrackingOption {
  value: 'Mobilenumber' | 'orderid' | 'awb';
  label: string;
}

const BRAND_LOGOS: BrandLogo[] = [
  { src: 'https://sr-cdn-1.shiprocket.in/img/akash.webp', alt: 'Akash' },
  { src: 'https://sr-cdn-1.shiprocket.in/img/samsung.webp', alt: 'Samsung' },
  { src: 'https://sr-cdn-1.shiprocket.in/img/body-care-re.webp', alt: 'Body Care' },
  { src: 'https://sr-cdn-1.shiprocket.in/img/image002.webp', alt: 'Partner Brand' },
  { src: 'https://sr-cdn-1.shiprocket.in/img/mamaearth.webp', alt: 'Mamaearth' },
  { src: 'https://sr-cdn-1.shiprocket.in/img/img-slider-2.webp', alt: 'Brand Partner' },
  { src: 'https://sr-cdn-1.shiprocket.in/img/img-slider-1.webp', alt: 'Brand Partner' },
  { src: 'https://sr-cdn-1.shiprocket.in/img/bellavita-logo.webp', alt: 'Bella Vita' },
  { src: 'https://sr-cdn-1.shiprocket.in/img/decathlone-logo.webp', alt: 'Decathlon' },
  { src: 'https://sr-cdn-1.shiprocket.in/img/giva-logo.webp', alt: 'Giva' },
  { src: 'https://sr-cdn-1.shiprocket.in/img/levis-logo.webp', alt: 'Levis' },
  { src: 'https://sr-cdn-1.shiprocket.in/img/patanjali-logo.webp', alt: 'Patanjali' },
  { src: 'https://sr-cdn-1.shiprocket.in/img/studdmuffyn-logo-white-1.png', alt: 'Studd Muffyn' },
  { src: 'https://sr-cdn-1.shiprocket.in/img/relaxo1.webp', alt: 'Relaxo' },
  { src: 'https://sr-cdn-1.shiprocket.in/img/zomato-logo.webp', alt: 'Zomato' },
  { src: 'https://sr-cdn-1.shiprocket.in/img/m-caffeine.webp', alt: 'mCaffeine' },
];

const PILLARS: PillarItem[] = [
  {
    num: '1',
    title: 'Unified domestic shipping services',
    gradient: 'bluePurpelGradient',
    icon: 'https://sr-cdn-1.shiprocket.in/img/home/shipingIcon.svg',
    cards: [
      {
        name: 'Shipping',
        icon: 'https://sr-cdn-1.shiprocket.in/img/home/h1.svg',
        image: 'https://sr-cdn-1.shiprocket.in/img/home/Ship-Now-1-1.png',
        desc: 'Automated nationwide shipping at ₹20/500gms*',
        infoUrl: 'https://www.shiprocket.in/shipping',
        signupUrl: 'https://app.shiprocket.in/register',
      },
      {
        name: 'Quick',
        icon: 'https://sr-cdn-1.shiprocket.in/img/home/SR-Quick-Icon.svg',
        image: 'https://sr-cdn-1.shiprocket.in/img/home/feat-img-12.png',
        desc: 'Fastest local deliveries to multiple destinations',
        infoUrl: 'https://www.shiprocket.in/quick',
        signupUrl: 'https://app.shiprocket.in/seller/quick/create-order',
      },
      {
        name: 'Cargo',
        icon: 'https://sr-cdn-1.shiprocket.in/img/home/h4.svg',
        image: 'https://sr-cdn-1.shiprocket.in/img/home/feat-img-11.png',
        desc: 'B2B & bulk shipping across India, starts at ₹6/Kg*',
        infoUrl: 'https://cargo.shiprocket.in/',
        signupUrl: 'https://app.shiprocket.in/register?source=rb',
      },
      {
        name: 'Fulfillment',
        icon: 'https://sr-cdn-1.shiprocket.in/img/home/h11.svg',
        image: 'https://sr-cdn-1.shiprocket.in/img/home/feat-img-10.png',
        desc: 'Warehousing facilities including packaging and shipping',
        infoUrl: 'https://fulfillment.shiprocket.in/',
        signupUrl: 'https://fulfillment.shiprocket.in/request-quote/',
      },
    ],
    calculator: {
      label: 'Domestic shipping rates',
      url: 'https://www.shiprocket.in/shipping-rate-calculator/',
    },
  },
  {
    num: '2',
    title: 'Full-stack global enablement',
    gradient: 'greenBLueGradient',
    icon: 'https://sr-cdn-1.shiprocket.in/img/home/s2.svg',
    cards: [
      {
        name: 'ShipX',
        icon: 'https://sr-cdn-1.shiprocket.in/img/home/menu-icon-product-9.svg',
        image: 'https://sr-cdn-1.shiprocket.in/img/home/feat-img-9.png',
        desc: 'Cross-border shipping worldwide',
        infoUrl: 'https://www.shiprocket.in/x/',
        signupUrl: 'https://app.shiprocket.in/register?source=srx',
      },
      {
        name: 'CargoX',
        icon: 'https://sr-cdn-1.shiprocket.in/img/home/menu-icon-product-9.svg',
        image: 'https://sr-cdn-1.shiprocket.in/img/home/feat-img-2.png',
        desc: 'Reliable B2B & bulk shipping across borders',
        infoUrl: 'https://www.shiprocket.in/x/cargox',
        signupUrl: 'https://www.shiprocket.in/x/cargox',
      },
      {
        name: 'LaunchX',
        icon: 'https://sr-cdn-1.shiprocket.in/img/home/menu-icon-product-9.svg',
        image: 'https://sr-cdn-1.shiprocket.in/img/home/feat-img-1.png',
        desc: 'Cross-border trade enablement support',
        infoUrl: 'https://www.shiprocket.in/x/launchx',
        signupUrl: 'https://www.shiprocket.in/x/launchx',
      },
    ],
    calculator: {
      label: 'Global shipping rates',
      url: 'https://www.shiprocket.in/x/shipping-rate-calculator/',
    },
  },
  {
    num: '3',
    title: 'AI-powered tools for marketing growth',
    gradient: 'orangeGreenGradient',
    icon: 'https://sr-cdn-1.shiprocket.in/img/home/s3.svg',
    cards: [
      {
        name: 'Checkout',
        icon: 'https://sr-cdn-1.shiprocket.in/img/home/h12.svg',
        image: 'https://sr-cdn-1.shiprocket.in/img/home/feat-img-8.png',
        desc: 'Effortless one-click checkout solution',
        infoUrl: 'https://checkout.shiprocket.in/',
        signupUrl: 'https://checkout.shiprocket.in/lead-form/',
      },
      {
        name: 'Engage360',
        icon: 'https://sr-cdn-1.shiprocket.in/img/home/h10.svg',
        image: 'https://sr-cdn-1.shiprocket.in/img/home/feat-img-7.png',
        desc: 'WhatsApp-centric marketing solution',
        infoUrl: 'https://www.shiprocket.in/engage360',
        signupUrl: 'https://app-engage.shiprocket.in/auth/register',
      },
      {
        name: 'Promise',
        icon: 'https://sr-cdn-1.shiprocket.in/img/home/promise-02-svg.svg',
        image: 'https://sr-cdn-1.shiprocket.in/img/home/Promise-1.png',
        desc: 'EDD & trust badges for e-commerce',
        infoUrl: 'https://www.shiprocket.in/promise',
        signupUrl: 'https://apps.shopify.com/shiprocket-promise-app',
      },
      {
        name: 'Trends',
        icon: 'https://sr-cdn-1.shiprocket.in/img/home/SR-Trends-Icon.svg',
        image: 'https://sr-cdn-1.shiprocket.in/img/home/feat-img-6.png',
        desc: 'Market insights and buyer purchase profiling',
        infoUrl: 'https://trends.shiprocket.in/',
        signupUrl: 'https://trends.shiprocket.in/',
      },
    ],
  },
  {
    num: '4',
    title: 'Capital and financial tools',
    gradient: 'purpelYellowGradient',
    icon: 'https://sr-cdn-1.shiprocket.in/img/home/s4.svg',
    cards: [
      {
        name: 'Capital',
        icon: 'https://sr-cdn-1.shiprocket.in/img/home/h3.svg',
        image: 'https://sr-cdn-1.shiprocket.in/img/home/feat-img-5.png',
        desc: 'Financial services for business growth',
        infoUrl: 'https://www.shiprocket.in/capital',
        signupUrl: 'https://www.shiprocket.in/capital',
      },
      {
        name: 'Credit score',
        icon: 'https://sr-cdn-1.shiprocket.in/img/home/CREDIT-SCORE.svg',
        image: 'https://sr-cdn-1.shiprocket.in/img/home/image-18.png',
        desc: 'Check your credit score for free',
        infoUrl: 'https://www.shiprocket.in/#',
        signupUrl: 'https://www.shiprocket.in/#',
      },
    ],
  },
];

const BUSINESS_SEGMENTS: BusinessSegment[] = [
  {
    title: 'SMB Online retailers',
    desc: 'D2C brands, traders & drop shippers selling through their own website',
    gradient: 'orangeGradientBg',
    image: 'https://sr-cdn-1.shiprocket.in/img/home/mob-card-2.png',
    products: [
      { name: 'Shipping', url: 'https://www.shiprocket.in/shipping/' },
      { name: 'ShipX', url: 'https://www.shiprocket.in/x/' },
      { name: 'Checkout', url: 'https://checkout.shiprocket.in/' },
      { name: 'Engage360', url: 'https://www.shiprocket.in/engage360' },
    ],
    stats: [
      { label: 'Conversion increase of upto', value: '20%' },
      { label: 'Cost reduction by', value: '10-12%' },
    ],
  },
  {
    title: 'Social sellers',
    desc: 'Entrepreneurs selling on Instagram, WhatsApp, Facebook etc.',
    gradient: 'greenGradientBg',
    image: 'https://sr-cdn-1.shiprocket.in/img/home/mob-card-1.png',
    products: [
      { name: 'Shipping', url: 'https://www.shiprocket.in/shipping/' },
      { name: 'Quick', url: 'https://www.shiprocket.in/quick' },
      { name: 'Engage360', url: 'https://www.shiprocket.in/engage360' },
    ],
    stats: [
      { label: 'Cost reductions to', value: '10-12%' },
      { label: 'Uplift buyer', value: 'experience' },
    ],
  },
  {
    title: 'Offline stores',
    desc: 'Retailers, brand stores',
    gradient: 'darkGreenGradientBg',
    image: 'https://sr-cdn-1.shiprocket.in/img/home/offlineStore.png',
    products: [
      { name: 'Shipping', url: 'https://www.shiprocket.in/shipping' },
      { name: 'Quick', url: 'https://www.shiprocket.in/quick' },
      { name: 'ShipX', url: 'https://www.shiprocket.in/x/' },
      { name: 'Capital', url: 'https://www.shiprocket.in/capital' },
    ],
    stats: [
      { label: 'Cost reduction by', value: '10-12%' },
      { label: 'Uplift buyer', value: 'experience' },
    ],
  },
  {
    title: 'Large online & offline businesses',
    desc: 'Brands & sellers having multiple sales channels - website, stores etc.',
    gradient: 'purpelGradientBg',
    image: 'https://sr-cdn-1.shiprocket.in/img/home/mob-card-3.png',
    products: [
      { name: 'Shipping', url: 'https://www.shiprocket.in/shipping' },
      { name: 'Quick', url: 'https://www.shiprocket.in/quick' },
      { name: 'Checkout', url: 'https://checkout.shiprocket.in/' },
      { name: 'Capital', url: 'https://www.shiprocket.in/capital' },
    ],
    stats: [
      { label: 'Business optimisation cost saving upto', value: '10%' },
    ],
  },
];

const INTEGRATION_ROW_1: string[] = [
  'https://sr-cdn-1.shiprocket.in/img/home/logo-1.png',
  'https://sr-cdn-1.shiprocket.in/img/home/logo-2.png',
  'https://sr-cdn-1.shiprocket.in/img/home/logo-3.png',
  'https://sr-cdn-1.shiprocket.in/img/home/logo-4.png',
  'https://sr-cdn-1.shiprocket.in/img/home/logo-5.png',
  'https://sr-cdn-1.shiprocket.in/img/home/logo-6.png',
  'https://sr-cdn-1.shiprocket.in/img/home/Zoho.png',
  'https://sr-cdn-1.shiprocket.in/img/home/Group-1261152796.png',
];

const INTEGRATION_ROW_2: string[] = [
  'https://sr-cdn-1.shiprocket.in/img/home/integtration-9.png',
  'https://sr-cdn-1.shiprocket.in/img/home/integtration-8.png',
  'https://sr-cdn-1.shiprocket.in/img/home/integtration-7.png',
  'https://sr-cdn-1.shiprocket.in/img/home/integtration-6.png',
  'https://sr-cdn-1.shiprocket.in/img/home/integtration-5.png',
  'https://sr-cdn-1.shiprocket.in/img/home/integtration-4.png',
  'https://sr-cdn-1.shiprocket.in/img/home/integtration-3.png',
  'https://sr-cdn-1.shiprocket.in/img/home/integtration-2.png',
  'https://sr-cdn-1.shiprocket.in/img/home/integtration-1.png',
];

const TRACKING_OPTIONS: TrackingOption[] = [
  { value: 'Mobilenumber', label: 'Mobile Number' },
  { value: 'orderid', label: 'Order Id' },
  { value: 'awb', label: 'AWB' },
];

export default function ShiprocketLogin(): React.JSX.Element {
  const [phone, setPhone] = useState<string>('');
  const [touched, setTouched] = useState<boolean>(false);
  const [trackOption, setTrackOption] = useState<TrackingOption['value']>('Mobilenumber');
  const [statusMessage, setStatusMessage] = useState<string>('');

  const isPhoneValid = /^[0-9]{10}$/.test(phone);

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    const digitsOnly = e.target.value.replace(/\D/g, '').slice(0, 10);
    setPhone(digitsOnly);
  };

  const handleContinue = (e: React.FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    setTouched(true);
    if (isPhoneValid) {
      setStatusMessage(`OTP sent to +91 ${phone}`);
    }
  };

  const handleTrackNow = (): void => {
    window.open('https://my.shiprocket.in/', '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="sr-login-page">
      {/* ===================================================================
          HERO LOGIN & TRACKING SECTION
         =================================================================== */}
      <section className="mobileScreen">
        <div className="sr-hero-container">
          {/* Left Column */}
          <div className="sr-hero-left">
            <a href="#top" className="sr-brand-link">
              <img
                src="https://sr-cdn-1.shiprocket.in/img/srlogo.svg"
                alt="Shiprocket"
                className="srrlogo"
              />
            </a>

            <h1 className="sr-hero-heading">
              We are more than
              <span>
                just a <strong className="sr-purple-text">shipping partner</strong>
              </span>
            </h1>

            <div className="sr-hero-illustration">
              <img
                src="https://sr-cdn-1.shiprocket.in/img/service-screen-left.svg"
                alt="Shiprocket Services Illustration"
              />
            </div>

            <div className="sr-trusted-wrap">
              <p className="sr-trusted-label">Trusted by teams at</p>
              <img
                src="https://sr-cdn-1.shiprocket.in/img/home/frame-logos.png"
                alt="Trusted brand logos"
                className="sr-trusted-strip"
              />
            </div>
          </div>

          {/* Right Column: Login & Order Tracking Card */}
          <div className="right-panell">
            <h3 className="sr-panel-eyebrow">For Business</h3>

            <form onSubmit={handleContinue} noValidate className="form-login">
              <div className="phoneCustomCode">
                <span className="country-code">+91</span>
                <div className="custom-input-container">
                  <input
                    id="custom-input"
                    type="tel"
                    name="phonenumber"
                    placeholder="Enter your 10 digit mobile number"
                    autoComplete="off"
                    minLength={10}
                    maxLength={10}
                    value={phone}
                    onChange={handlePhoneChange}
                    onBlur={() => setTouched(true)}
                  />
                  <label htmlFor="custom-input">Phone Number</label>
                </div>
              </div>

              {touched && !isPhoneValid && (
                <div className="invalid-feedback">
                  {phone.length === 0
                    ? 'This field is required'
                    : 'Please enter a valid 10 digit mobile number'}
                </div>
              )}

              {statusMessage && (
                <div className="sr-otp-feedback">{statusMessage}</div>
              )}

              <button
                type="submit"
                className="btn-bg-blue"
                disabled={!isPhoneValid}
              >
                Continue
              </button>

              <p className="term-and-condtn">
                By clicking on Continue, I accept the{' '}
                <a
                  href="https://www.shiprocket.in/merchant-agreement/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Terms &amp; Conditions
                </a>{' '}
                and{' '}
                <a
                  href="https://www.shiprocket.in/privacy-policy/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Privacy Policy.
                </a>
              </p>

              <div className="default_OR">
                <span>OR</span>
              </div>

              <div className="sr-social-grid">
                <a
                  href="https://app.shiprocket.in/newlogin"
                  className="btn-social"
                >
                  <img
                    src="https://sr-cdn-1.shiprocket.in/img/google.png"
                    alt="Google"
                  />
                  Google
                </a>
                <a
                  href="https://app.shiprocket.in/newlogin"
                  className="btn-social"
                >
                  <img
                    src="https://sr-cdn-1.shiprocket.in/img/Shopify-logo.png"
                    alt="Shopify"
                  />
                  Shopify
                </a>
                <a
                  href="https://app.shiprocket.in/newlogin"
                  className="btn-social"
                >
                  <img
                    src="https://sr-cdn-1.shiprocket.in/img/email.png"
                    alt="Email"
                  />
                  Email
                </a>
              </div>
            </form>

            {/* Order Tracking Widget */}
            <div className="track_odr_div">
              <h5 className="sr-panel-eyebrow">For Order Tracking</h5>
              <div className="track_odr_gradient">
                <div className="track_odr">
                  <h6>Know when your order will arrive</h6>
                  <p>Enter details to track order</p>

                  <div className="radio-group">
                    {TRACKING_OPTIONS.map((opt) => (
                      <label key={opt.value} className="radio-label">
                        <input
                          type="radio"
                          name="selectedOption"
                          value={opt.value}
                          checked={trackOption === opt.value}
                          onChange={(e) =>
                            setTrackOption(e.target.value as TrackingOption['value'])
                          }
                        />
                        <span className="custom-radio" />
                        {opt.label}
                      </label>
                    ))}
                  </div>

                  <div className="internal_btn_2">
                    <p>You will be redirected to myShiprocket to track all your orders.</p>
                    <button type="button" onClick={handleTrackNow}>
                      Track Now
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <p className="logstics_ln">
              Are you a logistic provider?{' '}
              <a href="https://www.shiprocket.in/franchise/">Request for Franchise</a>
            </p>
          </div>
        </div>
        <div className="logo_gradient" />
      </section>

      {/* ===================================================================
          DARK LOGO MARQUEE SECTION
         =================================================================== */}
      <div className="newlogindesign">
        <section className="darkSlider darkBg">
          <div className="sr-section-container">
            <h3 className="sr-dark-heading">
              Powering growth for <strong>3,00,000+</strong> businesses
            </h3>
          </div>

          <div className="logo-autoscroll logoM">
            <div className="autoscroll-track">
              {[...BRAND_LOGOS, ...BRAND_LOGOS].map((logo, idx) => (
                <div key={idx} className="sr-brand-tile">
                  <img src={logo.src} alt={logo.alt} />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* =================================================================
            4-PILLAR PRODUCT STACK SECTION
           ================================================================= */}
        <section className="sr-section sr-pb-0">
          <div className="sr-section-container">
            <h2 className="sr-section-h2">
              We Are More than Just a <br /> Shipping Partner
            </h2>
            <p className="sr-section-sub">
              We equip your business with all the tech needed to ship your eCommerce dream — shipping, marketing, financing and more
            </p>
          </div>
        </section>

        <section className="sr-section sr-pt-0">
          <div className="sr-section-container">
            {PILLARS.map((pillar) => (
              <div key={pillar.num} className={`mainCardWrapper ${pillar.gradient}`}>
                <div className="topWrapper">
                  <div className="elementWrapper">
                    <div className="numWrapper">
                      <strong>{pillar.num}</strong>/4
                    </div>
                    <img src={pillar.icon} alt="" />
                  </div>
                  <h3 className="sr-pillar-title">{pillar.title}</h3>
                </div>

                <div className="smallCardWrapper">
                  {pillar.cards.map((card) => (
                    <div key={card.name} className="singleSmallCardWrapper">
                      <div className="imageWrapper">
                        <img src={card.image} alt={card.name} />
                      </div>
                      <div className="contentWrapper">
                        <h5>
                          <span className="iconWrapper">
                            <img src={card.icon} alt="" />
                            {card.name}
                          </span>
                          <a href={card.infoUrl} className="notAnimate" aria-label={card.name}>
                            <img
                              src="https://sr-cdn-1.shiprocket.in/img/home/grey-icon.svg"
                              alt=""
                            />
                          </a>
                        </h5>
                        <p>{card.desc}</p>
                        <a
                          href={card.signupUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="sr-card-cta"
                        >
                          Sign Up
                          <img
                            src="https://sr-cdn-1.shiprocket.in/img/home/purpelArrow.svg"
                            alt=""
                          />
                        </a>
                      </div>
                    </div>
                  ))}
                </div>

                {pillar.calculator && (
                  <div className="btnWrapperWithIcon">
                    <img src="https://sr-cdn-1.shiprocket.in/img/home/calc.svg" alt="" />
                    <div className="calcContent">
                      <p>{pillar.calculator.label}</p>
                      <a href={pillar.calculator.url}>
                        Calculate Now
                        <img
                          src="https://sr-cdn-1.shiprocket.in/img/home/purpelArrow.svg"
                          alt=""
                        />
                      </a>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* =================================================================
            BUSINESS SEGMENTS GRID
           ================================================================= */}
        <section className="sr-section sr-pt-0">
          <div className="sr-section-container">
            <h2 className="sr-section-h2">
              Which Businesses Can Benefit <br /> from Shiprocket?
            </h2>
            <p className="sr-section-sub">
              If your business resonates with any of the below, the answer is a definite ‘YES’!
            </p>

            <div className="gridMainWrapper">
              {BUSINESS_SEGMENTS.map((seg) => (
                <div key={seg.title} className={`singleGridCard ${seg.gradient}`}>
                  <div className="contentWrapper">
                    <h3>{seg.title}</h3>
                    <p>{seg.desc}</p>

                    <div className="productUse">
                      <p className="productUseLabel">Products used frequently</p>
                      <div className="prodBtnWrapper">
                        {seg.products.map((prod) => (
                          <a key={prod.name} href={prod.url} className="prodBtn">
                            <img
                              src="https://sr-cdn-1.shiprocket.in/img/home/h1-1.svg"
                              alt=""
                            />
                            {prod.name}
                            <img
                              src="https://sr-cdn-1.shiprocket.in/img/home/purpelArrow.svg"
                              alt=""
                            />
                          </a>
                        ))}
                      </div>
                    </div>

                    <div className="statsWrapper">
                      {seg.stats.map((st, i) => (
                        <div key={i} className="singleStatsWrapper">
                          <p>{st.label}</p>
                          <h4>{st.value}</h4>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="imageWrapper">
                    <img src={seg.image} alt={seg.title} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* =================================================================
            220+ SEAMLESS INTEGRATIONS SECTION
           ================================================================= */}
        <section className="seamlessSection">
          <div className="sr-section-container">
            <h2 className="sr-section-h2">
              Seamless Integrations with <br /> 220+ Digital Platforms
            </h2>
          </div>

          <div className="sr-integrations-rows">
            <div className="sr-integration-row">
              {INTEGRATION_ROW_1.map((src, i) => (
                <div key={i} className="sr-integration-tile">
                  <img src={src} alt="Integration partner" />
                </div>
              ))}
            </div>
            <div className="sr-integration-row">
              {INTEGRATION_ROW_2.map((src, i) => (
                <div key={i} className="sr-integration-tile">
                  <img src={src} alt="Integration partner" />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* =================================================================
            BOTTOM CTA BANNER
           ================================================================= */}
        <section className="sr-bottom-cta">
          <div className="sr-section-container">
            <div className="bottom_sec">
              <div>
                <h6>
                  Ship Delightful Experiences <br /> With Shiprocket
                </h6>
                <a href="https://app.shiprocket.in/register" className="sr-bottom-btn">
                  Sign up for free
                </a>
              </div>
              <div>
                <img
                  src="https://sr-cdn-1.shiprocket.in/img/home/delightful-experice.png"
                  alt="Ship Delightful Experiences"
                />
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
