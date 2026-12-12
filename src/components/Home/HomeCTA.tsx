import "./homeSections.css";

function HomeCTA() {
  return (
    <section className="sr-home-cta">
      <div className="sr-container">
        <div className="sr-cta-content">
          <div>
            <h2>Ready to grow your business?</h2>
            <p>
              Start shipping with Shiprocket and simplify your eCommerce
              operations.
            </p>
          </div>

          <a
            href="/pages/login"
            target="_blank"
            rel="noreferrer"
          >
            Start Shipping Now ↗
          </a>
        </div>
      </div>
    </section>
  );
}

export default HomeCTA;