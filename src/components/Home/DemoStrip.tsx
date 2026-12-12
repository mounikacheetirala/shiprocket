import "./homeSections.css";

function DemoStrip() {
  return (
    <section className="sr-demo-section">
      <div className="sr-container">
        <div className="sr-demo-strip">
          <img
            src="https://sr-website.shiprocket.in/wp-content/uploads/2024/01/speaker.png"
            alt=""
          />

          <p>
            Experience Shiprocket in real-time with our live demo.
            <strong> Sign-up not required for demo</strong>
          </p>

          <a
            href="https://www.shiprocket.in/demo/"
            target="_blank"
            rel="noreferrer"
          >
            Check Live Demo ↗
          </a>
        </div>
      </div>
    </section>
  );
}

export default DemoStrip;