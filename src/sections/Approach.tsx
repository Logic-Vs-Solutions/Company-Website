
import { motion } from "motion/react";
import {
  Search,
  PenTool,
  Code2,
  Rocket,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import "../styles/Approach.css";

const steps = [
  {
    number: "01",
    title: "Discovery & Strategy",
    description:
      "We explore the challenge, understand the vision, and identify the right direction for the solution.",
    detail: "Understand the vision",
    icon: Search,
  },
  {
    number: "02",
    title: "Design & Architecture",
    description:
      "We shape the experience, plan the architecture, and establish a strong technical foundation.",
    detail: "Build the blueprint",
    icon: PenTool,
  },
  {
    number: "03",
    title: "Engineering & Testing",
    description:
      "We develop, integrate, test, and refine every component to create a reliable working product.",
    detail: "Turn ideas into products",
    icon: Code2,
  },
  {
    number: "04",
    title: "Launch & Evolution",
    description:
      "We deploy the solution, monitor its performance, and support its continued growth.",
    detail: "Launch and keep improving",
    icon: Rocket,
  },
];

function Approach() {
  return (
    <section className="approach section-padding" id="approach">
      <div className="container">

        <motion.div
          className="approach-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="section-label">
            <span className="section-label-dot" />
            OUR APPROACH
          </span>

          <h2>
            A vision. A strategy.
            <br />
            <span className="gradient-text">An engineered reality.</span>
          </h2>

          <p>
            Every great solution follows a purpose-driven process.
            We connect creativity, engineering, and execution to
            transform possibilities into working technology.
          </p>
        </motion.div>

        <div className="approach-timeline">
          <div className="approach-timeline-line" />

          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <motion.article
                className="approach-card"
                key={step.number}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.65,
                  delay: index * 0.12,
                }}
              >
                <div className="approach-card-top">
                  <span className="approach-number">
                    {step.number}
                  </span>

                  <div className="approach-icon">
                    <Icon size={24} strokeWidth={1.7} />
                  </div>
                </div>

                <h3>{step.title}</h3>

                <p>{step.description}</p>

                <div className="approach-card-detail">
                  <CheckCircle2 size={15} />
                  <span>{step.detail}</span>
                </div>

                {index !== steps.length - 1 && (
                  <div className="approach-arrow">
                    <ArrowRight size={18} />
                  </div>
                )}
              </motion.article>
            );
          })}
        </div>

        <motion.div
          className="approach-bottom"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span>01 — 04</span>
          <p>
            One connected process. From the first idea to the final product.
          </p>
        </motion.div>

      </div>
    </section>
  );
}

export default Approach;
