import React, { useState, useEffect, useRef } from 'react';
import CompactHeader from '../components/Layout/CompactHeader';
import CompactFooter from '../components/Layout/CompactFooter';
import '../styles/Careers.css';

interface ClientLogo {
  src: string;
  alt: string;
}

interface StatMetric {
  value: number;
  unit: string;
  label: string;
}

interface FeaturedSmallStory {
  bg: string;
  logo: string;
  title: string;
  href: string;
  extraClass?: string;
}

interface MiniStory {
  logo: string;
  title: string;
  href: string;
  mobileHide?: boolean;
}

interface TestimonialCardItem {
  quote: string;
  name: string;
  company: string;
  avatar: string;
  linkedin: string;
}

const CLIENT_LOGOS: ClientLogo[] = [
  { src: 'https://sr-website-01.shiprocket.in/sr-website/logo-21-L87LkL.webp', alt: 'Client Logo 21' },
  { src: 'https://sr-website-01.shiprocket.in/sr-website/logo-221-sNNE6S.webp', alt: 'Client Logo 22' },
  { src: 'https://sr-website-01.shiprocket.in/sr-website/logo-23-0pJXVY.webp', alt: 'Client Logo 23' },
  { src: 'https://sr-website-01.shiprocket.in/sr-website/logo-24-JSwEcI.webp', alt: 'Client Logo 24' },
  { src: 'https://sr-website-01.shiprocket.in/sr-website/logo-255-FsOaoN.webp', alt: 'Client Logo 25' },
  { src: 'https://sr-website-01.shiprocket.in/sr-website/logo-266-3FAsTZ.webp', alt: 'Client Logo 26' },
  { src: 'https://sr-website-01.shiprocket.in/sr-website/logo-27-vClh6P.webp', alt: 'Client Logo 27' },
  { src: 'https://sr-website-01.shiprocket.in/sr-website/logo-28-LPkqbS.webp', alt: 'Client Logo 28' },
];

const STATS: StatMetric[] = [
  { value: 99, unit: '%', label: 'Operational accuracy' },
  { value: 150, unit: 'K+', label: 'Orders Fulfilled Monthly' },
  { value: 89, unit: '%', label: 'Same/next day Delivery' },
  { value: 1, unit: 'M+', label: 'Units Storage capacity' },
];

const FEATURED_SMALL_STORIES: FeaturedSmallStory[] = [
  {
    bg: 'https://sr-website.shiprocket.in/wp-content/uploads/2025/08/111_2-_1_180x.jpeg',
    logo: 'https://sr-website.shiprocket.in/wp-content/uploads/2025/08/silverhub.webp',
    title: 'Silver Hub USA',
    href: 'https://www.shiprocket.in/customers/silver-hub-usa-case-study/',
  },
  {
    bg: 'https://sr-website.shiprocket.in/wp-content/uploads/2025/08/n5204_2808x-scaled.jpg',
    logo: 'https://sr-website.shiprocket.in/wp-content/uploads/2025/08/27.png',
    title: 'Swabhimann',
    href: 'https://www.shiprocket.in/customers/swabhimann-case-study/',
    extraClass: 'silver',
  },
];

const MINI_STORIES: MiniStory[] = [
  {
    logo: 'https://sr-website.shiprocket.in/wp-content/uploads/2025/02/Sardarji-Papadwale.png',
    title: 'Sardarji Papadwale',
    href: 'https://www.shiprocket.in/customers/sardarji-papadwale-case-study/',
  },
  {
    logo: 'https://sr-website.shiprocket.in/wp-content/uploads/2024/05/Milagro-Beauty.png',
    title: 'Milagro Beauty',
    href: 'https://www.shiprocket.in/customers/milagro-beauty-case-study/',
    mobileHide: true,
  },
  {
    logo: 'https://sr-website.shiprocket.in/wp-content/uploads/2024/05/Ugees.png',
    title: 'Ugees',
    href: 'https://www.shiprocket.in/customers/ugees-case-study/',
    mobileHide: true,
  },
  {
    logo: 'https://sr-website.shiprocket.in/wp-content/uploads/2024/05/Sneakare.png',
    title: 'Sneakare',
    href: 'https://www.shiprocket.in/customers/sneakare-case-study/',
    mobileHide: true,
  },
];

const EXTRA_STORIES: MiniStory[] = [
  {
    logo: 'https://sr-website.shiprocket.in/wp-content/uploads/2025/02/Krishna-Ayurveda.png',
    title: "Krishna's Herbal & Ayurveda",
    href: 'https://www.shiprocket.in/customers/krishnas-herbal-ayurveda-case-study/',
  },
];

const ECOSYSTEM_ROW_1: string[] = [
  'https://sr-website.shiprocket.in/wp-content/uploads/2024/11/logo-1.png',
  'https://sr-website.shiprocket.in/wp-content/uploads/2024/11/logo-2.png',
  'https://sr-website.shiprocket.in/wp-content/uploads/2024/11/logo-3.png',
  'https://sr-website.shiprocket.in/wp-content/uploads/2024/11/logo-4.png',
  'https://sr-website.shiprocket.in/wp-content/uploads/2024/11/shopify.webp',
  'https://sr-website.shiprocket.in/wp-content/uploads/2024/11/woocommerce.webp',
  'https://sr-website.shiprocket.in/wp-content/uploads/2024/11/Zoho.png',
  'https://sr-website.shiprocket.in/wp-content/uploads/2024/11/Razorpay.webp',
];

const ECOSYSTEM_ROW_2: string[] = [
  'https://sr-website.shiprocket.in/wp-content/uploads/2024/11/integtration-9.png',
  'https://sr-website.shiprocket.in/wp-content/uploads/2024/11/integtration-8.png',
  'https://sr-website.shiprocket.in/wp-content/uploads/2024/11/integtration-7.png',
  'https://sr-website.shiprocket.in/wp-content/uploads/2024/11/integtration-6.png',
  'https://sr-website.shiprocket.in/wp-content/uploads/2024/11/integtration-5.png',
  'https://sr-website.shiprocket.in/wp-content/uploads/2024/11/integtration-4.png',
  'https://sr-website.shiprocket.in/wp-content/uploads/2024/11/integtration-3.png',
  'https://sr-website.shiprocket.in/wp-content/uploads/2024/11/integtration-2.png',
  'https://sr-website.shiprocket.in/wp-content/uploads/2024/11/integtration-1.png',
];

const VIDEO_EMBEDS: string[] = [
  'https://www.youtube.com/embed/-ip_9EBBpcU?si=7-le-MaQGitXOUbn',
  'https://www.youtube.com/embed/0ubOi9PpbWo?si=C5JWuvKIULGTCjb',
  'https://www.youtube.com/embed/LTrrcwt3Qvo?si=UyLp3T65kywpf1Uc',
  'https://www.youtube.com/embed/urMiIB0-Lgk?si=nfRWCNlmza-rbTM3',
  'https://www.youtube.com/embed/iDEQR9dttRI?si=Oh5nL3ZnOLzMRIVY',
  'https://www.youtube.com/embed/adqRWn0RQ0c?si=Dr0MWME8onQgEBfm',
  'https://www.youtube.com/embed/GA3pUcoiEco?si=NLvEVn15l9aDv6Y3',
  'https://www.youtube.com/embed/fVy9dcKe0GI?si=V2pSd7EWl-hfn1KS',
];

const WORD_TESTIMONIALS: TestimonialCardItem[] = [
  {
    quote:
      'As a growing D2C brand (Maa Kaa Achar – homemade pickles & more), shipping orders across India used to be a big challenge. With Shiprocket, logistics became smoother — reliable delivery partners, fast pickups, doorstep returns, easy tracking, and wider pin-code coverage. Because of this, our customers get their favorite homemade pickles faster and with better transparency. Their platform also helped us reduce manual effort, improve customer experience, and scale our online orders consistently.',
    name: 'Piyush Jain',
    company: 'Maa Kaa Achar',
    avatar: 'https://sr-website-01.shiprocket.in/sr-website/piyush-jain-t7XT4N.webp',
    linkedin: 'https://www.linkedin.com/in/piyush-jain-25351118',
  },
  {
    quote:
      'Shiprocket has helped me streamline logistics, speed up deliveries, and enhance customer satisfaction—making a significant impact on my overall success. Consistent guidance and dedicated support in streamlining processes, resolving challenges quickly, and optimizing workflows have been truly valuable.',
    name: 'Aakash F.',
    company: 'Panda',
    avatar: 'https://sr-website-01.shiprocket.in/sr-website/aksh-o-oRQfTo.webp',
    linkedin: 'https://www.linkedin.com/in/aakash-f-0112371b9',
  },
  {
    quote:
      'With Shiprocket’s efficient logistics solutions, we’ve been able to streamline our order management, ensure faster deliveries, and provide a smoother experience to our customers—contributing significantly to our growth and seamless coordination.',
    name: 'Narendra Chauhan',
    company: 'Freeman Enterpise Pvt. Ltd.',
    avatar: 'https://sr-website-01.shiprocket.in/sr-website/Narendra-chauhan-GDs9kJ.webp',
    linkedin: 'https://www.linkedin.com/in/narendra-digital-marketer',
  },
  {
    quote:
      'The performance guide we received was a true game-changer. After understanding the insights and implementing the recommended changes, our delivery rate jumped from 46% to 72% within just one month—directly boosting business performance.',
    name: 'Hussain Indorewala',
    company: 'Husain Beauty Centre',
    avatar: 'https://sr-website-01.shiprocket.in/sr-website/hasan-SUx1lD.webp',
    linkedin: 'https://www.linkedin.com/in/hussainid512',
  },
  {
    quote:
      'Shiprocket has made our shipping process much easier and faster. With quick deliveries, smooth tracking, and easy-to-use tools, it has helped us run our operations better and keep our customers happy.',
    name: 'Moses Gilbert',
    company: 'The Ink Bucket',
    avatar: 'https://sr-website-01.shiprocket.in/sr-website/moses-gilbert-jRFb4K.webp',
    linkedin: 'https://www.linkedin.com/in/moses-gilbert-4b4735138',
  },
  {
    quote:
      'Consistent guidance and dedicated support helped streamline processes, resolve challenges quickly, and optimize workflows for our growing business.',
    name: 'Dhrupal Babariya',
    company: 'NIJ Infotech',
    avatar: 'https://sr-website-01.shiprocket.in/sr-website/Dhrupal-Babariya-dMmjwU.webp',
    linkedin: 'https://www.linkedin.com/in/dhrupal-babariya-286b071b8',
  },
  {
    quote:
      'With Shiprocket’s robust logistics solutions, we have seen a remarkable improvement in our SLA performance, faster order processing, and a smoother delivery experience for our customers.',
    name: 'Viren Zalavadiya',
    company: 'Sockscarving',
    avatar: 'https://sr-website.shiprocket.in/sr-website/shivkumar-CfOMms.svg',
    linkedin: 'https://www.linkedin.com/in/viren-zalavadiya-755919195',
  },
  {
    quote:
      'Incredible support over the years has played a key role in helping us ship lakhs of orders across India with reliability and speed across festive surges and everyday dispatches.',
    name: 'Aakash Shah',
    company: 'Lili Origin Private Limited',
    avatar: 'https://sr-website-01.shiprocket.in/sr-website/Akash%20shah-ahUazj.webp',
    linkedin: 'https://www.linkedin.com/in/aakash-k-shah',
  },
  {
    quote:
      'From coordinating pickups to handling escalations and guiding daily operations, the support makes logistics feel effortless.',
    name: 'Amritmala',
    company: 'Amritmala Private Limited',
    avatar: 'https://sr-website.shiprocket.in/sr-website/Amritmal-gPggzH.webp',
    linkedin: 'https://www.linkedin.com/company/103720830',
  },
  {
    quote:
      'For the past five years, shipping online orders has been consistently reliable and hassle-free, with quick pickups, timely deliveries, and accurate tracking.',
    name: 'Shiva Kumar',
    company: 'Orkla India Limited',
    avatar: 'https://sr-website.shiprocket.in/sr-website/shivkumar-CfOMms.svg',
    linkedin: 'https://www.linkedin.com/in/shiva-kumar-2a77a2179',
  },
];

export default function CustomerStoriesPage(): React.JSX.Element {
  const [miniStories, setMiniStories] = useState<MiniStory[]>(MINI_STORIES);
  const [loadedExtra, setLoadedExtra] = useState(false);
  const [activeTab, setActiveTab] = useState<'video' | 'words'>('video');
  const [email, setEmail] = useState('');
  const [newsletterMsg, setNewsletterMsg] = useState('');
  const [animatedStats, setAnimatedStats] = useState<number[]>(STATS.map(() => 0));
  const statsRef = useRef<HTMLElement | null>(null);
  const storiesRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = statsRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting) return;
        const startTime = performance.now();
        const duration = 1600;

        const tick = (now: number) => {
          const progress = Math.min((now - startTime) / duration, 1);
          setAnimatedStats(STATS.map((item) => Math.floor(progress * item.value)));
          if (progress < 1) {
            requestAnimationFrame(tick);
          } else {
            setAnimatedStats(STATS.map((item) => item.value));
          }
        };

        requestAnimationFrame(tick);
        observer.disconnect();
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleLoadMore = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    if (!loadedExtra) {
      setMiniStories((prev) => [...prev, ...EXTRA_STORIES]);
      setLoadedExtra(true);
    }
  };

  const handleScrollToStories = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    if (storiesRef.current) {
      const y = storiesRef.current.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  const handleSubscribe = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setNewsletterMsg('Please enter a valid email address.');
      return;
    }
    setNewsletterMsg('Subscribed! You will receive the latest Shiprocket updates.');
    setEmail('');
  };

  return (
    <div className="sr-customers-page">
      <CompactHeader sticky signupHref="/pages/login" />

      {/* Hero Banner */}
      <section className="caseStudyBannerNew gradientBanner headerOne">
        <div className="sr-cust-container">
          <div className="contentWrapperInner">
            <div className="contentWrapper">
              <h1 className="fontSize52 color-141413">
                <span className="blueText">4 Lakhs+ </span> Happy brands
                <br />
                trust Shiprocket
              </h1>
              <p className="fontSize18">
                Take your business to the next level. Streamline your shipping, reduce costs, and
                <br />
                maximize your reach. Do it all with Shiprocket.
              </p>
              <a href="#customer-stories" onClick={handleScrollToStories} className="scrollToSection blueBtn">
                Start reading
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Our Clients Strip */}
      <section className="Section overflowHidden sr-clients-sec">
        <div className="sr-cust-container">
          <h2 className="color-141413 fontSize52 mb-xl">Our Clients</h2>
          <div className="logoContainer">
            <ul className="logoWrapperInBox3">
              {CLIENT_LOGOS.map((logo) => (
                <li key={logo.src}>
                  <div>
                    <img decoding="async" src={logo.src} alt={logo.alt} />
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Measurable Results Stats */}
      <section className="Section gridLineWithHeadingNew bigHeadingLeftNew" id="our_customer_stats" ref={statsRef}>
        <div className="sr-cust-container">
          <div className="contentWrapper">
            <h2 className="headingText">
              We help customers <br /> achieve measurable results
            </h2>
            <p className="fontSize18">
              Most brands focus on checkout improvements. But the biggest opportunity sits inside the cart—where intent is highest.
            </p>
          </div>
          <ul className="ulGridWIthLineNew mt-xl">
            {STATS.map((stat, idx) => (
              <li key={stat.label}>
                <h3 className="color-141413 fontSize32 num">
                  <span className="value">{animatedStats[idx]}</span>
                  <span className="unit">{stat.unit}</span>
                </h3>
                <p>{stat.label}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Customer Success Stories Bento */}
      <section className="customer-stories Section" id="customer-stories" ref={storiesRef}>
        <div className="sr-cust-container">
          <h2 className="section-title color-141413 fontSize52 mb-xl">Customer success stories</h2>

          <div className="stories-grid">
            <div
              className="story-card big-card"
              style={{
                backgroundImage:
                  'url("https://sr-website.shiprocket.in/wp-content/uploads/2025/02/left-big-section-bg.webp")',
              }}
            >
              <div className="big-card-content">
                <img
                  decoding="async"
                  src="https://sr-website.shiprocket.in/wp-content/uploads/2025/02/Krishna-Ayurveda.png"
                  alt="Krishna's Herbal & Ayurveda Logo"
                  className="brand-logoBig"
                />
                <h3>Krishna’s Herbal &amp; Ayurveda Achieves a 46% Conversion Rate</h3>
                <div className="stats">
                  <div className="stat">
                    <h4 className="color-141413 fontSize24">46%</h4>
                    <p>improvement in session-based conversions</p>
                  </div>
                  <div className="stat">
                    <h4 className="color-141413 fontSize24">49%</h4>
                    <p>growth in user-based conversions</p>
                  </div>
                  <div className="stat">
                    <h4 className="color-141413 fontSize24">8%</h4>
                    <p>increase in average order value</p>
                  </div>
                </div>
                <a
                  href="https://www.shiprocket.in/customers/krishnas-herbal-ayurveda-case-study/"
                  className="btn-outline"
                >
                  Read Story{' '}
                  <span>
                    <img
                      decoding="async"
                      src="https://sr-website-01.shiprocket.in/sr-website/purpelArrow-TnPjFJ.svg"
                      alt=""
                    />
                  </span>
                </a>
              </div>
            </div>

            <div className="right-column">
              {FEATURED_SMALL_STORIES.map((story) => (
                <div
                  key={story.title}
                  className={`story-card small-card ${story.extraClass ?? ''}`}
                  style={{ backgroundImage: `url("${story.bg}")` }}
                >
                  <div className="cardContent">
                    <img decoding="async" src={story.logo} className="brand-logoSmall" alt="Logo" />
                    <h4 className="color-141413 fontSize18">{story.title}</h4>
                    <a href={story.href} className="btn-outline">
                      Read Story{' '}
                      <span>
                        <img
                          decoding="async"
                          src="https://sr-website-01.shiprocket.in/sr-website/purpelArrow-TnPjFJ.svg"
                          alt=""
                        />
                      </span>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bottom-grid" id="case-study-container">
            {miniStories.map((item) => (
              <div
                key={item.title}
                className={`story-card mini-card ${item.mobileHide ? 'mobile-hide' : ''}`}
              >
                <img decoding="async" src={item.logo} alt="Logo" className="mini-cardlogo" />
                <h4 className="color-141413 fontSize18">{item.title}</h4>
                <a href={item.href} className="btn-outline">
                  Read Story{' '}
                  <span>
                    <img
                      decoding="async"
                      src="https://sr-website-01.shiprocket.in/sr-website/purpelArrow-TnPjFJ.svg"
                      alt=""
                    />
                  </span>
                </a>
              </div>
            ))}
          </div>

          {!loadedExtra ? (
            <div className="sr-load-more-wrap" id="load-more-wrapper">
              <a href="#load-more" onClick={handleLoadMore} className="blueBtn" id="load-more-stories">
                Load More
              </a>
            </div>
          ) : (
            <span className="no-more-posts">Showing featured case studies</span>
          )}
        </div>
      </section>

      {/* Courier Partners Visual */}
      <section className="Section pb0 sr-courier-sec">
        <div className="sr-cust-container">
          <div className="contentWrapperNew mb-xl">
            <h2 className="color-141413 textCenter fontSize52">
              Anywhere, Anytime – With Your
              <br />
              Choice of Courier Partners
            </h2>
          </div>
          <div className="sr-courier-visual">
            <img
              decoding="async"
              src="https://sr-website-01.shiprocket.in/sr-website/shiprocket-amination-uenKvj.webp"
              alt="Choice of Courier Partners"
            />
          </div>
        </div>
      </section>

      {/* Ecosystem Integrations */}
      <section className="Section lightbg seamlessSection">
        <div className="sr-cust-container">
          <div className="contentWrapper greyBg">
            <h2 className="color-141413 fontSize52">
              Seamless Integrations with <br />
              250+ Ecosystem partners
            </h2>
          </div>
          <div className="logoContainer colorBoxes">
            <ul className="logoWrapperInBox2">
              {ECOSYSTEM_ROW_1.map((src, i) => (
                <li key={`${src}-${i}`}>
                  <img decoding="async" src={src} alt="ecosystem partner logo" />
                </li>
              ))}
            </ul>
          </div>
          <div className="logoContainer colorBoxes reverseDirection">
            <ul className="logoWrapperInBox2">
              {ECOSYSTEM_ROW_2.map((src, i) => (
                <li key={`${src}-${i}`}>
                  <img decoding="async" src={src} alt="ecosystem integration logo" />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="section newsletter_sec">
        <div className="sr-cust-container">
          <div className="newsletter">
            <h3 className="fontSize52 color-141413">Always Stay in the loop</h3>
            <p className="pb20">
              Keep up with what’s happening at Shiprocket and never miss a product update.
            </p>
            <div className="lightInputEmail">
              <form onSubmit={handleSubscribe} className="es_subscription_form">
                <input
                  className="es_required_field es_txt_email ig-es-form-input"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your e-mail address"
                  required
                />
                <input
                  type="submit"
                  className="es_subscription_form_submit"
                  value="I’m in"
                />
              </form>
              {newsletterMsg && (
                <span className="es_subscription_message" role="alert">
                  {newsletterMsg}
                </span>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Video & Words Testimonials */}
      <section className="Section text-video-section">
        <div className="sr-cust-container">
          <h2 className="section-title fontSize52 color-141413">
            Join 4 Lakhs+ who have <br />
            scaled their business with Shiprocket
          </h2>
          <p className="section-desc fontSize18">
            Everyone starts somewhere. Learn how eCommerce sellers deliver to more than{' '}
            <span>19000+</span> pin codes in India and <span>220+</span> countries &amp; union
            territories across the globe. Discover the best of Shiprocket!
          </p>
          <div className="sli-columns mt-xl">
            <ul className="sli-list">
              <li>Grow your business exponentially and take it to new heights</li>
              <li>Utilize multiple courier partners &amp; maximize your reach</li>
            </ul>
            <ul className="sli-list">
              <li>Take your business international and ship around the world</li>
              <li>Get actionable analytics with the help of an automated panel</li>
            </ul>
          </div>

          <div className="testimonial-tabs">
            <button
              type="button"
              className={`tab-btn ${activeTab === 'video' ? 'active' : ''}`}
              onClick={() => setActiveTab('video')}
            >
              Video
            </button>
            <button
              type="button"
              className={`tab-btn ${activeTab === 'words' ? 'active' : ''}`}
              onClick={() => setActiveTab('words')}
            >
              Words
            </button>
          </div>

          {activeTab === 'video' ? (
            <div className="card-slider" id="cardSliderNew">
              <div className="slider-track">
                {VIDEO_EMBEDS.map((url, idx) => (
                  <iframe
                    key={url}
                    src={url}
                    title={`Customer Story Video ${idx + 1}`}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                  />
                ))}
              </div>
            </div>
          ) : (
            <div className="testimonial-wrapper" id="testimonialWord">
              {WORD_TESTIMONIALS.map((item) => (
                <div className="testimonial-card" key={item.name}>
                  <img
                    decoding="async"
                    src="https://sr-website-01.shiprocket.in/sr-website/quotes-Zj6uUW.webp"
                    className="quote-icon"
                    alt="quote"
                  />
                  <p className="testimonial-text">{item.quote}</p>
                  <div className="user-info">
                    <img decoding="async" src={item.avatar} className="user-logo" alt={item.name} />
                    <div>
                      <h4>{item.name}</h4>
                      <span>{item.company}</span>
                    </div>
                  </div>
                  <div className="LinkedIn">
                    <a href={item.linkedin} target="_blank" rel="noopener noreferrer" aria-label={item.name}>
                      <img
                        decoding="async"
                        src="https://sr-website-01.shiprocket.in/sr-website/linked-in-JyMMZ3.svg"
                        className="icon default"
                        alt="LinkedIn"
                      />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="Section footerCtaSection ctaWithCurvedArrow">
        <div className="sr-cust-container">
          <div className="footerCtaBgWrapper">
            <div className="sr-cta-row">
              <div className="contentWrapper">
                <h2 className="headingText">Never stop growing</h2>
                <p className="content">Unlock your D2C brand’s growth potential and be unstoppable.</p>
              </div>
              <div className="btnWrapperFooter">
                <a
                  href="https://app.shiprocket.in/newlogin"
                  className="whiteBtn"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Let’s go
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CompactFooter />
    </div>
  );
}
