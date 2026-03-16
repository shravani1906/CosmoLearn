import React, { useState } from "react";

function Newsletter() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email.includes("@")) {
      setMessage("Please enter a valid email.");
      return;
    }

    setMessage("Subscribed successfully 🚀");
    setEmail("");
  };

  return (
    <section className="newsletter">
      <div className="newsletter-card">
        <h2>Join the Space Community</h2>

        <p>
          Get updates about new discoveries, planets, and space exploration.
        </p>

        <form onSubmit={handleSubmit} className="newsletter-form">
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <button type="submit">Subscribe</button>
        </form>

        {message && <p className="newsletter-message">{message}</p>}
      </div>
    </section>
  );
}

export default Newsletter;
