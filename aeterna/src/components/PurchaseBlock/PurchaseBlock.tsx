'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import styles from './PurchaseBlock.module.scss';

const PurchaseBlock = () => {
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');

    const handlePurchase = async (product: 'full' | 'discovery') => {
        setLoading(true);
        setMessage('');

        if (product === 'full') {
            // Logic to validate discount if they bought discovery set previously
            try {
                const response = await fetch('http://localhost:3001/api/validate-discount', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({ userId: 'mock-user-id' }), // Mock user ID
                });

                const data = await response.json();
                if (data.discountApplied) {
                    setMessage(`¡Descuento aplicado! Precio final: $${280 - 45}`);
                } else {
                    setMessage('Añadido al carrito: $280');
                }
            } catch (error) {
                console.error('Error validating discount:', error);
                setMessage('Añadido al carrito: $280');
            }
        } else {
            setMessage('Discovery Set añadido. ¡Te descontaremos esto si compras la botella después!');
        }
        setLoading(false);
    };

    return (
        <section className={styles.purchase}>
            <div className={styles.purchase__container}>
                {/* Full Bottle Column */}
                <motion.div
                    className={`${styles.purchase__column} ${styles['purchase__column--hero']}`}
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <h3 className={styles.purchase__title}>AETERNA 100ml</h3>
                    <p className={styles.purchase__description}>
                        La experiencia completa. Frasco de vidrio soplado, tapa magnética y la esencia que define tu presencia.
                    </p>
                    <span className={styles.purchase__price}>$280 USD</span>
                    <button
                        className={`${styles.purchase__button} ${styles['purchase__button--primary']}`}
                        onClick={() => handlePurchase('full')}
                        disabled={loading}
                    >
                        {loading ? 'Procesando...' : 'Adquirir Aeterna'}
                    </button>
                    {message && <p className={styles.purchase__disclaimer}>{message}</p>}
                </motion.div>

                {/* Discovery Set Column */}
                <motion.div
                    className={styles.purchase__column}
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                >
                    <h3 className={styles.purchase__title}>Discovery Set</h3>
                    <p className={styles.purchase__description}>
                        La duda es parte del deseo. Prueba AETERNA en formato viaje (3x2ml) antes de comprometerte.
                    </p>
                    <span className={styles.purchase__price}>$45 USD</span>
                    <button
                        className={styles.purchase__button}
                        onClick={() => handlePurchase('discovery')}
                        disabled={loading}
                    >
                        Comprar Discovery Set
                    </button>
                    <p className={styles.purchase__disclaimer}>
                        "Prueba el set primero. Si te enamoras, descontamos estos $45 de tu botella grande."
                    </p>
                </motion.div>
            </div>
        </section>
    );
};

export default PurchaseBlock;
