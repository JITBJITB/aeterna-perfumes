'use client';

import { motion } from 'framer-motion';
import styles from './Hero.module.scss';

const HeroSection = () => {
    return (
        <section className={styles.hero}>
            <div className={styles['hero__video-container']}>
                <video autoPlay loop muted playsInline>
                    <source src="https://videos.pexels.com/video-files/6774656/6774656-uhd_2560_1440_25fps.mp4" type="video/mp4" />
                    Your browser does not support the video tag.
                </video>
            </div>

            <div className={styles.hero__content}>
                <motion.h1
                    className={styles.hero__title}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1.2, ease: 'easeOut', delay: 0.5 }}
                >
                    AETERNA. La memoria de lo invisible.
                </motion.h1>

                <motion.p
                    className={styles.hero__subtitle}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, ease: 'easeOut', delay: 1.2 }}
                >
                    No es un perfume. Es el aura de quien no necesita presentación.
                </motion.p>
            </div>
        </section>
    );
};

export default HeroSection;
