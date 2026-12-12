import "./homeSections.css";

const steps = [
  {
    number: "01",
    title: "Add your shipment details",
    description:
      "Enter the shipment information required to process your order.",
  },
  {
    number: "02",
    title: "Choose a courier partner",
    description:
      "Select a suitable courier partner for your shipment.",
  },
  {
    number: "03",
    title: "Ship your orders",
    description:
      "Generate your shipment details and get your orders moving.",
  },
];

function HowItWorks() {
  return (
    <section className="sr-how-section">
      <div className="sr-container">
        <div className="sr-section-heading">
          <h2>How it works</h2>
        </div>

        <div className="sr-steps-grid">
          {steps.map((step) => (
            <article className="sr-step-card" key={step.number}>
              <span>{step.number}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default HowItWorks;