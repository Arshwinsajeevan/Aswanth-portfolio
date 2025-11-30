import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, GraduationCap, Award } from 'lucide-react';

const Experience = () => {
    const work = [
        {
            role: 'Amazon Warehouse Associate',
            company: 'Mahindra Logistics Limited',
            period: '09/2024 - 01/2025',
            details: [
                'Receiving and unloading',
                'Sorting and RFID Scanning',
                'Product shipping'
            ]
        }
    ];

    const education = [
        {
            degree: 'Post Graduate Diploma In Supply Chain Excellence',
            institution: 'IMS Group of Institutions, Cochin',
            period: '2024-2025',
            details: 'Chartered Institute of Logistics and Transport (CILT UK International) Level 6'
        },
        {
            degree: 'Bachelor of Commerce in Cooperation',
            institution: 'Kannur University',
            period: '2020-2023',
            details: 'Course completed'
        }
    ];

    const certifications = [
        'Certificate in SAP',
        'Diploma in Computerised Financial Accounting (Tally, MS Excel, MS Word) 2022-2023'
    ];

    return (
        <section id="experience" className="section">
            <div className="container">
                <div style={{ display: 'flex', alignItems: 'center', marginBottom: '40px' }}>
                    <span style={{ fontSize: '1.5rem', color: 'var(--accent)', marginRight: '10px' }}>02.</span>
                    <h2 style={{ fontSize: '2rem', fontWeight: 'bold' }}>Where I've Worked & Studied</h2>
                    <div style={{ height: '1px', background: 'var(--text-secondary)', flex: 1, marginLeft: '20px', opacity: 0.3 }}></div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '40px' }}>

                    {/* Work Experience */}
                    <div>
                        <h3 style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px', color: 'var(--text-primary)' }}>
                            <Briefcase size={24} color="var(--accent)" /> Work Experience
                        </h3>
                        {work.map((job, index) => (
                            <motion.div
                                key={index}
                                className="glass"
                                style={{ padding: '20px', marginBottom: '20px' }}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                            >
                                <h4 style={{ fontSize: '1.2rem', color: 'var(--text-primary)' }}>{job.role}</h4>
                                <p style={{ color: 'var(--accent)', marginBottom: '5px' }}>{job.company}</p>
                                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '15px' }}>{job.period}</p>
                                <ul style={{ paddingLeft: '20px', color: 'var(--text-secondary)' }}>
                                    {job.details.map((detail, i) => (
                                        <li key={i} style={{ listStyleType: 'disc', marginBottom: '5px' }}>{detail}</li>
                                    ))}
                                </ul>
                            </motion.div>
                        ))}
                    </div>

                    {/* Education */}
                    <div>
                        <h3 style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px', color: 'var(--text-primary)' }}>
                            <GraduationCap size={24} color="var(--accent)" /> Education
                        </h3>
                        {education.map((edu, index) => (
                            <motion.div
                                key={index}
                                className="glass"
                                style={{ padding: '20px', marginBottom: '20px' }}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                            >
                                <h4 style={{ fontSize: '1.2rem', color: 'var(--text-primary)' }}>{edu.degree}</h4>
                                <p style={{ color: 'var(--accent)', marginBottom: '5px' }}>{edu.institution}</p>
                                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '15px' }}>{edu.period}</p>
                                <p style={{ color: 'var(--text-secondary)' }}>{edu.details}</p>
                            </motion.div>
                        ))}

                        {/* Certifications */}
                        <h3 style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px', marginTop: '40px', color: 'var(--text-primary)' }}>
                            <Award size={24} color="var(--accent)" /> Certifications
                        </h3>
                        <ul style={{ paddingLeft: '0' }}>
                            {certifications.map((cert, index) => (
                                <motion.li
                                    key={index}
                                    style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '10px',
                                        marginBottom: '10px',
                                        color: 'var(--text-secondary)'
                                    }}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                >
                                    <span style={{ color: 'var(--accent)' }}>▹</span> {cert}
                                </motion.li>
                            ))}
                        </ul>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default Experience;
