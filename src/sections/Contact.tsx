
import { useState, type ChangeEvent, type FormEvent } from "react";
import { motion } from "motion/react";

import {
  Mail,
  MapPin,
  Send,
  MessageSquare,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";

import {
  addDoc,
  collection,
  serverTimestamp,
} from "firebase/firestore";

import { db } from "../firebase";
import "../styles/Contact.css";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    service: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const [submitStatus, setSubmitStatus] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });

    setSubmitStatus(null);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (isSubmitting) return;

    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      await addDoc(collection(db, "enquiries"), {
        name: formData.name.trim(),
        email: formData.email.trim().toLowerCase(),
        service: formData.service,
        message: formData.message.trim(),
        createdAt: serverTimestamp(),
      });

      setSubmitStatus({
        type: "success",
        message: "Thank you! Your enquiry has been sent successfully. We'll be in touch.",
      });

      setFormData({
        name: "",
        email: "",
        service: "",
        message: "",
      });
    } catch (error) {
      console.error("Error submitting enquiry:", error);

      setSubmitStatus({
        type: "error",
        message: "Sorry, we couldn't send your enquiry. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="contact section-padding" id="contact">
      <div className="container">

        <motion.div
          className="contact-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="section-label">
            <span className="contact-label-line" />
            04 / GET IN TOUCH
          </span>

          <h2>
            Let's create
            <br />
            <span className="gradient-text">something extraordinary.</span>
          </h2>

          <p>
            Every great solution begins with a conversation.
            Tell us what you have in mind and let's explore
            what's possible.
          </p>
        </motion.div>

        <div className="contact-grid">

          {/* CONTACT INFORMATION */}

          <motion.div
            className="contact-info"
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="contact-info-heading">
              <span>CONNECT WITH US</span>
              <Sparkles size={20} />
            </div>

            <h3>
              Let's turn your
              <br />
              vision into reality.
            </h3>

            <p className="contact-info-description">
              Whether you're planning a new digital product,
              need a website or have an ambitious idea,
              we're ready to hear about it.
            </p>

            <div className="contact-info-list">

              <a
                href="mailto:info@cogencytech.co.za"
                className="contact-info-item"
              >
                <div className="contact-info-icon">
                  <Mail size={22} />
                </div>

                <div>
                  <span>EMAIL ADDRESS</span>
                  <h4>info@cogencytech.co.za</h4>
                </div>

                <ArrowUpRight className="contact-item-arrow" size={18} />
              </a>

              <div className="contact-info-item">
                <div className="contact-info-icon">
                  <MapPin size={22} />
                </div>

                <div>
                  <span>LOCATION</span>
                  <h4>South Africa</h4>
                </div>
              </div>

              <div className="contact-info-item">
                <div className="contact-info-icon">
                  <MessageSquare size={22} />
                </div>

                <div>
                  <span>PROJECT ENQUIRIES</span>
                  <h4>Let's discuss your next idea.</h4>
                </div>
              </div>

            </div>

            <div className="contact-note">
              <span className="contact-note-dot" />

              <div>
                <strong>Have something in mind?</strong>
                <p>We're always open to new possibilities.</p>
              </div>
            </div>

            <div className="contact-decoration">
              <div className="contact-decoration-ring ring-one" />
              <div className="contact-decoration-ring ring-two" />
              <div className="contact-decoration-ring ring-three" />
            </div>
          </motion.div>

          {/* CONTACT FORM */}

          <motion.form
            className="contact-form"
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="contact-form-header">
              <div>
                <span>START A PROJECT</span>
                <h3>Tell us about your idea.</h3>
              </div>

              <div className="contact-form-icon">
                <Send size={21} />
              </div>
            </div>

            <div className="form-row">

              <div className="form-group">
                <label htmlFor="name">YOUR NAME</label>

                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="John Doe"
                  value={formData.name}
                  onChange={handleChange}
                  minLength={2}
                  maxLength={100}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">EMAIL ADDRESS</label>

                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="john@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  maxLength={254}
                  required
                />
              </div>

            </div>

            <div className="form-group">
              <label htmlFor="service">WHAT DO YOU NEED?</label>

              <select
                id="service"
                name="service"
                value={formData.service}
                onChange={handleChange}
                required
              >
                <option value="">Select a service</option>
                <option value="Software Development">Software Development</option>
                <option value="Web Development">Web Development</option>
                <option value="Game Development">Game Development</option>
                <option value="Custom Technology">Custom Technology</option>
                <option value="Other">Something else</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="message">TELL US ABOUT YOUR PROJECT</label>

              <textarea
                id="message"
                name="message"
                placeholder="Tell us about your idea, goals or the problem you want to solve..."
                rows={5}
                value={formData.message}
                onChange={handleChange}
                minLength={10}
                maxLength={3000}
                required
              />
            </div>

            {submitStatus && (
              <p
                className={`contact-submit-status ${submitStatus.type}`}
                role="status"
                aria-live="polite"
              >
                {submitStatus.message}
              </p>
            )}

            <button
              type="submit"
              className="contact-submit"
              disabled={isSubmitting}
            >
              <span>
                {isSubmitting ? "Sending enquiry..." : "Send enquiry"}
              </span>

              <Send size={18} />
            </button>

            <p className="contact-form-footer">
              Your information is used only to respond to your enquiry.
            </p>

          </motion.form>
        </div>
      </div>
    </section>
  );
}

export default Contact;
