import "./homeSections.css";

function HeroSection() {
  return (
    <section className="sr-hero">
      <div className="sr-container sr-hero-grid">
        <div className="sr-hero-content">
          <h1>The simplest way to ship online orders</h1>

          <p>
            Our easy-to-use eCommerce shipping platform automates your
            workflows across sales channels, saving you time as well as money.
          </p>

          <div className="sr-signup-box">
            <h3>Sign Up for Exclusive Discounts</h3>

            <div className="sr-phone-field">
              <span>+91</span>
              <input
                type="tel"
                placeholder="Enter Your Phone Number"
                maxLength={10}
              />
            </div>

            <button type="button">Get Started</button>

            <small>
              By signing up, you agree to our{" "}
              <a href="https://www.shiprocket.in/privacy-policy/" target="_blank">
                Privacy Policy
              </a>{" "}
              and{" "}
              <a href="https://www.shiprocket.in/terms-conditions/" target="_blank">
                Terms & Conditions
              </a>.
            </small>
          </div>

          <p className="sr-track-text">
            Want to track your order?{" "}
            <a href="/track-order">
              Track here
            </a>
          </p>
        </div>

        <div className="sr-hero-image">
          <img
            src="https://sr-website.shiprocket.in/wp-content/uploads/2023/07/mask-group-221825-64af97ccc8bee.webp"
            alt="Shiprocket shipping platform"
          />
        </div>
      </div>
    </section>
  );
}

export default HeroSection;