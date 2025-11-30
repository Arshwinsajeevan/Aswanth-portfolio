import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
    return (
        <section id="about" className="section flex-center">
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="glass"
                    style={{ padding: '40px', maxWidth: '800px', margin: '0 auto' }}
                >
                    <div style={{ display: 'flex', alignItems: 'center', marginBottom: '20px' }}>
                        <span style={{ fontSize: '1.5rem', color: 'var(--accent)', marginRight: '10px' }}>01.</span>
                        <h2 style={{ fontSize: '2rem', fontWeight: 'bold' }}>About Me</h2>
                        <div style={{ height: '1px', background: 'var(--text-secondary)', flex: 1, marginLeft: '20px', opacity: 0.3 }}></div>
                    </div>

                    <div style={{ fontSize: '1.1rem', color: 'var(--text-secondary)' }}>
                        <p style={{ marginBottom: '20px' }}>
                            I am a dedicated and analytical professional specializing in <strong>Logistics and Supply Chain Management</strong>.
                            With a strong academic foundation, hands-on warehouse experience, and a passion for operational efficiency,
                            I am eager to apply my expertise to real-world challenges.
                        </p>
                        <p style={{ marginBottom: '20px' }}>
                            I thrive in dynamic environments where innovative thinking and strategic problem-solving are valued.
                            My goal is to contribute to impactful solutions across the supply chain while continuously advancing
                            my professional skills and industry knowledge.
                        </p>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default About;
