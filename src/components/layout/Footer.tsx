
import { ArrowUpRight, Mail, ArrowUp, Globe2 } from "lucide-react";

import {
  FaGithub,
  FaLinkedin,
  FaInstagram,
} from "react-icons/fa";

import "../../styles/Footer.css";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">

      <div className="footer-top-line" />

      <div className="container">

        <div className="footer-main">

          {/* BRAND */}

          <div className="footer-brand">

            <a href="#home" className="footer-logo">
              COGENCY<span>TECH</span>
              <span className="footer-logo-dot">.</span>
            </a>

            <div className="footer-brand-label">
              <span className="footer-brand-indicator" />
              INNOVATION WITHOUT LIMITS
            </div>

            <p>
              Building technology that moves ideas forward.
              We engineer software, digital experiences and
              interactive worlds designed for what's next.
            </p>

            <a
              href="mailto:info@cogencytech.co.za"
              className="footer-email"
            >
              <Mail size={17} />
              info@cogencytech.co.za
              <ArrowUpRight size={15} />
            </a>

          </div>

          {/* EXPLORE */}

          <div className="footer-column">
            <h3>Explore</h3>

            <a href="#home">Home</a>
            <a href="#about">About us</a>
            <a href="#services">Our services</a>
            <a href="#projects">Our projects</a>
            <a href="#approach">Our approach</a>
            <a href="#contact">Contact</a>
          </div>

          {/* SERVICES */}

          <div className="footer-column">
            <h3>Capabilities</h3>

            <a href="#services">Software development</a>
            <a href="#services">Web development</a>
            <a href="#services">Game development</a>
            <a href="#services">Custom technology</a>
          </div>

          {/* CONNECT */}

          <div className="footer-column footer-connect">
            <h3>Connect</h3>

            <p>
              Have an idea worth building?
              Let's start a conversation.
            </p>

            <a href="#contact" className="footer-project-link">
              Start a project
              <ArrowUpRight size={17} />
            </a>

            <div className="footer-socials">

              <a
                href="https://github.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
              >
                <FaGithub size={19} />
              </a>

              <a
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
                <FaLinkedin size={19} />
              </a>

              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
              >
                <FaInstagram size={19} />
              </a>

            </div>
          </div>

        </div>

        {/* FOOTER BRAND STRIP */}

        <div className="footer-brand-strip">
          <Globe2 size={16} />

          <span>ENGINEERED IN SOUTH AFRICA.</span>

          <span className="footer-strip-divider">/</span>

          <span>BUILT FOR THE WORLD.</span>
        </div>

        {/* BOTTOM */}

        <div className="footer-bottom">

          <p>
            © {currentYear} CogencyTech. All rights reserved.
          </p>

          <span className="footer-bottom-center">
            Technology Without Limits.
          </span>

          <a href="#home" className="back-to-top">
            Back to top
            <ArrowUp size={15} />
          </a>

        </div>

      </div>
    </footer>
  );
}

export default Footer;
