import React, { useState } from 'react';
import './Fulfillment.css';

interface SubMenuItem {
  title: string;
  description?: string;
  href: string;
  icon?: string;
  active?: boolean;
  hasKnowMore?: boolean;
}

interface MenuCategory {
  title: string;
  items: SubMenuItem[];
}

interface NavGroup {
  label: string;
  href?: string;
  categories?: MenuCategory[];
  featuredCard?: SubMenuItem;
}

const MAIN_NAVIGATION: NavGroup[] = [
  {
    label: 'Products',
    categories: [
      {
        title: 'Shipping',
        items: [
          {
            title: 'Domestic Shipping',
            description: 'Automated shipping - faster, cheaper',
            href: '/shipping/',
            icon: 'https://fulfillment.shiprocket.in/wp-content/uploads/2023/07/h1.svg',
          },
          {
            title: 'International Shipping',
            description: 'Reach 220+ countries & territories',
            href: '/products/shiprocketx',
            icon: 'https://fulfillment.shiprocket.in/wp-content/uploads/2023/07/menu-icon-product-9.svg',
          },
          {
            title: 'B2B & Bulk Shipping',
            description: 'Low-cost cargo shipping across India',
            href: '/products/cargo',
            icon: 'https://fulfillment.shiprocket.in/wp-content/uploads/2023/07/h4.svg',
          },
          {
            title: 'Hyperlocal',
            description: 'Speedy intercity deliveries, within hours',
            href: 'https://www.shiprocket.in/hyperlocal/',
            icon: 'https://fulfillment.shiprocket.in/wp-content/uploads/2023/07/h6.svg',
          },
        ],
      },
      {
        title: 'Fulfilment',
        items: [
          {
            title: 'Warehousing',
            description: '35+ warehouses, closest-to-buyer storage',
            href: '/',
            icon: 'https://fulfillment.shiprocket.in/wp-content/uploads/2023/07/h11.svg',
            active: true,
          },
          {
            title: '1 Day / 2 Day Delivery',
            description: 'Assured same/next day order delivery',
            href: '/services/same-day-delivery',
            icon: 'https://fulfillment.shiprocket.in/wp-content/uploads/2023/07/h7.svg',
          },
          {
            title: 'Omnichannel',
            description: 'End-to-end unified retail enablement solution',
            href: '/products/omuni/',
            icon: 'https://fulfillment.shiprocket.in/wp-content/uploads/2023/07/h9.svg',
          },
        ],
      },
      {
        title: 'Growth',
        items: [
          {
            title: 'Fastrr Assist',
            description: 'WhatsApp-powered communication tool',
            href: '/products/fastrr',
            icon: 'https://fulfillment.shiprocket.in/wp-content/uploads/2023/07/h10.svg',
          },
          {
            title: 'Promise',
            description: 'EDD & Verified Badges For Your Online Store',
            href: '/products/promise',
            icon: 'https://fulfillment.shiprocket.in/wp-content/uploads/2024/05/promise-02-svg.svg',
          },
          {
            title: 'Capital',
            description: 'Revenue-based finance upto ₹5 crore',
            href: '/products/capital',
            icon: 'https://fulfillment.shiprocket.in/wp-content/uploads/2023/07/h3.svg',
          },
          {
            title: 'Fastrr By Shiprocket',
            description: "India's first AI Native Pre-Order Suite",
            href: '/products/fastrr',
            icon: 'https://d2lewffsa8rdxy.cloudfront.net/wp-content/uploads/2026/07/favicon.png',
          },
          {
            title: 'Amplify',
            description: 'Influencer marketing for everyone',
            href: 'https://www.shiprocket.in/amplify/',
            icon: 'https://d2lewffsa8rdxy.cloudfront.net/wp-content/uploads/2023/10/Amplify-Icon-bigger.png',
          },
          {
            title: 'Delivery Boost',
            description: 'AI assistant for undelivered orders',
            href: '/products/delivery-boost',
            icon: 'https://fulfillment.shiprocket.in/wp-content/uploads/2023/11/deliveryboost.svg',
          },
          {
            title: 'Sense',
            description: 'API Marketplace for Data Intelligence & Insights',
            href: '/products/sense',
            icon: 'https://fulfillment.shiprocket.in/wp-content/uploads/2024/04/Sence-fevicon.svg',
          },
        ],
      },
      {
        title: 'Delight',
        items: [
          {
            title: 'PostShip',
            description: 'Branded post-purchase experience',
            href: '/track-order',
            icon: 'https://fulfillment.shiprocket.in/wp-content/uploads/2023/03/menu-icon-product-13.svg',
          },
          {
            title: 'Returns',
            description: 'Painless returns & refunds management',
            href: '/products/returns',
            icon: 'https://fulfillment.shiprocket.in/wp-content/uploads/2023/03/menu-icon-product-14.svg',
          },
          {
            title: 'Tracking',
            description: 'Real-time shipment tracking system',
            href: '/track-order',
            icon: 'https://fulfillment.shiprocket.in/wp-content/uploads/2023/03/menu-icon-product-12.svg',
          },
          {
            title: 'Trends',
            description: 'Data platform for Indian ecommerce',
            href: '/products/trends',
            icon: 'https://fulfillment.shiprocket.in/wp-content/uploads/2024/04/trends.svg',
          },
        ],
      },
    ],
  },
  {
    label: 'Platform',
    categories: [
      {
        title: 'Features',
        items: [
          {
            title: 'Cash on Delivery',
            href: '/platform/cash-on-delivery',
            icon: 'https://fulfillment.shiprocket.in/wp-content/uploads/2023/03/menuIconPlatform-7.svg',
          },
          {
            title: 'Serviceable Pincodes',
            href: '/platform/serviceable-pincodes',
            icon: 'https://fulfillment.shiprocket.in/wp-content/uploads/2023/03/menuIconPlatform-6.svg',
          },
          {
            title: 'API Integration',
            href: '/platform/api-integration',
            icon: 'https://fulfillment.shiprocket.in/wp-content/uploads/2023/03/menuIconPlatform-5.svg',
          },
          {
            title: 'Multiple Pickup Locations',
            href: '/platform/multiple-pickup',
            icon: 'https://fulfillment.shiprocket.in/wp-content/uploads/2023/03/menuIconPlatform-4.svg',
          },
          {
            title: 'Print Shipping Labels',
            href: '/platform/print-shipping-labels',
            icon: 'https://fulfillment.shiprocket.in/wp-content/uploads/2023/03/menuIconPlatform-3.svg',
          },
          {
            title: 'Email SMS Notification',
            href: '/platform/email-sms-notification',
            icon: 'https://fulfillment.shiprocket.in/wp-content/uploads/2023/03/menuIconPlatform-2.svg',
          },
          {
            title: 'Amazon Self-Ship',
            href: '/platform/amazon-self-ship',
            icon: 'https://fulfillment.shiprocket.in/wp-content/uploads/2023/03/menuIconPlatform-1.svg',
          },
          {
            title: 'All Features',
            href: '/platform/all-features',
          },
        ],
      },
    ],
    featuredCard: {
      title: 'Refer & Earn',
      description: 'Refer sellers to Shiprocket and unlock exciting rewards',
      href: 'https://www.shiprocket.in/refer-and-earn/',
      icon: 'https://d2lewffsa8rdxy.cloudfront.net/wp-content/uploads/2023/07/sr-menu-2-1.png',
      hasKnowMore: true,
    },
  },
  {
    label: 'Pricing',
    href: '/pricing',
  },
  {
    label: 'Partners',
    categories: [
      {
        title: 'Our Partners',
        items: [
          {
            title: 'Carrier',
            href: '/partners/carrier-integrations',
            icon: 'https://fulfillment.shiprocket.in/wp-content/uploads/2023/03/IconsMenuItem-Partners-2.svg',
          },
          {
            title: 'Technology',
            href: '/partners/channel-integrations',
            icon: 'https://fulfillment.shiprocket.in/wp-content/uploads/2023/03/IconsMenuItem-Partners-1.svg',
          },
        ],
      },
    ],
    featuredCard: {
      title: 'Partner Program',
      description: 'Partner with us and unlock exclusive growth opportunities',
      href: '/partners/become-a-partner',
      icon: 'https://d2lewffsa8rdxy.cloudfront.net/wp-content/uploads/2023/07/sr-menu-3-1.png',
      hasKnowMore: true,
    },
  },
  {
    label: 'Track Order',
    href: '/track-order',
  },
  {
    label: 'Resources',
    categories: [
      {
        title: 'Product Help',
        items: [
          {
            title: 'Shipping Rate Calculator',
            href: '/resources/shipping-rate-calculator',
            icon: 'https://fulfillment.shiprocket.in/wp-content/uploads/2023/03/menuIocnsResouces-9.svg',
          },
          {
            title: 'Volumetric Weight Calculator',
            href: '/resources/volumetric-weight-calculator',
            icon: 'https://fulfillment.shiprocket.in/wp-content/uploads/2023/03/menuIocnsResouces-8.svg',
          },
          {
            title: 'Free eCommerce Tools',
            href: '/resources/free-ecommerce-tools',
            icon: 'https://fulfillment.shiprocket.in/wp-content/uploads/2024/06/tools.svg',
          },
          {
            title: 'Knowledge Base',
            href: 'https://support.shiprocket.in/support/home',
            icon: 'https://fulfillment.shiprocket.in/wp-content/uploads/2023/03/Group-33086.svg',
          },
          {
            title: 'Developers',
            href: '/resources/developers',
            icon: 'https://fulfillment.shiprocket.in/wp-content/uploads/2023/03/menuIocnsResouces-6.svg',
          },
        ],
      },
      {
        title: 'Learn',
        items: [
          {
            title: 'Blog',
            href: '/resources/blog',
            icon: 'https://fulfillment.shiprocket.in/wp-content/uploads/2023/03/menuIocnsResouces-5.svg',
          },
          {
            title: 'Ebook',
            href: '/resources/ebooks',
            icon: 'https://fulfillment.shiprocket.in/wp-content/uploads/2023/03/menuIocnsResouces-4.svg',
          },
          {
            title: 'Encyclopedia',
            href: '/resources/encyclopedia',
            icon: 'https://fulfillment.shiprocket.in/wp-content/uploads/2023/03/menuIocnsResouces-3.svg',
          },
          {
            title: 'Videos and Podcast',
            href: '/resources/videos-and-podcasts',
            icon: 'https://fulfillment.shiprocket.in/wp-content/uploads/2023/03/menuIocnsResouces-2.svg',
          },
          {
            title: "FAQ's",
            href: '/resources/faq',
            icon: 'https://fulfillment.shiprocket.in/wp-content/uploads/2023/03/menuIocnsResouces-7.svg',
          },
        ],
      },
    ],
    featuredCard: {
      title: 'Customer Stories',
      description: 'Discover how Shiprocket Fulfillment enabled sellers to achieve their business goals',
      href: '#',
      icon: 'https://d2lewffsa8rdxy.cloudfront.net/wp-content/uploads/2023/07/sr-menu-1-1.png',
      hasKnowMore: true,
    },
  },
];

const SUB_MENU_LINKS = [
  { label: 'Overview', href: '/products/fulfillment', active: true },
  { label: 'Solutions', href: '/fulfillment/solutions' },
  { label: 'Rush', href: '/fulfillment/rush' },
  { label: 'Pricing', href: 'https://fulfillment.shiprocket.in/pricing/' },
  { label: 'Network', href: '/fulfillment/network' },
  { label: 'Channel Integrations', href: 'https://fulfillment.shiprocket.in/channel-integrations/' },
  { label: 'Blog', href: 'https://fulfillment.shiprocket.in/blog/' },
];

const OFFERINGS = [
  {
    title: 'D2C fulfillment',
    icon: 'https://fulfillment.shiprocket.in/wp-content/uploads/2023/07/s1.svg',
    href: '#',
  },
  {
    title: 'B2B fulfillment',
    icon: 'https://fulfillment.shiprocket.in/wp-content/uploads/2023/07/s2.svg',
    href: '#',
  },
  {
    title: 'Marketplace fulfillment',
    icon: 'https://fulfillment.shiprocket.in/wp-content/uploads/2023/07/s3.svg',
    href: '#',
  },
  {
    title: 'Returns management',
    icon: 'https://fulfillment.shiprocket.in/wp-content/uploads/2023/07/s4.svg',
    href: '#',
  },
];

const WHY_FEATURES = [
  {
    title: '35 fulfillment centers',
    description: 'Distribute inventory across the country without investing in warehouse infrastructure.',
    icon: 'https://fulfillment.shiprocket.in/wp-content/uploads/2023/07/home-logo-1.svg',
  },
  {
    title: 'Same/next day delivery',
    description: 'Delight your customers, drive repeat purchases, and skyrocket your growth.',
    icon: 'https://fulfillment.shiprocket.in/wp-content/uploads/2023/07/home-logo-2.svg',
  },
  {
    title: 'Unified management system',
    description: 'Easily manage warehouses, control inventory, process orders and analyze performance.',
    icon: 'https://fulfillment.shiprocket.in/wp-content/uploads/2023/07/home-logo-3.svg',
  },
  {
    title: '12+ channel integrations',
    description: 'Get your products all round visibility and manage every order in a single platform.',
    icon: 'https://fulfillment.shiprocket.in/wp-content/uploads/2023/07/home-logo-6.svg',
  },
  {
    title: '19,000+ unique pin codes covered',
    description: 'Expand your footprint to PAN India with 42 reliable courier partners.',
    icon: 'https://fulfillment.shiprocket.in/wp-content/uploads/2023/07/home-logo-5.svg',
  },
  {
    title: 'B2B order fulfillment',
    description: 'From 10 to 10000, fulfill your B2B orders accurately from our smart fulfillment centers.',
    icon: 'https://fulfillment.shiprocket.in/wp-content/uploads/2023/07/home-logo-4.svg',
  },
];

const SCALE_METRICS = [
  { metric: 'Upto 20%', label: 'lower shipping costs' },
  { metric: 'Upto 60%', label: 'lesser RTO losses' },
  { metric: 'Upto 99.9%', label: 'accurate operations' },
  { metric: 'Almost zero', label: 'weight discrepancies' },
];

const TESTIMONIALS = [
  {
    logo: 'https://d2lewffsa8rdxy.cloudfront.net/wp-content/uploads/2023/07/logo-1.webp',
    quote:
      'For a business in eCommerce the utmost concern is the timely dispatch and delivery of orders. We trust Shiprocket and insist that businesses use their fulfillment centers. We plan to expand our operations in different cities with them.',
    author: 'Raghav Gogia- Business Development Head',
    company: 'Dolfeia Skincare',
    banner: 'https://d2lewffsa8rdxy.cloudfront.net/wp-content/uploads/2023/07/banner-5.webp',
    youtubeUrl: 'https://www.youtube.com/watch?v=Ys6rrGI1dSM',
  },
  {
    logo: 'https://d2lewffsa8rdxy.cloudfront.net/wp-content/uploads/2023/07/logo-3.webp',
    quote:
      'Coming from a tier 2 city like Kanpur we found it very difficult to deliver orders on time. Shiprocket helped us stock our products in multiple warehouses across the country which helped us in decreasing our delivery timelines.',
    author: 'Santosh Kakkirala- Manager, Operations',
    company: 'Phool',
    banner: 'https://d2lewffsa8rdxy.cloudfront.net/wp-content/uploads/2023/07/banner-4.webp',
    youtubeUrl: 'https://www.youtube.com/watch?v=mYKY_CJglE8',
  },
  {
    logo: 'https://d2lewffsa8rdxy.cloudfront.net/wp-content/uploads/2023/07/logo-2.webp',
    quote:
      'From day one, we have been working with Shiprocket. Right from onboarding to integrations, they have been very supportive. Kudos to the Shiprocket team for enabling us to go nationwide.',
    author: 'Nakul- Founder',
    company: 'Tasya',
    banner: 'https://d2lewffsa8rdxy.cloudfront.net/wp-content/uploads/2023/07/banner-3.webp',
    youtubeUrl: 'https://www.youtube.com/watch?v=4GiALwNsC6E',
  },
  {
    logo: 'https://d2lewffsa8rdxy.cloudfront.net/wp-content/uploads/2023/07/impulseCoffen.webp',
    quote:
      'Because we have glass bottles, there used to be a lot of breakages earlier. With Shiprocket Fulfillment all our problems have been taken care of. They have good quality checks and all the processes are very smooth.',
    author: 'Sarah Sarosh – Founder & CEO',
    company: 'Impulse Coffees',
    banner: 'https://d2lewffsa8rdxy.cloudfront.net/wp-content/uploads/2023/07/banner-1.webp',
    youtubeUrl: 'https://www.youtube.com/watch?v=36LHYPiLNzU',
  },
  {
    logo: 'https://d2lewffsa8rdxy.cloudfront.net/wp-content/uploads/2023/07/logo-4.webp',
    quote:
      'It’s fast, It’s immediate and a lot more cost effective. The beauty of it is that we just need to maintain stock at their warehouse. They take care of which order comes from which channel, how it needs to be packed and how it needs to be clubbed.',
    author: 'Vanshaj Kapur',
    company: 'Co Founder- Homemade Love',
    banner: 'https://d2lewffsa8rdxy.cloudfront.net/wp-content/uploads/2023/07/banner-2.webp',
    youtubeUrl: 'https://www.youtube.com/watch?v=qOmyJ0U7c34',
  },
];

const CLIENT_LOGOS_COL_1 = Array.from({ length: 12 }, (_, i) => ({
  id: i + 1,
  src: `https://d2lewffsa8rdxy.cloudfront.net/wp-content/uploads/2023/07/brandLogo-${i + 1}.webp`,
}));

const CLIENT_LOGOS_COL_2 = Array.from({ length: 12 }, (_, i) => ({
  id: i + 13,
  src: `https://d2lewffsa8rdxy.cloudfront.net/wp-content/uploads/2023/07/brandLogo-${i + 13}.webp`,
}));

const GETTING_STARTED_STEPS = [
  {
    step: 1,
    description: 'Connect your sales channels & send us your products.',
    image: 'https://fulfillment.shiprocket.in/wp-content/uploads/2023/07/step1.svg',
  },
  {
    step: 2,
    description: 'We’ll store & manage them in our fulfillment centers.',
    image: 'https://fulfillment.shiprocket.in/wp-content/uploads/2023/07/step2.svg',
  },
  {
    step: 3,
    description: 'Your orders will be fulfilled 24X7 for a blazing-fast delivery.',
    image: 'https://fulfillment.shiprocket.in/wp-content/uploads/2023/07/step3.svg',
  },
];

const BLOG_POSTS = [
  {
    title: '10 Best Logistics Companies in Gurgaon & Here’s Why',
    categories: ['E-Commerce'],
    image: 'https://d2lewffsa8rdxy.cloudfront.net/wp-content/uploads/2023/01/5th-Dec-SRF-1.png',
    href: 'https://fulfillment.shiprocket.in/blog/best-logistics-companies-in-gurgaon/',
  },
  {
    title: 'A-Z of Distribution Logistics [Infographic]',
    categories: ['Fulfillment Operations'],
    image: 'https://d2lewffsa8rdxy.cloudfront.net/wp-content/uploads/2022/05/Understanding-distribution-logistics.jpg',
    href: 'https://fulfillment.shiprocket.in/blog/distribution-logistics-infographic/',
  },
  {
    title: '5 Reasons Why Web-Based Order Management Systems Are Useful',
    categories: ['E-Commerce', 'eCommerce Fulfillment'],
    image: 'https://d2lewffsa8rdxy.cloudfront.net/wp-content/uploads/2022/03/8th-March-SRF-Blog-.jpg',
    href: 'https://fulfillment.shiprocket.in/blog/web-based-order-management-system/',
  },
];

const WAREHOUSE_LOCATIONS = [
  { name: 'Warehouse in Ahmedabad', href: 'https://fulfillment.shiprocket.in/warehouse-in-ahmedabad/' },
  { name: 'Warehouse in Bengaluru', href: 'https://fulfillment.shiprocket.in/warehouse-in-bengaluru/' },
  { name: 'Warehouse in Chennai', href: 'https://fulfillment.shiprocket.in/warehouse-in-chennai/' },
  { name: 'Warehouse in Delhi NCR', href: 'https://fulfillment.shiprocket.in/warehouse-in-delhi/' },
  { name: 'Warehouse in Faridabad', href: 'https://fulfillment.shiprocket.in/warehouse-in-faridabad/' },
  { name: 'Warehouse in Gurugram', href: 'https://fulfillment.shiprocket.in/warehouse-in-gurugram/' },
  { name: 'Warehouse in Guwahati', href: 'https://fulfillment.shiprocket.in/warehouse-in-guwahati/' },
  { name: 'Warehouse in Hyderabad', href: 'https://fulfillment.shiprocket.in/warehouse-in-hyderabad/' },
  { name: 'Warehouse in Jaipur', href: 'https://fulfillment.shiprocket.in/warehouse-in-jaipur/' },
  { name: 'Warehouse in Kolkata', href: 'https://fulfillment.shiprocket.in/warehouse-in-kolkata/' },
  { name: 'Warehouse in Lucknow', href: 'https://fulfillment.shiprocket.in/warehouse-in-lucknow/' },
  { name: 'Warehouse in Ludhiana', href: 'https://fulfillment.shiprocket.in/warehouse-in-ludhiana/' },
  { name: 'Warehouse in Mumbai', href: 'https://fulfillment.shiprocket.in/warehouse-in-mumbai/' },
  { name: 'Warehouse in Sonipat', href: 'https://fulfillment.shiprocket.in/warehouse-in-sonipat/' },
  { name: 'Warehouse in Surat', href: 'https://fulfillment.shiprocket.in/warehouse-in-surat/' },
];

const FOOTER_RESOURCES = [
  { name: 'Track Order', href: '/track-order' },
  { name: 'Blog', href: 'https://fulfillment.shiprocket.in/blog/' },
  { name: 'Ebooks', href: '/resources/ebooks' },
  { name: 'Pricing', href: 'https://fulfillment.shiprocket.in/pricing/' },
  { name: 'Encyclopedia', href: '/resources/encyclopedia' },
  { name: 'Shipping Rate Calculator', href: '/resources/shipping-rate-calculator' },
  { name: 'Volumetric Weight Calculator', href: '/resources/volumetric-weight-calculator' },
];

const FOOTER_QUICK_GUIDES = [
  { name: '3PL Logistics', href: 'https://fulfillment.shiprocket.in/blog/3pl-logistics/' },
  { name: 'Fulfillment Services', href: 'https://fulfillment.shiprocket.in/blog/fulfillment-services/' },
  { name: 'Fulfillment vs Distribution Center', href: 'https://fulfillment.shiprocket.in/blog/fulfillment-center-vs-distribution-center/' },
  { name: 'Warehouse Inventory Management', href: 'https://www.shiprocket.in/blog/warehouse-inventory-management/' },
];

const FOOTER_SERVICES = [
  { name: 'Order Fulfillment', href: 'https://fulfillment.shiprocket.in/ecommerce-order-fulfillment/' },
  { name: '3PL Logistics Services', href: 'https://fulfillment.shiprocket.in/3pl-logistics-services/' },
  { name: 'Next Day Delivery', href: 'https://fulfillment.shiprocket.in/next-day-delivery/' },
  { name: 'eCommerce Warehouse Services', href: 'https://fulfillment.shiprocket.in/ecommerce-warehouse-and-logistics/' },
  { name: 'One Day Delivery', href: 'https://fulfillment.shiprocket.in/one-day-delivery/' },
];

const FOOTER_COMPANY = [
  { name: 'About Us', href: 'https://www.shiprocket.in/about-us/' },
  { name: 'Contact Us', href: 'https://www.shiprocket.in/contact/' },
  { name: 'Customers', href: '#' },
  { name: 'Careers', href: 'https://careers.shiprocket.in/' },
  { name: 'Company Updates', href: '/investors' },
];

const TiltArrowIcon: React.FC = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path
      d="M4.5 11.5L11.5 4.5M11.5 4.5H5.5M11.5 4.5V10.5"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const PlayIconSvg: React.FC = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M8 5v14l11-7z" />
  </svg>
);

export const ShiprocketFulfillmentPage: React.FC = () => {
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSubMenuOpen, setMobileSubMenuOpen] = useState(false);
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [isPopupOpen, setIsPopupOpen] = useState(false);

  // Newsletter state
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterStatus, setNewsletterStatus] = useState<'idle' | 'success'>('idle');

  // Lead Popup Form state
  const [leadForm, setLeadForm] = useState({
    fullName: '',
    email: '',
    number: '',
    businessName: '',
    shipments: '',
    productWeight: '',
    website: '',
    requirement: '',
  });
  const [leadSubmitted, setLeadSubmitted] = useState(false);

  const handleToggleMenu = (label: string) => {
    setOpenMenu((prev) => (prev === label ? null : label));
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail.trim()) {
      setNewsletterStatus('success');
      setNewsletterEmail('');
    }
  };

  const handleLeadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLeadSubmitted(true);
    setTimeout(() => {
      setLeadSubmitted(false);
      setIsPopupOpen(false);
      setLeadForm({
        fullName: '',
        email: '',
        number: '',
        businessName: '',
        shipments: '',
        productWeight: '',
        website: '',
        requirement: '',
      });
    }, 2000);
  };

  const currentTestimonial = TESTIMONIALS[activeTestimonial];

  return (
    <div id="page" className="srf-site">
      {/* PRIMARY GLOBAL HEADER */}
      <header className="srf-site-header srf-primary-header">
        <div className="srf-container">
          <div className="srf-menu-wrapper">
            <div className="srf-logo">
              <a href="/">
                <img
                  src="https://fulfillment.shiprocket.in/wp-content/uploads/2022/12/shiprocket_logo.svg"
                  alt="Shiprocket"
                />
              </a>
            </div>

            <nav className={`srf-main-navigation ${mobileMenuOpen ? 'is-mobile-open' : ''}`}>
              <ul className="srf-nav-menu">
                {MAIN_NAVIGATION.map((nav) => {
                  const hasDropdown = Boolean(nav.categories?.length);
                  const isOpen = openMenu === nav.label;
                  return (
                    <li
                      key={nav.label}
                      className={`srf-nav-item ${hasDropdown ? 'srf-has-dropdown' : ''} ${
                        isOpen ? 'is-open' : ''
                      }`}
                      onMouseEnter={() => hasDropdown && setOpenMenu(nav.label)}
                      onMouseLeave={() => hasDropdown && setOpenMenu(null)}
                    >
                      {hasDropdown ? (
                        <>
                          <button
                            type="button"
                            className="srf-nav-link srf-fluid-nav"
                            onClick={() => handleToggleMenu(nav.label)}
                            aria-expanded={isOpen}
                          >
                            <span>{nav.label}</span>
                            <svg
                              className={`srf-chevron ${isOpen ? 'rotate' : ''}`}
                              width="12"
                              height="12"
                              viewBox="0 0 12 12"
                              fill="none"
                            >
                              <path
                                d="M2.5 4.5L6 8L9.5 4.5"
                                stroke="currentColor"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          </button>

                          {isOpen && (
                            <div
                              className={`srf-mega-menu ${
                                nav.label === 'Products' ? 'srf-mega-4col' : 'srf-mega-compact'
                              }`}
                              onClick={(e) => e.stopPropagation()}
                            >
                              <div className="srf-mega-columns">
                                {nav.categories?.map((cat) => (
                                  <div key={cat.title} className="srf-mega-col">
                                    <div className="srf-mega-cat-title srf-fluid-xs">
                                      {cat.title}
                                    </div>
                                    <ul className="srf-mega-list">
                                      {cat.items.map((item) => (
                                        <li
                                          key={item.title}
                                          className={`srf-mega-item ${
                                            item.active ? 'is-active' : ''
                                          }`}
                                        >
                                          <a href={item.href}>
                                            {item.icon && (
                                              <img
                                                src={item.icon}
                                                alt=""
                                                className="srf-menu-icon"
                                              />
                                            )}
                                            <div>
                                              <span className="srf-item-title srf-fluid-sm-bold">
                                                {item.title}
                                              </span>
                                              {item.description && (
                                                <p className="srf-item-desc srf-fluid-xs">
                                                  {item.description}
                                                </p>
                                              )}
                                            </div>
                                          </a>
                                        </li>
                                      ))}
                                    </ul>
                                  </div>
                                ))}
                              </div>

                              {nav.featuredCard && (
                                <div className="srf-mega-featured">
                                  <a href={nav.featuredCard.href} className="srf-featured-card">
                                    {nav.featuredCard.icon && (
                                      <img
                                        src={nav.featuredCard.icon}
                                        alt=""
                                        className="srf-menu-icon"
                                      />
                                    )}
                                    <div>
                                      <span className="srf-item-title srf-fluid-sm-bold">
                                        {nav.featuredCard.title}
                                      </span>
                                      <p className="srf-item-desc srf-fluid-xs">
                                        {nav.featuredCard.description}{' '}
                                        <span className="srf-know-more-pill">Know more</span>
                                      </p>
                                    </div>
                                  </a>
                                </div>
                              )}
                            </div>
                          )}
                        </>
                      ) : (
                        <a href={nav.href} className="srf-nav-link srf-fluid-nav">
                          <span>{nav.label}</span>
                        </a>
                      )}
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="srf-app-logins">
              <ul>
                <li>
                  <a
                    href="/pages/login"
                    target="_blank"
                    rel="noreferrer"
                    className="srf-login-link srf-fluid-nav"
                  >
                    Log In
                  </a>
                </li>
                <li>
                  <a
                    className="srf-btn-light-blue srf-fluid-nav"
                    href="/pages/login"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Try For Free
                  </a>
                </li>
              </ul>
            </div>

            <button
              type="button"
              className="srf-mobile-toggle"
              aria-label="Toggle Menu"
              onClick={() => setMobileMenuOpen((v) => !v)}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      {/* SECONDARY SUB-HEADER (SHIPROCKET FULFILLMENT) */}
      <header className="srf-site-header srf-sub-header">
        <div className="srf-container">
          <div className="srf-menu-wrapper">
            <div className="srf-sub-logo">
              <a href="/">
                <img
                  src="https://fulfillment.shiprocket.in/wp-content/uploads/2023/07/srfLogo-1.svg"
                  alt="Shiprocket Fulfillment"
                />
              </a>
            </div>

            <nav className={`srf-sub-navigation ${mobileSubMenuOpen ? 'is-mobile-open' : ''}`}>
              <ul className="srf-sub-menu">
                {SUB_MENU_LINKS.map((link) => (
                  <li key={link.label} className={link.active ? 'is-active' : ''}>
                    <a href={link.href} className="srf-fluid-subnav">
                      <span>{link.label}</span>
                    </a>
                  </li>
                ))}
                <li className="srf-enquire-item">
                  <button
                    type="button"
                    className="srf-enquire-btn srf-fluid-subnav"
                    onClick={() => setIsPopupOpen(true)}
                  >
                    Enquire Now
                  </button>
                </li>
              </ul>
            </nav>

            <button
              type="button"
              className="srf-mobile-toggle"
              aria-label="Toggle Fulfillment Menu"
              onClick={() => setMobileSubMenuOpen((v) => !v)}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      {/* HERO BANNER SECTION */}
      <section
        className="srf-hero-section"
        style={{
          backgroundImage:
            'url(https://d2lewffsa8rdxy.cloudfront.net/wp-content/uploads/2023/07/srfGradientDefault.webp)',
        }}
      >
        <video autoPlay muted loop playsInline className="srf-hero-bg-video">
          <source
            src="https://d2lewffsa8rdxy.cloudfront.net/wp-content/uploads/2023/07/SRF_Banner_02.webm"
            type="video/webm"
          />
        </video>

        <div className="srf-container srf-hero-inner">
          <div className="srf-hero-content">
            <h1 className="srf-hero-title srf-fluid-h1">
              Unleash the <br />
              power of <span className="srf-blue-gradient">seamless supply chain</span>
            </h1>
            <p className="srf-hero-subtitle srf-fluid-body-lg">
              A comprehensive, tech-enabled, and end-to-end fulfillment solution designed for
              retail and eCommerce brands to streamline B2B and B2C operations, improve efficiency,
              and deliver a superior customer experience.
            </p>
            <button
              type="button"
              className="srf-blue-btn srf-fluid-btn"
              onClick={() => setIsPopupOpen(true)}
            >
              Contact us
            </button>
          </div>

          <div className="srf-hero-image">
            <img
              src="https://d2lewffsa8rdxy.cloudfront.net/wp-content/uploads/2023/07/Homepage-banner-2.webp"
              alt="Shiprocket Fulfillment Warehouse Operations"
            />
          </div>
        </div>
      </section>

      {/* OUR OFFERINGS SECTION */}
      <section className="srf-section srf-offerings-section">
        <div className="srf-container">
          <div className="srf-section-header-left">
            <h2 className="srf-section-title srf-fluid-h2">
              Our <span className="srf-blue-gradient">offerings</span>
            </h2>
          </div>

          <ul className="srf-offerings-grid">
            {OFFERINGS.map((item) => (
              <li key={item.title} className="srf-offering-card">
                <div className="srf-offering-icon-wrap">
                  <img src={item.icon} alt={item.title} />
                </div>
                <a href={item.href} className="srf-offering-link srf-fluid-card-link">
                  <span>{item.title}</span>
                  <TiltArrowIcon />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* WHY SHIPROCKET FULFILLMENT SECTION */}
      <section className="srf-section srf-why-section">
        <div className="srf-container">
          <div className="srf-section-header-center">
            <h3 className="srf-eyebrow srf-fluid-eyebrow">Why Shiprocket Fulfillment</h3>
            <h2 className="srf-section-title srf-fluid-h2">
              A <span className="srf-blue-gradient">tech-driven</span> path to <br />
              simplifying order fulfillment
            </h2>
          </div>

          <ul className="srf-why-grid">
            {WHY_FEATURES.map((feat) => (
              <li key={feat.title} className="srf-why-item">
                <div className="srf-why-icon">
                  <img src={feat.icon} alt="" />
                </div>
                <h3 className="srf-why-title srf-fluid-h3">{feat.title}</h3>
                <p className="srf-why-desc srf-fluid-body">{feat.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* BUILT FOR SCALE / DELIVER EFFICIENCY SECTION */}
      <section className="srf-section srf-scale-section">
        <video
          poster="https://fulfillment.shiprocket.in/wp-content/uploads/2023/06/Deliverbanner.svg"
          autoPlay
          muted
          loop
          playsInline
          className="srf-scale-bg-video"
        >
          <source
            src="https://d2lewffsa8rdxy.cloudfront.net/wp-content/uploads/2023/07/deliverEfficiency.webm"
            type="video/webm"
          />
          <source
            src="https://d2lewffsa8rdxy.cloudfront.net/wp-content/uploads/2023/07/deliverEfficiency.mp4"
            type="video/mp4"
          />
        </video>

        <div className="srf-container srf-scale-inner">
          <div className="srf-scale-content">
            <h3 className="srf-eyebrow srf-eyebrow-light srf-fluid-eyebrow">BUILT FOR SCALE</h3>
            <h2 className="srf-section-title srf-title-white srf-fluid-h2">
              <span className="srf-blue-gradient">Deliver efficiency</span> <br />
              in every direction
            </h2>
            <p className="srf-scale-desc srf-fluid-body">
              Use our all-in-one tech stack to optimise your supply chain, making eCommerce
              fulfillment more efficient than ever.
            </p>

            <div className="srf-four-blocks">
              {SCALE_METRICS.map((block) => (
                <div key={block.label} className="srf-stat-block">
                  <h4 className="srf-stat-number srf-fluid-stat">{block.metric}</h4>
                  <p className="srf-stat-label srf-fluid-sm">{block.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* RUSH BADGES SECTION */}
      <section className="srf-section srf-rush-section">
        <div className="srf-container">
          <div className="srf-two-col-split">
            <div className="srf-split-left">
              <img
                src="https://d2lewffsa8rdxy.cloudfront.net/wp-content/uploads/2023/07/Rush-Plus-scaled.webp"
                alt="Shiprocket Rush Plus"
                className="srf-rush-logo"
              />
              <h2 className="srf-section-title srf-fluid-h2">
                <span className="srf-blue-gradient">Fast delivery</span> badges <br />
                that accelerate sales
              </h2>
              <p className="srf-rush-desc srf-fluid-body-lg">
                Showing prime-like shipping tags to your website visitors convinces them to make a
                purchase right away.
              </p>
              <a href="/rush/" className="srf-inline-link srf-fluid-btn">
                <span>Read more</span>
                <TiltArrowIcon />
              </a>
            </div>

            <div className="srf-split-right">
              <div className="srf-rush-video-wrap">
                <video
                  poster="https://d2lewffsa8rdxy.cloudfront.net/wp-content/uploads/2023/07/Group-222771-scaled.webp"
                  autoPlay
                  muted
                  loop
                  playsInline
                >
                  <source
                    src="https://d2lewffsa8rdxy.cloudfront.net/wp-content/uploads/2023/07/rush.webm"
                    type="video/webm"
                  />
                  <source
                    src="https://d2lewffsa8rdxy.cloudfront.net/wp-content/uploads/2023/07/rush.mp4"
                    type="video/mp4"
                  />
                </video>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CUSTOMER TESTIMONIALS TABBED SLIDER */}
      <section className="srf-section srf-testimonials-section">
        <div className="srf-container">
          <div className="srf-section-header-center">
            <h2 className="srf-section-title srf-fluid-h2">
              Hear from our <span className="srf-blue-gradient">customers</span>
            </h2>
            <p className="srf-section-subtitle srf-fluid-body">
              Take a tour of how our clients are fulfilling their business goals using our eCommerce
              fulfillment solutions.
            </p>
          </div>

          <div className="srf-testimonial-tabs">
            {TESTIMONIALS.map((item, idx) => (
              <button
                key={item.company}
                type="button"
                className={`srf-testimonial-tab-btn ${
                  activeTestimonial === idx ? 'is-active' : ''
                }`}
                onClick={() => setActiveTestimonial(idx)}
              >
                <img src={item.logo} alt={item.company} />
              </button>
            ))}
          </div>

          <div className="srf-testimonial-card">
            <div className="srf-testimonial-text">
              <p className="srf-testimonial-quote srf-fluid-quote">“{currentTestimonial.quote}”</p>
              <h3 className="srf-testimonial-author srf-fluid-h3">{currentTestimonial.author}</h3>
              <h4 className="srf-testimonial-company srf-fluid-sm">{currentTestimonial.company}</h4>
            </div>

            <div className="srf-testimonial-media">
              <img src={currentTestimonial.banner} alt={currentTestimonial.company} />
              <a
                href={currentTestimonial.youtubeUrl}
                target="_blank"
                rel="noreferrer"
                className="srf-play-btn"
                aria-label={`Watch ${currentTestimonial.company} testimonial`}
              >
                <PlayIconSvg />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* TRUSTED BY 1000+ BRANDS VERTICAL MARQUEE */}
      <section className="srf-section srf-clients-section">
        <div className="srf-container">
          <div className="srf-two-col-split">
            <div className="srf-split-left">
              <h2 className="srf-section-title srf-fluid-h2">
                Trusted by <span className="srf-blue-gradient">1000+</span> <br />
                eCommerce businesses
              </h2>
            </div>

            <div className="srf-split-right">
              <div className="srf-marquee-grid">
                <div className="srf-marquee-col srf-marquee-up">
                  <div className="srf-marquee-track">
                    {[...CLIENT_LOGOS_COL_1, ...CLIENT_LOGOS_COL_1].map((logo, idx) => (
                      <div key={`up-${logo.id}-${idx}`} className="srf-client-logo-box">
                        <img src={logo.src} alt="Client brand logo" />
                      </div>
                    ))}
                  </div>
                </div>

                <div className="srf-marquee-col srf-marquee-down">
                  <div className="srf-marquee-track">
                    {[...CLIENT_LOGOS_COL_2, ...CLIENT_LOGOS_COL_2].map((logo, idx) => (
                      <div key={`down-${logo.id}-${idx}`} className="srf-client-logo-box">
                        <img src={logo.src} alt="Client brand logo" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HOW TO GET STARTED SECTION */}
      <section className="srf-section srf-steps-section">
        <div className="srf-container">
          <div className="srf-section-header-center">
            <h2 className="srf-section-title srf-fluid-h2">
              How to <span className="srf-blue-gradient">get started</span>
            </h2>
            <p className="srf-section-subtitle srf-fluid-body">
              Send us your inventory and let us take care of your order fulfillment process.
            </p>
          </div>

          <div className="srf-steps-grid">
            {GETTING_STARTED_STEPS.map((item) => (
              <div key={item.step} className="srf-step-card">
                <div className="srf-step-img">
                  <img src={item.image} alt={`Step ${item.step}`} />
                </div>
                <div className="srf-step-body">
                  <h3 className="srf-step-heading srf-fluid-h3">
                    Step <span>{item.step}</span>
                  </h3>
                  <p className="srf-step-desc srf-fluid-body">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WANT TO KNOW MORE CTA BANNER */}
      <section className="srf-section srf-cta-section">
        <div className="srf-container">
          <div className="srf-cta-banner">
            <div className="srf-cta-content">
              <h2 className="srf-cta-title srf-fluid-h2">
                Want to <span className="srf-blue-gradient">know more?</span>
              </h2>
              <button
                type="button"
                className="srf-white-btn srf-fluid-btn"
                onClick={() => setIsPopupOpen(true)}
              >
                Talk to an expert
              </button>
            </div>
            <div className="srf-cta-image">
              <img
                src="https://d2lewffsa8rdxy.cloudfront.net/wp-content/uploads/2023/07/img2-1.webp"
                alt="Talk to a fulfillment expert"
              />
            </div>
          </div>
        </div>
      </section>

      {/* BLOG SECTION */}
      <section className="srf-section srf-blog-section">
        <div className="srf-container">
          <div className="srf-section-header-left">
            <h2 className="srf-section-title srf-fluid-h2">Read more on our blog</h2>
            <p className="srf-section-subtitle srf-fluid-body">
              Learn everything about order fulfillment and keep up with the trends.
            </p>
          </div>

          <div className="srf-blog-grid">
            {BLOG_POSTS.map((post) => (
              <article key={post.title} className="srf-blog-card">
                <a href={post.href} className="srf-blog-thumb">
                  <img src={post.image} alt={post.title} />
                </a>
                <div className="srf-blog-body">
                  <ul className="srf-blog-cats">
                    {post.categories.map((cat) => (
                      <li key={cat} className="srf-fluid-xs">
                        {cat}
                      </li>
                    ))}
                  </ul>
                  <a href={post.href} className="srf-blog-title-link">
                    <h4 className="srf-blog-title srf-fluid-h4">{post.title}</h4>
                  </a>
                  <a href={post.href} className="srf-inline-link srf-fluid-sm-bold">
                    <span>Know More</span>
                    <TiltArrowIcon />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* NEWSLETTER SECTION */}
      <section className="srf-newsletter-section">
        <div className="srf-container">
          <div className="srf-newsletter-box">
            <h2 className="srf-newsletter-title srf-fluid-h2">Never miss an update</h2>
            <p className="srf-newsletter-desc srf-fluid-body">
              Always stay in the know about our new product releases and feature updates.
            </p>

            <form className="srf-newsletter-form" onSubmit={handleNewsletterSubmit}>
              <input
                type="email"
                required
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="Enter your e-mail address"
                className="srf-newsletter-input srf-fluid-input"
              />
              <button type="submit" className="srf-newsletter-submit srf-fluid-btn">
                I&apos;m in
              </button>
            </form>

            {newsletterStatus === 'success' && (
              <p className="srf-newsletter-success srf-fluid-sm">Successfully Subscribed.</p>
            )}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="srf-site-footer">
        <div className="srf-container">
          <div className="srf-footer-grid">
            {/* Brand & Contact Column */}
            <div className="srf-footer-brand-col">
              <img
                src="https://d2lewffsa8rdxy.cloudfront.net/wp-content/uploads/2023/11/SRF-white.png"
                alt="Shiprocket Fulfillment"
                className="srf-footer-logo"
              />

              <ul className="srf-social-icons">
                <li>
                  <a href="https://www.facebook.com/Shiprocket/" target="_blank" rel="noreferrer">
                    <img
                      src="https://fulfillment.shiprocket.in/wp-content/uploads/2023/07/icon1.svg"
                      alt="Facebook"
                    />
                  </a>
                </li>
                <li>
                  <a href="https://twitter.com/shiprocketindia" target="_blank" rel="noreferrer">
                    <img
                      src="https://fulfillment.shiprocket.in/wp-content/uploads/2023/07/icon2.svg"
                      alt="Twitter"
                    />
                  </a>
                </li>
                <li>
                  <a href="https://www.instagram.com/shiprocket.in/" target="_blank" rel="noreferrer">
                    <img
                      src="https://fulfillment.shiprocket.in/wp-content/uploads/2023/07/icon3.svg"
                      alt="Instagram"
                    />
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.youtube.com/c/Shiprocketdotin"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <img
                      src="https://fulfillment.shiprocket.in/wp-content/uploads/2023/07/icon4.svg"
                      alt="YouTube"
                    />
                  </a>
                </li>
                <li>
                  <a
                    href="https://in.linkedin.com/company/shiprocket"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <img
                      src="https://fulfillment.shiprocket.in/wp-content/uploads/2023/07/icon5.svg"
                      alt="LinkedIn"
                    />
                  </a>
                </li>
              </ul>

              <div className="srf-address-box">
                <h3 className="srf-footer-heading srf-fluid-footer-head">reach us at</h3>
                <div className="srf-address-row">
                  <img
                    src="https://d2lewffsa8rdxy.cloudfront.net/wp-content/uploads/2022/09/email.png"
                    alt=""
                  />
                  <a
                    href="mailto:fulfillment.sales@shiprocket.com"
                    className="srf-fluid-footer-link"
                  >
                    fulfillment.sales@shiprocket.com
                  </a>
                </div>
                <div className="srf-address-row">
                  <img
                    src="https://d2lewffsa8rdxy.cloudfront.net/wp-content/uploads/2022/09/email2.png"
                    alt=""
                  />
                  <a href="tel:+919266623006" className="srf-fluid-footer-link">
                    +91-9266623006
                  </a>
                </div>
                <div className="srf-address-row">
                  <img
                    src="https://d2lewffsa8rdxy.cloudfront.net/wp-content/uploads/2022/09/location.png"
                    alt=""
                  />
                  <p className="srf-fluid-footer-link">
                    <strong>Shiprocket</strong>{' '}
                    <a
                      href="https://www.google.com/maps/place/Plot+416,+Shiprocket,+Phase+III,+Udyog+Vihar,+Sector+19,+Gurugram,+Haryana+122002"
                      target="_blank"
                      rel="noreferrer"
                    >
                      Shiprocket 416, Udyog Vihar III, Sector 20, Gurugram, Haryana 122008
                    </a>
                  </p>
                </div>
              </div>
            </div>

            {/* Locations Column */}
            <div>
              <h3 className="srf-footer-heading srf-fluid-footer-head">Our Locations</h3>
              <ul className="srf-footer-links">
                {WAREHOUSE_LOCATIONS.map((loc) => (
                  <li key={loc.name}>
                    <a href={loc.href} className="srf-fluid-footer-link">
                      {loc.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Resources & Quick Guides Column */}
            <div>
              <h3 className="srf-footer-heading srf-fluid-footer-head">Resources</h3>
              <ul className="srf-footer-links srf-mb-24">
                {FOOTER_RESOURCES.map((res) => (
                  <li key={res.name}>
                    <a href={res.href} className="srf-fluid-footer-link">
                      {res.name}
                    </a>
                  </li>
                ))}
              </ul>

              <h3 className="srf-footer-heading srf-fluid-footer-head">Quick Guides</h3>
              <ul className="srf-footer-links">
                {FOOTER_QUICK_GUIDES.map((guide) => (
                  <li key={guide.name}>
                    <a href={guide.href} className="srf-fluid-footer-link">
                      {guide.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services Column */}
            <div>
              <h3 className="srf-footer-heading srf-fluid-footer-head">Services</h3>
              <ul className="srf-footer-links">
                {FOOTER_SERVICES.map((srv) => (
                  <li key={srv.name}>
                    <a href={srv.href} className="srf-fluid-footer-link">
                      {srv.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company & Support Column */}
            <div>
              <h3 className="srf-footer-heading srf-fluid-footer-head">Company</h3>
              <ul className="srf-footer-links srf-mb-24">
                {FOOTER_COMPANY.map((comp) => (
                  <li key={comp.name}>
                    <a href={comp.href} className="srf-fluid-footer-link">
                      {comp.name}
                    </a>
                  </li>
                ))}
              </ul>

              <h3 className="srf-footer-heading srf-fluid-footer-head">Support</h3>
              <ul className="srf-footer-links">
                <li>
                  <a
                    href="https://support.shiprocket.in/support/home"
                    className="srf-fluid-footer-link"
                  >
                    Help Center
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Copyright Row */}
          <div className="srf-copyright-row">
            <p className="srf-fluid-xs">© 2026 Shiprocket Fulfillment. All rights reserved.</p>
            <div className="srf-copyright-links">
              <a
                href="https://www.shiprocket.in/privacy-policy/"
                target="_blank"
                rel="noreferrer"
                className="srf-fluid-xs"
              >
                Privacy Policy
              </a>
              <a
                href="https://www.shiprocket.in/refund-cancellation-policy/"
                target="_blank"
                rel="noreferrer"
                className="srf-fluid-xs"
              >
                Refund &amp; Cancellation Policy
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* CONTACT / CALLBACK LEAD POPUP MODAL */}
      {isPopupOpen && (
        <div className="srf-popup-overlay" onClick={() => setIsPopupOpen(false)}>
          <div className="srf-popup-modal" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="srf-popup-close"
              onClick={() => setIsPopupOpen(false)}
              aria-label="Close popup"
            >
              <img
                src="https://fulfillment.shiprocket.in/wp-content/uploads/2023/03/crossSymbol.svg"
                alt="Close"
              />
            </button>

            <div className="srf-popup-grid">
              <div className="srf-popup-form-col">
                <h3 className="srf-popup-title srf-fluid-h3">
                  Get a callback from our expert within minutes
                </h3>

                {leadSubmitted ? (
                  <div className="srf-popup-success srf-fluid-body">
                    Thank you! Our fulfillment specialist will reach out to you shortly.
                  </div>
                ) : (
                  <form className="srf-lead-form" onSubmit={handleLeadSubmit}>
                    <input
                      type="text"
                      required
                      placeholder="Full Name"
                      className="srf-fluid-input"
                      value={leadForm.fullName}
                      onChange={(e) => setLeadForm({ ...leadForm, fullName: e.target.value })}
                    />
                    <input
                      type="email"
                      required
                      placeholder="Email"
                      className="srf-fluid-input"
                      value={leadForm.email}
                      onChange={(e) => setLeadForm({ ...leadForm, email: e.target.value })}
                    />
                    <input
                      type="tel"
                      required
                      maxLength={10}
                      minLength={10}
                      placeholder="Contact No. (e.g. 9650XXXXXX)"
                      className="srf-fluid-input"
                      value={leadForm.number}
                      onChange={(e) =>
                        setLeadForm({
                          ...leadForm,
                          number: e.target.value.replace(/\D/g, ''),
                        })
                      }
                    />
                    <input
                      type="text"
                      required
                      placeholder="Business Name"
                      className="srf-fluid-input"
                      value={leadForm.businessName}
                      onChange={(e) => setLeadForm({ ...leadForm, businessName: e.target.value })}
                    />
                    <select
                      required
                      className="srf-fluid-input"
                      value={leadForm.shipments}
                      onChange={(e) => setLeadForm({ ...leadForm, shipments: e.target.value })}
                    >
                      <option value="">Select Monthly Orders/Shipments *</option>
                      <option value="Less Than 50">Less Than 50</option>
                      <option value="50 - 200">50 - 200</option>
                      <option value="200 - 1000">200 - 1000</option>
                      <option value="1000 - 5000">1000 - 5000</option>
                      <option value="Above 5000">Above 5000</option>
                    </select>
                    <select
                      required
                      className="srf-fluid-input"
                      value={leadForm.productWeight}
                      onChange={(e) => setLeadForm({ ...leadForm, productWeight: e.target.value })}
                    >
                      <option value="">Select Average Product Weight *</option>
                      <option value="Up to 0.5 Kg">Up to 0.5 Kg</option>
                      <option value="0.5 - 1 Kg">0.5 - 1 Kg</option>
                      <option value="1 - 2 Kg">1 - 2 Kg</option>
                      <option value="2 - 5 Kg">2 - 5 Kg</option>
                    </select>
                    <input
                      type="text"
                      placeholder="Website (Optional)"
                      className="srf-fluid-input"
                      value={leadForm.website}
                      onChange={(e) => setLeadForm({ ...leadForm, website: e.target.value })}
                    />
                    <select
                      required
                      className="srf-fluid-input"
                      value={leadForm.requirement}
                      onChange={(e) => setLeadForm({ ...leadForm, requirement: e.target.value })}
                    >
                      <option value="">Why do you need warehouse</option>
                      <option value="Lower shipping costs">Lower shipping costs</option>
                      <option value="Reduce order returns">Reduce order returns</option>
                      <option value="Enhance customer experience">Enhance customer experience</option>
                      <option value="Faster delivery">Faster delivery</option>
                    </select>

                    <button type="submit" className="srf-lead-submit srf-fluid-btn">
                      Submit
                    </button>
                  </form>
                )}

                <div className="srf-logo-popup">
                  <img
                    src="https://d2lewffsa8rdxy.cloudfront.net/wp-content/uploads/2024/08/strip.png"
                    alt="Trusted brands strip"
                  />
                </div>
              </div>

              <div className="srf-popup-banner-col">
                <img
                  src="https://d2lewffsa8rdxy.cloudfront.net/wp-content/uploads/2024/08/panal-banner.png"
                  alt="Shiprocket Fulfillment Panel"
                  className="srf-popup-banner-img"
                />
                <h4 className="srf-popup-other-heading srf-fluid-sm-bold">
                  Not looking for warehousing solutions, there&apos;s more
                </h4>
                <ul className="srf-other-options">
                  <li>
                    <a
                      href="https://careers.shiprocket.in?rel=srfleadform"
                      className="srf-fluid-xs"
                    >
                      Jobs
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://www.shiprocket.in/partners?rel=srfleadform"
                      className="srf-fluid-xs"
                    >
                      Partnerships
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://app.shiprocket.in?rel=srfleadform"
                      className="srf-fluid-xs"
                    >
                      Shipping Solutions
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ShiprocketFulfillmentPage;
