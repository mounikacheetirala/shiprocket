import React, { useState } from 'react';
import './OceanX.css';

interface FeatureCardItem {
  title: string;
  description: string;
  variant: 'guest' | 'summary' | 'steps' | 'rates';
}

interface FamilyCardItem {
  title: string;
  tag: string;
  description: string;
  bullets: string[];
  iconType: 'fcl' | 'lcl' | 'haulage';
}

interface ReviewItem {
  rating: number;
  quote: string;
  initials: string;
  avatarBg: string;
  name: string;
  company: string;
}

interface LaneItem {
  from: string;
  to: string;
  transit: string;
  destFlagStyle: React.CSSProperties;
}

const HERO_STATS = [
  { value: '220+', label: 'Countries Served' },
  { value: '10M+', label: 'Shipments Yearly' },
  { value: 'Real-Time', label: 'Quote Generation' },
];

const FEATURE_CARDS: FeatureCardItem[] = [
  {
    title: 'Industry-First Guest Checkout',
    description: 'Create international shipping quotes without signing up.',
    variant: 'guest',
  },
  {
    title: 'Instant Quote Summary',
    description: 'Receive the quote via email and download it anytime from the panel.',
    variant: 'summary',
  },
  {
    title: 'Minimal Steps',
    description: 'Get your quote in just a few simple steps.',
    variant: 'steps',
  },
  {
    title: 'Real-Time Rates',
    description: 'View live international shipping rates based on your shipment details.',
    variant: 'rates',
  },
];

const FAMILY_CARDS: FamilyCardItem[] = [
  {
    title: 'FCL Shipments',
    tag: 'Full Container · Own Load',
    description:
      'Reserve a complete 20ft, 40ft, or 45ft container for your shipment. Best for high-volume cargo where you have enough goods to fill an entire container — lowest per-unit cost, faster transit, and full control over packing.',
    bullets: ['20ft, 40ft, 40ft HC, 45ft HC', 'Lowest cost per CBM', '22+ Indian ports of loading'],
    iconType: 'fcl',
  },
  {
    title: 'LCL Shipments',
    tag: 'Shared Container · Less Load',
    description:
      "Share container space with other shippers when your cargo doesn't fill an entire container. Best for shipments under 15 CBM. Pay only for the volume you use — flexible scheduling and access to weekly sailings.",
    bullets: ['Pay only for CBM used', 'Weekly sailings', 'No minimum volume'],
    iconType: 'lcl',
  },
  {
    title: 'Inland Haulage & Door Delivery',
    tag: 'FTL · LTL · First & Last Mile',
    description:
      'Move cargo seamlessly from factory to port and port to destination with integrated inland transport. Reliable trucking for first-mile pickup and final delivery, fully tracked end-to-end.',
    bullets: ['First-mile pickup', 'Port-to-door delivery', 'FTL & LTL options'],
    iconType: 'haulage',
  },
];

const EASIEST_BULLETS = [
  'Live rates from 20+ ocean, air & courier partners',
  'Door-to-door delivery with full customs handling',
  'Quote in seconds — no signup required',
];

const EASIEST_STATS = [
  { number: '220', suffix: '+', label: 'Countries' },
  { number: '30', suffix: '%', label: 'Avg. savings' },
  { number: '24/7', suffix: '', label: 'Support' },
];

const REVIEWS_DATA: ReviewItem[] = [
  {
    rating: 5,
    quote:
      'All thanks to offerings like 100% shipment trackability, 24/7 account support, competitive prices, and improved profit margins, we saw an increase in business growth.',
    initials: 'YC',
    avatarBg: '#FBE6FF',
    name: 'Yogesh Chavan',
    company: 'Silver Stars Gems And Jewellery',
  },
  {
    rating: 5,
    quote:
      'I have been using ShiprocketX services to ship to the USA and UK. The user-friendly interface made it simple for me to generate shipping labels, track shipments, and manage orders effortlessly.',
    initials: 'A',
    avatarBg: '#E0F2FE',
    name: 'Abhay',
    company: 'Founder, The Platnum',
  },
  {
    rating: 5,
    quote:
      'What truly sets ShiprocketX apart is its commitment to providing cost-effective and efficient international shipping solutions. I was pleasantly surprised by the competitive rates they offered for both USA and UK.',
    initials: 'RA',
    avatarBg: '#FEF3C7',
    name: 'Ritesh Agarwal',
    company: 'Owner, Shree Jaipur Silver',
  },
  {
    rating: 5,
    quote:
      'Comparing FCL and LCL ocean quotes side-by-side without logging in helped our export team lock in predictable landed costs for our European buyers.',
    initials: 'MK',
    avatarBg: '#DCFCE7',
    name: 'Meera Kulkarni',
    company: 'Operations Lead, Deccan Looms',
  },
];

const POPULAR_LANES: LaneItem[] = [
  {
    from: 'India',
    to: 'Australia',
    transit: '7–10 days',
    destFlagStyle: { background: 'linear-gradient(#012169 50%, #E4002B 50%)' },
  },
  {
    from: 'India',
    to: 'UAE',
    transit: '3–5 days',
    destFlagStyle: {
      background: 'linear-gradient(90deg, #00732F 33%, #FFFFFF 33%, #FFFFFF 66%, #000000 66%)',
    },
  },
  {
    from: 'India',
    to: 'United Kingdom',
    transit: '5–8 days',
    destFlagStyle: {
      background:
        'linear-gradient(135deg, #012169 25%, #FFFFFF 25%, #FFFFFF 33%, #C8102E 33%, #C8102E 40%, #FFFFFF 40%, #FFFFFF 60%, #C8102E 60%, #C8102E 67%, #FFFFFF 67%, #FFFFFF 75%, #012169 75%)',
    },
  },
  {
    from: 'India',
    to: 'Singapore',
    transit: '4–6 days',
    destFlagStyle: { background: 'linear-gradient(#EF3340 50%, #FFFFFF 50%)' },
  },
  {
    from: 'India',
    to: 'Canada',
    transit: '8–12 days',
    destFlagStyle: {
      background: 'linear-gradient(90deg, #FF0000 25%, #FFFFFF 25%, #FFFFFF 75%, #FF0000 75%)',
    },
  },
  {
    from: 'India',
    to: 'USA',
    transit: '6–9 days',
    destFlagStyle: {
      background:
        'linear-gradient(#B22234 0%, #B22234 14%, #FFFFFF 14%, #FFFFFF 28%, #B22234 28%, #B22234 42%, #FFFFFF 42%, #FFFFFF 56%, #B22234 56%, #B22234 70%, #FFFFFF 70%, #FFFFFF 84%, #B22234 84%)',
    },
  },
];

const INCOTERM_OPTIONS = ['EXW', 'FOB', 'CIF', 'CFR', 'DDP', 'DAP'];

const StarIcon: React.FC = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="#F59E0B" stroke="#F59E0B" strokeWidth="1.5">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
  </svg>
);

const VerifiedBadge: React.FC = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" aria-label="Verified">
    <path
      d="M12 2 L14.39 4.42 L17.83 4.18 L18.34 7.59 L21.18 9.55 L19.69 12.65 L21.18 15.74 L18.34 17.7 L17.83 21.11 L14.39 20.87 L12 23.3 L9.61 20.87 L6.17 21.11 L5.66 17.7 L2.82 15.74 L4.31 12.65 L2.82 9.55 L5.66 7.59 L6.17 4.18 L9.61 4.42 Z"
      fill="#16A34A"
    />
    <path
      d="M9 12.5 L11 14.5 L15 10.5"
      stroke="#fff"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />
  </svg>
);

const CheckCircleSmall: React.FC = () => (
  <svg
    width="13"
    height="13"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="ox-check-green"
    aria-hidden="true"
  >
    <circle cx="12" cy="12" r="10" />
    <path d="m9 12 2 2 4-4" />
  </svg>
);

export const ShiprocketOceanXPage: React.FC = () => {
  const [agentPrompt, setAgentPrompt] = useState('');
  const [manualOpen, setManualOpen] = useState(true);
  const [mode, setMode] = useState<'FCL' | 'LCL' | null>(null);
  const [fromPort, setFromPort] = useState('');
  const [toPort, setToPort] = useState('');
  const [readyDate, setReadyDate] = useState('');
  const [incoterm, setIncoterm] = useState('');
  const [incotermDropdownOpen, setIncotermDropdownOpen] = useState(false);
  const [phone, setPhone] = useState('');
  const [quoteStatus, setQuoteStatus] = useState<string | null>(null);
  const [reviewIndex, setReviewIndex] = useState(0);

  const canSubmitQuote =
    Boolean(mode) &&
    fromPort.trim().length > 0 &&
    toPort.trim().length > 0 &&
    phone.trim().length === 10;

  const handleSwapPorts = () => {
    const temp = fromPort;
    setFromPort(toPort);
    setToPort(temp);
  };

  const handleGetQuotes = () => {
    if (!canSubmitQuote) return;
    setQuoteStatus(
      `Instant ${mode} quote request prepared for ${fromPort.trim()} → ${toPort.trim()} (+91 ${phone}).`
    );
  };

  const handleAgentSend = () => {
    if (!agentPrompt.trim()) return;
    setQuoteStatus(`AgentX received request: "${agentPrompt.trim()}"`);
    setAgentPrompt('');
  };

  const visibleReviews = REVIEWS_DATA.slice(reviewIndex, reviewIndex + 3);
  const maxReviewIndex = Math.max(0, REVIEWS_DATA.length - 3);

  return (
    <div className="ox-site">
      <div className="ox-shell">
        {/* HERO SECTION */}
        <section
          className="ox-hero"
          style={{
            backgroundImage: `linear-gradient(100deg, rgba(8,6,22,.92) 0%, rgba(12,8,32,.85) 30%, rgba(18,12,45,.78) 55%, rgba(22,15,55,.72) 80%, rgba(25,18,60,.68) 100%), url('https://sr-cdn-1.shiprocket.in/srx/img/landing-hero-background.jpg'), radial-gradient(circle at 30% 40%, #2A1B66 0%, #0F0826 70%)`,
          }}
        >
          <header className="ox-topnav">
            <div className="ox-brand">
              <img
                src="https://sr-cdn-1.shiprocket.in/srx/img/srx-logo.webp"
                alt="SRX Logo"
                className="ox-brand-logo"
              />
            </div>
            <button type="button" className="ox-login-btn ox-fluid-btn">
              Login / Create Account
            </button>
          </header>

          <div className="ox-hero-grid">
            <div className="ox-hero-copy">
              <div className="ox-ai-pill ox-fluid-xs">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M13 2 L4 14 L11 14 L11 22 L20 10 L13 10 Z" />
                </svg>
                <span>AI-Powered Quotes</span>
              </div>

              <h1 className="ox-h1 ox-fluid-h1">
                Get Instant Ocean Freight Quotes for{' '}
                <span className="ox-h1-gradient">FCL &amp; LCL Shipping</span>
              </h1>

              <p className="ox-hero-sub ox-fluid-body-lg">Compare Ocean Freight Rates in Seconds</p>

              <p className="ox-hero-desc ox-fluid-body">
                Compare international shipping rates, transit times, and freight options in seconds,
                all in one place. No signup required.
              </p>

              <div className="ox-hero-stats">
                {HERO_STATS.map((stat) => (
                  <div key={stat.label} className="ox-hero-stat">
                    <div className="ox-hero-stat-val ox-fluid-stat">{stat.value}</div>
                    <div className="ox-hero-stat-lbl ox-fluid-xs">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* QUOTE CARD */}
            <div className="ox-quote-wrap">
              <div className="ox-quote-card">
                <div className="ox-agentx-panel">
                  <div className="ox-agentx-head">
                    <span className="ox-agentx-badge">
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z" />
                        <path d="M20 3v4" />
                        <path d="M22 5h-4" />
                        <path d="M4 17v2" />
                        <path d="M5 18H3" />
                      </svg>
                    </span>
                    <p className="ox-agentx-desc ox-fluid-body-lg">
                      Book an ocean shipment in seconds with{' '}
                      <span className="ox-agentx-word">Agent</span>
                      <img
                        src="https://sr-cdn-1.shiprocket.in/srx/img/srx-x.webp"
                        alt="X"
                        className="ox-agentx-x"
                      />
                    </p>
                  </div>

                  <div className="ox-agentx-field">
                    <textarea
                      rows={2}
                      placeholder="Ask AgentX to create an ocean shipment for you"
                      className="ox-agentx-input ox-fluid-input"
                      value={agentPrompt}
                      onChange={(e) => setAgentPrompt(e.target.value)}
                    />
                    <button
                      type="button"
                      disabled={!agentPrompt.trim()}
                      onClick={handleAgentSend}
                      aria-label="Ask AgentX — type a message to send"
                      className="ox-agentx-send"
                    >
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M12 19V5" />
                        <path d="m5 12 7-7 7 7" />
                      </svg>
                    </button>
                  </div>
                </div>

                {/* Manual Toggle Divider */}
                <div className="ox-divider-row">
                  <div className="ox-divider-line" />
                  <button
                    type="button"
                    className="ox-manual-toggle ox-fluid-xs"
                    aria-expanded={manualOpen}
                    onClick={() => setManualOpen((prev) => !prev)}
                  >
                    <svg
                      width="13"
                      height="13"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#745BE7"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" />
                      <path d="m15 5 4 4" />
                    </svg>
                    <span>Fill in your shipment details manually</span>
                    <svg
                      width="13"
                      height="13"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#94A3B8"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className={manualOpen ? 'ox-chevron-up' : ''}
                    >
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  </button>
                  <div className="ox-divider-line ox-divider-line--rev" />
                </div>

                {manualOpen && (
                  <div className="ox-manual-body">
                    <div className="ox-field-label ox-fluid-xs">MODE</div>
                    <div className="ox-mode-row">
                      <button
                        type="button"
                        onClick={() => setMode('FCL')}
                        className={`ox-mode-btn ox-fluid-sm ${mode === 'FCL' ? 'is-selected' : ''}`}
                      >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                          <path
                            d="M12 2.5 L21 7 L21 17 L12 21.5 L3 17 L3 7 Z"
                            stroke="currentColor"
                            strokeWidth="1.6"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M3 7 L12 11.5 L21 7"
                            stroke="currentColor"
                            strokeWidth="1.6"
                            strokeLinejoin="round"
                          />
                          <path d="M12 11.5 L12 21.5" stroke="currentColor" strokeWidth="1.6" />
                        </svg>
                        <span>FCL</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setMode('LCL')}
                        className={`ox-mode-btn ox-fluid-sm ${mode === 'LCL' ? 'is-selected' : ''}`}
                      >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                          <rect
                            x="2"
                            y="13"
                            width="20"
                            height="8"
                            rx="0.8"
                            stroke="currentColor"
                            strokeWidth="1.6"
                            fill="currentColor"
                            fillOpacity="0.15"
                          />
                          <line x1="12" y1="13" x2="12" y2="21" stroke="currentColor" strokeWidth="1.4" />
                          <rect
                            x="3"
                            y="6"
                            width="9"
                            height="7"
                            rx="0.7"
                            stroke="currentColor"
                            strokeWidth="1.6"
                            fill="currentColor"
                            fillOpacity="0.25"
                          />
                          <line x1="7.5" y1="6" x2="7.5" y2="13" stroke="currentColor" strokeWidth="1.3" />
                          <rect
                            x="13"
                            y="3"
                            width="8"
                            height="10"
                            rx="0.7"
                            stroke="currentColor"
                            strokeWidth="1.6"
                            fill="currentColor"
                            fillOpacity="0.4"
                          />
                          <line x1="17" y1="3" x2="17" y2="13" stroke="currentColor" strokeWidth="1.3" />
                        </svg>
                        <span>LCL</span>
                      </button>
                    </div>

                    <div className="ox-field-label ox-fluid-xs">ROUTE</div>
                    <div className="ox-route-row">
                      <div className="ox-route-box">
                        <div className="ox-mini-caption">FROM</div>
                        <input
                          type="text"
                          placeholder="Search origin…"
                          className="ox-route-input ox-fluid-sm"
                          value={fromPort}
                          onChange={(e) => setFromPort(e.target.value)}
                        />
                      </div>

                      <button
                        type="button"
                        title="Swap ports"
                        onClick={handleSwapPorts}
                        className="ox-swap-btn"
                      >
                        ›
                      </button>

                      <div className="ox-route-box">
                        <div className="ox-mini-caption">TO</div>
                        <input
                          type="text"
                          placeholder="Search destination…"
                          className="ox-route-input ox-fluid-sm"
                          value={toPort}
                          onChange={(e) => setToPort(e.target.value)}
                        />
                      </div>
                    </div>

                    <div className="ox-dt-row">
                      <div className="ox-dt-col">
                        <div className="ox-field-label ox-fluid-xs">READY DATE</div>
                        <div className="ox-select-box">
                          <input
                            type="date"
                            value={readyDate}
                            onChange={(e) => setReadyDate(e.target.value)}
                            className="ox-date-input ox-fluid-sm"
                          />
                        </div>
                      </div>

                      <div className="ox-dt-col ox-relative">
                        <div className="ox-field-label ox-fluid-xs">INCOTERMS</div>
                        <button
                          type="button"
                          onClick={() => setIncotermDropdownOpen((prev) => !prev)}
                          className="ox-select-box ox-select-btn"
                        >
                          <span
                            className={`ox-fluid-sm ${
                              incoterm ? 'ox-val-filled' : 'ox-val-placeholder'
                            }`}
                          >
                            {incoterm || 'Choose…'}
                          </span>
                          <span className="ox-arrow-down">⌄</span>
                        </button>

                        {incotermDropdownOpen && (
                          <ul className="ox-incoterm-menu">
                            {INCOTERM_OPTIONS.map((term) => (
                              <li key={term}>
                                <button
                                  type="button"
                                  onClick={() => {
                                    setIncoterm(term);
                                    setIncotermDropdownOpen(false);
                                  }}
                                  className="ox-incoterm-option ox-fluid-xs"
                                >
                                  {term}
                                </button>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </div>

                    <div className="ox-phone-wrap">
                      <label className="ox-field-label ox-fluid-xs">Phone Number</label>
                      <div className="ox-phone-box">
                        <span className="ox-phone-prefix ox-fluid-sm">+91</span>
                        <input
                          type="tel"
                          inputMode="tel"
                          maxLength={10}
                          placeholder="98765 43210"
                          value={phone}
                          onChange={(e) =>
                            setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))
                          }
                          className="ox-phone-input ox-fluid-sm"
                        />
                      </div>
                    </div>

                    <button
                      type="button"
                      disabled={!canSubmitQuote}
                      onClick={handleGetQuotes}
                      className={`ox-cta-btn ox-fluid-sm-bold ${
                        canSubmitQuote ? 'is-ready' : 'is-disabled'
                      }`}
                    >
                      <span>GET QUOTES</span>
                      <span className="ox-cta-arrow">→</span>
                    </button>

                    {quoteStatus && (
                      <div className="ox-status-banner ox-fluid-xs" role="status">
                        {quoteStatus}
                      </div>
                    )}

                    <div className="ox-trust-row ox-fluid-xs">
                      <div className="ox-trust-item">
                        <CheckCircleSmall />
                        <span>Secured Booking</span>
                      </div>
                      <div className="ox-trust-item">
                        <CheckCircleSmall />
                        <span>FIATA Compliant</span>
                      </div>
                      <div className="ox-trust-item">
                        <CheckCircleSmall />
                        <span>180+ Ports</span>
                      </div>
                      <div className="ox-trust-item">
                        <CheckCircleSmall />
                        <span>Instant Confirmation</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* EVERYTHING YOU NEED TO SHIP SMARTER */}
        <section className="ox-section ox-bg-white">
          <div className="ox-container-narrow">
            <h2 className="ox-h2 ox-fluid-h2 ox-mb-36">Everything You Need to Ship Smarter</h2>

            <div className="ox-features-grid">
              {FEATURE_CARDS.map((card) => (
                <div key={card.title} className="ox-feature-card">
                  <h3 className="ox-feature-title ox-fluid-h4">{card.title}</h3>
                  <p className="ox-feature-desc ox-fluid-sm">{card.description}</p>

                  <div className="ox-feature-well">
                    {card.variant === 'guest' && (
                      <>
                        <span className="ox-pill-badge ox-pill--tl ox-fluid-xs">
                          <span className="ox-dot-green" />
                          No Sign-Up Needed
                        </span>
                        <div className="ox-guest-box">
                          <span className="ox-guest-home">
                            <svg
                              width="14"
                              height="14"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="#64748B"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <path d="M3 9l9-6 9 6v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                            </svg>
                          </span>
                          <div className="ox-skeleton-bars">
                            <span className="ox-bar-lg" />
                            <span className="ox-bar-sm" />
                          </div>
                        </div>
                        <span className="ox-pill-badge ox-pill--br ox-fluid-xs">
                          <span className="ox-dot-green" />
                          Zero Login Hassle
                        </span>
                      </>
                    )}

                    {card.variant === 'summary' && (
                      <>
                        <span className="ox-pill-badge ox-pill--tr ox-fluid-xs">
                          <span className="ox-dot-green" />
                          Download anytime
                        </span>
                        <div className="ox-summary-card">
                          <div className="ox-summary-heading ox-fluid-xs">Quote Summary</div>
                          <div className="ox-prog-track">
                            <div className="ox-prog-fill ox-prog--full" />
                          </div>
                          <div className="ox-prog-track">
                            <div className="ox-prog-fill ox-prog--purple" />
                          </div>
                          <div className="ox-prog-track">
                            <div className="ox-prog-fill ox-prog--short" />
                          </div>
                        </div>
                        <span className="ox-pill-badge ox-pill--bl ox-fluid-xs">
                          <span className="ox-dot-green" />
                          Instant Quote Summary
                        </span>
                      </>
                    )}

                    {card.variant === 'steps' && (
                      <div className="ox-steps-mini-card">
                        <div className="ox-window-dots">
                          <span className="ox-wdot ox-wdot--red" />
                          <span className="ox-wdot ox-wdot--amber" />
                          <span className="ox-wdot ox-wdot--green" />
                        </div>
                        <div className="ox-steps-mini-title">Request a Shipping Quote</div>
                        <div className="ox-steps-mini-grid">
                          {[1, 2, 3, 4, 5, 6].map((num) => (
                            <div
                              key={num}
                              className={`ox-mini-step ${num === 2 ? 'is-current' : ''}`}
                            >
                              <span>STEP {num}</span>
                              <i />
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {card.variant === 'rates' && (
                      <>
                        <div className="ox-rate-circle">
                          <div className="ox-rate-pop">
                            <div className="ox-rate-lbl">Shipping Rates</div>
                            <div className="ox-rate-route">New Delhi → USA</div>
                            <div className="ox-rate-price">₹ 780.00</div>
                          </div>
                        </div>
                        <span className="ox-pill-badge ox-pill--bl ox-fluid-xs">
                          <span className="ox-dot-green" />
                          Based on Shipment
                        </span>
                      </>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FCL / LCL / INLAND HAULAGE FAMILY SECTION */}
        <section className="ox-family-section ox-bg-white">
          <div className="ox-container-narrow">
            <div className="ox-family-grid">
              {FAMILY_CARDS.map((card) => (
                <div key={card.title} className="ox-family-card">
                  <span className="ox-family-glow" aria-hidden="true" />
                  <div className="ox-family-head">
                    <div
                      className={`ox-family-icon ${
                        card.iconType === 'haulage' ? 'is-green' : 'is-blue'
                      }`}
                    >
                      {card.iconType === 'fcl' && (
                        <svg
                          viewBox="0 0 56 56"
                          width="36"
                          height="36"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <rect
                            x="6"
                            y="14"
                            width="44"
                            height="28"
                            rx="2"
                            fill="currentColor"
                            fillOpacity="0.18"
                          />
                          <line x1="14" y1="14" x2="14" y2="42" />
                          <line x1="22" y1="14" x2="22" y2="42" />
                          <line x1="30" y1="14" x2="30" y2="42" />
                          <line x1="38" y1="14" x2="38" y2="42" />
                          <line x1="46" y1="14" x2="46" y2="42" />
                        </svg>
                      )}
                      {card.iconType === 'lcl' && (
                        <svg
                          viewBox="0 0 56 56"
                          width="36"
                          height="36"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <rect
                            x="6"
                            y="14"
                            width="44"
                            height="28"
                            rx="2"
                            fill="currentColor"
                            fillOpacity="0.1"
                          />
                          <rect
                            x="10"
                            y="20"
                            width="10"
                            height="16"
                            fill="currentColor"
                            fillOpacity="0.55"
                            stroke="none"
                          />
                          <rect
                            x="22"
                            y="18"
                            width="8"
                            height="18"
                            fill="currentColor"
                            fillOpacity="0.35"
                            stroke="none"
                          />
                          <rect
                            x="32"
                            y="22"
                            width="9"
                            height="14"
                            fill="currentColor"
                            fillOpacity="0.55"
                            stroke="none"
                          />
                        </svg>
                      )}
                      {card.iconType === 'haulage' && (
                        <svg
                          viewBox="0 0 56 56"
                          width="36"
                          height="36"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <rect
                            x="32"
                            y="22"
                            width="14"
                            height="14"
                            rx="1.5"
                            fill="currentColor"
                            fillOpacity="0.2"
                          />
                          <path d="M32 28 L36 28 L36 22" />
                          <rect
                            x="6"
                            y="16"
                            width="26"
                            height="20"
                            rx="1.5"
                            fill="currentColor"
                            fillOpacity="0.3"
                          />
                          <circle cx="14" cy="40" r="3.5" fill="currentColor" />
                          <circle cx="14" cy="40" r="1.4" fill="#fff" />
                          <circle cx="40" cy="40" r="3.5" fill="currentColor" />
                          <circle cx="40" cy="40" r="1.4" fill="#fff" />
                          <line x1="2" y1="44" x2="54" y2="44" opacity="0.5" />
                        </svg>
                      )}
                    </div>
                    <div>
                      <div className="ox-family-title ox-fluid-h4">{card.title}</div>
                      <div className="ox-family-tag ox-fluid-xs">{card.tag}</div>
                    </div>
                  </div>

                  <p className="ox-family-desc ox-fluid-sm">{card.description}</p>

                  <ul className="ox-family-list">
                    {card.bullets.map((b) => (
                      <li key={b} className="ox-family-li ox-fluid-xs">
                        <svg
                          width="12"
                          height="12"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="#16A34A"
                          strokeWidth="3"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* THE EASIEST PLATFORM TO SHIP INTERNATIONALLY */}
        <section className="ox-section ox-bg-white">
          <div className="ox-container-narrow">
            <div className="ox-easiest-grid">
              <div className="ox-easiest-copy">
                <div className="ox-eyebrow ox-fluid-xs">eCommerce exports simplified</div>
                <h2 className="ox-h2 ox-fluid-h2 ox-mb-14">
                  The easiest platform to ship <span className="ox-green-text">internationally</span>
                </h2>
                <p className="ox-easiest-sub ox-fluid-sm">
                  Our international shipping platform makes it simpler to serve global customers —
                  discover new markets, compare rates instantly, and book without signing up.
                </p>

                <ul className="ox-easiest-list">
                  {EASIEST_BULLETS.map((text) => (
                    <li key={text} className="ox-easiest-li ox-fluid-sm">
                      <span className="ox-check-circle">
                        <svg
                          width="14"
                          height="14"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                      </span>
                      <span>{text}</span>
                    </li>
                  ))}
                </ul>

                <div className="ox-easiest-stats">
                  {EASIEST_STATS.map((st) => (
                    <div key={st.label}>
                      <div className="ox-easiest-stat-num ox-fluid-h2">
                        {st.number}
                        {st.suffix && <span className="ox-purple-accent">{st.suffix}</span>}
                      </div>
                      <div className="ox-easiest-stat-lbl ox-fluid-xs">{st.label}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="ox-easiest-visual-wrap">
                <div
                  className="ox-easiest-visual"
                  style={{
                    backgroundImage:
                      "url('https://sr-cdn-1.shiprocket.in/srx/img/marine-containers.jpg')",
                  }}
                />
                <div className="ox-float-tag ox-float-tag--tl">
                  <span className="ox-float-icon ox-float-icon--blue">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M2 16 L11 15 L16 6 L18 6.5 L15 15.5 L22 15 L22.5 16 L15 18 L16 22 L14.5 22.5 L11 18 L2 19 Z" />
                    </svg>
                  </span>
                  <div>
                    <div className="ox-float-title ox-fluid-xs">Mumbai → Hamburg</div>
                    <div className="ox-float-sub">22–26 days · LCL</div>
                  </div>
                </div>

                <div className="ox-float-tag ox-float-tag--br">
                  <span className="ox-float-icon ox-float-icon--green">
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </span>
                  <div>
                    <div className="ox-float-title ox-fluid-xs">Booking confirmed</div>
                    <div className="ox-float-sub">Tracked end-to-end</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CLIENT REVIEWS + CTA BANNER + POPULAR LANES */}
        <section className="ox-section ox-bg-slate">
          <div className="ox-container-narrow">
            <div className="ox-reviews-top">
              <div>
                <span className="ox-reviews-tag ox-fluid-xs">
                  <span className="ox-dot-purple" />
                  REVIEWS
                </span>
                <h2 className="ox-h2 ox-fluid-h2 ox-mb-14">
                  Our client <span className="ox-green-text">Experiences</span>
                </h2>
                <div className="ox-rating-pill">
                  <span className="ox-stars-inline">
                    <StarIcon />
                    <StarIcon />
                    <StarIcon />
                    <StarIcon />
                    <StarIcon />
                  </span>
                  <span className="ox-rating-score ox-fluid-xs">4.9/5</span>
                  <span className="ox-rating-count ox-fluid-xs">· 50,000+ customers</span>
                </div>
              </div>

              <div className="ox-reviews-arrows">
                <button
                  type="button"
                  aria-label="Previous review"
                  disabled={reviewIndex === 0}
                  onClick={() => setReviewIndex((p) => Math.max(0, p - 1))}
                  className="ox-circle-btn"
                >
                  ‹
                </button>
                <button
                  type="button"
                  aria-label="Next review"
                  disabled={reviewIndex >= maxReviewIndex}
                  onClick={() => setReviewIndex((p) => Math.min(maxReviewIndex, p + 1))}
                  className="ox-circle-btn"
                >
                  ›
                </button>
              </div>
            </div>

            <div className="ox-reviews-grid">
              {visibleReviews.map((rev) => (
                <div key={rev.name} className="ox-review-card">
                  <span className="ox-stars-inline">
                    <StarIcon />
                    <StarIcon />
                    <StarIcon />
                    <StarIcon />
                    <StarIcon />
                  </span>
                  <p className="ox-review-quote ox-fluid-sm">{rev.quote}</p>
                  <div className="ox-review-author">
                    <div className="ox-review-avatar" style={{ background: rev.avatarBg }}>
                      {rev.initials}
                    </div>
                    <div>
                      <div className="ox-review-name ox-fluid-xs">
                        <span>{rev.name}</span>
                        <VerifiedBadge />
                      </div>
                      <div className="ox-review-company">{rev.company}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* PURPLE CTA BANNER */}
            <div className="ox-purple-banner">
              <div className="ox-purple-banner-left">
                <div className="ox-free-badge ox-fluid-xs">FREE FOREVER</div>
                <h3 className="ox-purple-banner-title ox-fluid-h3">
                  Maximise profits by estimating costs beforehand
                </h3>
                <div className="ox-purple-perks ox-fluid-xs">
                  <span>✓ Save up to 30%</span>
                  <span>✓ No signup needed</span>
                  <span>✓ Quote in 60 seconds</span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleGetQuotes}
                className="ox-banner-calc-btn ox-fluid-sm-bold"
              >
                <span>Calculate Now</span>
                <span>→</span>
              </button>
            </div>

            {/* GO FROM LOCAL TO GLOBAL LANES */}
            <div className="ox-lanes-box">
              <div className="ox-lanes-head">
                <h2 className="ox-h2 ox-fluid-h2 ox-mb-4">
                  Go from <span className="ox-green-text">local</span> to{' '}
                  <span className="ox-purple-accent">global</span>
                </h2>
                <p className="ox-lanes-sub ox-fluid-sm">
                  Popular shipping lanes with the lowest live rates
                </p>
              </div>

              <div className="ox-lanes-grid">
                {POPULAR_LANES.map((lane) => (
                  <button
                    key={lane.to}
                    type="button"
                    onClick={() => {
                      setFromPort(lane.from);
                      setToPort(lane.to);
                      setManualOpen(true);
                    }}
                    className="ox-lane-card"
                  >
                    <span className="ox-flags-pair">
                      <span className="ox-flag-india" />
                      <span className="ox-flag-dest" style={lane.destFlagStyle} />
                    </span>
                    <div className="ox-lane-info">
                      <div className="ox-lane-route ox-fluid-sm-bold">
                        <span>{lane.from}</span>
                        <span className="ox-lane-arrow">→</span>
                        <span>{lane.to}</span>
                      </div>
                      <div className="ox-lane-transit ox-fluid-xs">{lane.transit}</div>
                    </div>
                    <span className="ox-lane-go">→</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="ox-footer ox-fluid-xs">
          <div>
            © 2026 <strong className="ox-footer-brand">Shiprocket</strong>{' '}
            <span className="ox-footer-cross">Cross Border</span> . Global shipping simplified.
          </div>
          <div className="ox-footer-links">
            <a href="#">Terms</a>
            <span>·</span>
            <a href="#">Privacy</a>
            <span>·</span>
            <a href="#">Help</a>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default ShiprocketOceanXPage;
