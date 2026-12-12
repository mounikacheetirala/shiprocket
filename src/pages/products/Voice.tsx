import React, { useState, useRef } from 'react';
import './Voice.css';

interface AgentCardItem {
  id: string;
  name: string;
  industry: string;
  avatar: string;
  initials: string;
  avatarGradient: string;
  audioSrc: string;
  tags: string[];
}

interface PlatformTabItem {
  title: string;
  tagline: string;
  highlights: { bold: string; text: string }[];
  image: string;
}

const NAV_ITEMS = [
  { label: 'Platform', href: 'https://www.twentytwo.in/', current: true },
  { label: 'Pricing', href: 'https://www.twentytwo.in/pricing/' },
  { label: 'Use cases', href: 'https://www.twentytwo.in/use-cases/' },
  { label: 'Resources', href: 'https://twentytwo.documentationai.com/', external: true },
  { label: 'Blog', href: 'https://www.twentytwo.in/blog/' },
];

const AGENT_CARDS: AgentCardItem[] = [
  {
    id: 'ria',
    name: 'Ria',
    industry: 'Ecommerce',
    avatar: 'https://www.twentytwo.in/wp-content/themes/Twenty2/assets/img/perf/avatar-namita.jpg',
    initials: 'Ria',
    avatarGradient: 'linear-gradient(135deg,#f9a56b,#e07070)',
    audioSrc: 'https://www.twentytwo.in/wp-content/themes/Twenty2/assets/audio/ria.mp3',
    tags: ['Cart Recovery', 'COD Confirm', 'Returns', 'Prompt Query Handling'],
  },
  {
    id: 'aakash',
    name: 'Aakash',
    industry: 'Education',
    avatar: 'https://www.twentytwo.in/wp-content/themes/Twenty2/assets/img/perf/avatar-aakash.jpg',
    initials: 'Aak',
    avatarGradient: 'linear-gradient(135deg,#a78bfa,#7c54e0)',
    audioSrc: 'https://www.twentytwo.in/wp-content/themes/Twenty2/assets/audio/aakash.mp3',
    tags: ['Lead Qualification', 'Fee Reminders', 'Admissions', 'Instant Response'],
  },
  {
    id: 'varsha',
    name: 'Varsha',
    industry: 'BFSI',
    avatar: 'https://www.twentytwo.in/wp-content/themes/Twenty2/assets/img/perf/avatar-shivani.jpg',
    initials: 'Var',
    avatarGradient: 'linear-gradient(135deg,#fbbf24,#f59e0b)',
    audioSrc: 'https://www.twentytwo.in/wp-content/themes/Twenty2/assets/audio/varsha.mp3',
    tags: ['KYC Follow-up', 'Loan Updates', 'Collections', 'Live 24/7'],
  },
  {
    id: 'ayush',
    name: 'Ayush',
    industry: 'Healthcare',
    avatar: 'https://www.twentytwo.in/wp-content/themes/Twenty2/assets/img/perf/avatar-devesh.jpg',
    initials: 'Ayu',
    avatarGradient: 'linear-gradient(135deg,#6ee7b7,#10b981)',
    audioSrc: 'https://www.twentytwo.in/wp-content/themes/Twenty2/assets/audio/ayush.mp3',
    tags: ['Appointment Booking', 'Reminders', 'Follow-ups', 'Checks Calendar'],
  },
];

const PLATFORM_SLIDES: PlatformTabItem[] = [
  {
    title: 'AI Assistants',
    tagline: 'Your business is never on break',
    image: 'https://sr-website-01.shiprocket.in/sr-website/Container-3rpCQD.webp',
    highlights: [
      { bold: 'Live 24/7:', text: 'answers and calls at 3am as readily as 3pm.' },
      { bold: 'Logs every outcome:', text: 'full transcript and summary, every single call.' },
      {
        bold: 'Zero training time:',
        text: 'reads your business and starts working immediately.',
      },
    ],
  },
  {
    title: 'Campaign Manager',
    tagline: '10,000 numbers. 10,000 conversations. No manual dialling.',
    image: 'https://sr-website-01.shiprocket.in/sr-website/Container-1-4kRPIm.webp',
    highlights: [
      {
        bold: 'Runs calls concurrently:',
        text: 'Thousands of conversations happening at once, not one at a time',
      },
      {
        bold: 'Auto-retries failed calls:',
        text: "no answer doesn't mean no contact; it tries again on schedule.",
      },
      {
        bold: "Calls at the customer's preferred time:",
        text: 'or in real time the moment a trigger fires.',
      },
      {
        bold: 'No manual list analysis:',
        text: 'upload the list, set the goal, the rest runs itself.',
      },
    ],
  },
  {
    title: 'Telephony Manager',
    tagline: 'A business number in minutes. Bring your own or rent one.',
    image: 'https://sr-website-01.shiprocket.in/sr-website/Container-2-ZlpPRl.webp',
    highlights: [
      {
        bold: 'Instant provisioning:',
        text: 'no telecom paperwork, no waiting on a provider.',
      },
      {
        bold: 'Bring your existing number:',
        text: 'port it in without disrupting customers.',
      },
      {
        bold: 'One dashboard:',
        text: 'manage every inbound and outbound line from a single screen.',
      },
    ],
  },
  {
    title: 'Analytics and Actions',
    tagline: 'Every call summarised. Every action logged. Synced to your CRM/internal tools.',
    image: 'https://sr-website-01.shiprocket.in/sr-website/Container-3-OgBM54.webp',
    highlights: [
      {
        bold: 'AI call summaries:',
        text: 'know what happened without listening to a single recording.',
      },
      {
        bold: 'Action items extracted:',
        text: '"call back tomorrow," "already paid," tagged automatically.',
      },
      {
        bold: 'Synced to your CRM:',
        text: 'updates pushed directly into Salesforce, HubSpot, Zoho, or your internal tools.',
      },
    ],
  },
];

const METRICS_ITEMS = [
  { value: '< 40%', label: 'Reduction in calling ops cost', wide: true },
  { value: '100%', label: 'of your list get called every month', wide: false },
  { value: '24/7', label: 'No sick days. No attrition. No training costs.', wide: false },
];

const FOOTER_INDUSTRIES = [
  { label: 'E-commerce', href: 'https://www.twentytwo.in/use-cases/ecommerce/' },
  { label: 'Finance & Banking', href: 'https://www.twentytwo.in/use-cases/finance-banking/' },
  { label: 'Insurance', href: 'https://www.twentytwo.in/use-cases/insurance/' },
  { label: 'Real Estate', href: 'https://www.twentytwo.in/use-cases/real-estate/' },
  { label: 'Education & Tutoring', href: 'https://www.twentytwo.in/use-cases/education/' },
  { label: 'Healthcare & Medical', href: 'https://www.twentytwo.in/use-cases/healthcare/' },
  { label: 'HR & People Success', href: 'https://www.twentytwo.in/use-cases/hr-people/' },
  { label: 'Automotive', href: 'https://www.twentytwo.in/use-cases/automotive/' },
  { label: 'Retail', href: 'https://www.twentytwo.in/use-cases/retail/' },
  { label: 'Food & Beverage', href: 'https://www.twentytwo.in/use-cases/food-beverage/' },
  { label: 'Manufacturing', href: 'https://www.twentytwo.in/use-cases/manufacturing/' },
  { label: 'Hospitality & Travel', href: 'https://www.twentytwo.in/use-cases/hospitality-travel/' },
  { label: 'Technology', href: 'https://www.twentytwo.in/use-cases/technology/' },
  { label: 'Telecom', href: 'https://www.twentytwo.in/use-cases/telecom/' },
  { label: 'Fitness & Wellness', href: 'https://www.twentytwo.in/use-cases/fitness-wellness/' },
  { label: 'Legal Services', href: 'https://www.twentytwo.in/use-cases/legal-services/' },
];

export const Voice: React.FC = () => {
  const [playingAgentId, setPlayingAgentId] = useState<string | null>(null);
  const [phoneByAgent, setPhoneByAgent] = useState<Record<string, string>>({});
  const [callStatusByAgent, setCallStatusByAgent] = useState<
    Record<string, { type: 'info' | 'success' | 'error'; text: string }>
  >({});
  const [activePlatformIdx, setActivePlatformIdx] = useState(0);
  const [demoOpen, setDemoOpen] = useState(false);
  const [demoSubmitted, setDemoSubmitted] = useState(false);
  const [demoForm, setDemoForm] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
  });

  const audioRef = useRef<HTMLAudioElement | null>(null);

  const togglePlaySample = (agent: AgentCardItem) => {
    if (playingAgentId === agent.id) {
      audioRef.current?.pause();
      setPlayingAgentId(null);
      return;
    }
    if (audioRef.current) {
      audioRef.current.pause();
    }
    const audio = new Audio(agent.audioSrc);
    audio.onended = () => setPlayingAgentId(null);
    audio.play().catch(() => {});
    audioRef.current = audio;
    setPlayingAgentId(agent.id);
  };

  const handleConnectCall = (agent: AgentCardItem) => {
    const rawPhone = (phoneByAgent[agent.id] || '').trim();
    if (!/^[6-9]\d{9}$/.test(rawPhone)) {
      setCallStatusByAgent((prev) => ({
        ...prev,
        [agent.id]: {
          type: 'error',
          text: 'Please enter a valid 10-digit mobile number.',
        },
      }));
      return;
    }

    setCallStatusByAgent((prev) => ({
      ...prev,
      [agent.id]: {
        type: 'info',
        text: 'Please wait connecting...',
      },
    }));

    setTimeout(() => {
      setCallStatusByAgent((prev) => ({
        ...prev,
        [agent.id]: {
          type: 'success',
          text: `${agent.name} is calling +91 ${rawPhone} now.`,
        },
      }));
    }, 650);
  };

  const handleDemoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setDemoSubmitted(true);
  };

  const currentPlatformSlide = PLATFORM_SLIDES[activePlatformIdx];

  return (
    <div className="t22-site">
      {/* HEADER */}
      <header className="t22-header" role="banner">
        <div className="t22-nav-container">
          <a href="https://www.twentytwo.in/" className="t22-logo" aria-label="Twenty2 home">
            <img
              src="https://sr-website-01.shiprocket.in/sr-website/twenty2-o0nRcE.svg"
              alt="Twenty2"
              width="156"
              height="40"
            />
          </a>

          <nav className="t22-nav" aria-label="Main navigation">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target={item.external ? '_blank' : undefined}
                rel={item.external ? 'noreferrer' : undefined}
                aria-current={item.current ? 'page' : undefined}
                className={`t22-nav-link t22-fluid-nav ${item.current ? 'is-current' : ''}`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="t22-nav-actions">
            <a
              href="https://app.twentytwo.in/?rel=Login"
              target="_blank"
              rel="noopener noreferrer"
              className="t22-login-link t22-fluid-nav"
            >
              Login
            </a>
            <button
              type="button"
              onClick={() => {
                setDemoSubmitted(false);
                setDemoOpen(true);
              }}
              className="t22-btn t22-btn--dark t22-fluid-btn"
            >
              Book a Demo
            </button>
          </div>
        </div>
      </header>

      <main className="t22-main" id="main-content">
        {/* HERO SECTION */}
        <section className="t22-hero" aria-labelledby="hero-heading">
          <div className="t22-hero-bg">
            <video
              className="t22-hero-video"
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              poster="https://www.twentytwo.in/wp-content/themes/Twenty2/assets/img/perf/hero-poster.jpg"
            >
              <source
                src="https://sr-website-01.shiprocket.in/sr-website/bg-M1YwjQ.mp4"
                type="video/mp4"
              />
            </video>
          </div>

          <div className="t22-container t22-hero-inner">
            <div className="t22-hero-copy">
              <h1 className="t22-hero-heading t22-fluid-h1" id="hero-heading">
                Your call centre, <br /> live in 5 minutes
              </h1>
              <p className="t22-hero-subtext t22-fluid-body-lg">
                AI assistants that scan your business, learn instantly, and sound like your team for
                any use case you can imagine.
              </p>
              <div className="t22-hero-cta-group">
                <a href="#ai-assistants" className="t22-btn t22-btn--primary t22-fluid-btn">
                  Start a Call
                </a>
              </div>
              <p className="t22-hero-tagline t22-fluid-sm">Built for Indian conversations.</p>
            </div>

            <div className="t22-hero-mockup">
              <div className="t22-video-wrapper">
                <video
                  className="t22-demo-video"
                  controls
                  loop
                  playsInline
                  preload="metadata"
                  width="1000"
                  height="516"
                  poster="https://www.twentytwo.in/wp-content/themes/Twenty2/assets/img/perf/demo-poster.jpg"
                >
                  <source
                    src="https://sr-website-01.shiprocket.in/sr-website/AI_Assistant_Creation-Pvc4jw.mp4"
                    type="video/mp4"
                  />
                </video>
              </div>
            </div>
          </div>
        </section>

        {/* AI ASSISTANTS — AGENT CARDS SECTION */}
        <section className="t22-agents-section" id="ai-assistants" aria-labelledby="agent-cards-heading">
          <div className="t22-container">
            <div className="t22-agents-header">
              <h2 className="t22-section-heading t22-fluid-h2" id="agent-cards-heading">
                Your Calling Team In One Place
              </h2>
              <p className="t22-section-sub t22-fluid-body">
                Automate any inbound or outbound process through AI specialists that help serve your
                customers.
              </p>
            </div>

            <div className="t22-agents-grid">
              {AGENT_CARDS.map((agent) => {
                const isPlaying = playingAgentId === agent.id;
                const phoneVal = phoneByAgent[agent.id] || '';
                const isPhoneValid = /^[6-9]\d{9}$/.test(phoneVal);
                const status = callStatusByAgent[agent.id];

                return (
                  <article
                    key={agent.id}
                    className={`t22-agent-card ${isPlaying ? 'is-active' : ''}`}
                  >
                    <div className="t22-agent-avatar-row">
                      <div className="t22-agent-avatar">
                        <img src={agent.avatar} width="56" height="56" alt={agent.name} />
                        <div
                          className="t22-agent-initials"
                          style={{ background: agent.avatarGradient }}
                        >
                          {agent.initials}
                        </div>
                      </div>

                      <div className="t22-agent-name-block">
                        <div className="t22-agent-name t22-fluid-h4">{agent.name}</div>
                        <div className="t22-agent-industry t22-fluid-xs">{agent.industry}</div>
                      </div>

                      <button
                        type="button"
                        onClick={() => togglePlaySample(agent)}
                        aria-label={`Play ${agent.name} voice sample`}
                        className={`t22-play-btn ${isPlaying ? 'is-playing' : ''}`}
                      >
                        <span className="t22-play-triangle">{isPlaying ? '❚❚' : '▶'}</span>
                      </button>
                    </div>

                    <div className="t22-agent-tags">
                      {agent.tags.map((tag) => (
                        <span key={tag} className="t22-agent-tag t22-fluid-xs">
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="t22-agent-cta">
                      <span className="t22-call-label t22-fluid-xs">
                        Get a call from {agent.name} now:
                      </span>
                      <div className="t22-call-form">
                        <div className="t22-call-input-wrap">
                          <span className="t22-call-cc t22-fluid-xs">+91</span>
                          <input
                            type="tel"
                            maxLength={10}
                            inputMode="numeric"
                            placeholder="Enter mobile number"
                            aria-label="Mobile number"
                            value={phoneVal}
                            onChange={(e) => {
                              const digits = e.target.value.replace(/\D/g, '').slice(0, 10);
                              setPhoneByAgent((prev) => ({ ...prev, [agent.id]: digits }));
                            }}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter') {
                                e.preventDefault();
                                handleConnectCall(agent);
                              }
                            }}
                            className="t22-call-input t22-fluid-xs"
                          />
                        </div>

                        <button
                          type="button"
                          onClick={() => handleConnectCall(agent)}
                          aria-label="Connect call"
                          className={`t22-call-connect ${isPhoneValid ? 'is-ready' : ''}`}
                        >
                          📞
                        </button>
                      </div>

                      {status && (
                        <div
                          className={`t22-call-msg t22-fluid-xs is-${status.type}`}
                          role="status"
                        >
                          {status.text}
                        </div>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* ONE PLATFORM — TABBED WORKSPACE */}
        <section className="t22-platform-section" id="platform" aria-labelledby="platform-heading">
          <div className="t22-container">
            <div className="t22-platform-header">
              <h2 className="t22-section-heading t22-fluid-h2" id="platform-heading">
                One platform, all your needs
              </h2>
            </div>

            <div className="t22-tabs-wrap">
              <div className="t22-tabs-list" role="tablist" aria-label="Platform features">
                {PLATFORM_SLIDES.map((tab, idx) => {
                  const isActive = activePlatformIdx === idx;
                  return (
                    <button
                      key={tab.title}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActivePlatformIdx(idx)}
                      className={`t22-tab-btn t22-fluid-sm-bold ${isActive ? 'is-active' : ''}`}
                    >
                      {tab.title}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="t22-platform-panel">
              <div className="t22-panel-info">
                <h3 className="t22-panel-title t22-fluid-h3">{currentPlatformSlide.title}</h3>
                <p className="t22-panel-tagline t22-fluid-body-lg">
                  {currentPlatformSlide.tagline}
                </p>
                <div className="t22-panel-highlights t22-fluid-sm">
                  {currentPlatformSlide.highlights.map((h) => (
                    <p key={h.bold}>
                      <strong>{h.bold}</strong> {h.text}
                    </p>
                  ))}
                </div>
              </div>

              <div className="t22-panel-visual">
                <img src={currentPlatformSlide.image} alt={currentPlatformSlide.title} />
              </div>
            </div>

            <div className="t22-pin-dots" aria-hidden="true">
              {PLATFORM_SLIDES.map((s, idx) => (
                <button
                  key={s.title}
                  type="button"
                  onClick={() => setActivePlatformIdx(idx)}
                  className={`t22-pin-dot ${activePlatformIdx === idx ? 'is-active' : ''}`}
                />
              ))}
            </div>
          </div>
        </section>

        {/* COMPLETELY FREE TO START & METRICS */}
        <section className="t22-free-section" aria-labelledby="we-understand-heading">
          <div className="t22-free-bg">
            <video
              className="t22-free-video"
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
            >
              <source
                src="https://sr-website-01.shiprocket.in/sr-website/operationalcalling-WIV4mB.mp4"
                type="video/mp4"
              />
            </video>
          </div>

          <div className="t22-container t22-free-content">
            <div className="t22-free-top">
              <div>
                <h2 className="t22-free-heading t22-fluid-h2" id="we-understand-heading">
                  Completely free <br />
                  to start and simple to use.
                </h2>
                <p className="t22-free-desc t22-fluid-body">
                  No setup cost, no hidden fees, no engineers needed. Sign up, type your goal in
                  natural language and you&apos;re calling within minutes.
                </p>
              </div>
              <a
                href="https://app.twentytwo.in/?rel=UpgradeNow"
                className="t22-btn t22-btn--dark t22-fluid-btn"
              >
                Start Free
              </a>
            </div>

            <div className="t22-metrics-box">
              <div className="t22-metrics-cta">
                <h2 className="t22-metrics-title t22-fluid-h2">
                  Go From Missed Calls to More Business.
                </h2>
                <p className="t22-metrics-sub t22-fluid-body">
                  Twenty2 turns your calling and enquiry list into completed calls, automatically.
                </p>
                <a
                  href="https://app.twentytwo.in/?rel=UpgradeNow"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="t22-btn t22-btn--light t22-fluid-btn"
                >
                  Start free
                </a>
              </div>

              <div className="t22-metrics-grid" role="list">
                {METRICS_ITEMS.map((m) => (
                  <div
                    key={m.value}
                    className={`t22-metric-card ${m.wide ? 'is-wide' : ''}`}
                    role="listitem"
                  >
                    <div className="t22-metric-val t22-fluid-kpi">{m.value}</div>
                    <p className="t22-metric-lbl t22-fluid-sm">{m.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* REAL-TIME INSIGHT SECTION */}
        <section className="t22-realtime-section" aria-labelledby="realtime-heading">
          <div className="t22-container">
            <div className="t22-realtime-inner">
              <p className="t22-realtime-text t22-fluid-body-lg" id="realtime-heading">
                Real-time insight
                <br />
                Call volumes rise and fall. Teams scale up and slow down.
                <br />
                Automation adapts instantly, routing conversations.
                <br />
                AI processes signals at scale, detecting patterns.
                <br />
                Tone, urgency, language, intent.
              </p>

              <div className="t22-realtime-art">
                <img
                  src="https://sr-website-01.shiprocket.in/sr-website/gg-9bIKiE.webp"
                  width="1216"
                  height="554"
                  alt="Real-time insights dashboard"
                />
              </div>

              <div className="t22-realtime-cta">
                <h2 className="t22-realtime-cta-title t22-fluid-h2">Go live on a 20min call</h2>
                <p className="t22-realtime-cta-sub t22-fluid-body">
                  Free to start. No contracts, setup fees or engineers needed..
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setDemoSubmitted(false);
                    setDemoOpen(true);
                  }}
                  className="t22-btn t22-btn--outline t22-fluid-btn"
                >
                  Book now
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="t22-footer" role="contentinfo">
        <div className="t22-container">
          <div className="t22-footer-top">
            <div className="t22-footer-cta-card">
              <div>
                <h3 className="t22-footer-heading t22-fluid-h4">Still confused?</h3>
                <p className="t22-fluid-sm">
                  From lead qualification to revenue recovery, automate it all.
                </p>
              </div>
              <div className="t22-footer-cta-right">
                <p className="t22-fluid-sm">
                  Speak to Sales: <a href="tel:+917948222888">+91-7948222888</a>
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setDemoSubmitted(false);
                    setDemoOpen(true);
                  }}
                  className="t22-btn t22-btn--dark t22-fluid-sm-bold"
                >
                  Schedule a Call
                </button>
              </div>
            </div>

            <div className="t22-footer-brand">
              <img
                src="https://sr-website-01.shiprocket.in/sr-website/twenty2-o0nRcE.svg"
                alt="Twenty2"
                width="156"
                height="40"
                className="t22-footer-logo"
              />
              <p className="t22-footer-tagline t22-fluid-sm">
                Our mission is to bring all 22 official indian languages to your business
              </p>

              <div className="t22-footer-meta">
                <div>
                  <p className="t22-meta-label t22-fluid-xs">Follow us</p>
                  <div className="t22-social-links t22-fluid-xs">
                    <a
                      href="https://www.linkedin.com/company/shiprocket/?originalSubdomain=in"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      LinkedIn
                    </a>
                    <a
                      href="https://x.com/ShiprocketIndia?lang=en"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      X
                    </a>
                    <a
                      href="https://www.youtube.com/c/Shiprocketdotin"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      YouTube
                    </a>
                    <a
                      href="https://www.instagram.com/twenty2.shiprocket"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Instagram
                    </a>
                  </div>
                </div>

                <div>
                  <p className="t22-meta-label t22-fluid-xs">Compliance</p>
                  <img
                    src="https://sr-website-01.shiprocket.in/sr-website/SOC2Type2-LAhJkJ.png"
                    alt="SOC 2 Type 2 Certified"
                    width="56"
                    height="56"
                  />
                </div>
              </div>
            </div>

            <nav className="t22-footer-industries" aria-labelledby="footer-industries-heading">
              <div className="t22-industries-head">
                <h3 className="t22-footer-heading t22-fluid-h4" id="footer-industries-heading">
                  <a href="https://www.twentytwo.in/use-cases/#industries">Industries</a>
                </h3>
                <a
                  href="https://www.twentytwo.in/use-cases/more-use-cases/"
                  className="t22-more-link t22-fluid-xs"
                >
                  More use cases →
                </a>
              </div>

              <ul className="t22-industries-list t22-fluid-xs">
                {FOOTER_INDUSTRIES.map((ind) => (
                  <li key={ind.label}>
                    <a href={ind.href}>{ind.label}</a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div className="t22-footer-watermark" aria-hidden="true">
            <img
              src="https://sr-website-01.shiprocket.in/sr-website/wattermark-ZcWEwU.svg"
              alt=""
              width="779"
              height="201"
            />
          </div>

          <div className="t22-footer-bottom t22-fluid-xs">
            <p>© 2026 Twenty2 Platform. All rights reserved.</p>
            <div className="t22-legal-links">
              <a href="/privacy-policy/">Privacy Policy</a>
              <a href="/terms-of-services/">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>

      {/* BOOK A DEMO MODAL */}
      {demoOpen && (
        <div className="t22-modal-overlay" onClick={() => setDemoOpen(false)}>
          <div className="t22-modal-card" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              onClick={() => setDemoOpen(false)}
              className="t22-modal-close"
              aria-label="Close"
            >
              ×
            </button>

            {!demoSubmitted ? (
              <>
                <h2 className="t22-modal-title t22-fluid-h3">Book a Demo</h2>
                <p className="t22-modal-sub t22-fluid-sm">
                  Tell us a little about you and our team will set up a 20-minute walkthrough.
                </p>

                <form onSubmit={handleDemoSubmit} className="t22-demo-form">
                  <label className="t22-demo-field t22-fluid-xs">
                    <span>Name</span>
                    <input
                      type="text"
                      required
                      placeholder="Your full name"
                      value={demoForm.name}
                      onChange={(e) => setDemoForm({ ...demoForm, name: e.target.value })}
                    />
                  </label>
                  <label className="t22-demo-field t22-fluid-xs">
                    <span>Email</span>
                    <input
                      type="email"
                      required
                      placeholder="you@company.com"
                      value={demoForm.email}
                      onChange={(e) => setDemoForm({ ...demoForm, email: e.target.value })}
                    />
                  </label>
                  <label className="t22-demo-field t22-fluid-xs">
                    <span>Number</span>
                    <input
                      type="tel"
                      maxLength={10}
                      required
                      placeholder="98XXXXXXXX"
                      value={demoForm.phone}
                      onChange={(e) =>
                        setDemoForm({
                          ...demoForm,
                          phone: e.target.value.replace(/\D/g, '').slice(0, 10),
                        })
                      }
                    />
                  </label>
                  <label className="t22-demo-field t22-fluid-xs">
                    <span>Company</span>
                    <input
                      type="text"
                      placeholder="Company name"
                      value={demoForm.company}
                      onChange={(e) => setDemoForm({ ...demoForm, company: e.target.value })}
                    />
                  </label>
                  <button type="submit" className="t22-btn t22-btn--dark t22-fluid-btn">
                    Book a Demo
                  </button>
                </form>
              </>
            ) : (
              <div className="t22-modal-success">
                <h3 className="t22-fluid-h4">Walkthrough Scheduled</h3>
                <p className="t22-fluid-sm">
                  Thank you! Our Twenty2 team will reach out to coordinate your 20-minute demo.
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Voice;
