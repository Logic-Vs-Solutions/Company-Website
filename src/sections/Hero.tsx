
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';

export default function Hero() {
  return (
    <section className="hero" id="home">

      <div className="hero-grid" />
      <div className="hero-glow hero-glow-one" />
      <div className="hero-glow hero-glow-two" />

      <div className="container hero-container">

        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >

          <div className="hero-tag">
            <span className="status-dot" />
            INNOVATION STARTS HERE
          </div>

          <h1>
            Building
            <br />
            What's <span className="gradient-text">Next.</span>
          </h1>

          <p className="hero-description">
            We turn ideas into powerful digital experiences.
            From custom software to websites and interactive
            games, we build technology that moves businesses
            and ideas forward.
          </p>

          <div className="hero-buttons">

            <a href="#services" className="hero-primary-button">
              Explore Our Services
              <ArrowRight size={19} />
            </a>

            <a href="#projects" className="hero-secondary-button">
              View Our Work
              <ArrowUpRight size={18} />
            </a>

          </div>

          <div className="hero-bottom">
            <span>SOFTWARE DEVELOPMENT</span>
            <span className="hero-separator">/</span>
            <span>WEB DEVELOPMENT</span>
            <span className="hero-separator">/</span>
            <span>GAME DEVELOPMENT</span>
          </div>

        </motion.div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <div className="visual-orbit orbit-one" />
          <div className="visual-orbit orbit-two" />
          <div className="visual-orbit orbit-three" />

          <div className="visual-center">
            <span>CT</span>
            <div className="visual-center-line" />
            <small>TECHNOLOGY</small>
          </div>

          <div className="floating-label label-one">
            <span className="status-dot" />
            SOFTWARE
          </div>

          <div className="floating-label label-two">
            <span className="status-dot" />
            INNOVATION
          </div>

          <div className="floating-label label-three">
            <span className="status-dot" />
            DIGITAL
          </div>
        </motion.div>

      </div>

      <div className="hero-scroll">
        <span />
        SCROLL TO EXPLORE
      </div>

    </section>
  );
}


