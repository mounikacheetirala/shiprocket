import React, { useEffect, useRef } from 'react';
import "../styles/AboutUs.css";
import CompactHeader from '../components/Layout/CompactHeader';

interface ClientLogo {
  src: string;
  alt: string;
  maxWidth: string;
}

interface MilestoneStep {
  stepLabel: string;
  stat: string;
  titleLine2: string;
  desc: string;
  bgColor: string;
  iconSrc: string;
  width: number;
  height: number;
}

interface CultureValue {
  title: string;
  lines: string[];
}

interface TimelineEvent {
  year: string;
  imgSrc: string;
  imgAlt: string;
  maxWidth: string;
  paragraphs: string[];
}

interface TeamPhoto {
  src: string;
  alt: string;
}

const CLIENT_LOGOS: ClientLogo[] = [
  {
    src: 'https://sr-website.shiprocket.in/wp-content/uploads/2023/07/about-us-logo-8.png',
    alt: 'Client Logo 8',
    maxWidth: '140px',
  },
  {
    src: 'https://sr-website.shiprocket.in/wp-content/uploads/2023/07/about-us-logo-1.png',
    alt: 'Client Logo 1',
    maxWidth: '155px',
  },
  {
    src: 'https://sr-website.shiprocket.in/wp-content/uploads/2023/07/about-us-logo-3.png',
    alt: 'Client Logo 3',
    maxWidth: '132px',
  },
  {
    src: 'https://sr-website.shiprocket.in/wp-content/uploads/2023/07/about-us-logo-7.png',
    alt: 'Client Logo 7',
    maxWidth: '96px',
  },
  {
    src: 'https://sr-website.shiprocket.in/wp-content/uploads/2023/07/about-us-logo-2.png',
    alt: 'Client Logo 2',
    maxWidth: '123px',
  },
  {
    src: 'https://sr-website.shiprocket.in/wp-content/uploads/2023/07/about-us-logo-5.png',
    alt: 'Client Logo 5',
    maxWidth: '74px',
  },
  {
    src: 'https://sr-website.shiprocket.in/wp-content/uploads/2023/07/about-us-logo-4.png',
    alt: 'Client Logo 4',
    maxWidth: '80px',
  },
  {
    src: 'https://sr-website.shiprocket.in/wp-content/uploads/2023/07/about-us-logo-6.png',
    alt: 'Client Logo 6',
    maxWidth: '62px',
  },
];

const MILESTONE_STEPS: MilestoneStep[] = [
  {
    stepLabel: 'Step 1',
    stat: '17+',
    titleLine2: 'Courier Partners',
    desc: 'Wide selection of courier partners to choose from as per your business needs',
    bgColor: '#FFFDED',
    iconSrc: 'https://sr-website.shiprocket.in/wp-content/uploads/2023/07/os2.svg',
    width: 48,
    height: 48,
  },
  {
    stepLabel: 'Step 2',
    stat: '19000+',
    titleLine2: 'Serviceable Pin Codes',
    desc: 'Extensive coverage with delivery services available all over the country',
    bgColor: '#F6FFF0',
    iconSrc: 'https://sr-website.shiprocket.in/wp-content/uploads/2023/07/os1.svg',
    width: 48,
    height: 48,
  },
  {
    stepLabel: 'Step 3',
    stat: '220+',
    titleLine2: 'Countries and Territories',
    desc: 'Global reach with effortless and affordable international shipping services',
    bgColor: '#EAF3FA',
    iconSrc: 'https://sr-website.shiprocket.in/wp-content/uploads/2023/07/os7.svg',
    width: 48,
    height: 48,
  },
  {
    stepLabel: 'Step 4',
    stat: '42+',
    titleLine2: 'Fulfillment Centers',
    desc: 'Numerous fulfillment centers strategically located for efficient order processing and delivery',
    bgColor: '#FEF6ED',
    iconSrc: 'https://sr-website.shiprocket.in/wp-content/uploads/2023/07/os5.svg',
    width: 43,
    height: 48,
  },
  {
    stepLabel: 'Step 5',
    stat: '$5 Billion+',
    titleLine2: 'Annual GMV Contribution',
    desc: 'Supporting eCommerce businesses in driving unprecedented business growth',
    bgColor: '#F0EDFC',
    iconSrc: 'https://sr-website.shiprocket.in/wp-content/uploads/2023/07/os4.svg',
    width: 47,
    height: 45,
  },
  {
    stepLabel: 'Step 6',
    stat: '2.2 Lakh+',
    titleLine2: 'shipments daily',
    desc: 'Easy order management, simplified shipping and quick deliveries',
    bgColor: '#EDFCFF',
    iconSrc: 'https://sr-website.shiprocket.in/wp-content/uploads/2023/07/os6.svg',
    width: 45,
    height: 45,
  },
];

const CULTURE_VALUES: CultureValue[] = [
  {
    title: 'Get ship done',
    lines: ['Executing goals without getting', 'stuck in the functional divisions'],
  },
  {
    title: 'Challenge the status quo',
    lines: ['Consistently looking for innovative,', 'better and newer ways to solve problems'],
  },
  {
    title: 'Commit to excellence',
    lines: ['Thinking of the bigger picture and', 'delivering high-quality outcomes'],
  },
  {
    title: 'Be humble and respectful',
    lines: ['Being empathetic to the needs', 'and the circumstances of others'],
  },
  {
    title: 'Deliver unexpected delight',
    lines: [
      'Surprising users with delightful',
      'experiences across products, interactions',
      'and services',
    ],
  },
];

const TIMELINE_EVENTS: TimelineEvent[] = [
  {
    year: '2012',
    imgSrc: 'https://sr-website.shiprocket.in/wp-content/uploads/2023/07/s1-1.webp',
    imgAlt: 'SmartStore launch in 2012',
    maxWidth: '350px',
    paragraphs: [
      'SmartStore is launched with Da Milano, Globalite Sport and Tiekart as one of the first customers.',
    ],
  },
  {
    year: '2013',
    imgSrc: 'https://sr-website.shiprocket.in/wp-content/uploads/2023/07/s2-1.webp',
    imgAlt: 'Kartrocket seed funding in 2013',
    maxWidth: '400px',
    paragraphs: ['SmartStore becomes Kartrocket, bags ₹1 Crore in seed funding'],
  },
  {
    year: '2014',
    imgSrc: 'https://sr-website.shiprocket.in/wp-content/uploads/2022/12/2014.png',
    imgAlt: 'Kartrocket 1K customers in 2014',
    maxWidth: '360px',
    paragraphs: ['Kartrocket crosses 1K customers and our Mobile App is up for grabs'],
  },
  {
    year: '2015',
    imgSrc: 'https://sr-website.shiprocket.in/wp-content/uploads/2022/12/2015.png',
    imgAlt: 'Kraftly launch in 2015',
    maxWidth: '360px',
    paragraphs: ['Kraftly is launched, while our customer base reaches 2K'],
  },
  {
    year: '2016',
    imgSrc: 'https://sr-website.shiprocket.in/wp-content/uploads/2022/12/2016.png',
    imgAlt: 'Kraftly and Kartrocket milestones in 2016',
    maxWidth: '360px',
    paragraphs: ['Kraftly does 50K Transactions/Month and Kartrocket records $1M as ARR'],
  },
  {
    year: '2017',
    imgSrc: 'https://sr-website.shiprocket.in/wp-content/uploads/2022/12/2017.png',
    imgAlt: 'Shiprocket founded in 2017',
    maxWidth: '360px',
    paragraphs: ['Shiprocket is born and launched with an aim to democratize eCommerce shipping'],
  },
  {
    year: '2018',
    imgSrc: 'https://sr-website.shiprocket.in/wp-content/uploads/2022/12/2018.png',
    imgAlt: 'Shiprocket Social and 360 in 2018',
    maxWidth: '360px',
    paragraphs: ['Kraftly becomes Shiprocket Social and Kartrocket becomes Shiprocket 360'],
  },
  {
    year: '2019',
    imgSrc: 'https://sr-website.shiprocket.in/wp-content/uploads/2023/07/s11-1.webp',
    imgAlt: '1M+ monthly shipments in 2019',
    maxWidth: '400px',
    paragraphs: ['Making it a progress-packed year, Shiprocket scales up to 1M+ Shipments/Month'],
  },
  {
    year: '2020',
    imgSrc: 'https://sr-website.shiprocket.in/wp-content/uploads/2023/07/s8-1.webp',
    imgAlt: 'Shiprocket Fulfillment and 3M+ shipments in 2020',
    maxWidth: '400px',
    paragraphs: [
      'COVID brings business down by 95% but through tireless teamwork we ensure the timely delivery of essentials and turn EBITDA Positive with 3M+ Shipments/Month',
      'Shiprocket Fulfillment is launched',
    ],
  },
  {
    year: '2021',
    imgSrc: 'https://sr-website.shiprocket.in/wp-content/uploads/2023/07/s9-1.webp',
    imgAlt: 'Global expansion and funding in 2021',
    maxWidth: '500px',
    paragraphs: [
      'Shiprocket expands overseas, launches Shiprocket Engage, partners with Rocketbox, Wigzo & Logibricks, and secures $252M+ from PayPal Ventures, InfoEdge Ventures, Zomato, Temasek and more',
    ],
  },
  {
    year: '2022',
    imgSrc: 'https://sr-website.shiprocket.in/wp-content/uploads/2023/07/s10-1.webp',
    imgAlt: 'Unicorn milestone and Pickrr partnership in 2022',
    maxWidth: '370px',
    paragraphs: [
      "Shiprocket joins hands with Pickrr, and gets valued at around $1.2 Bn, becoming the country's 106th unicorn",
    ],
  },
];

const TEAM_PHOTOS: TeamPhoto[] = [
  { src: 'https://sr-website.shiprocket.in/wp-content/uploads/2023/07/gridImage-6.webp', alt: 'Shiprocket team culture 6' },
  { src: 'https://sr-website.shiprocket.in/wp-content/uploads/2023/07/gridImage-3.webp', alt: 'Shiprocket team culture 3' },
  { src: 'https://sr-website.shiprocket.in/wp-content/uploads/2023/07/gridImage-5.webp', alt: 'Shiprocket team culture 5' },
  { src: 'https://sr-website.shiprocket.in/wp-content/uploads/2023/07/gridImage-4.webp', alt: 'Shiprocket team culture 4' },
  { src: 'https://sr-website.shiprocket.in/wp-content/uploads/2023/07/gridImage-1.webp', alt: 'Shiprocket team culture 1' },
  { src: 'https://sr-website.shiprocket.in/wp-content/uploads/2023/07/gridImage-2.webp', alt: 'Shiprocket team culture 2' },
];

const FOOTER_PRODUCTS = [
  { label: 'Shiprocket Shipping', href: '/shipping/' },
  { label: 'ShiprocketX', href: '/x/' },
  { label: 'Shiprocket Cargo', href: 'https://cargo.shiprocket.in/' },
  { label: 'fastrr By Shiprocket', href: 'https://www.fastrr.ai/' },
  { label: 'Shiprocket Quick', href: '/quick/' },
  { label: 'Shiprocket Fulfillment', href: 'https://fulfillment.shiprocket.in/' },
  { label: 'Shiprocket Capital', href: '/capital/' },
  { label: 'Shiprocket Packaging', href: 'https://packaging.shiprocket.in/' },
  { label: 'Shiprocket Omuni', href: 'https://omuni.com/' },
  { label: 'Shiprocket Promise', href: 'https://www.shiprocket.in/promise/' },
  { label: 'Shiprocket Amplify', href: 'https://www.shiprocket.in/amplify/' },
  { label: 'Delivery Boost', href: 'https://www.shiprocket.in/delivery-boost/' },
  { label: 'Shiprocket Sense', href: 'https://www.shiprocket.in/sense/' },
  { label: 'Shiprocket Trends', href: 'https://trends.shiprocket.in/' },
];

const FOOTER_FEATURES = [
  { label: 'Cash on Delivery', href: '/features/cod-cash-on-delivery-courier-services/' },
  { label: 'Serviceable Pin Codes', href: '/features/serviceable-pin-codes/' },
  { label: 'API Integration', href: '/features/api-integeration/' },
  { label: 'Multiple Pickup Locations', href: '/features/multiple-pick-up-locations/' },
  { label: 'Print Shipping Labels', href: '/features/print-courier-labels/' },
  { label: 'Email & SMS Notifications', href: '/features/email-sms-notification/' },
  { label: 'Amazon Self-Ship', href: '/amazon-self-ship/' },
  { label: 'All Features', href: '/features/' },
];

const FOOTER_PARTNERS = [
  { label: 'Carrier', href: '/carrier-integrations/' },
  { label: 'Technology', href: '/channel-integrations/' },
  { label: 'Become a Partner', href: '/partners/' },
];

const FOOTER_RESOURCES = [
  { label: 'Shipping Rate Calculator', href: '/shipping-rate-calculator/' },
  { label: 'Volumetric Weight Calculator', href: '/volumetric-weight-calculator/' },
  { label: 'Free eCommerce Tools', href: '/tools/' },
  { label: 'Knowledge Base', href: 'https://support.shiprocket.in/support/home' },
  { label: 'Coupons', href: '/coupons/' },
  { label: "FAQ's", href: '/faq/' },
  { label: 'Developers', href: '/developers/' },
  { label: 'Blog', href: '/blog/' },
  { label: 'Web Stories', href: 'https://www.shiprocket.in/web-stories/' },
  { label: 'Ebook', href: '/ebooks/' },
  { label: 'Encyclopedia', href: '/encyclopedia/' },
  { label: 'Videos and Podcast', href: '/podcasts/' },
  { label: 'Showcase Your Brand', href: '/showcase-your-brand/' },
  { label: 'Tech Sphere', href: 'https://www.shiprocket.in/techsphere/' },
  { label: 'Data Lens', href: 'https://datalens.shiprocket.in' },
];

const FOOTER_COMPANY = [
  { label: 'About Us', href: '/pages/aboutus' },
  { label: 'Contact Us', href: '/pages/contactus' },
  { label: 'Customers', href: '/pages/customers' },
  { label: 'Careers', href: '/pages/careers' },
  { label: 'Investor Relations', href: 'https://www.shiprocket.in/investor-relations/' },
];

export default function AboutUsPage(): React.JSX.Element {
  const beforeContainerRef = useRef<HTMLDivElement | null>(null);
  const blueTimeLineRef = useRef<HTMLDivElement | null>(null);
  const curveArrowRef = useRef<HTMLDivElement | null>(null);
  const rightCurvedRef = useRef<HTMLDivElement | null>(null);
  const rightImgRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    const updateRightCurveTop = (): void => {
      if (rightCurvedRef.current && rightImgRef.current) {
        const h = rightImgRef.current.getBoundingClientRect().height;
        if (h > 0) {
          rightCurvedRef.current.style.top = `${-h}px`;
        }
      }
    };

    updateRightCurveTop();
    window.addEventListener('resize', updateRightCurveTop);

    const container = beforeContainerRef.current;
    const line = blueTimeLineRef.current;
    const arrow = curveArrowRef.current;

    if (!container || !line || !arrow) {
      return () => window.removeEventListener('resize', updateRightCurveTop);
    }

    const handleScroll = (): void => {
      const scrollPos = window.scrollY || window.pageYOffset;
      const containerHeight = container.scrollHeight || 1;
      let currentHeight = ((scrollPos - containerHeight) / containerHeight) * 100;
      currentHeight = Math.min(Math.max(currentHeight, 1), 100);

      if (window.matchMedia('(max-width: 767px)').matches) {
        if (currentHeight <= 100) {
          currentHeight = Math.min(currentHeight + 5, 100);
        }
      }

      line.style.height = `${currentHeight}%`;

      if (currentHeight >= 99.5) {
        arrow.style.transition = 'all ease 3s';
      } else {
        arrow.style.transition = 'none';
      }

      if (currentHeight >= 100) {
        arrow.style.width = '97%';
        arrow.style.visibility = 'visible';
      } else {
        arrow.style.width = '45px';
        arrow.style.visibility = 'hidden';
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting) return;
        window.addEventListener('scroll', handleScroll, { passive: true });
        handleScroll();
        observer.disconnect();
      },
      { threshold: 0.1 }
    );

    observer.observe(container);

    return () => {
      window.removeEventListener('resize', updateRightCurveTop);
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <div className="sr-about-page">
      {/* Top Promo Strip */}
      <CompactHeader/>
      <section className="topHeader" aria-label="Promotional banner">
        <div className="sr-about-container">
          <div className="sr-promo-bar">
            <p className="sr-promo-text">
              <img
                src="https://sr-website.shiprocket.in/wp-content/uploads/2023/11/speaker.png"
                alt="announcement"
              />
              Recharge Now for <strong>&nbsp;₹500&nbsp;</strong> &amp; Get{' '}
              <strong>&nbsp;₹1000*&nbsp;</strong> In Your Wallet. Use Code:{' '}
              <strong>&nbsp;FLAT500&nbsp;</strong> | Limited Period Offer On First Recharge
            </p>
            <div className="ctaCol">
              <span>*T&amp;C Apply.</span>
              <a
              href="/pages/login"
                target="_blank"
                rel="noopener noreferrer"
                className="link-click"
              >
                Signup Now
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Hero Banner */}
      <section className="mainBannerAboutUs">
        <div className="sr-about-container">
          <div className="contentWrapperAboutUsBanner">
            <h3>About Us</h3>
            <h1>
              <span className="fontWeight300 blueOrangeGradient">
                We’re on a mission to make eCommerce
              </span>
              <br />
              <span className="fontWeightBold colorDeepCove">
                simple, accessible and trustworthy
              </span>
            </h1>
            <p>
              We enable eCommerce sellers with AI-driven technology and dependable
              <br />
              services encompassing conversion, order fulfillment, shipping, buyer communication,
              <br />
              returns management, and more.
            </p>
            <p>
              Our platform leverages data, workflows and supply chains at scale, providing
              <br />
              you with just about everything you need to provide a delightful customer experience.
            </p>
            <a href="/shipping/" className="blueBtn">
              Explore solutions
            </a>
          </div>
        </div>
      </section>

      {/* Curved Decorative Banner */}
      <div className="curvedBgWraper">
        <div className="curvedBgWraperRight" ref={rightCurvedRef}>
          <picture>
            <source
              media="(min-width: 768px)"
              srcSet="https://sr-website.shiprocket.in/wp-content/uploads/2023/09/aboutUsCurverImage2xRight-scaled.webp"
            />
            <img
              ref={rightImgRef}
              decoding="async"
              src="https://sr-website.shiprocket.in/wp-content/uploads/2023/09/aboutUsCurverImage2xRight-scaled.webp"
              alt="decorative curve right"
            />
          </picture>
        </div>

        <picture>
          <source
            media="(min-width: 768px)"
            srcSet="https://sr-website.shiprocket.in/wp-content/uploads/2023/09/aboutUsCurverImage2x-Center-scaled.webp"
          />
          <img
            decoding="async"
            src="https://sr-website.shiprocket.in/wp-content/uploads/2023/09/top-image-mobile-croped.webp"
            alt="Shiprocket platform showcase"
          />
        </picture>

        <div className="curvedBgWraperLeft">
          <picture>
            <source
              media="(min-width: 768px)"
              srcSet="https://sr-website.shiprocket.in/wp-content/uploads/2023/09/aboutUsCurverImage2xLeft-scaled.webp"
            />
            <img
              decoding="async"
              src="https://sr-website.shiprocket.in/wp-content/uploads/2023/09/aboutUsCurverImage2xLeft-scaled.webp"
              alt="decorative curve left"
            />
          </picture>
        </div>
      </div>

      {/* Client Logos Section */}
      <section className="clienLogoSection twoRowGrid">
        <div className="sr-about-container">
          <h2 className="fontSize52 colorGulfBlue">
            <span className="fontWeight300 blueOrangeGradient">Supporting more than</span>
            <br />
            <span className="fontWeightBold">2.5 Lakh digital retailers</span>
          </h2>

          <div className="logoContainer">
            <ul className="logoWrapperInBox">
              {CLIENT_LOGOS.map((logo) => (
                <li key={logo.src}>
                  <img
                    decoding="async"
                    src={logo.src}
                    alt={logo.alt}
                    style={{ maxWidth: logo.maxWidth }}
                  />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* One-Stop Solution & 6 Milestone Steps */}
      <section className="stepModule stepFour aboutUsFeatBox" id="stepFour">
        <div className="sr-about-container">
          <div className="sr-feat-split">
            <div className="sr-feat-left">
              <div className="upperCotentWrapper">
                <h2 className="fontSize52 colorGulfBlue">
                  <span className="fontWeight300 blueOrangeGradient">One-stop solution to</span>
                  <br />
                  <span className="fontWeightBold">achieve your dream</span>
                </h2>
                <img
                  decoding="async"
                  width={1097}
                  height={1032}
                  src="https://sr-website.shiprocket.in/wp-content/uploads/2023/07/about-us-3rd-section-image-64b64ad68f9a9.webp"
                  alt="One-stop eCommerce enablement"
                />
              </div>
            </div>

            <div className="sr-feat-right">
              <div className="steps">
                {MILESTONE_STEPS.map((st) => (
                  <div
                    key={st.stepLabel}
                    className="step"
                    style={{ background: st.bgColor }}
                  >
                    <div className="headingIcon">
                      <div className="imgWrap">
                        <img
                          decoding="async"
                          width={st.width}
                          height={st.height}
                          src={st.iconSrc}
                          alt="icon"
                        />
                      </div>
                      <div className="headingWrap">
                        <p className="stepNumber">{st.stepLabel}</p>
                        <h3>
                          <strong>{st.stat}</strong>
                          <br />
                          {st.titleLine2}
                        </h3>
                      </div>
                    </div>
                    <div className="content">
                      <p>{st.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Purple Top Transition Wave */}
      <section className="valueTopSection">
        <picture>
          <source
            media="(min-width: 768px)"
            srcSet="https://sr-website.shiprocket.in/wp-content/uploads/2022/12/topBgPurle.png"
          />
          <img
            decoding="async"
            src="https://sr-website.shiprocket.in/wp-content/uploads/2022/12/topBgPurle.png"
            alt="purple section divider"
          />
        </picture>
      </section>

      {/* Culture & Values */}
      <section className="twoColVauesBox">
        <div className="sr-about-container">
          <div className="sr-values-split">
            <div className="sr-values-left">
              <div className="textCenterMobile">
                <h3>Our Culture</h3>
                <h2 className="fontSize52 textWhite">
                  <span className="fontWeight300">Value that</span>
                  <br />
                  <span className="blueOrangeGradient">Drive Us Forward</span>
                </h2>
              </div>
              <img
                decoding="async"
                src="https://sr-website.shiprocket.in/wp-content/uploads/2023/07/about-us-5th-section-64b64ad7685b6.webp"
                alt="Shiprocket core values"
              />
            </div>

            <div className="sr-values-right">
              <ul className="iconBoxCol">
                {CULTURE_VALUES.map((val) => (
                  <li key={val.title}>
                    <div>
                      <h3>{val.title}</h3>
                      <p>
                        {val.lines.map((line, idx) => (
                          <React.Fragment key={idx}>
                            {line}
                            {idx < val.lines.length - 1 && <br />}
                          </React.Fragment>
                        ))}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline Story (2012 - 2022 + 2023...) */}
      <section className="timeLineSection">
        <div className="sr-about-container">
          <div className="timeLineTopWrapper">
            <img
              decoding="async"
              src="https://sr-website.shiprocket.in/wp-content/uploads/2022/12/SrLogoIcon.png"
              alt="Shiprocket emblem"
            />
            <div>
              <h3>Our Story</h3>
              <h2 className="fontSize52 colorGulfBlue">
                <span className="fontWeight300">10 years passed,</span>{' '}
                <span className="blueOrangeGradient">1000 miles to go</span>
              </h2>
            </div>
          </div>

          <div className="before-container" ref={beforeContainerRef}>
            <div className="blueTimeLine" ref={blueTimeLineRef} />
            <ul className="timeLineItemboxes">
              {TIMELINE_EVENTS.map((ev) => (
                <li key={ev.year}>
                  <span>{ev.year}</span>
                  <div className="timeLineContentWrapper">
                    <div className="imageWrapperTimeline">
                      <img
                        decoding="async"
                        src={ev.imgSrc}
                        alt={ev.imgAlt}
                        style={{ maxWidth: ev.maxWidth }}
                      />
                    </div>
                    <div>
                      {ev.paragraphs.map((pText, i) => (
                        <p key={i}>{pText}</p>
                      ))}
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="footerArrowWrapper">
            <div className="sr-curve-col">
              <div className="curveArrowDiv" ref={curveArrowRef}>
                <div className="curveArrowDivPointer" />
              </div>
            </div>
            <div className="sr-2023-col">
              <p className="greenCircleBgText">2023…</p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Grid Section */}
      <section className="aboutUsGridImage">
        <div className="sr-about-container">
          <div className="sr-team-head">
            <h2 className="fontSize52 colorGulfBlue">
              <span className="fontWeight300 blueOrangeGradient">Join a</span>{' '}
              <span className="fontWeightBold">World-class team</span>
            </h2>
            <p>Transforming the world of shipping by making it accessible to everyone</p>
            <a
              href="https://careers.shiprocket.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="blueBtn"
            >
              Careers at Shiprocket
            </a>
          </div>

          <div className="imageGrid">
            {TEAM_PHOTOS.map((photo) => (
              <img
                key={photo.src}
                decoding="async"
                src={photo.src}
                alt={photo.alt}
                className="noLazyLoad"
              />
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="footerCtaSection ctaWithCurvedArrow">
        <div className="sr-about-container">
          <div className="footerCtaBgWrapper">
            <div className="sr-cta-inner">
              <h2 className="headingText">
                Let’s help you <br /> skyrocket your business
              </h2>
              <a
                href="https://app.shiprocket.in/newlogin"
                className="whiteBtn"
                target="_blank"
                rel="noopener noreferrer"
              >
                Explore now
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="sr-about-footer" role="contentinfo">
        <div className="sr-about-container">
          <div className="bottomContainer">
            <div>
              <img
                decoding="async"
                width={141}
                height={32}
                src="https://sr-website.shiprocket.in/wp-content/uploads/2024/11/Shiprocket-Logo-White.svg"
                alt="Shiprocket"
                className="sr-footer-logo-img"
              />

              <div className="socialIcons">
                <ul>
                  <li>
                    <a href="https://www.facebook.com/shiprocket" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                      <img decoding="async" src="https://sr-website.shiprocket.in/wp-content/uploads/2023/07/icon1.svg" alt="Facebook" />
                    </a>
                  </li>
                  <li>
                    <a href="https://twitter.com/shiprocketindia" target="_blank" rel="noopener noreferrer" aria-label="X">
                      <img decoding="async" src="https://sr-website.shiprocket.in/wp-content/uploads/2023/09/twitter-x-logo-black-round-20851.svg" alt="X" />
                    </a>
                  </li>
                  <li>
                    <a href="https://www.instagram.com/shiprocket.in" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                      <img decoding="async" src="https://sr-website.shiprocket.in/wp-content/uploads/2023/07/icon3.svg" alt="Instagram" />
                    </a>
                  </li>
                  <li>
                    <a href="https://www.youtube.com/c/Shiprocketdotin" target="_blank" rel="noopener noreferrer" aria-label="YouTube">
                      <img decoding="async" src="https://sr-website.shiprocket.in/wp-content/uploads/2023/07/icon4.svg" alt="YouTube" />
                    </a>
                  </li>
                  <li>
                    <a href="https://in.linkedin.com/company/shiprocket" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                      <img decoding="async" src="https://sr-website.shiprocket.in/wp-content/uploads/2023/07/icon5.svg" alt="LinkedIn" />
                    </a>
                  </li>
                </ul>
              </div>

              <div className="addressBox">
                <h3 className="widget-title">reach us at</h3>
                <div>
                  <img decoding="async" src="https://sr-website.shiprocket.in/wp-content/uploads/2022/09/email.png" alt="email" />
                  <a href="mailto:support@shiprocket.com">support@shiprocket.com</a>
                </div>
                <div className="cmmnMail">
                  <img decoding="async" src="https://sr-website.shiprocket.in/wp-content/uploads/2022/09/email2.png" alt="sales email" />
                  <a href="mailto:sales@shiprocket.com">sales@shiprocket.com</a>
                </div>
                <div className="sr-addr-row">
                  <img decoding="async" src="https://sr-website.shiprocket.in/wp-content/uploads/2022/09/location.png" alt="location" />
                  <p>
                    <span>Registered Office Address:</span> Plot No. B, Khasra No. 360, M.G. Road, Sultanpur, Gadaipur, Mehrauli, South Delhi 110030
                  </p>
                </div>
                <div className="sr-addr-row">
                  <img decoding="async" src="https://sr-website.shiprocket.in/wp-content/uploads/2022/09/location.png" alt="location" />
                  <p>
                    <span>Corporate Office Address:</span> Shiprocket 416, Udyog Vihar III, Sector 20, Gurugram, Haryana 122008
                  </p>
                </div>
              </div>

              <div className="downloads">
                <h3 className="widget-title">Download App</h3>
                <p>
                  <a
                    href="https://play.google.com/store/apps/details?id=com.shiprocket.shiprocket"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="androidApp"
                  >
                    <img decoding="async" src="https://shiprocket.in/wp-content/uploads/2024/11/android.png" alt="Android app" />
                  </a>
                  <a
                    href="https://apps.apple.com/in/app/shiprocket/id1444055257?ls=1&mt=8"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="iosApp"
                  >
                    <img decoding="async" src="https://shiprocket.in/wp-content/uploads/2024/11/IOS.png" alt="iOS app" />
                  </a>
                </p>
              </div>
            </div>

            <div>
              <h3 className="widget-title">Products</h3>
              <ul className="menu">
                {FOOTER_PRODUCTS.map((item) => (
                  <li key={item.label}>
                    <a href={item.href}>{item.label}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="widget-title">Features</h3>
              <ul className="menu">
                {FOOTER_FEATURES.map((item) => (
                  <li key={item.label}>
                    <a href={item.href}>{item.label}</a>
                  </li>
                ))}
              </ul>
              <h3 className="widget-title sr-footer-gap">Partner</h3>
              <ul className="menu">
                {FOOTER_PARTNERS.map((item) => (
                  <li key={item.label}>
                    <a href={item.href}>{item.label}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="widget-title">Resources</h3>
              <ul className="menu">
                {FOOTER_RESOURCES.map((item) => (
                  <li key={item.label}>
                    <a href={item.href}>{item.label}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="widget-title">Company</h3>
              <ul className="menu">
                {FOOTER_COMPANY.map((item) => (
                  <li key={item.label}>
                    <a href={item.href}>{item.label}</a>
                  </li>
                ))}
              </ul>
              <h3 className="widget-title sr-footer-gap">Support</h3>
              <ul className="menu">
                <li>
                  <a href="https://support.shiprocket.in/support/home" target="_blank" rel="noopener noreferrer">
                    Help Center
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="copyrightRow">
            <p className="footer_copyright">© 2026 Shiprocket. All rights reserved.</p>
            <div className="linksFooter">
              <a href="https://www.shiprocket.in/terms-conditions/" className="copyrightLinks">
                Terms &amp; Conditions
              </a>
              <a href="https://www.shiprocket.in/privacy-policy/" className="copyrightLinks">
                Privacy Policy
              </a>
              <a href="https://www.shiprocket.in/policy-compliance/" className="copyrightLinks">
                Compliance
              </a>
              <a href="https://www.shiprocket.in/refund-cancellation-policy/" className="copyrightLinks">
                Refund &amp; Cancellation Policy
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
