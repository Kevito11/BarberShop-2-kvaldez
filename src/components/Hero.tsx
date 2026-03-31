import { motion } from 'framer-motion';
import logo from '../assets/Logo.png';

export default function Hero() {
    return (
        <section className="hero">
            <div className="hero-overlay" style={{ opacity: 0.8 }}></div>

            <div className="container hero-content">
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8 }}
                    className="hero-logo-container"
                >
                    <img src={logo} alt="Tigre Barbershop Logo" className="hero-logo" />
                </motion.div>
                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                >
                    TIGRE BARBERSHOP
                </motion.h1>
                <motion.p
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                >
                    MAESTRÍA Y TRADICIÓN EN CADA CORTE
                </motion.p>

            </div>
        </section>
    );
}
