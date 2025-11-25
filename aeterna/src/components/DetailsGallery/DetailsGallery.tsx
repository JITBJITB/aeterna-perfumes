'use client';

import styles from './DetailsGallery.module.scss';

const details = [
    {
        id: 1,
        title: 'Peso Escultórico',
        text: 'Vidrio soplado de alta densidad.',
        image: 'https://placehold.co/600x600/1a1a1a/c5a059?text=Vidrio+Soplado',
    },
    {
        id: 2,
        title: 'Ingeniería de Bruma',
        text: 'Dispersión perfecta. Invisible.',
        image: 'https://placehold.co/600x600/1a1a1a/c5a059?text=Atomizador',
    },
    {
        id: 3,
        title: 'Cierre Magnético',
        text: 'El sonido del silencio.',
        image: 'https://placehold.co/600x600/1a1a1a/c5a059?text=Tapa+Magnetica',
    },
];

const DetailsGallery = () => {
    return (
        <section className={styles.gallery}>
            <div className={styles.gallery__grid}>
                {details.map((item) => (
                    <div key={item.id} className={styles.gallery__item}>
                        <img src={item.image} alt={item.title} className={styles.gallery__image} />
                        <div className={styles.gallery__overlay}>
                            <h3 className={styles.gallery__title}>{item.title}</h3>
                            <p className={styles.gallery__text}>{item.text}</p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default DetailsGallery;
