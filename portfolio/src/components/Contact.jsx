import React from "react";
import { motion } from "framer-motion";
import ProfilePic from "../assets/me_image.svg"; // <-- small circular avatar
import emailLogo from "../assets/email.png";
import linkedinLogo from "../assets/linkedin.png";
import tiktokLogo from "../assets/tiktok.png";

const Contact = () => {
  return (
    <footer id="contact" className="contact-section">
      <motion.div
        className="contact-container"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
      >
        <img src={ProfilePic} alt="Shana Nursoo" className="contact-avatar" />

        <p className="contact-text">
          Follow me on LinkedIn and TikTok to stay updated with my latest work, posts, and projects - feel free to reach out via email for collaboration or inquiries.
        </p>

        <div className="contact-links">
          {/* Email */}
          <a href="mailto:17shana2017@gmail.com" className="social-link">
            <img src={emailLogo} alt="Email" className="social-logo" />
            <span className="social-text">Mail</span>
          </a>

          {/* LinkedIn */}
          <a
            href="https://www.linkedin.com/in/shana-nursoo-363826189/"
            target="_blank"
            rel="noopener noreferrer"
            className="social-link"
          >
            <img src={linkedinLogo} alt="LinkedIn" className="social-logo" />
            <span className="social-text">LinkedIn</span>
          </a>

          {/* TikTok */}
          <a
            href="https://www.tiktok.com/@cata.scientist"
            target="_blank"
            rel="noopener noreferrer"
            className="social-link"
          >
            <img src={tiktokLogo} alt="TikTok" className="social-logo" />
            <span className="social-text">TikTok</span>
          </a>
        </div>

        <div className="footer-line" />
        <div className="footer-bottom">
          <p>© 2025 Shana Nursoo</p>
          <span className="footer-emoji">☆</span>
        </div>
      </motion.div>
    </footer>
  );
};

export default Contact;
