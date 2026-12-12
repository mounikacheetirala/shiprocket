import { Link } from "react-router-dom";

const features = [
  {
    title: "Seamless channel integration",
    description:
      "Integrate all your shopping carts and marketplaces to sync all your inventory and orders.",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/Group-223180.svg",
    link: "/partners/channel-integrations",
  },
  {
    title: "Courier recommendation engine",
    description:
      "Boost your delivery performance by shipping with a courier recommended by AI.",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/Group-223181.svg",
    link: "/features/recommendation-engine/",
  },
  {
    title: "Bulk order creation",
    description:
      "Handle order surges easily by adding multiple orders instantly.",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/Group-223182.svg",
    link: "/features/sync-import-orders/",
  },
  {
    title: "Auto-documentation",
    description:
      "Our system auto-generates invoices and manifests, speeding up the shipping process.",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/Group-223183.svg",
    link: "/",
  },
  {
    title: "Shipping rate calculator",
    description:
      "Estimate shipping rates based on origin pin code, destination pin code, weight and dimensions.",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/Group-223184.svg",
    link: "/resources/shipping-rate-calculator",
  },
  {
    title: "Smart NDR redressal",
    description:
      "Automate delivery validation and reattempt more successfully with our AI assistant.",
    image:
      "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/Group-223185.svg",
    link: "/ndr-management/",
  },
];

function FeatureGrid() {
  return (
    <section className="sr-feature-grid-section">
      <div className="sr-container">
        <div className="sr-section-heading">
          <span>Driven by technology</span>
          <h2>
            <span className="sr-gradient-text">Make shipping easier</span>
            <br />
            using tools packed with power
          </h2>
        </div>

        <div className="sr-feature-grid">
          {features.map((feature) => (
            <article className="sr-feature-card" key={feature.title}>
              <img src={feature.image} alt="" loading="lazy" />
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
              <Link to={feature.link}>
                Learn more <span>↗</span>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FeatureGrid;