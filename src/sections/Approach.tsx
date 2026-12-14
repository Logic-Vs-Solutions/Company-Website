
import { motion } from "motion/react";
import {
  Search,
  PenTool,
  Code2,
  Rocket,
  ArrowRight,
} from "lucide-react";
import "../styles/Approach.css";

const steps = [
  {
    number: "01",
    title: "Discovery & Planning",
    description:
      "We start by understanding the problem, your goals, and the people who will use the solution. Then we define a clear plan.",
    icon: Search,
  },
  {
    number: "02",
    title: "Design & Architecture",
    description:
      "We plan the structure and user experience, creating a solid foundation before development begins.",
    icon: PenTool,
  },
  {
    number: "03",
    title: "Development & Testing",
    description:
      "We turn the plan into a working product, testing and refining it as we build.",
    icon: Code2,
  },
  {
    number: "04",
    title: "Deployment & Support",
    description:
      "We prepare the solution for launch and provide ongoing support as it grows and evolves.",
    icon: Rocket,
  },
];

function Approach() {
  return (
    <section className="approach section-padding" id="approach">
      <div className="container">
        <motion.div
          className="approach-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">HOW WE WORK</span>

          <h2>
            From concept to <span className="gradient-text">reality.</span>
          </h2>

          <p>
            Great technology starts with a clear purpose. Our process keeps
            every stage focused, structured, and connected.
          </p>
        </motion.div>

        <div className="approach-grid">
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <motion.article
                className="approach-card"
                key={step.number}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.12 }}
              >
                <div className="approach-card-top">
                  <span className="approach-number">{step.number}</span>
                  <div className="approach-icon">
                    <Icon size={23} />
                  </div>
                </div>

                <h3>{step.title}</h3>
                <p>{step.description}</p>

                {index !== steps.length - 1 && (
                  <div className="approach-arrow">
                    <ArrowRight size={18} />
                  </div>
                )}
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Approach;


