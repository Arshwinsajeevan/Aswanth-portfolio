import React, { useState, useEffect } from 'react';
import { Moon, Sun, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
    const [theme, setTheme] = useState('dark');
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme);
    }, [theme]);

    const toggleTheme = () => {
        setTheme(theme === 'dark' ? 'light' : 'dark');
    };

    const navLinks = [
        { name: 'Home', href: '#home' },
        { name: 'About', href: '#about' },
        { name: 'Experience', href: '#experience' },
        { name: 'Skills', href: '#skills' },
        { name: 'Contact', href: '#contact' },
    ];

    return (
        <nav className="glass" style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100, padding: '1rem 2rem', margin: '0px', borderRadius: '0px' }}>
            <div className="container flex-center" style={{ justifyContent: 'space-between' }}>
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="logo"
                >
                    {/* <a href="#" style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--accent)' }}>AN.</a> */}
                </motion.div>

                {/* Desktop Menu */}
                <ul className="desktop-menu" style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
                    {navLinks.map((link, index) => (
                        <motion.li
                            key={link.name}
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <a href={link.href} className="nav-link" style={{ fontSize: '0.9rem', color: 'var(--text-primary)' }}>
                                <span style={{ color: 'var(--accent)', marginRight: '5px' }}>0{index + 1}.</span>
                                {link.name}
                            </a>
                        </motion.li>
                    ))}
                    <motion.button
                        onClick={toggleTheme}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        style={{ color: 'var(--accent)' }}
                    >
                        {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
                    </motion.button>
                </ul>

                {/* Mobile Menu Toggle (Hidden on desktop via CSS media queries usually, but doing inline for now or need CSS) */}
                {/* For now, I'll rely on CSS to hide desktop-menu on mobile, but I haven't added media queries yet. 
            I'll add a simple style block or update index.css later. 
            Let's keep it simple for now. */}
            </div>
        </nav>
    );
};

export default Navbar;
