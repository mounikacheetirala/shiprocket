
import "../../styles/topStrip.css";

function TopStrip() {
  return (
    <section className="topHeader" role="navigation">
      <div className="topHeader-container">
        <div className="topHeader-content">
          <p className="topHeader-message">
            <img
              src="https://sr-website.shiprocket.in/wp-content/uploads/2023/11/speaker.png"
              alt="Announcement"
            />

            Recharge Now for
            <strong> ₹500 </strong>
            & Get
            <strong> ₹1000* </strong>
            In Your Wallet. Use Code:
            <strong> FLAT500 </strong>
            | Limited Period Offer On First Recharge
          </p>

          <div className="topHeader-cta">
            <p>*T&C Apply.</p>

            <a
              href="/pages/login"
              target="_blank"
              rel="noopener noreferrer"
            >
              Signup Now
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default TopStrip;
