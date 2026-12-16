import { ArrowUpRight, Mail } from "lucide-react";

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
      <div className="container">
        <div className="footer-main">
          <div className="footer-brand">
            <a href="#home" className="footer-logo">
              COGENCY<span>TECH</span>
              <span className="footer-logo-dot">.</span>
            </a>

            <p>
              Building technology that moves ideas forward.
              We create software, digital experiences, and interactive worlds.
            </p>

            <a href="mailto:info@cogencytech.co.za" className="footer-email">
              <Mail size={17} />
              info@cogencytech.co.za
            </a>
          </div>

          <div className="footer-column">
            <h3>Explore</h3>
            <a href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#services">Services</a>
            <a href="#projects">Projects</a>
            <a href="#approach">Our Approach</a>
            <a href="#contact">Contact</a>
          </div>

          <div className="footer-column">
            <h3>What We Do</h3>
            <a href="#services">Software Development</a>
            <a href="#services">Web Development</a>
            <a href="#services">Game Development</a>
            <a href="#services">Custom Technology</a>
          </div>

          <div className="footer-column">
            <h3>Connect</h3>
            <a href="mailto:info@cogencytech.co.za">
              Email us <ArrowUpRight size={14} />
            </a>
            <a href="#contact">Start a project</a>

            <div className="footer-socials">
              <a href="https://github.com/" target="_blank" rel="noreferrer" aria-label="GitHub">
                <FaGithub size={19} />
              </a>
              <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn">
                <FaLinkedin size={19} />
              </a>
              <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram">
                <FaInstagram size={19} />
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {currentYear} CogencyTech. All rights reserved.</p>

          <a href="#home" className="back-to-top">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
