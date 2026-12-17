
import {
  ArrowRight,
  ArrowUpRight,
  Globe2,
  Code2,
  Gamepad2,
} from 'lucide-react';

import { motion } from 'motion/react';

const capabilities = [
  {
    icon: Code2,
    label: 'SOFTWARE',
  },
  {
    icon: Globe2,
    label: 'WEB TECHNOLOGY',
  },
  {
    icon: Gamepad2,
    label: 'GAME DEVELOPMENT',
  },
];

export default function Hero() {
  return (
    <section className="hero" id="home">

      {/* Background effects */}
      <div className="hero-grid" />
      <div className="hero-glow hero-glow-one" />
      <div className="hero-glow hero-glow-two" />

      <div className="container hero-container">

        {/* Main content */}
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 45 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 1,
            ease: 'easeOut',
          }}
        >

          <motion.div
            className="hero-tag"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.7 }}
          >
            <span className="status-dot" />
            ENGINEERING THE FUTURE
          </motion.div>

          <h1>
            Technology
            <br />
            Without <span className="gradient-text">Limits.</span>
          </h1>

          <p className="hero-description">
            At CogencyTech, we transform ambitious ideas
            into intelligent digital solutions. We engineer
            software, develop immersive experiences and
            build technology designed to move the future forward.
          </p>

          {/* Action buttons */}
          <motion.div
            className="hero-buttons"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.7 }}
          >

            <a
              href="#services"
              className="hero-primary-button"
            >
              Explore Our Capabilities
              <ArrowRight size={19} />
            </a>

            <a
              href="#contact"
              className="hero-secondary-button"
            >
              Start a Conversation
              <ArrowUpRight size={18} />
            </a>

          </motion.div>

          {/* Capabilities */}
          <motion.div
            className="hero-capabilities"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9, duration: 1 }}
          >

            {capabilities.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  className="hero-capability"
                  key={item.label}
                >
                  <Icon size={16} />
                  <span>{item.label}</span>
                </div>
              );
            })}

          </motion.div>

        </motion.div>

        {/* Technology visual */}
        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            duration: 1.3,
            delay: 0.25,
            ease: 'easeOut',
          }}
        >

          <div className="visual-orbit orbit-one" />
          <div className="visual-orbit orbit-two" />
          <div className="visual-orbit orbit-three" />

          <div className="visual-center">

            <div className="visual-center-glow" />

            <span>CT</span>

            <div className="visual-center-line" />

            <small>COGENCYTECH</small>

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
            DIGITAL FUTURES
          </div>

        </motion.div>

      </div>

      {/* Scroll indicator */}
      <div className="hero-scroll">
        <span />
        SCROLL TO EXPLORE
      </div>

    </section>
  );
}
