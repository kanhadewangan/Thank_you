"use client";

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './thank-you.css';

const ParticleSystem = () => {
    const [particles, setParticles] = useState<any[]>([]);

    useEffect(() => {
        const newParticles = Array.from({ length: 30 }).map((_, i) => ({
            id: i,
            size: Math.random() * 4 + 1,
            left: `${Math.random() * 100}%`,
            duration: 6 + Math.random() * 10,
            delay: Math.random() * 10,
            blur: Math.random() * 1,
        }));
        setParticles(newParticles);
    }, []);

    return (
        <div className="particles">
            {particles.map((p) => (
                <div
                    key={p.id}
                    className="particle"
                    style={{
                        width: `${p.size}px`,
                        height: `${p.size}px`,
                        left: p.left,
                        animationDuration: `${p.duration}s`,
                        animationDelay: `${p.delay}s`,
                        filter: `blur(${p.blur}px)`,
                    }}
                />
            ))}
        </div>
    );
};

const ThankYou = () => {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15,
                delayChildren: 0.2,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 24 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.8, ease: "easeOut" as const },
        },
    };

    return (
        <div className="thank-you-body">
            <div className="bg-canvas" />
            <div className="orb-ring" />
            <ParticleSystem />

            <motion.div
                className="container"
                initial="hidden"
                animate="visible"
                variants={containerVariants}
            >
                <motion.div className="badge" variants={itemVariants}>
                    ✦ Birthday Gratitude ✦
                </motion.div>

                <motion.h1 className="thank-you-h1" variants={itemVariants}>
                    Thank You All
                </motion.h1>

                <motion.p className="subtitle" variants={itemVariants}>
                    From the bottom of my heart
                </motion.p>

                <motion.div className="divider" variants={itemVariants} />

                <motion.p className="message" variants={itemVariants}>
                    Today I am overwhelmed with <em>gratitude and joy</em>. Every wish, every word, every smile you shared with me made this day truly unforgettable. You are the reason this celebration feels so beautiful.
                </motion.p>

                <motion.div className="quote-card" variants={itemVariants}>
                    <p className="quote-text">
                        "The greatest gift of life is friendship, and I have received it."
                    </p>
                    <p className="quote-author">— Hubert H. Humphrey</p>
                </motion.div>

                <motion.div className="names-grid" variants={itemVariants}>
                    <span className="name-tag" style={{ animationDelay: '0.3s' }}>Family ♥</span>
                    <span className="name-tag" style={{ animationDelay: '0.9s' }}>Close Friends</span>
                    <span className="name-tag" style={{ animationDelay: '0.3s' }}>Colleagues</span>
                    <span className="name-tag" style={{ animationDelay: '0.9s' }}>Old Friends</span>
                    <span className="name-tag" style={{ animationDelay: '0.3s' }}>Everyone Who Wished Me</span>
                    <span className="name-tag" style={{ animationDelay: '0.9s' }}>You ✦</span>
                </motion.div>

                <motion.p className="footer-note" variants={itemVariants}>
                    With love &amp; light — always
                </motion.p>
            </motion.div>
        </div>
    );
};

export default ThankYou;
