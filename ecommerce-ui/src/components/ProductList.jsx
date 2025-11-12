import React from 'react';
import ProductCard from './ProductCard';
import './ProductList.css';

export default function ProductList({ products }) {
  if (!products) return null;

  const byCategory = products.reduce((acc, product) => {
    acc[product.category] = acc[product.category] || [];
    acc[product.category].push(product);
    return acc;
  }, {});

  return (
    <div className="product-list">
      {Object.keys(byCategory).map((category) => (
        <section key={category} className="category-section">
          <h2 className="category-title">{category}</h2>
          <div className="product-grid">
            {byCategory[category].map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

