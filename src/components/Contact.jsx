import React from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Linkedin, Send } from "lucide-react";

const Contact = () => {
  return (
    <section
      id="contact"
      className="section flex-center"
      style={{ minHeight: "80vh" }}
    >
      <div
        className="container"
        style={{ textAlign: "center", maxWidth: "600px" }}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span
            style={{
              fontSize: "1.2rem",
              color: "var(--accent)",
              display: "block",
              marginBottom: "20px",
            }}
          >
            04. What's Next?
          </span>
          <h2
            style={{
              fontSize: "3rem",
              fontWeight: "bold",
              marginBottom: "30px",
            }}
          >
            Get In Touch
          </h2>
          <p
            style={{
              fontSize: "1.2rem",
              color: "var(--text-secondary)",
              marginBottom: "50px",
            }}
          >
            I am currently looking for new opportunities in Logistics and Supply
            Chain Management. Whether you have a question or just want to say
            hi, I'll try my best to get back to you!
          </p>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "20px",
              alignItems: "center",
              marginBottom: "50px",
            }}
          >
            <a
              href="mailto:achuaswanth977@gmail.com"
              className="glass"
              style={{
                display: "flex",
                alignItems: "center",
                gap: "15px",
                padding: "15px 30px",
                width: "100%",
                maxWidth: "400px",
                justifyContent: "center",
                color: "var(--text-primary)",
              }}
            >
              <Mail color="var(--accent)" /> achuaswanth977@gmail.com
            </a>
            <a
              href="tel:+918943421907"
              className="glass"
              style={{
                display: "flex",
                alignItems: "center",
                gap: "15px",
                padding: "15px 30px",
                width: "100%",
                maxWidth: "400px",
                justifyContent: "center",
                color: "var(--text-primary)",
              }}
            >
              <Phone color="var(--accent)" /> +91 8943421907
            </a>
            <div
              className="glass"
              style={{
                display: "flex",
                alignItems: "center",
                gap: "15px",
                padding: "15px 30px",
                width: "100%",
                maxWidth: "400px",
                justifyContent: "center",
                color: "var(--text-primary)",
              }}
            >
              <MapPin color="var(--accent)" /> Kannur, Kerala
            </div>
            <a
              href="https://www.linkedin.com/in/aswanth-n/"
              target="_blank"
              rel="noopener noreferrer"
              className="glass"
              style={{
                display: "flex",
                alignItems: "center",
                gap: "15px",
                padding: "15px 30px",
                width: "100%",
                maxWidth: "400px",
                justifyContent: "center",
                color: "var(--text-primary)",
              }}
            >
              <Linkedin color="var(--accent)" /> LinkedIn Profile
            </a>
          </div>

          <a
            href="mailto:achuaswanth977@gmail.com"
            style={{
              padding: "20px 40px",
              border: "1px solid var(--accent)",
              color: "var(--accent)",
              borderRadius: "5px",
              fontSize: "1.1rem",
              display: "inline-flex",
              alignItems: "center",
              gap: "10px",
            }}
          >
            Say Hello <Send size={20} />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
