import React from "react";
import "./ContactSection.css";

const ContactSection = () => {
  return (
    <section className="contact-section">
      {/* Left - Big Square with Headline */}
      <div className="contact-left-square">
        <h1 className="contact-headline">How Can I Help?</h1>
        <p className="contact-subtext">
          Select your inquiry type and fill out the form to get in touch.
        </p>
      </div>

      {/* Right - Contact Form */}
      <div className="contact-right">
        <h2 className="form-title">Get In Touch</h2>
        <form className="contact-form">
          {/* Name */}
          <div className="form-group">
            <label htmlFor="name">Name</label>
            <input type="text" id="name" placeholder="Your Name" required />
          </div>

          {/* Email */}
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input type="email" id="email" placeholder="Your Email" required />
          </div>

          {/* Inquiry Type */}
          <div className="form-group">
            <label>Inquiry Type</label>
            <div className="radio-group">
              <label>
                <input type="radio" name="inquiry" value="project" required />
                Discuss a project proposal
              </label>
              <label>
                <input type="radio" name="inquiry" value="job" />
                Inquire about a job offer
              </label>
              <label>
                <input type="radio" name="inquiry" value="general" />
                General Inquiry
              </label>
            </div>
          </div>

          {/* Message */}
          <div className="form-group">
            <label htmlFor="message">Message</label>
            <textarea
              id="message"
              placeholder="Your Message"
              rows="5"
              required
            ></textarea>
          </div>

          {/* CTA Button */}
          <button type="submit" className="submit-btn">
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
};

export default ContactSection;
