import React from 'react';
import styles from './ProductCard.module.css';
import { Product } from '../../types/types';

interface ProductCardProps {
  product: Product;
  theme: string;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, theme }) => {
  return (
    <div className={`${styles.card} ${styles[theme]}`}>
      <div className={styles.imageContainer}>
        <img 
          src={product.image} 
          alt={product.title} 
          className={styles.image}
          loading="lazy" // Optional: improves loading performance
        />
      </div>
      <div className={styles.content}>
        <h3 className={styles.title}>{product.title}</h3>
        <p className={styles.price}>${product.price.toFixed(2)}</p>
        <p className={styles.description}>{product.description}</p>
        <button className={styles.button}>Add to Cart</button>
      </div>
    </div>
  );
};

export default ProductCard;