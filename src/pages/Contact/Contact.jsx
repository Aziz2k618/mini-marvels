import { useState } from "react";
import { Mail, Phone, MessageCircle, Send } from "lucide-react";
import { FaFacebookF, FaInstagram } from "react-icons/fa";
import storeDetails from "../../data/storeDetails";
import useMmScrollParallax from "../../hooks/useMmScrollParallax";
import "./Contact.css";

function Contact() {
  const canvasRef = useMmScrollParallax();
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  function handleChange(event) {
    const { id, value } = event.target;
    setFormData((previous) => ({ ...previous, [id]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    setIsSubmitting(true);
    setIsSubmitted(false);

    // Frontend-only confirmation until a real contact form endpoint is connected.
    window.setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({ name: "", email: "", message: "" });
    }, 500);
  }

  return (
    <main className="contact mm-live-canvas" ref={canvasRef}>
      <div className="mm-content-layer">
      <section className="contact-header" data-reveal="left">
        <span>GET IN TOUCH</span>
        <h1>We'd love to hear from you.</h1>
        <p>Questions about a product? We'd be glad to help.</p>
      </section>

      <section className="contact-content" data-reveal>
        <div className="contact-info">
          <span>CONTACT US</span>
          <h2>Let's talk.</h2>
          <p>For product questions and general enquiries.</p>

          <div className="contact-details">
            <div className="contact-detail">
              <div className="contact-detail-icon"><Phone /></div>
              <div className="contact-detail-content">
                <h3>Phone</h3>
                <span className="contact-detail-placeholder">{storeDetails.phoneDisplay} · Demo number</span>
              </div>
            </div>

            <div className="contact-detail">
              <div className="contact-detail-icon whatsapp-icon"><MessageCircle /></div>
              <div className="contact-detail-content">
                <h3>WhatsApp</h3>
                <span className="contact-detail-placeholder">{storeDetails.whatsappDisplay} · Demo number</span>
              </div>
            </div>

            <div className="contact-detail">
              <div className="contact-detail-icon"><Mail /></div>
              <div className="contact-detail-content">
                <h3>Email</h3>
                <span className="contact-detail-placeholder">{storeDetails.emailDisplay} · Demo address</span>
              </div>
            </div>

            <div className="contact-detail">
              <div className="contact-detail-icon"><FaFacebookF /></div>
              <div className="contact-detail-content">
                <h3>Facebook</h3>
                <span className="contact-detail-placeholder">Page link to be added</span>
              </div>
            </div>

            <div className="contact-detail">
              <div className="contact-detail-icon"><FaInstagram /></div>
              <div className="contact-detail-content">
                <h3>Instagram</h3>
                <span className="contact-detail-placeholder">Page link to be added</span>
              </div>
            </div>
          </div>
        </div>

        <div className="contact-form-wrapper">
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input id="name" type="text" placeholder="Your name" value={formData.name} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input id="email" type="email" placeholder="Your email" value={formData.email} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea id="message" rows="6" placeholder="How can we help?" value={formData.message} onChange={handleChange} required />
            </div>
            <button type="submit" disabled={isSubmitting}>
              <Send />
              <span>{isSubmitting ? "SENDING..." : "SEND MESSAGE"}</span>
            </button>
            {isSubmitted && (
              <p className="form-success">
                Demo form submitted. Connect a contact-form service before launch to deliver messages to the store.
              </p>
            )}
          </form>
        </div>
      </section>
      </div>
    </main>
  );
}

export default Contact;
