
import { useState } from "react";
import { motion } from "motion/react";
import {
  ArrowUpRight,
  Mail,
  MapPin,
  Send,
  MessageSquare,
} from "lucide-react";
import "../styles/Contact.css";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    service: "",
    message: "",
  });

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    // Firebase submission will be added in a later step.
    console.log("Enquiry submitted:", formData);
    alert("Thank you! Your enquiry form is ready for Firebase integration.");

    setFormData({
      name: "",
      email: "",
      service: "",
      message: "",
    });
  };

  return (
    <section className="contact section-padding" id="contact">
      <div className="container">
        <motion.div
          className="contact-header"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">LET'S CONNECT</span>

          <h2>
            Have an idea?
            <br />
            <span className="gradient-text">Let's build it.</span>
          </h2>

          <p>
            Whether you have a clear plan or just an idea, we'd love to hear
            about it. Tell us what you're working on.
          </p>
        </motion.div>

        <div className="contact-grid">
          <motion.div
            className="contact-info"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="contact-info-item">
              <div className="contact-info-icon">
                <Mail size={22} />
              </div>
              <div>
                <h3>Email</h3>
                <a href="mailto:info@cogencytech.co.za">
                  info@cogencytech.co.za
                </a>
              </div>
            </div>

            <div className="contact-info-item">
              <div className="contact-info-icon">
                <MapPin size={22} />
              </div>
              <div>
                <h3>Location</h3>
                <p>South Africa</p>
              </div>
            </div>

            <div className="contact-info-item">
              <div className="contact-info-icon">
                <MessageSquare size={22} />
              </div>
              <div>
                <h3>Start a conversation</h3>
                <p>Tell us about your next project.</p>
              </div>
            </div>

            <div className="contact-note">
              <span className="contact-note-dot"></span>
              <p>Ready to explore what's possible?</p>
            </div>
          </motion.div>

          <motion.form
            className="contact-form"
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="name">Your name</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="John Doe"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email address</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="john@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="service">What do you need?</label>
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
              <label htmlFor="message">Tell us about your project</label>
              <textarea
                id="message"
                name="message"
                placeholder="Describe your idea, goals, or the problem you want to solve..."
                rows={5}
                value={formData.message}
                onChange={handleChange}
                required
              />
            </div>

            <button type="submit" className="contact-submit">
              Send enquiry
              <Send size={18} />
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}

export default Contact;

