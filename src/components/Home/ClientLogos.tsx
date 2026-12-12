
import "./homeSections.css";

const clientLogos = [
  {
    src: "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/cllogo-1.png",
    alt: "Client logo 1",
  },
  {
    src: "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/cllogo-2.png",
    alt: "Client logo 2",
  },
  {
    src: "https://sr-website.shiprocket.in/wp-content/uploads/2023/07/cllogo-4.png",
    alt: "Client logo 3",
  },
  {
    src: "https://sr-website.shiprocket.in/wp-content/uploads/2024/03/partner-1.webp",
    alt: "Partner logo 1",
  },
  {
    src: "https://sr-website.shiprocket.in/wp-content/uploads/2024/03/partner-2.webp",
    alt: "Partner logo 2",
  },
  {
    src: "https://sr-website.shiprocket.in/wp-content/uploads/2024/03/partner-3.webp",
    alt: "Partner logo 3",
  },
  {
    src: "https://sr-website.shiprocket.in/wp-content/uploads/2024/03/partner-4.webp",
    alt: "Partner logo 4",
  },
];

function ClientLogos() {
  return (
    <section className="client-logo-section">
      <div className="client-logo-heading">
        <h2>
          Trusted by <span>4 lakhs+</span> businesses
        </h2>
      </div>

      <div className="client-logo-slider">
        <div className="client-logo-track">
          {[...clientLogos, ...clientLogos].map((logo, index) => (
            <div className="client-logo-item" key={index}>
              <img src={logo.src} alt={logo.alt} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ClientLogos;
