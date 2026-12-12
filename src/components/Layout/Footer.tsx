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
      ["Shiprocket Shipping", "/"],
      ["ShiprocketX", "/products/shiprocketx"],
      ["Shiprocket Cargo", "/products/cargo"],
      ["fastrr By Shiprocket", "/products/fastrr"],
      ["Shiprocket Quick", "/products/quick"],
      ["Shiprocket Fulfillment", "/products/fulfillment"],
      ["Shiprocket Capital", "/products/capital"],
      ["Shiprocket Packaging", "/products/packaging"],
      ["Shiprocket Omuni", "/products/omuni"],
      ["Shiprocket Promise", "/products/promise"],
      ["Shiprocket Amplify", "/products/ondc"],
      ["Delivery Boost", "/products/delivery-boost"],
      ["Shiprocket Sense", "/products/sense"],
      ["Shiprocket Trends", "/products/trends"],
    ],
  },
  {
    title: "Features",
    links: [
      ["Cash on Delivery", "/platform/cash-on-delivery"],
      ["Serviceable Pin Codes", "/platform/serviceable-pincodes"],
      ["API Integration", "/platform/api-integration"],
      ["Multiple Pickup Locations", "/platform/multiple-pickup"],
      ["Print Shipping Labels", "/platform/print-shipping-labels"],
      ["Email & SMS Notifications", "/platform/email-sms-notification"],
      ["Amazon Self-Ship", "/platform/amazon-self-ship"],
      ["All Features", "/platform/all-features"],
    ],
  },
  {
    title: "Partner",
    links: [
      ["Carrier", "/partners/carrier-integrations"],
      ["Technology", "/partners/channel-integrations"],
      ["Become a Partner", "/partners/become-a-partner"],
    ],
  },
  {
    title: "Resources",
    links: [
      ["Shipping Rate Calculator", "/resources/shipping-rate-calculator"],
      ["Volumetric Weight Calculator", "/resources/volumetric-weight-calculator"],
      ["Free eCommerce Tools", "/resources/free-ecommerce-tools"],
      ["Knowledge Base", "/resources/knowledge-base"],
      ["Coupons", "/pricing"],
      ["FAQ's", "/resources/faq"],
      ["Developers", "/resources/developers"],
      ["Blog", "/resources/blog"],
      ["Web Stories", "/quick-blog"],
      ["Ebook", "/resources/ebooks"],
      ["Encyclopedia", "/resources/encyclopedia"],
      ["Videos and Podcast", "/resources/videos-and-podcasts"],
      ["Showcase Your Brand", "/pages/careers"],
      ["Tech Sphere", "/shiprocketx/blog"],
      ["Data Lens", "/products/trends"],
    ],
  },
  {
    title: "Company",
    links: [
      ["About Us", "/pages/aboutus"],
      ["Contact Us", "/pages/contactus"],
      ["Customers", "/pages/careers"],
      ["Careers", "/pages/careers"],
      ["Investor Relations", "/investors"],
    ],
    extraTitle: "Support",
    extraLinks: [
      ["Help Center", "/resources/faq"],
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
                  rel="noreferrer"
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
            <a href="/shiprocketx/terms">Terms &amp; Conditions</a>
            <a href="/shiprocketx/terms">Privacy Policy</a>
            <a href="/shiprocketx/prohibited-items">Compliance</a>
            <a href="/products/returns">
              Refund &amp; Cancellation Policy
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}

export default Footer;