import { useState } from "react";
import "./homeSections.css";

function Newsletter() {
  const [email, setEmail] = useState("");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!email.trim()) return;

    alert("Newsletter form UI is ready. Connect it to a subscription service.");
    setEmail("");
  }

  return (
    <section className="sr-newsletter">
      <div className="sr-container">
        <div className="sr-newsletter-content">
          <h2>Always stay in the loop</h2>
          <p>Get the latest updates and insights from Shiprocket.</p>

          <form onSubmit={handleSubmit}>
            <input
              type="email"
              placeholder="Enter your email address"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
            <button type="submit">Subscribe</button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Newsletter;