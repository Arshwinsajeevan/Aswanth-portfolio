import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import profileImg from "../assets/profile.jpg";

const Hero = () => {
  return (
    <section
      id="home"
      className="section flex-center"
      style={{ minHeight: "100vh", paddingTop: "120px" }}
    >
      <div
        className="container"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
        }}
      >
        <motion.div
          className="hero-content"
          style={{ flex: "1 1 500px", paddingRight: "10px" }}
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2
            style={{
              color: "var(--accent)",
              fontSize: "1.4rem",
              marginBottom: "30px",
            }}
          >
            Hi, my name is
          </h2>
          <h1
            style={{
              fontSize: "clamp(40px, 8vw, 80px)",
              fontWeight: "bold",
              lineHeight: 0.5,
              marginBottom: "25px",
            }}
          >
            Aswanth N.
          </h1>
          <h2
            style={{
              fontSize: "clamp(30px, 5vw, 55px)",
              marginTop: "40px",
              fontWeight: "500",
              color: "var(--text-secondary)",
              marginBottom: "25px",
            }}
          >
            CILT Certified Professional.
          </h2>
          <p
            style={{
              maxWidth: "540px",
              fontSize: "1.1rem",
              color: "var(--text-secondary)",
              marginBottom: "50px",
            }}
          >
            I am a dedicated and analytical professional specializing in
            Logistics and Supply Chain Management. With a strong academic
            foundation and hands-on warehouse experience, I aim to contribute to
            impactful solutions.
          </p>

          <div style={{ display: "flex", gap: "20px" }}>
            <a
              href="#contact"
              style={{
                padding: "15px 30px",
                border: "1px solid var(--accent)",
                color: "var(--accent)",
                borderRadius: "5px",
                display: "flex",
                alignItems: "center",
                gap: "10px",
              }}
            >
              Contact Me <ArrowRight size={20} />
            </a>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                padding: "15px 30px",
                backgroundColor: "var(--accent)",
                color: "var(--bg-primary)",
                borderRadius: "5px",
                display: "flex",
                alignItems: "center",
                gap: "10px",
                fontWeight: "bold",
              }}
            >
              Resume <Download size={20} />
            </a>
          </div>
        </motion.div>

        <motion.div
          className="hero-image"
          style={{
            flex: "1 1 400px",
            display: "flex",
            justifyContent: "center",
            position: "relative",
          }}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div
            style={{
              width: "300px",
              height: "300px",
              position: "relative",
              borderRadius: "10px",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                width: "100%",
                height: "100%",
                backgroundColor: "var(--bg-secondary)",
                borderRadius: "10px",
                overflow: "hidden",
              }}
            >
              <img
                src={profileImg}
                alt="Aswanth N"
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            </div>

            {/* Overlay effect */}
            <div
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                backgroundColor: "var(--accent)",
                opacity: 0.0,
                mixBlendMode: "multiply",
                transition: "var(--transition)",
              }}
              onMouseEnter={(e) => (e.target.style.opacity = 0.0)}
              onMouseLeave={(e) => (e.target.style.opacity = 0.0)}
            />
          </div>

          {/* Decorative border */}
          <div
            style={{
              position: "absolute",
              top: "20px",
              right: "20px", 
              width: "300px",
              height: "300px",
              border: "1px solid var(--accent)",
              borderRadius: "10px",
              zIndex: -1,
              transform: "translate(20px, 20px)",
            }}
          />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
