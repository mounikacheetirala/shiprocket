import React, { useState } from 'react';
import './Trends.css';

interface DashboardNavItem {
  id: string;
  label: string;
  icon: string;
}

interface SubCategoryRow {
  name: string;
  value: number;
  parentCategory: string;
}

interface PopularProductRow {
  name: string;
  value: number;
  parentCategory: string;
}

const STATES_LIST = [
  'Andaman & nicobar islands',
  'Andhra pradesh',
  'Arunachal pradesh',
  'Assam',
  'Bihar',
  'Chandigarh',
  'Chhattisgarh',
  'Dadra and nagar haveli',
  'Delhi',
  'Goa',
  'Gujarat',
  'Haryana',
  'Himachal pradesh',
  'Jammu & kashmir',
  'Jharkhand',
  'Karnataka',
  'Kerala',
  'Madhya pradesh',
  'Maharashtra',
  'Manipur',
  'Meghalaya',
  'Mizoram',
  'Nagaland',
  'Odisha',
  'Puducherry',
  'Punjab',
  'Rajasthan',
  'Sikkim',
  'Tamil nadu',
  'Telangana',
  'Tripura',
  'Uttar pradesh',
  'Uttarakhand',
  'West bengal',
];

const CATEGORIES_LIST = [
  'All Categories',
  'Animals & Pet Supplies',
  'Apparel & Accessories',
  'Arts & Entertainment',
  'Baby & Toddler',
  'Business & Industrial',
  'Electronics',
  'Food & Beverages',
  'Hardware',
  'Health & Beauty',
  'Home & Garden',
  'Home Decor',
  'Luggage & Bags',
  'Religious & Ceremonial',
  'Software',
  'Sports & Recreation',
  'Tobacco & Smoking',
  'Toys & Games',
  'Vehicles & Parts',
];

const CITIES_BY_STATE: Record<string, string[]> = {
  Delhi: ['All Cities', 'Delhi', 'New Delhi', 'Dwarka', 'Rohini', 'Saket'],
  Maharashtra: ['All Cities', 'Mumbai', 'Pune', 'Nagpur', 'Nashik'],
  Karnataka: ['All Cities', 'Bengaluru', 'Mysuru', 'Mangaluru'],
  Telangana: ['All Cities', 'Hyderabad', 'Secunderabad', 'Warangal'],
  'Tamil nadu': ['All Cities', 'Chennai', 'Coimbatore', 'Madurai'],
};

const DATE_RANGES = ['Last 3 Months', 'Last 30 Days', 'Last 6 Months', 'Last Year'];

const CURATED_DASHBOARDS: DashboardNavItem[] = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    icon: 'https://sr-cdn-1.shiprocket.in/sr-promise/images/order_trends.svg',
  },
  {
    id: 'order-trends',
    label: 'Order Trends',
    icon: 'https://sr-cdn-1.shiprocket.in/sr-promise/images/order_trends.svg',
  },
  {
    id: 'buyer-stats',
    label: 'Buyer Stats',
    icon: 'https://sr-cdn-1.shiprocket.in/sr-promise/images/buyer_stats.svg',
  },
  {
    id: 'rto-trends',
    label: 'RTO Trends',
    icon: 'https://sr-cdn-1.shiprocket.in/sr-promise/images/rto_trends.svg',
  },
  {
    id: 'category-trends',
    label: 'Category Trends',
    icon: 'https://sr-cdn-1.shiprocket.in/sr-promise/images/category_trends.svg',
  },
  {
    id: 'geo-trends',
    label: 'Geographical Trends',
    icon: 'https://sr-cdn-1.shiprocket.in/sr-promise/images/geographical_trends.svg',
  },
];

const ORDERS_TREND_SERIES = [
  { month: 'Sep 01 - Sep 30', orders: 97.33, discounted: 16.85 },
  { month: 'Oct 01 - Oct 31', orders: 100.0, discounted: 15.53 },
  { month: 'Nov 01 - Nov 30', orders: 92.11, discounted: 15.92 },
];

const AOV_SLOTS = [
  { label: '₹0 - ₹250', value: 4.4 },
  { label: '₹250 - ₹500', value: 19.3 },
  { label: '₹500 - ₹1000', value: 32.9 },
  { label: '₹1000 - ₹2000', value: 27.2 },
  { label: '₹2000 - above', value: 16.2 },
];

const KPI_CARDS = [
  {
    title: 'GMV Trends',
    value: '-10%',
    delta: '10%',
    positive: false,
    lineImg: 'https://sr-cdn-1.shiprocket.in/sr-promise/images/decreaseLine.svg',
    arrowImg: 'https://sr-cdn-1.shiprocket.in/sr-promise/images/redArrow.svg',
  },
  {
    title: 'Discounted Orders %',
    value: '17%',
    delta: '2%',
    positive: true,
    lineImg: 'https://sr-cdn-1.shiprocket.in/sr-promise/images/increaseLine.svg',
    arrowImg: 'https://sr-cdn-1.shiprocket.in/sr-promise/images/greenArrow.svg',
  },
  {
    title: 'AOV',
    value: '₹ 1593',
    delta: '10%',
    positive: false,
    lineImg: 'https://sr-cdn-1.shiprocket.in/sr-promise/images/decreaseLine.svg',
    arrowImg: 'https://sr-cdn-1.shiprocket.in/sr-promise/images/redArrow.svg',
  },
  {
    title: 'RTO %',
    value: '14%',
    delta: '0%',
    positive: true,
    flat: true,
    lineImg: 'https://sr-cdn-1.shiprocket.in/sr-promise/images/increaseLine.svg',
    arrowImg: 'https://sr-cdn-1.shiprocket.in/sr-promise/images/greenArrow.svg',
  },
];

const TOP_SUB_CATEGORIES: SubCategoryRow[] = [
  { name: 'Clothing', value: 100, parentCategory: 'Apparel & Accessories' },
  { name: 'Personal Care', value: 54.1, parentCategory: 'Health & Beauty' },
  { name: 'Skin Care', value: 53.2, parentCategory: 'Health & Beauty' },
  { name: 'Health Care', value: 39.1, parentCategory: 'Health & Beauty' },
  { name: 'Electronics Accessories', value: 36.1, parentCategory: 'Electronics' },
];

const POPULAR_PRODUCTS: PopularProductRow[] = [
  { name: 'Perfumes', value: 100, parentCategory: 'Personal Care' },
  { name: 'T-shirts', value: 34.5, parentCategory: 'Clothing' },
  { name: 'First Aid & Medical Supplies', value: 29.8, parentCategory: 'Health Care' },
  { name: 'Trousers & Pants', value: 20.4, parentCategory: 'Clothing' },
  { name: 'Home & Kitchen Cleaning Supplies', value: 20.3, parentCategory: 'Cleaning Supplies' },
];

const BUYER_SEGMENTS = [
  { label: 'QUALITY_FIRST_SHOPPER', pct: 32.6, color: '#7720FF' },
  { label: 'WEEKEND_SHOPPER', pct: 28.4, color: '#26D07C' },
  { label: 'VALUE_SEEKER', pct: 22.2, color: '#38BDF8' },
  { label: 'ACTIVE_ONLINE_SHOPPERS', pct: 16.8, color: '#F59E0B' },
];

const HEATMAP_DAYS = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
const HEATMAP_SLOTS = [
  { slot: '12 - 6 AM', values: [25.77, 17.11, 15.88, 14.86, 17.19, 16.75, 16.77] },
  { slot: '6 - 12 PM', values: [83.3, 100, 95.65, 89.72, 94.56, 96.38, 100] },
  { slot: '12 - 6 PM', values: [100, 99.34, 100, 100, 100, 100, 97.53] },
  { slot: '6 - 12 AM', values: [46.66, 34.89, 36.74, 39.05, 34.43, 37.17, 31.62] },
];

const FEEDBACK_OPTIONS = [
  { label: 'Terrible', icon: 'https://sr-cdn-1.shiprocket.in/sr-promise/images/terrible.svg' },
  { label: 'Bad', icon: 'https://sr-cdn-1.shiprocket.in/sr-promise/images/bad.svg' },
  { label: 'Okay', icon: 'https://sr-cdn-1.shiprocket.in/sr-promise/images/okay.svg' },
  { label: 'Good', icon: 'https://sr-cdn-1.shiprocket.in/sr-promise/images/good.svg' },
  { label: 'Amazing', icon: 'https://sr-cdn-1.shiprocket.in/sr-promise/images/amazing.svg' },
];

const InfoTooltipIcon: React.FC = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M11 18h2v-2h-2zm1-16C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2m0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8m0-14c-2.21 0-4 1.79-4 4h2c0-1.1.9-2 2-2s2 .9 2 2c0 2-3 1.75-3 5h2c0-2.25 3-2.5 3-5 0-2.21-1.79-4-4-4" />
  </svg>
);

export const ShiprocketTrendsPage: React.FC = () => {
  const [activeNav, setActiveNav] = useState('dashboard');
  const [selectedState, setSelectedState] = useState('Delhi');
  const [selectedCity, setSelectedCity] = useState('All Cities');
  const [selectedCategory, setSelectedCategory] = useState('All Categories');
  const [selectedDateRange, setSelectedDateRange] = useState('Last 3 Months');
  const [aiSummaryExpanded, setAiSummaryExpanded] = useState(false);
  const [chatHistory, setChatHistory] = useState<string[]>([]);
  const [chatModalOpen, setChatModalOpen] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [selectedFeedback, setSelectedFeedback] = useState<string | null>(null);

  const cityOptions = CITIES_BY_STATE[selectedState] || ['All Cities', selectedState];

  const handleStateChange = (nextState: string) => {
    setSelectedState(nextState);
    setSelectedCity('All Cities');
  };

  const handleStartChat = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    setChatHistory((prev) => [chatInput.trim(), ...prev]);
    setChatInput('');
    setChatModalOpen(false);
  };

  return (
    <div className="srtr-app">
      <div className="srtr-backdrop-glow" aria-hidden="true" />

      {/* FIXED LEFT SIDEBAR (260px) */}
      <aside className="srtr-sidebar" aria-label="Shiprocket Trends Navigation">
        <div className="srtr-logo-wrap">
          <img
            src="https://trends.shiprocket.in/assets/icons/logo-white.svg"
            alt="Shiprocket Trends"
            className="srtr-logo-img"
          />
          <span className="srtr-beta-badge srtr-fluid-xs">Beta</span>
        </div>

        <button
          type="button"
          onClick={() => setChatModalOpen(true)}
          className="srtr-new-chat-btn srtr-fluid-sm-bold"
        >
          <span className="srtr-plus-icon">+</span>
          <span>New chat</span>
        </button>

        <div className="srtr-sidebar-scroll">
          <div className="srtr-nav-group-label srtr-fluid-xs">Curated Dashboards</div>
          <ul className="srtr-nav-list">
            {CURATED_DASHBOARDS.map((item) => {
              const isSelected = activeNav === item.id;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => setActiveNav(item.id)}
                    className={`srtr-nav-item srtr-fluid-sm ${isSelected ? 'is-selected' : ''}`}
                  >
                    <img src={item.icon} alt={item.label} />
                    <span>{item.label}</span>
                  </button>
                </li>
              );
            })}
          </ul>

          <hr className="srtr-divider" />

          <div className="srtr-nav-group-label srtr-fluid-xs">Recent Chats</div>
          {chatHistory.length === 0 ? (
            <div className="srtr-empty-chats">
              <div className="srtr-history-icon" aria-hidden="true">
                🕒
              </div>
              <p className="srtr-empty-title srtr-fluid-sm-bold">No chat history yet</p>
              <p className="srtr-empty-sub srtr-fluid-xs">Start a new conversation to begin</p>
              <button
                type="button"
                onClick={() => setChatModalOpen(true)}
                className="srtr-outline-chat-btn srtr-fluid-xs"
              >
                + New chat
              </button>
            </div>
          ) : (
            <ul className="srtr-chat-list">
              {chatHistory.map((q, idx) => (
                <li key={idx} className="srtr-chat-item srtr-fluid-xs">
                  💬 {q}
                </li>
              ))}
            </ul>
          )}
        </div>
      </aside>

      {/* MAIN CONTENT SHELL */}
      <div className="srtr-main">
        {/* TOP HEADER BAR */}
        <header className="srtr-topbar">
          <div className="srtr-topbar-left">
            <span className="srtr-active-crumb srtr-fluid-sm-bold">
              {CURATED_DASHBOARDS.find((d) => d.id === activeNav)?.label} · {selectedState}
            </span>
          </div>

          <button
            type="button"
            onClick={() => setChatModalOpen(true)}
            className="srtr-google-btn srtr-fluid-xs"
          >
            <img
              src="https://developers.google.com/identity/images/g-logo.png"
              alt="Google"
            />
            <span>Sign in with Google</span>
          </button>
        </header>

        {/* FILTER BAR */}
        <div className="srtr-content-pad">
          <div className="srtr-filters-grid">
            <label className="srtr-filter-box">
              <span className="srtr-filter-label srtr-fluid-xs">State</span>
              <select
                value={selectedState}
                onChange={(e) => handleStateChange(e.target.value)}
                className="srtr-filter-select srtr-fluid-sm"
              >
                {STATES_LIST.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>
            </label>

            <label className="srtr-filter-box">
              <span className="srtr-filter-label srtr-fluid-xs">City</span>
              <select
                value={selectedCity}
                onChange={(e) => setSelectedCity(e.target.value)}
                className="srtr-filter-select srtr-fluid-sm"
              >
                {cityOptions.map((ct) => (
                  <option key={ct} value={ct}>
                    {ct}
                  </option>
                ))}
              </select>
            </label>

            <label className="srtr-filter-box">
              <span className="srtr-filter-label srtr-fluid-xs">Category</span>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="srtr-filter-select srtr-fluid-sm"
              >
                {CATEGORIES_LIST.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </label>

            <label className="srtr-filter-box">
              <span className="srtr-filter-label srtr-fluid-xs">Date Range</span>
              <select
                value={selectedDateRange}
                onChange={(e) => setSelectedDateRange(e.target.value)}
                className="srtr-filter-select srtr-fluid-sm"
              >
                {DATE_RANGES.map((dr) => (
                  <option key={dr} value={dr}>
                    {dr}
                  </option>
                ))}
              </select>
            </label>
          </div>

          {/* AI OVERVIEW COLLAPSIBLE CARD */}
          <section className="srtr-ai-card">
            <div className="srtr-ai-header">
              <img
                src="https://sr-cdn-1.shiprocket.in/sr-promise/images/llm_overview_trends.svg"
                alt="AI Overview Icon"
              />
              <h2 className="srtr-ai-title srtr-fluid-h4">AI Overview</h2>
            </div>

            <div className={`srtr-ai-body ${aiSummaryExpanded ? 'is-expanded' : ''}`}>
              <h1 className="srtr-report-h1 srtr-fluid-h3">
                Ecommerce Analytics for Bharat | eCommerce Trends &amp; Stats in India - Shiprocket
                Trends
              </h1>

              <h3 className="srtr-report-subhead srtr-fluid-sm-bold">Overview</h3>
              <p className="srtr-report-p srtr-fluid-sm">
                This comprehensive eCommerce analytics report provides detailed insights into{' '}
                <strong>{selectedState} eCommerce trends</strong> for the{' '}
                <strong>{selectedDateRange}</strong> period. The report analyzes order patterns,
                product performance, customer behavior, and payment preferences to help businesses
                understand market dynamics and optimize their eCommerce strategies in the region.
              </p>

              <h3 className="srtr-report-subhead srtr-fluid-sm-bold">Orders Trends Analysis</h3>
              <p className="srtr-report-p srtr-fluid-sm">
                Let&apos;s begin by examining the order patterns over the selected period. The data
                shows how order volumes have evolved in time, with <strong>Oct 01 - Oct 31</strong>{' '}
                recording the highest order volume. We can also see the proportion of discounted
                orders throughout this period, which provides insight into promotional activity and
                customer acquisition strategies.
              </p>

              {aiSummaryExpanded && (
                <>
                  <h3 className="srtr-report-subhead srtr-fluid-sm-bold">
                    Order Value Distribution Analysis
                  </h3>
                  <p className="srtr-report-p srtr-fluid-sm">
                    Understanding the price sensitivity of your customers is crucial. The order
                    value distribution reveals that the <strong>₹500 - 1000</strong> price range is
                    the most popular segment, accounting for the largest share of orders. This is
                    followed by the <strong>₹1000 - 2000</strong> and <strong>₹250 - 500</strong>{' '}
                    brackets, showing clear customer preferences in terms of purchase value.
                  </p>

                  <h3 className="srtr-report-subhead srtr-fluid-sm-bold">
                    Critical Business Metrics
                  </h3>
                  <p className="srtr-report-p srtr-fluid-sm">
                    The Gross Merchandise Value (GMV) shows a <strong>negative</strong> trend of{' '}
                    <strong>10%</strong> compared to the last 30 days. The percentage of discounted
                    orders is currently at <strong>17%</strong>, showing a <strong>positive</strong>{' '}
                    trend of <strong>2%</strong> compared to the last 30 days. The Average Order
                    Value (AOV) is <strong>₹1593</strong>, indicating a <strong>negative</strong>{' '}
                    trend of <strong>10%</strong> compared to the last 30 days. Finally, the Return
                    to Origin (RTO) rate is <strong>14%</strong>, with a <strong>stable</strong>{' '}
                    trend of <strong>0%</strong> compared to the last 30 days.
                  </p>

                  <h3 className="srtr-report-subhead srtr-fluid-sm-bold">
                    Top Selling Categories &amp; Product Analysis
                  </h3>
                  <p className="srtr-report-p srtr-fluid-sm">
                    The leading category is <strong>Health &amp; Beauty</strong> (100th percentile),
                    followed by <strong>Apparel &amp; Accessories</strong> (76.9) and{' '}
                    <strong>Electronics</strong> (18.4). Top sub-categories are{' '}
                    <strong>Clothing</strong> (100.0), <strong>Personal Care</strong> (54.1), and{' '}
                    <strong>Skin Care</strong> (53.2), while top products include{' '}
                    <strong>Perfumes</strong> (100.0), <strong>T-shirts</strong> (34.5), and{' '}
                    <strong>First Aid &amp; Medical Supplies</strong> (29.8).
                  </p>

                  <h3 className="srtr-report-subhead srtr-fluid-sm-bold">
                    Payment Methods, Segments &amp; Peak Timings
                  </h3>
                  <p className="srtr-report-p srtr-fluid-sm">
                    <strong>60%</strong> of orders are placed using prepaid methods versus{' '}
                    <strong>40%</strong> COD. Customer segments are led by{' '}
                    <strong>QUALITY_FIRST_SHOPPER</strong> (33%), <strong>WEEKEND_SHOPPER</strong>{' '}
                    (28%), and <strong>VALUE_SEEKER</strong> (22%). <strong>71%</strong> of buyers
                    are new and <strong>29%</strong> are returning, with peak order placement
                    occurring between <strong>6 - 12 PM</strong> on <strong>Monday</strong>.
                  </p>
                </>
              )}
            </div>

            <button
              type="button"
              onClick={() => setAiSummaryExpanded((prev) => !prev)}
              className="srtr-read-toggle srtr-fluid-xs"
            >
              {aiSummaryExpanded ? 'Show less ↑' : 'Read full summary ↓'}
            </button>
          </section>

          {/* ROW 1: ORDERS TRENDS (7 cols) + ORDER VALUE DISTRIBUTION (5 cols) */}
          <div className="srtr-row-top">
            <div className="srtr-card srtr-col-7">
              <div className="srtr-card-head">
                <h2 className="srtr-card-title srtr-fluid-h4">Orders Trends</h2>
                <InfoTooltipIcon />
              </div>

              <div className="srtr-legend srtr-fluid-xs">
                <span>
                  <i className="srtr-dot is-purple" /> Orders
                </span>
                <span>
                  <i className="srtr-dot is-green" /> Discounted orders
                </span>
              </div>

              <div className="srtr-grouped-bars">
                {ORDERS_TREND_SERIES.map((item) => (
                  <div key={item.month} className="srtr-bar-group">
                    <div className="srtr-bars-pair">
                      <div className="srtr-bar-col">
                        <span className="srtr-bar-val srtr-fluid-xs">{item.orders}</span>
                        <div
                          className="srtr-bar is-purple"
                          style={{ height: `${item.orders * 1.7}px` }}
                        />
                      </div>
                      <div className="srtr-bar-col">
                        <span className="srtr-bar-val srtr-fluid-xs">{item.discounted}</span>
                        <div
                          className="srtr-bar is-green"
                          style={{ height: `${Math.max(18, item.discounted * 1.7)}px` }}
                        />
                      </div>
                    </div>
                    <span className="srtr-bar-lbl srtr-fluid-xs">{item.month}</span>
                  </div>
                ))}
              </div>

              <p className="srtr-footnote srtr-fluid-xs">
                ⓘ Value of 100 represents highest order volume in the given time period
              </p>
            </div>

            <div className="srtr-card srtr-col-5">
              <div className="srtr-card-head">
                <h2 className="srtr-card-title srtr-fluid-h4">Order Value Distribution</h2>
                <InfoTooltipIcon />
              </div>

              <div className="srtr-aov-bars">
                {AOV_SLOTS.map((slot) => (
                  <div key={slot.label} className="srtr-aov-col">
                    <span className="srtr-bar-val srtr-fluid-xs">{slot.value}%</span>
                    <div
                      className="srtr-bar is-green"
                      style={{ height: `${slot.value * 4.8}px` }}
                    />
                    <span className="srtr-bar-lbl srtr-fluid-xs">{slot.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ROW 2: 4 KPI METRIC CARDS */}
          <div className="srtr-kpi-grid">
            {KPI_CARDS.map((kpi) => (
              <div key={kpi.title} className="srtr-kpi-card">
                <h3 className="srtr-kpi-title srtr-fluid-sm-bold">{kpi.title}</h3>
                <div className="srtr-kpi-body">
                  <div>
                    <div className="srtr-kpi-val srtr-fluid-kpi">{kpi.value}</div>
                    <div className="srtr-kpi-meta">
                      <span
                        className={`srtr-delta-pill srtr-fluid-xs ${
                          kpi.positive ? 'is-pos' : 'is-neg'
                        }`}
                      >
                        {kpi.delta}
                        <img
                          src={kpi.arrowImg}
                          alt=""
                          style={kpi.flat ? { transform: 'rotate(90deg)' } : undefined}
                        />
                      </span>
                      <span className="srtr-vs-text srtr-fluid-xs">vs last 30 days</span>
                    </div>
                  </div>

                  <img src={kpi.lineImg} alt="" className="srtr-sparkline" />
                </div>
              </div>
            ))}
          </div>

          {/* ROW 3: TOP SELLING CATEGORIES + TOP SUB CATEGORIES + POPULAR PRODUCTS */}
          <div className="srtr-three-col">
            <div className="srtr-card">
              <div className="srtr-card-head">
                <h2 className="srtr-card-title srtr-fluid-h4">Top Selling Categories</h2>
                <InfoTooltipIcon />
              </div>

              <div className="srtr-bubbles-wrap">
                <div className="srtr-bubble is-b1">
                  <span className="srtr-bubble-name srtr-fluid-xs">Health &amp; Beauty</span>
                  <strong className="srtr-bubble-num srtr-fluid-h4">100</strong>
                  <span className="srtr-bubble-sub srtr-fluid-xs">Percentile</span>
                </div>

                <div className="srtr-bubble is-b2">
                  <span className="srtr-bubble-name srtr-fluid-xs">Apparel &amp; Accessories</span>
                  <strong className="srtr-bubble-num srtr-fluid-h4">76.9</strong>
                  <span className="srtr-bubble-sub srtr-fluid-xs">Percentile</span>
                </div>

                <div className="srtr-bubble is-b3">
                  <span className="srtr-bubble-name srtr-fluid-xs">Electronics</span>
                  <strong className="srtr-bubble-num srtr-fluid-sm-bold">18.4</strong>
                  <span className="srtr-bubble-sub srtr-fluid-xs">Percentile</span>
                </div>
              </div>
            </div>

            <div className="srtr-card">
              <div className="srtr-card-head">
                <h2 className="srtr-card-title srtr-fluid-h4">Top Sub Categories</h2>
                <InfoTooltipIcon />
              </div>

              <div className="srtr-table-scroll">
                <table className="srtr-table srtr-fluid-xs">
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Value</th>
                      <th>ParentCategory</th>
                    </tr>
                  </thead>
                  <tbody>
                    {TOP_SUB_CATEGORIES.map((row) => (
                      <tr key={row.name}>
                        <td>{row.name}</td>
                        <td>{row.value}</td>
                        <td>{row.parentCategory}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="srtr-card">
              <div className="srtr-card-head">
                <h2 className="srtr-card-title srtr-fluid-h4">Popular Products</h2>
                <InfoTooltipIcon />
              </div>

              <div className="srtr-table-scroll">
                <table className="srtr-table srtr-fluid-xs">
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Value</th>
                      <th>ParentCategory</th>
                    </tr>
                  </thead>
                  <tbody>
                    {POPULAR_PRODUCTS.map((row) => (
                      <tr key={row.name}>
                        <td>{row.name}</td>
                        <td>{row.value}</td>
                        <td>{row.parentCategory}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* ROW 4: PREPAID VS COD + BUYER SEGMENTS + NEW VS REPEAT BUYERS */}
          <div className="srtr-three-col">
            <div className="srtr-card">
              <div className="srtr-card-head">
                <h2 className="srtr-card-title srtr-fluid-h4">Prepaid Vs COD Orders</h2>
                <InfoTooltipIcon />
              </div>

              <div className="srtr-donut-wrap">
                <div
                  className="srtr-donut"
                  style={{
                    background: 'conic-gradient(#7720FF 0% 60%, #26D07C 60% 100%)',
                  }}
                >
                  <div className="srtr-donut-hole">
                    <span className="srtr-fluid-h4">60%</span>
                    <small className="srtr-fluid-xs">Prepaid</small>
                  </div>
                </div>
                <div className="srtr-legend srtr-fluid-xs">
                  <span>
                    <i className="srtr-dot is-purple" /> Prepaid (60%)
                  </span>
                  <span>
                    <i className="srtr-dot is-green" /> COD (40%)
                  </span>
                </div>
              </div>
            </div>

            <div className="srtr-card">
              <div className="srtr-card-head">
                <h2 className="srtr-card-title srtr-fluid-h4">Buyer Segments</h2>
                <InfoTooltipIcon />
              </div>

              <div className="srtr-segments-list">
                {BUYER_SEGMENTS.map((seg) => (
                  <div key={seg.label} className="srtr-segment-row">
                    <div className="srtr-segment-top srtr-fluid-xs">
                      <span>{seg.label}</span>
                      <strong>{seg.pct}%</strong>
                    </div>
                    <div className="srtr-seg-track">
                      <div
                        className="srtr-seg-fill"
                        style={{ width: `${seg.pct * 2.2}%`, backgroundColor: seg.color }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="srtr-card">
              <div className="srtr-card-head">
                <h2 className="srtr-card-title srtr-fluid-h4">New Vs Repeat buyers</h2>
                <InfoTooltipIcon />
              </div>

              <div className="srtr-donut-wrap">
                <div
                  className="srtr-donut"
                  style={{
                    background: 'conic-gradient(#38BDF8 0% 71%, #A855F7 71% 100%)',
                  }}
                >
                  <div className="srtr-donut-hole">
                    <span className="srtr-fluid-h4">71%</span>
                    <small className="srtr-fluid-xs">New</small>
                  </div>
                </div>
                <div className="srtr-legend srtr-fluid-xs">
                  <span>
                    <i className="srtr-dot is-cyan" /> New (71%)
                  </span>
                  <span>
                    <i className="srtr-dot is-violet" /> Repeat (29%)
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* ROW 5: ORDER PLACEMENT TIMINGS HEATMAP */}
          <div className="srtr-card srtr-mb-36">
            <div className="srtr-card-head">
              <h2 className="srtr-card-title srtr-fluid-h4">Order Placement Timings</h2>
              <InfoTooltipIcon />
            </div>

            <div className="srtr-heatmap-wrap">
              <div className="srtr-heatmap-grid">
                <div className="srtr-hm-corner" />
                {HEATMAP_DAYS.map((day) => (
                  <div key={day} className="srtr-hm-day srtr-fluid-xs">
                    {day}
                  </div>
                ))}

                {HEATMAP_SLOTS.map((row) => (
                  <React.Fragment key={row.slot}>
                    <div className="srtr-hm-slot srtr-fluid-xs">{row.slot}</div>
                    {row.values.map((val, cIdx) => {
                      const alpha = Math.max(0.14, val / 100);
                      return (
                        <div
                          key={`${row.slot}-${cIdx}`}
                          className="srtr-hm-cell srtr-fluid-xs"
                          style={{
                            backgroundColor: `rgba(38, 208, 124, ${alpha.toFixed(2)})`,
                            color: val > 55 ? '#051b11' : '#e5e7eb',
                          }}
                          title={`${HEATMAP_DAYS[cIdx]} (${row.slot}): ${val}`}
                        >
                          {val.toFixed(0)}
                        </div>
                      );
                    })}
                  </React.Fragment>
                ))}
              </div>
            </div>
          </div>

          {/* FEEDBACK WIDGET */}
          <div className="srtr-feedback-section">
            <h3 className="srtr-feedback-title srtr-fluid-sm-bold">
              Share how you feel about us
            </h3>
            <div className="srtr-smiley-row">
              {FEEDBACK_OPTIONS.map((fb) => {
                const isPicked = selectedFeedback === fb.label;
                return (
                  <button
                    key={fb.label}
                    type="button"
                    onClick={() => setSelectedFeedback(fb.label)}
                    className={`srtr-smiley-btn ${isPicked ? 'is-picked' : ''}`}
                  >
                    <img src={fb.icon} alt={fb.label} />
                    <span className="srtr-fluid-xs">{fb.label}</span>
                  </button>
                );
              })}
            </div>
            {selectedFeedback && (
              <p className="srtr-feedback-thanks srtr-fluid-xs">
                Thanks for rating your experience as <strong>{selectedFeedback}</strong>!
              </p>
            )}
          </div>
        </div>
      </div>

      {/* NEW AI CHAT MODAL */}
      {chatModalOpen && (
        <div className="srtr-modal-overlay" onClick={() => setChatModalOpen(false)}>
          <div className="srtr-modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="srtr-modal-head">
              <h3 className="srtr-fluid-h4">Ask Shiprocket Trends AI</h3>
              <button
                type="button"
                onClick={() => setChatModalOpen(false)}
                className="srtr-modal-close"
                aria-label="Close"
              >
                ×
              </button>
            </div>
            <p className="srtr-modal-sub srtr-fluid-xs">
              Ask questions about category demand, RTO patterns, or buyer segments in{' '}
              <strong>{selectedState}</strong>.
            </p>
            <form onSubmit={handleStartChat} className="srtr-chat-form">
              <input
                type="text"
                placeholder="e.g. Which categories have the lowest RTO in Delhi?"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                className="srtr-chat-input srtr-fluid-sm"
                autoFocus
              />
              <button type="submit" className="srtr-new-chat-btn srtr-fluid-sm-bold">
                Ask AI
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ShiprocketTrendsPage;
