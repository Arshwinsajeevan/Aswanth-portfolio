import React from 'react';
import { motion } from 'framer-motion';

const Skills = () => {
    const coreSkills = [
        'Warehouse activities', 'Inventory management', 'Supply chain management',
        'EXIM Document, Incoterms', 'Procurement', 'Auditing and Compliance',
        'Data Management & ERP Systems', 'Order Management', 'Safety protocol',
        'Last Mile Delivery'
    ];

    const softSkills = [
        'Decision making', 'Leadership', 'Problem solver', 'Team work', 'Adaptability'
    ];

    const languages = [
        'English', 'Tamil (basic)', 'Hindi (basic)', 'Malayalam'
    ];

    const SkillTag = ({ skill, index }) => (
        <motion.span
            className="glass"
            style={{
                padding: '10px 20px',
                borderRadius: '20px',
                fontSize: '0.9rem',
                color: 'var(--accent)',
                border: '1px solid var(--accent)',
                display: 'inline-block',
                cursor: 'default'
            }}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            whileHover={{ scale: 1.1, backgroundColor: 'var(--accent)', color: 'var(--bg-primary)' }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.05 }}
        >
            {skill}
        </motion.span>
    );

    return (
        <section id="skills" className="section">
            <div className="container">
                <div style={{ display: 'flex', alignItems: 'center', marginBottom: '40px' }}>
                    <span style={{ fontSize: '1.5rem', color: 'var(--accent)', marginRight: '10px' }}>03.</span>
                    <h2 style={{ fontSize: '2rem', fontWeight: 'bold' }}>Skills & Expertise</h2>
                    <div style={{ height: '1px', background: 'var(--text-secondary)', flex: 1, marginLeft: '20px', opacity: 0.3 }}></div>
                </div>

                <div style={{ marginBottom: '40px' }}>
                    <h3 style={{ fontSize: '1.5rem', marginBottom: '20px', color: 'var(--text-primary)' }}>Core Skills</h3>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '15px' }}>
                        {coreSkills.map((skill, index) => (
                            <SkillTag key={index} skill={skill} index={index} />
                        ))}
                    </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '40px' }}>
                    <div>
                        <h3 style={{ fontSize: '1.5rem', marginBottom: '20px', color: 'var(--text-primary)' }}>Soft Skills</h3>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '15px' }}>
                            {softSkills.map((skill, index) => (
                                <SkillTag key={index} skill={skill} index={index} />
                            ))}
                        </div>
                    </div>

                    <div>
                        <h3 style={{ fontSize: '1.5rem', marginBottom: '20px', color: 'var(--text-primary)' }}>Languages</h3>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '15px' }}>
                            {languages.map((skill, index) => (
                                <SkillTag key={index} skill={skill} index={index} />
                            ))}
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default Skills;
