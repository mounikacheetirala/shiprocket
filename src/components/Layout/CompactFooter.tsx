import "./CompactFooter.css";

interface FooterLinkItem {
  name: string;
  href: string;
  external?: boolean;
}

const FOOTER_PRODUCTS: FooterLinkItem[] = [
  { name: 'Shiprocket Shipping', href: '/' },
  { name: 'ShiprocketX', href: '/products/shiprocketx' },
  { name: 'Shiprocket Cargo', href: '/products/cargo' },
  { name: 'fastrr By Shiprocket', href: '/products/fastrr' },
  { name: 'Shiprocket Quick', href: '/products/quick' },
  { name: 'Shiprocket Fulfillment', href: '/products/fulfillment' },
  { name: 'Shiprocket Capital', href: '/products/capital' },
  { name: 'Shiprocket Packaging', href: '/products/packaging' },
  { name: 'Shiprocket Omuni', href: '/products/omuni' },
  { name: 'Shiprocket Promise', href: '/products/promise' },
  { name: 'Shiprocket Amplify', href: '/products/ondc' },
  { name: 'Delivery Boost', href: '/products/delivery-boost' },
  { name: 'Shiprocket Sense', href: '/products/sense' },
  { name: 'Shiprocket Trends', href: '/products/trends' },
];

const FOOTER_FEATURES: FooterLinkItem[] = [
  { name: 'Cash on Delivery', href: '/platform/cash-on-delivery' },
  { name: 'Serviceable Pin Codes', href: '/platform/serviceable-pincodes' },
  { name: 'API Integration', href: '/platform/api-integration' },
  { name: 'Multiple Pickup Locations', href: '/platform/multiple-pickup' },
  { name: 'Print Shipping Labels', href: '/platform/print-shipping-labels' },
  { name: 'Email & SMS Notifications', href: '/platform/email-sms-notification' },
  { name: 'Amazon Self-Ship', href: '/platform/amazon-self-ship' },
  { name: 'All Features', href: '/platform/all-features' },
];

const FOOTER_PARTNERS: FooterLinkItem[] = [
  { name: 'Carrier', href: '/partners/carrier-integrations' },
  { name: 'Technology', href: '/partners/channel-integrations' },
  { name: 'Become a Partner', href: '/partners/become-a-partner' },
];

const FOOTER_RESOURCES: FooterLinkItem[] = [
  { name: 'Shipping Rate Calculator', href: '/resources/shipping-rate-calculator' },
  { name: 'Volumetric Weight Calculator', href: '/resources/volumetric-weight-calculator' },
  { name: 'Free eCommerce Tools', href: '/resources/free-ecommerce-tools' },
  { name: 'Knowledge Base', href: '/resources/knowledge-base' },
  { name: 'Coupons', href: '/pricing' },
  { name: "FAQ's", href: '/resources/faq' },
  { name: 'Developers', href: '/resources/developers' },
  { name: 'Blog', href: '/resources/blog' },
  { name: 'Web Stories', href: '/quick-blog' },
  { name: 'Ebook', href: '/resources/ebooks' },
  { name: 'Encyclopedia', href: '/resources/encyclopedia' },
  { name: 'Videos and Podcast', href: '/resources/videos-and-podcasts' },
  { name: 'Showcase Your Brand', href: '/pages/careers' },
  { name: 'Tech Sphere', href: '/shiprocketx/blog' },
  { name: 'Data Lens', href: '/products/trends' },
];

const FOOTER_COMPANY: FooterLinkItem[] = [
  { name: 'About Us', href: '/pages/aboutus' },
  { name: 'Contact Us', href: '/pages/contactus' },
  { name: 'Customers', href: '/pages/careers' },
  { name: 'Careers', href: '/pages/careers' },
  { name: 'Investor Relations', href: '/investors' },
];

export default function CompactFooter() {
  return (
    <footer className="compact-footer" role="contentinfo">
      <div className="compact-container">
        <div className="compact-footer-grid">
          <div className="compact-footer-brand">
            <img
              src="https://sr-website.shiprocket.in/wp-content/uploads/2024/11/Shiprocket-Logo-White.svg"
              alt="Shiprocket"
              className="compact-footer-logo"
            />

            <ul className="compact-social-list">
              <li>
                <a href="https://www.facebook.com/shiprocket" target="_blank" rel="noreferrer">
                  <img
                    src="https://sr-website.shiprocket.in/wp-content/uploads/2023/07/icon1.svg"
                    alt="Facebook"
                  />
                </a>
              </li>
              <li>
                <a href="https://twitter.com/shiprocketindia" target="_blank" rel="noreferrer">
                  <img
                    src="https://sr-website.shiprocket.in/wp-content/uploads/2023/09/twitter-x-logo-black-round-20851.svg"
                    alt="X"
                  />
                </a>
              </li>
              <li>
                <a href="https://www.instagram.com/shiprocket.in" target="_blank" rel="noreferrer">
                  <img
                    src="https://sr-website.shiprocket.in/wp-content/uploads/2023/07/icon3.svg"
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
                    src="https://sr-website.shiprocket.in/wp-content/uploads/2023/07/icon4.svg"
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
                    src="https://sr-website.shiprocket.in/wp-content/uploads/2023/07/icon5.svg"
                    alt="LinkedIn"
                  />
                </a>
              </li>
            </ul>

            <div className="compact-contact-block">
              <h3 className="compact-footer-heading compact-fluid-footer-head">reach us at</h3>
              <p className="compact-contact-row compact-fluid-footer-link">
                <a href="mailto:support@shiprocket.com">support@shiprocket.com</a>
              </p>
              <p className="compact-contact-row compact-fluid-footer-link">
                <a href="mailto:sales@shiprocket.com">sales@shiprocket.com</a>
              </p>
              <p className="compact-contact-row compact-fluid-footer-link">
                <strong>Registered Office Address:</strong> Plot No. B, Khasra No. 360, M.G. Road,
                Sultanpur, Gadaipur, Mehrauli, South Delhi 110030
              </p>
              <p className="compact-contact-row compact-fluid-footer-link">
                <strong>Corporate Office Address:</strong> Shiprocket 416, Udyog Vihar III, Sector
                20, Gurugram, Haryana 122008
              </p>
            </div>

            <div className="compact-app-badges">
              <h3 className="compact-footer-heading compact-fluid-footer-head">Download App</h3>
              <div className="compact-badge-row">
                <a
                  href="https://play.google.com/store/apps/details?id=com.shiprocket.shiprocket"
                  target="_blank"
                  rel="noreferrer"
                >
                  <img
                    src="https://shiprocket.in/wp-content/uploads/2024/11/android.png"
                    alt="Google Play"
                  />
                </a>
                <a
                  href="https://apps.apple.com/in/app/shiprocket/id1444055257?ls=1&mt=8"
                  target="_blank"
                  rel="noreferrer"
                >
                  <img
                    src="https://shiprocket.in/wp-content/uploads/2024/11/IOS.png"
                    alt="App Store"
                  />
                </a>
              </div>
            </div>
          </div>

          <div>
            <h3 className="compact-footer-heading compact-fluid-footer-head">Products</h3>
            <ul className="compact-footer-links">
              {FOOTER_PRODUCTS.map((p) => (
                <li key={p.name}>
                  <a
                    href={p.href}
                    target={p.external ? '_blank' : undefined}
                    rel={p.external ? 'noreferrer' : undefined}
                    className="compact-fluid-footer-link"
                  >
                    {p.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="compact-footer-heading compact-fluid-footer-head">Features</h3>
            <ul className="compact-footer-links compact-mb-24">
              {FOOTER_FEATURES.map((f) => (
                <li key={f.name}>
                  <a href={f.href} className="compact-fluid-footer-link">
                    {f.name}
                  </a>
                </li>
              ))}
            </ul>

            <h3 className="compact-footer-heading compact-fluid-footer-head">Partner</h3>
            <ul className="compact-footer-links">
              {FOOTER_PARTNERS.map((pt) => (
                <li key={pt.name}>
                  <a href={pt.href} className="compact-fluid-footer-link">
                    {pt.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="compact-footer-heading compact-fluid-footer-head">Resources</h3>
            <ul className="compact-footer-links">
              {FOOTER_RESOURCES.map((r) => (
                <li key={r.name}>
                  <a
                    href={r.href}
                    target={r.external ? '_blank' : undefined}
                    rel={r.external ? 'noreferrer' : undefined}
                    className="compact-fluid-footer-link"
                  >
                    {r.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="compact-footer-heading compact-fluid-footer-head">Company</h3>
            <ul className="compact-footer-links compact-mb-24">
              {FOOTER_COMPANY.map((c) => (
                <li key={c.name}>
                  <a href={c.href} className="compact-fluid-footer-link">
                    {c.name}
                  </a>
                </li>
              ))}
            </ul>

            <h3 className="compact-footer-heading compact-fluid-footer-head">Support</h3>
            <ul className="compact-footer-links">
              <li>
                <a
                  href="/resources/faq"
                  className="compact-fluid-footer-link"
                >
                  Help Center
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="compact-copyright-row">
          <p className="compact-fluid-xs">© 2026 Shiprocket. All rights reserved.</p>
          <div className="compact-legal-links">
            <a
              href="/shiprocketx/terms"
              className="compact-fluid-xs"
            >
              Terms &amp; Conditions
            </a>
            <a
              href="/shiprocketx/terms"
              className="compact-fluid-xs"
            >
              Privacy Policy
            </a>
            <a
              href="/shiprocketx/prohibited-items"
              className="compact-fluid-xs"
            >
              Compliance
            </a>
            <a
              href="/products/returns"
              className="compact-fluid-xs"
            >
              Refund &amp; Cancellation Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}