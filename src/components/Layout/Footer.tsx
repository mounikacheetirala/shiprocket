
import "../../styles/footer.css";

const socialLinks = [
  {
    name: "Facebook",
    url: "https://www.facebook.com/shiprocket",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/icon1.svg",
  },
  {
    name: "X",
    url: "https://twitter.com/shiprocketindia",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2023/09/twitter-x-logo-black-round-20851.svg",
  },
  {
    name: "Instagram",
    url: "https://www.instagram.com/shiprocket.in",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/icon3.svg",
  },
  {
    name: "YouTube",
    url: "https://www.youtube.com/c/Shiprocketdotin",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/icon4.svg",
  },
  {
    name: "LinkedIn",
    url: "https://in.linkedin.com/company/shiprocket",
    icon: "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/icon5.svg",
  },
];

const footerColumns = [
  {
    title: "Products",
    links: [
      ["Shiprocket Shipping", "/shipping/"],
      ["ShiprocketX", "/x/"],
      ["Shiprocket Cargo", "https://cargo.shiprocket.in/"],
      ["fastrr By Shiprocket", "/fastrr/"],
      ["Shiprocket Quick", "/quick/"],
      ["Shiprocket Fulfillment", "https://fulfillment.shiprocket.in/"],
      ["Shiprocket Capital", "/capital/"],
      ["Shiprocket Packaging", "https://packaging.shiprocket.in/"],
      ["Shiprocket Omuni", "https://omuni.com/"],
      ["Shiprocket Promise", "/promise/"],
      ["Shiprocket Amplify", "/amplify/"],
      ["Delivery Boost", "/delivery-boost/"],
      ["Shiprocket Sense", "/sense/"],
      ["Shiprocket Trends", "https://trends.shiprocket.in/"],
    ],
  },
  {
    title: "Features",
    links: [
      ["Cash on Delivery", "/features/cod-cash-on-delivery-courier-services/"],
      ["Serviceable Pin Codes", "/features/serviceable-pin-codes/"],
      ["API Integration", "/features/api-integeration/"],
      ["Multiple Pickup Locations", "/features/multiple-pick-up-locations/"],
      ["Print Shipping Labels", "/features/print-courier-labels/"],
      ["Email & SMS Notifications", "/features/email-sms-notification/"],
      ["Amazon Self-Ship", "/amazon-self-ship/"],
      ["All Features", "/features/"],
    ],
  },
  {
    title: "Partner",
    links: [
      ["Carrier", "/carrier-integrations/"],
      ["Technology", "/channel-integrations/"],
      ["Become a Partner", "/partners/"],
    ],
  },
  {
    title: "Resources",
    links: [
      ["Shipping Rate Calculator", "/shipping-rate-calculator/"],
      ["Volumetric Weight Calculator", "/volumetric-weight-calculator/"],
      ["Free eCommerce Tools", "/tools/"],
      ["Knowledge Base", "https://support.shiprocket.in/support/home"],
      ["Coupons", "/coupons/"],
      ["FAQ's", "/faq/"],
      ["Developers", "/developers/"],
      ["Blog", "/blog/"],
      ["Web Stories", "/web-stories/"],
      ["Ebook", "/ebooks/"],
      ["Encyclopedia", "/encyclopedia/"],
      ["Videos and Podcast", "/podcasts/"],
      ["Showcase Your Brand", "/showcase-your-brand/"],
      ["Tech Sphere", "/techsphere/"],
      ["Data Lens", "https://datalens.shiprocket.in"],
    ],
  },
  {
    title: "Company",
    links: [
      ["About Us", "/about-us/"],
      ["Contact Us", "/contact/"],
      ["Customers", "/customers/"],
      ["Careers", "https://careers.shiprocket.in/"],
      ["Investor Relations", "/investor-relations/"],
    ],
    extraTitle: "Support",
    extraLinks: [
      ["Help Center", "https://support.shiprocket.in/support/home"],
    ],
  },
];

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-container">

        <div className="footer-main">

          {/* Contact and social section */}
          <div className="footer-contact">

            <a href="/" className="footer-logo">
              <img
                src="https://sr-website.shiprocket.in/wp-content/uploads/2024/11/Shiprocket-Logo-White.svg"
                alt="Shiprocket"
              />
            </a>

            <div className="footer-social">
              {socialLinks.map((social) => (
                <a
                  href={social.url}
                  key={social.name}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                >
                  <img src={social.icon} alt={social.name} />
                </a>
              ))}
            </div>

            <div className="footer-address-box">
              <h3 className="footer-heading">Reach Us At</h3>

              <div className="footer-contact-item">
                <img
                  src="https://sr-website.shiprocket.in/wp-content/uploads/2022/09/email.png"
                  alt=""
                />
                <a href="mailto:support@shiprocket.com">
                  support@shiprocket.com
                </a>
              </div>

              <div className="footer-contact-item">
                <img
                  src="https://sr-website.shiprocket.in/wp-content/uploads/2022/09/email2.png"
                  alt=""
                />
                <a href="mailto:sales@shiprocket.com">
                  sales@shiprocket.com
                </a>
              </div>

              <div className="footer-contact-item footer-address">
                <img
                  src="https://sr-website.shiprocket.in/wp-content/uploads/2022/09/location.png"
                  alt=""
                />
                <p>
                  <strong>Registered Office Address:</strong>
                  <br />
                  Plot No. B, Khasra No. 360, M.G. Road, Sultanpur,
                  Gadaipur, Mehrauli, South Delhi 110030
                </p>
              </div>

              <div className="footer-contact-item footer-address">
                <img
                  src="https://sr-website.shiprocket.in/wp-content/uploads/2022/09/location.png"
                  alt=""
                />
                <p>
                  <strong>Corporate Office Address:</strong>
                  <br />
                  Shiprocket 416, Udyog Vihar III, Sector 20,
                  Gurugram, Haryana 122008
                </p>
              </div>
            </div>

            <div className="footer-downloads">
              <h3 className="footer-heading">Download App</h3>

              <div className="footer-app-links">
                <a
                  href="https://play.google.com/store/apps/details?id=com.shiprocket.shiprocket"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <img
                    src="https://shiprocket.in/wp-content/uploads/2024/11/android.png"
                    alt="Download on Google Play"
                  />
                </a>

                <a
                  href="https://apps.apple.com/in/app/shiprocket/id1444055257?ls=1&mt=8"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <img
                    src="https://shiprocket.in/wp-content/uploads/2024/11/IOS.png"
                    alt="Download on App Store"
                  />
                </a>
              </div>
            </div>
          </div>

          {/* Footer navigation columns */}
          {footerColumns.map((column) => (
            <div className="footer-column" key={column.title}>
              <h3 className="footer-heading">{column.title}</h3>

              <ul>
                {column.links.map(([label, url]) => (
                  <li key={label}>
                    <a href={url}>{label}</a>
                  </li>
                ))}
              </ul>

              {column.extraTitle && (
                <div className="footer-extra-section">
                  <h3 className="footer-heading">
                    {column.extraTitle}
                  </h3>

                  <ul>
                    {column.extraLinks?.map(([label, url]) => (
                      <li key={label}>
                        <a href={url}>{label}</a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Copyright section */}
        <div className="footer-bottom">
          <p>© 2026 Shiprocket. All rights reserved.</p>

          <div className="footer-bottom-links">
            <a href="/terms-conditions/">Terms & Conditions</a>
            <a href="/privacy-policy/">Privacy Policy</a>
            <a href="/policy-compliance/">Compliance</a>
            <a href="/refund-cancellation-policy/">
              Refund & Cancellation Policy
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}

export default Footer;
