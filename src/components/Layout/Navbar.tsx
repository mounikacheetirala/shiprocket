import { useEffect, useState } from "react";
import "../../styles/navbar.css";
import PrimaryHeader from "./PrimaryHeader";

const shippingServicesLinks: [string, string][] = [
  ["Doorstep Delivery", "/services/doorstep-delivery"],
  ["Same Day Delivery", "/services/same-day-delivery"],
  ["Next Day Delivery", "/services/next-day-delivery"],
  ["B2B & Cargo Shipping", "/cargo/"],
  ["Cross-Border Shipping", "/x/"],
];

const topLocationsLinks: [string, string][] = [
  ["Courier Services in Delhi", "/top-locations/delhi"],
  ["Courier Services in Gurgaon", "/top-locations/gurgaon"],
  ["Courier Services in Bangalore", "/top-locations/bangalore"],
  ["Courier Services in Mumbai", "/top-locations/mumbai"],
  ["Courier Services in Hyderabad", "/top-locations/ahmedabad"],
  ["Courier Services in Chennai", "/shipping/"],
];

export default function Navbar() {
  const [subMobileOpen, setSubMobileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 8);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* PRIMARY NAVBAR (shared with every other page) */}
      <PrimaryHeader />

      {/* SECONDARY STICKY SUB-NAVBAR (SHIPROCKET SHIPPING) */}
      <div className={`sub-navbar ${isScrolled ? "is-sticky-active" : ""}`}>
        <div className="sub-navbar-container">
          <a href="/shipping/" className="sub-navbar-brand" aria-label="Shiprocket Shipping">
            <span className="sub-navbar-diamond" aria-hidden="true">
              <i className="diamond-mint" />
              <i className="diamond-indigo" />
            </span>
            <span className="sub-navbar-wordmark">
              <small>Shiprocket</small>
              <strong>Shipping</strong>
            </span>
          </a>

          <button
            type="button"
            className="sub-mobile-toggle"
            onClick={() => setSubMobileOpen(!subMobileOpen)}
            aria-label="Toggle shipping sub-navigation"
            aria-expanded={subMobileOpen}
          >
            <span></span>
            <span></span>
          </button>

          <nav
            className={`sub-navigation ${subMobileOpen ? "is-open" : ""}`}
            aria-label="Shipping Navigation"
          >
            <ul className="sub-nav-menu">
              <li className="sub-nav-item has-sub-dropdown">
                <a href="#">Services</a>
                <div className="sub-dropdown-panel">
                  {shippingServicesLinks.map(([label, href]) => (
                    <a href={href} key={label}>
                      {label}
                    </a>
                  ))}
                </div>
              </li>

              <li className="sub-nav-item">
                <a href="/resources/shipping-rate-calculator">Shipping Rate Calculator</a>
              </li>

              <li className="sub-nav-item">
                <a href="/resources/blog">Blog</a>
              </li>

              <li className="sub-nav-item has-sub-dropdown">
                <a href="#">Top Locations</a>
                <div className="sub-dropdown-panel">
                  {topLocationsLinks.map(([label, href]) => (
                    <a href={href} key={label}>
                      {label}
                    </a>
                  ))}
                </div>
              </li>

              <li className="sub-nav-item">
                <a
                  href="/pages/login"
                  target="_blank"
                  rel="noreferrer"
                  className="sub-cta-button"
                >
                  Start Shipping Now
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </>
  );
}
