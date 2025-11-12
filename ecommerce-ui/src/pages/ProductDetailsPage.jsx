import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import productService from '../services/productService';
import { useDispatch } from 'react-redux';
import { addToCart } from '../redux/slices/cartSlice';

export default function ProductDetailsPage() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const dispatch = useDispatch();

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    productService
      .getById(id)
      .then((data) => mounted && setProduct(data))
      .catch((e) => console.error(e))
      .finally(() => mounted && setLoading(false));
    return () => {
      mounted = false;
    };
  }, [id]);

  const handleAdd = () => {
    dispatch(addToCart({ product, quantity: 1 }));
  };

  if (loading) return <h2 style={{ padding: 20 }}>Loading...</h2>;
  if (!product) return <h2 style={{ padding: 20 }}>Product not found.</h2>;

  const imageSrc =
  product.image_url ||
  product.imageUrl ||
  product.image ||
  "https://dummyimage.com/400x400/cccccc/000000.jpg&text=No+Image";


  return (
    <div style={{ padding: 20, display: 'flex', gap: 24, flexWrap: 'wrap' }}>
      <div style={{ flex: '0 0 260px' }}>
        <img
          src={imageSrc}
          alt={product.title}
          style={{ width: '100%', maxWidth: 300, objectFit: 'contain' }}
          onError={(e) => (e.target.src = "https://dummyimage.com/400x400/cccccc/000000.jpg&text=No+Image")}
        />
      </div>

      <div style={{ flex: 1, minWidth: 260 }}>
        <h2>{product.title}</h2>
        <p>
          <strong>Category:</strong> {product.category}
        </p>
        <p style={{ lineHeight: 1.5 }}>{product.description}</p>
        <h3>${product.price}</h3>

        <div style={{ marginTop: 12 }}>
          <button
            onClick={handleAdd}
            style={{
              padding: '10px 14px',
              background: '#ff6f61',
              color: '#fff',
              border: 'none',
              borderRadius: 6,
              cursor: 'pointer',
            }}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
