import "./SiteFooter.css";

export default function SiteFooter() {
  return (
    <footer className="site-footer-footer site-footer" role="contentinfo">
        <div className="site-footer-inner">
          <div className="site-footer-footer__top">
            <div className="site-footer-footer__brand">
              <img
                src="https://sr-website.shiprocket.in/wp-content/uploads/2024/11/Shiprocket-Logo-White.svg"
                alt=""
                width={141}
                height={32}
                className="site-footer-footer__logo"
              />

              <ul className="site-footer-socials">
                <li>
                  <a
                    href="https://www.facebook.com/shiprocket"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <img
                      src="https://sr-website.shiprocket.in/wp-content/uploads/2023/07/icon1.svg"
                      alt="icon"
                    />
                  </a>
                </li>
                <li>
                  <a
                    href="https://twitter.com/shiprocketindia"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <img
                      src="https://sr-website.shiprocket.in/wp-content/uploads/2023/09/twitter-x-logo-black-round-20851.svg"
                      alt="icon"
                    />
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.instagram.com/shiprocket.in"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <img
                      src="https://sr-website.shiprocket.in/wp-content/uploads/2023/07/icon3.svg"
                      alt="icon"
                    />
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.youtube.com/c/Shiprocketdotin"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <img
                      src="https://sr-website.shiprocket.in/wp-content/uploads/2023/07/icon4.svg"
                      alt="icon"
                    />
                  </a>
                </li>
                <li>
                  <a
                    href="https://in.linkedin.com/company/shiprocket"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <img
                      src="https://sr-website.shiprocket.in/wp-content/uploads/2023/07/icon5.svg"
                      alt="icon"
                    />
                  </a>
                </li>
              </ul>

              <div className="site-footer-address">
                <h4>reach us at</h4>
                <p>
                  <a
                    href="mailto:support@shiprocket.com"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    support@shiprocket.com
                  </a>
                </p>
                <p>
                  <a
                    href="mailto:sales@shiprocket.com"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    sales@shiprocket.com
                  </a>
                </p>
                <p>
                  <span>Registered Office Address:</span> Plot No. B, Khasra No.
                  360, M.G. Road, Sultanpur, Gadaipur, Mehrauli, South Delhi
                  110030
                </p>
                <p>
                  <span>Corporate Office Address:</span> Shiprocket 416, Udyog
                  Vihar III, Sector 20, Gurugram, Haryana 122008
                </p>
              </div>

              <div className="site-footer-downloads">
                <h4>Download App</h4>
                <div className="site-footer-store-row">
                  <a
                    href="https://play.google.com/store/apps/details?id=com.shiprocket.shiprocket"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <img
                      src="https://shiprocket.in/wp-content/uploads/2024/11/android.png"
                      alt="img"
                    />
                  </a>
                  <a
                    href="https://apps.apple.com/in/app/shiprocket/id1444055257?ls=1&mt=8"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <img
                      src="https://shiprocket.in/wp-content/uploads/2024/11/IOS.png"
                      alt="img"
                    />
                  </a>
                </div>
              </div>
            </div>

            <div className="site-footer-footer__col">
              <h4>Products</h4>
              <ul>
                <li>
                  <a href="/shipping/">Shiprocket Shipping</a>
                </li>
                <li>
                  <a href="/products/shiprocketx">ShiprocketX</a>
                </li>
                <li>
                  <a href="/products/cargo">Shiprocket Cargo</a>
                </li>
                <li>
                  <a href="https://www.fastrr.ai/">fastrr By Shiprocket</a>
                </li>
                <li>
                  <a href="/products/quick">Shiprocket Quick</a>
                </li>
                <li>
                  <a href="/products/fulfillment">
                    Shiprocket Fulfillment
                  </a>
                </li>
                <li>
                  <a href="/products/capital">Shiprocket Capital</a>
                </li>
                <li>
                  <a href="/products/packaging">
                    Shiprocket Packaging
                  </a>
                </li>
                <li>
                  <a href="https://omuni.com/">Shiprocket Omuni</a>
                </li>
                <li>
                  <a href="/products/promise">
                    Shiprocket Promise
                  </a>
                </li>
                <li>
                  <a href="https://www.shiprocket.in/amplify/">
                    Shiprocket Amplify
                  </a>
                </li>
                <li>
                  <a href="/products/delivery-boost">
                    Delivery Boost
                  </a>
                </li>
                <li>
                  <a href="/products/sense">
                    Shiprocket Sense
                  </a>
                </li>
                <li>
                  <a
                    href="/products/trends"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Shiprocket Trends
                  </a>
                </li>
              </ul>
            </div>

            <div className="site-footer-footer__col">
              <h4>Features</h4>
              <ul>
                <li>
                  <a href="/platform/cash-on-delivery">
                    Cash on Delivery
                  </a>
                </li>
                <li>
                  <a href="/platform/serviceable-pincodes">
                    Serviceable Pin Codes
                  </a>
                </li>
                <li>
                  <a href="/platform/api-integration">API Integration</a>
                </li>
                <li>
                  <a href="/platform/multiple-pickup">
                    Multiple Pickup Locations
                  </a>
                </li>
                <li>
                  <a href="/platform/print-shipping-labels">
                    Print Shipping Labels
                  </a>
                </li>
                <li>
                  <a href="/platform/email-sms-notification">
                    Email &amp; SMS Notifications
                  </a>
                </li>
                <li>
                  <a href="/platform/amazon-self-ship">Amazon Self-Ship</a>
                </li>
                <li>
                  <a href="/platform/all-features">All Features</a>
                </li>
              </ul>
              <h4 className="site-footer-mt-sub">Partner</h4>
              <ul>
                <li>
                  <a href="/partners/carrier-integrations">Carrier</a>
                </li>
                <li>
                  <a href="/partners/channel-integrations">Technology</a>
                </li>
                <li>
                  <a href="/partners/become-a-partner">Become a Partner</a>
                </li>
              </ul>
            </div>

            <div className="site-footer-footer__col">
              <h4>Resources</h4>
              <ul>
                <li>
                  <a href="/resources/shipping-rate-calculator">
                    Shipping Rate Calculator
                  </a>
                </li>
                <li>
                  <a href="/resources/volumetric-weight-calculator">
                    Volumetric Weight Calculator
                  </a>
                </li>
                <li>
                  <a href="/resources/free-ecommerce-tools">Free eCommerce Tools</a>
                </li>
                <li>
                  <a
                    href="https://support.shiprocket.in/support/home"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Knowledge Base
                  </a>
                </li>
                <li>
                  <a href="/coupons/">Coupons</a>
                </li>
                <li>
                  <a href="/resources/faq">FAQ’s</a>
                </li>
                <li>
                  <a href="/resources/developers">Developers</a>
                </li>
                <li>
                  <a href="/resources/blog">Blog</a>
                </li>
                <li>
                  <a
                    href="https://www.shiprocket.in/web-stories/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Web Stories
                  </a>
                </li>
                <li>
                  <a href="/resources/ebooks">Ebook</a>
                </li>
                <li>
                  <a href="/resources/encyclopedia">Encyclopedia</a>
                </li>
                <li>
                  <a href="/resources/videos-and-podcasts">Videos and Podcast</a>
                </li>
                <li>
                  <a href="/showcase-your-brand/">Showcase Your Brand</a>
                </li>
                <li>
                  <a
                    href="https://www.shiprocket.in/techsphere/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Tech Sphere
                  </a>
                </li>
                <li>
                  <a
                    href="https://datalens.shiprocket.in"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Data Lens
                  </a>
                </li>
              </ul>
            </div>

            <div className="site-footer-footer__col">
              <h4>Company</h4>
              <ul>
                <li>
                  <a href="/about-us/">About Us</a>
                </li>
                <li>
                  <a href="/contact/">Contact Us</a>
                </li>
                <li>
                  <a href="https://www.shiprocket.in/customers/">Customers</a>
                </li>
                <li>
                  <a href="https://careers.shiprocket.in/">Careers</a>
                </li>
                <li>
                  <a href="/investors">
                    Investor Relations
                  </a>
                </li>
              </ul>
              <h4 className="site-footer-mt-sub">Support</h4>
              <ul>
                <li>
                  <a href="https://support.shiprocket.in/support/home">
                    Help Center
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="site-footer-footer__bottom">
            <p>© 2026 Shiprocket. All rights reserved.</p>
            <div className="site-footer-legal-links">
              <a href="https://www.shiprocket.in/terms-conditions/">
                Terms &amp; Conditions
              </a>
              <a href="https://www.shiprocket.in/privacy-policy/">
                Privacy Policy
              </a>
              <a href="https://www.shiprocket.in/policy-compliance/">
                Compliance
              </a>
              <a href="https://www.shiprocket.in/refund-cancellation-policy/">
                Refund &amp; Cancellation Policy
              </a>
            </div>
          </div>
        </div>
      </footer>
  );
}
