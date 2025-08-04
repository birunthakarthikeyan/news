import React, { useState } from "react";

const NewsletterForm = () => {
  const [email, setEmail] = useState("");
  const [showModal, setShowModal] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setShowModal(true);
  };

  const handleClose = () => {
    setShowModal(false);
  };

  return (
    <>
      <main className="form-wrapper">
        
        <section className="image-section">
          <img src="/images/illustration-sign-up-desktop.svg" alt="Main" />
        </section>

        <section className="content-section">
          <h1>Stay updated!</h1>
          <p>Join 60,000+ product managers receiving monthly updates on:</p>

          <ul>
            <li>Product discovery and building what matters</li>
            <li>Measuring to ensure updates are a success</li>
            <li>And much more!</li>
          </ul>

          <form onSubmit={handleSubmit}>
            <label htmlFor="email">Email address</label>
            <input
              type="email"
              id="email"
              placeholder="email@company.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <input type="submit" value="Subscribe to monthly newsletter" />
          </form>
        </section>
      </main>

     
      {showModal && (
        <div className="modal-backdrop">
          <div className="modal-box">
            <img
              src="/images/icon-success.svg"
              alt="Success Icon"
              className="success-icon"
            />
            <h2>Thanks for subscribing!</h2>
            <p>
              A confirmation email has been sent to <strong>{email}</strong>.
              Please open it and click the button inside to confirm your
              subscription.
            </p>
            <button className="dismiss-button" onClick={handleClose}>
              Dismiss message
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default NewsletterForm;
