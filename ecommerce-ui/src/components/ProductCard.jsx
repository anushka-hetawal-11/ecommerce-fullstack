import React from 'react';
import { Link } from 'react-router-dom';
import './ProductCard.css';
import { useDispatch } from 'react-redux';
import { addToCart } from '../redux/slices/cartSlice';

export default function ProductCard({ product }) {
  const dispatch = useDispatch();

  const handleAdd = (e) => {
    e.preventDefault();
    dispatch(addToCart({ product, quantity: 1 }));
  };

  if (!product) return null;

  const imageSrc =
  product.imageUrl && product.imageUrl.startsWith("http")
    ? product.imageUrl
    : "https://images.unsplash.com/photo-1585386959984-a41552231693?auto=format&fit=crop&w=300&q=80";


  return (
    <div className="product-card">
      <Link to={`/product/${product.id}`} className="product-link">
        <div className="product-image-wrap">
          <img
            src={imageSrc}
            alt={product.title}
            className="product-image"
            onError={(e) => (e.target.src = "https://dummyimage.com/300x300/cccccc/000000.jpg&text=No+Image")}
          />
        </div>
        <div className="product-body">
          <h3 className="product-title">{product.title}</h3>
          <p className="product-price">${product.price}</p>
        </div>
      </Link>

      <div className="card-actions">
        <button className="btn-add" onClick={handleAdd}>
          Add to cart
        </button>
      </div>
    </div>
  );
}
