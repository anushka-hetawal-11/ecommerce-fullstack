import React, { useEffect, useState } from 'react';
import ProductList from '../components/ProductList';
import productService from '../services/productService';

export default function HomePage() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    productService.getAll()
      .then((data) => {
        if (mounted) setProducts(data || []);
      })
      .catch((e) => console.error(e))
      .finally(() => mounted && setLoading(false));
    return () => { mounted = false; };
  }, []);

  const categories = ['all', ...new Set(products.map(p => p.category))];

  const displayProducts = products.filter(p => {
    const matchSearch = p.title.toLowerCase().includes(search.toLowerCase());
    const matchCategory = category === 'all' || p.category === category;
    return matchSearch && matchCategory;
  });

  return (
  <div style={{ padding: 20 }}>
<div
  style={{
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 20,
    marginBottom: 30,
    marginLeft:40,
    marginRight:40,
    flexWrap: 'nowrap',  
  }}
>
  <input
    value={search}
    onChange={(e) => setSearch(e.target.value)}
    placeholder="Search products..."
    style={{
      padding: '10px 14px',
      width: 3750,
      border: '1px solid #ccc',
      borderRadius: 8,
      fontSize: '1rem',
      boxShadow: '0 1px 4px rgba(0,0,0,0.08)',
      outline: 'none',
      transition: 'all 0.2s ease',
    }}
    onFocus={(e) =>
      (e.target.style.boxShadow = '0 0 6px #463f3a')
    }
    onBlur={(e) => (e.target.style.boxShadow = '0 1px 4px rgba(0,0,0,0.08)')}
  />

  <select
    value={category}
    onChange={(e) => setCategory(e.target.value)}
    style={{
      padding: '10px 14px',
      border: '1px solid #ccc',
      borderRadius: 8,
      fontSize: '1rem',
      minWidth: 100,
      boxShadow: '0 1px 4px rgba(0,0,0,0.08)',
      outline: 'none',
      cursor: 'pointer',
      transition: 'all 0.2s ease',
    }}
    onFocus={(e) =>
      (e.target.style.boxShadow = '0 0 6px #463f3a')
    }
    onBlur={(e) => (e.target.style.boxShadow = '0 1px 4px rgba(0,0,0,0.08)')}
  >
    {categories.map((c, idx) => (
      <option key={idx} value={c}>
        {c === 'all' ? 'All Categories' : c}
      </option>
    ))}
  </select>
</div>



    {loading ? (
      <p style={{ textAlign: 'center' }}>Loading products...</p>
    ) : displayProducts.length === 0 ? (
      <p style={{ textAlign: 'center' }}>No products found.</p>
    ) : (
      <ProductList products={displayProducts} />
    )}
  </div>
);
}
