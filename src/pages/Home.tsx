import HeroSection from "../components/Home/HeroSection";
import DemoStrip from "../components/Home/DemoStrip";
import FeatureHighlight from "../components/Home/FeatureHighlight";
import FeatureGrid from "../components/Home/FeatureGrid";
import HomeCTA from "../components/Home/HomeCTA";
import Testimonials from "../components/Home/Testimonials";
import ClientLogos from "../components/Home/ClientLogos";
import HowItWorks from "../components/Home/HowItWorks";
import BlogSection from "../components/Home/BlogSection";
import Newsletter from "../components/Home/Newsletter";
import GrowthStats from "../components/Home/GrowthStats";
function Home() {
  return (
    <>
      <HeroSection />

      <FeatureHighlight
        title="One shipping platform to reach everywhere"
        description="With multiple courier partners at your service and 19000+ pin codes within your reach, expanding your customer base never feels like a pain. Start shipping @₹20/500gm only."
        image="https://sr-website.shiprocket.in/wp-content/uploads/2025/11/shipping_GRAPHIC-scaled.png"
        background="#F6FAFE"
        link="/pricing/"
        linkText="View plans"
      />

      <FeatureGrid />

      <DemoStrip />

      <section className="sr-feature-intro">
        <div className="sr-container">
          <h2>
            Skyrocket your eCommerce business to{" "}
            <span className="sr-gradient-text">new heights</span>
          </h2>
        </div>
      </section>

      {/* Two-column card grid of feature highlights */}
      <section className="sr-feature-cards">
        <div className="sr-feature-cards__inner">
          <div className="sr-feature-cards__grid">
            <FeatureHighlight
              title="Inventory control"
              description="Get real-time inventory insights across channels and automatic sync post each sale."
              image="https://sr-website.shiprocket.in/wp-content/uploads/2023/07/group-222630-64af97a99771e.webp"
              background="#FFFDED"
              link="/inventory-management/"
            />

            <FeatureHighlight
              title="Shipment security cover"
              description="No more processing your return orders manually. Automate them via workflows and remain stress-free."
              image="https://sr-website.shiprocket.in/wp-content/uploads/2023/07/mask-group-221826-64af97cf63e20.webp"
              background="#F6FFF0"
              link="/insurance/"
              reverse
            />

            <FeatureHighlight
              title="Multiple pickup locations"
              description="Add multiple pickup addresses to get your products picked up faster and shipped real quick."
              image="https://sr-website.shiprocket.in/wp-content/uploads/2025/12/Shipping-scaled.webp"
              background="#EDF6FC"
              link="/platform/multiple-pickup"
            />

            <FeatureHighlight
              title="Branded tracking page"
              description="Add logo, promotional banners, product recommendations and much more to build loyalty."
              image="https://sr-website.shiprocket.in/wp-content/uploads/2023/07/group-260781-64af97b3e6a86-1.webp"
              background="#F3F2FF"
              link="/shipment-tracking/"
              reverse
            />

            <FeatureHighlight
              title="Centralised dashboard"
              description="Analyse performance for your orders, shipments, NDR, and RTO on the go."
              image="https://sr-website.shiprocket.in/wp-content/uploads/2023/07/group-222684-64af97a98735f.webp"
              background="#FCF3ED"
              link="/"
              reverse
            />

            <FeatureHighlight
              title="Early COD remittance"
              description="Get guaranteed COD payments within 2 days and take better control of your cash flow."
              image="https://sr-website.shiprocket.in/wp-content/uploads/2023/07/group-235024-64af97b049079.webp"
              background="#EAFCF6"
              link="/early-cod/"
            />

            <FeatureHighlight
              title="Easy returns"
              description="Simplify returns by accepting them through your tracking page and process refunds instantly."
              image="https://sr-website.shiprocket.in/wp-content/uploads/2023/07/group-222691-64af97ad06c98.webp"
              background="#F7E9F6"
              link="/returns-and-refunds/"
              reverse
            />
          </div>
        </div>
      </section>

      <HomeCTA />

<GrowthStats/>
      <Testimonials />

      <ClientLogos />

      <HowItWorks />

      <BlogSection />

      <Newsletter />
    </>
  );
}

export default Home;