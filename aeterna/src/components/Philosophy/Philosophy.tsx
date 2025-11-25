'use client';

import { motion } from 'framer-motion';
import styles from './Philosophy.module.scss';

const Philosophy = () => {
    return (
        <section className={styles.philosophy}>
            <div className={styles.philosophy__container}>
                <motion.p
                    className={styles.philosophy__text}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    "No vendemos un olor. Vendemos el <span>silencio</span> que queda cuando te vas."
                </motion.p>
                <motion.p
                    className={styles.philosophy__subtext}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                >
                    Diseñado para quienes entienden que el verdadero lujo es invisible.
                </motion.p>
            </div>
        </section>
    );
};

export default Philosophy;
