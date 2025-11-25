'use client';

import { motion } from 'framer-motion';
import styles from './OlfactoryPyramid.module.scss';

const OlfactoryPyramid = () => {
    return (
        <section className={styles.pyramid}>
            <h2 className={styles.pyramid__title}>Pirámide Olfativa</h2>
            <div className={styles.pyramid__container}>
                <motion.div
                    className={styles.pyramid__line}
                    initial={{ scaleY: 0 }}
                    whileInView={{ scaleY: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.5, ease: "easeInOut" }}
                />

                <motion.div
                    className={styles.pyramid__item}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.5 }}
                >
                    <div className={styles.pyramid__phase}>Salida</div>
                    <div className={styles.pyramid__note}>Bergamota Negra</div>
                    <div className={styles.pyramid__desc}>Frescura oscura y punzante.</div>
                </motion.div>

                <motion.div
                    className={styles.pyramid__item}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 1.0 }}
                >
                    <div className={styles.pyramid__phase}>Corazón</div>
                    <div className={styles.pyramid__note}>Iris de Florencia</div>
                    <div className={styles.pyramid__desc}>Maceración de 3 años. Polvoso y noble.</div>
                </motion.div>

                <motion.div
                    className={styles.pyramid__item}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 1.5 }}
                >
                    <div className={styles.pyramid__phase}>Fondo</div>
                    <div className={styles.pyramid__note}>Sándalo y Cuero</div>
                    <div className={styles.pyramid__desc}>La estela que permanece.</div>
                </motion.div>
            </div>
        </section>
    );
};

export default OlfactoryPyramid;
