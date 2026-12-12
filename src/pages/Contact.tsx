import React, { useState, useEffect } from 'react';
import CompactHeader from '../../src/components/Layout/CompactHeader';
import CompactFooter from '../components/Layout/CompactFooter';
import '../styles/contact.css';

interface CallCenterData {
  mobile_all?: string;
  mobile_primary?: string;
  start_time?: string;
  end_time?: string;
}

const DEFAULT_NUMBERS = ['9643887070', '9711451060', '8510042020'];
const DEFAULT_TIMING = '09:00 AM – 07:00 PM';

export default function ContactUsPage(): React.JSX.Element {
  const [phoneNumbers, setPhoneNumbers] = useState<string[]>(DEFAULT_NUMBERS);
  const [timingText, setTimingText] = useState<string>(DEFAULT_TIMING);

  useEffect(() => {
    let active = true;
    fetch('https://helpdesk-api.shiprocket.in/v1/call-center-details')
      .then((res) => res.json())
      .then((json: { code?: number; data?: CallCenterData }) => {
        if (!active || json.code !== 200 || !json.data) return;
        const raw = json.data.mobile_all || json.data.mobile_primary || '';
        const parsed = raw
          .split(/[,|]/)
          .map((n) => n.trim())
          .filter(Boolean);
        if (parsed.length > 0) {
          setPhoneNumbers(parsed);
        }
        if (json.data.start_time && json.data.end_time) {
          setTimingText(`${json.data.start_time} – ${json.data.end_time}`);
        }
      })
      .catch(() => {
        // Fallback defaults remain active
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="sr-contact-page">
      <CompactHeader sticky signupHref="/pages/login" />

      {/* Mobile Bottom Sticky Bar */}
      <div className="btnWrapperBottoms" role="contentinfo">
        <a
          href="https://www.shiprocket.in/shipment-tracking/"
          className="blueBtn lightPurpel"
        >
          Track Order
        </a>
        <a
          href="https://app.shiprocket.in/newlogin?rel=FooterStrip"
          className="blueBtn"
          target="_blank"
          rel="noopener noreferrer"
        >
          Sign Up for Free
        </a>
      </div>

      {/* Contact Hero Banner */}
      <section className="mainBannerContactUs">
        <div className="sr-contact-container">
          <div className="contentWrapperBanner">
            <h3>Contact us</h3>
            <h1>Have any queries? We’re all ears!</h1>
            <p>Our team is trained, equipped &amp; ready to guide you from scratch to success.</p>
          </div>

          <div className="floatImageLeft" aria-hidden="true">
            <span className="iconsContactUs" />
            <span className="iconsContactUs" />
            <span className="iconsContactUs" />
          </div>
          <div className="floatImageRight" aria-hidden="true">
            <span className="iconsContactUs" />
            <span className="iconsContactUs" />
            <span className="iconsContactUs" />
          </div>
        </div>
      </section>

      {/* Contact Details & Map Card */}
      <section className="contactBoxSection">
        <div className="sr-contact-container">
          <div className="contactBoxWrapper">
            <div className="iconWrappers">
              <ul>
                <li>
                  <div className="iconWrap">
                    <span className="iconsContactUs iconContactUS" />
                  </div>
                  <div className="contentWrapIcon">
                    <h3>Ring us up</h3>
                    <div id="call-center-numbers">
                      {phoneNumbers.map((num, idx) => (
                        <React.Fragment key={num}>
                          {idx > 0 && ' | '}
                          <a href={`tel:+91${num}`} className="call-link">
                            {num}
                          </a>
                        </React.Fragment>
                      ))}
                      <div className="call-timing">Available: {timingText}</div>
                    </div>
                  </div>
                </li>

                <li>
                  <div className="iconWrap">
                    <span className="iconsContactUs iconContactUS" />
                  </div>
                  <div className="contentWrapIcon">
                    <h3>Write to us</h3>
                    <p>
                      <a
                        href="mailto:support@shiprocket.in"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        support@shiprocket.in
                      </a>
                    </p>
                  </div>
                </li>

                <li>
                  <div className="iconWrap">
                    <span className="iconsContactUs iconContactUS" />
                  </div>
                  <div className="contentWrapIcon">
                    <h3>Visit us</h3>
                    <p>
                      <a
                        href="https://goo.gl/maps/PpDDeDeXf4jUk5aF9"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        416, Phase III, Udyog Vihar, Sector 20, Gurugram, Haryana – 122008
                      </a>
                    </p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="imageWrapperMap">
              <iframe
                title="Shiprocket Gurugram Office Map"
                src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d31028.78217232657!2d77.08514310327196!3d28.489972896891253!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d191434daa67b%3A0x945a7a490b698ea3!2sShiprocket!5e0!3m2!1sen!2sin!4v1680180907800!5m2!1sen!2sin"
                width={600}
                height={450}
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Customer Care Self-Help CTA */}
      <section className="contactUsCTASection">
        <div className="sr-contact-container">
          <div className="ctaWrapperContact">
            <div className="sr-cta-media">
              <img
                decoding="async"
                src="https://sr-website.shiprocket.in/wp-content/uploads/2023/07/c1.webp"
                className="ctaBoyImage"
                alt="Shiprocket Customer Care"
              />
            </div>

            <div className="sr-cta-copy">
              <h2>Shiprocket customer care is always here</h2>
              <p>
                Go to the Shiprocket customer care self-help page for instant answers to
                frequently asked questions.
              </p>
              <a href="/faq/" className="whiteBtn">
                Ask Now
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Grievance Policy Levels 1 - 3 */}
      <section className="contatUsLeftAndRightContact pb0">
        <div className="sr-contact-container">
          <div className="upperHeaderContentWrapper">
            <h2>How does our customer grievance policy work?</h2>
            <p>
              While we believe in providing you with the best experience, you can always tell us how
              we <br /> can improve our services. We’ll be more than happy to assist you.
            </p>
          </div>

          <div className="contentWrapperLeftRight">
            <div className="contentWrapper">
              <h4>LEVEL 1</h4>
              <h3>Customer support</h3>
              <p>
                Contact the Shiprocket customer care team &amp; get an online resolution to your
                queries/complaints across channels, including chat. Our team will address your
                concern within 5 business days from receipt.
              </p>
              <a href="#call-center-numbers" className="linkBtn">
                Contact customer support
              </a>
            </div>
            <div className="imageWrapper greenAfterBg">
              <img
                decoding="async"
                src="https://sr-website.shiprocket.in/wp-content/uploads/2023/07/c2.webp"
                alt="Level 1 Customer support"
              />
            </div>
          </div>

          <div className="contentWrapperLeftRight">
            <div className="imageWrapper blueAfterBg">
              <img
                decoding="async"
                src="https://sr-website.shiprocket.in/wp-content/uploads/2023/07/c1.webp"
                alt="Level 2 Customer service escalation"
              />
            </div>
            <div className="contentWrapper">
              <h4>LEVEL 2</h4>
              <h3>Customer service escalation</h3>
              <p>
                If you feel like your concern is not addressed within the promised timeline, or you
                are dissatisfied with the response from Level 1, you can reach out to our escalation
                team. We will respond to you within 3 business days of receipt of your email.
              </p>
              <p className="name">
                Our Escalation Manager <br /> <span>Abhinav Barthwal</span>
              </p>
              <p className="emailId">
                Email ID: <a href="mailto:escalation@shiprocket.com">escalation@shiprocket.com</a>
              </p>
            </div>
          </div>

          <div className="contentWrapperLeftRight">
            <div className="contentWrapper">
              <h4>LEVEL 3</h4>
              <h3>Grievance Officer/ Nodal Officer</h3>
              <p>
                If your query remains unresolved, you can further escalate the matter to our
                grievance officer/ nodal officer with the details of your interaction with the
                escalation manager. We will respond within 3 business days of receipt of your email.
              </p>
              <p className="name">
                Nodal Officer <br /> <span>Ashish Sabharwal</span>
              </p>
              <p className="emailId">
                Email ID: <a href="mailto:grievance@shiprocket.com">grievance@shiprocket.com</a>
              </p>
            </div>
            <div className="imageWrapper yellowAfterBg" aria-hidden="true" />
          </div>
        </div>
      </section>

      {/* Bottom Growth CTA Banner */}
      <section className="Section footerCtaSection">
        <div className="sr-contact-container">
          <div className="footerCtaBgWrapper">
            <div className="contentWrapper">
              <h2 className="headingText">Ready to begin your growth journey?</h2>
              <p className="content">Start without a platform fee. No hidden charges.</p>
              <a
                href="https://app.shiprocket.in/newlogin"
                target="_blank"
                className="whiteBtn"
                rel="noopener noreferrer"
              >
                Sign up for free
              </a>
            </div>
          </div>
        </div>
      </section>

      <CompactFooter />
    </div>
  );
}