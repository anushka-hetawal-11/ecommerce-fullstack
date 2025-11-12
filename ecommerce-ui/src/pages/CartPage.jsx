import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeFromCart, updateQuantity, clearCart } from '../redux/slices/cartSlice';
import orderService from '../services/orderService';
import { createOrderAsync } from '../redux/slices/orderSlice';
import { useNavigate } from 'react-router-dom';

export default function CartPage() {
  const cart = useSelector((s) => s.cart.items);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [promo, setPromo] = useState('');
  const [promoError, setPromoError] = useState('');
  const [appliedPromo, setAppliedPromo] = useState(null);
  const [address, setAddress] = useState({ name: '', line1: '', city: '', phone: '' });
  const [placing, setPlacing] = useState(false);

  const subtotal = cart.reduce((s, it) => s + it.product.price * it.quantity, 0);
  const discount = appliedPromo ? (subtotal * (appliedPromo.discountPercent || 0) / 100) : 0;
  const grandTotal = +(subtotal - discount).toFixed(2);

  const applyPromo = async () => {
    setPromoError('');
    try {
      const promoObj = await orderService.validatePromo(promo.trim());
      if (!promoObj) {
        setPromoError('Invalid or expired promo code');
      } else {
        setAppliedPromo(promoObj);
      }
    } catch (e) {
      setPromoError('Error validating promo');
    }
  };


const handleCheckout = async () => {
  if (cart.length === 0) {
    alert("Your cart is empty.");
    return;
  }

  if (!address.name || !address.line1 || !address.city || !address.phone) {
    alert("Please fill in all address fields.");
    return;
  }

  setPlacing(true);

  try {
    const orderInput = {
      items: cart.map(it => ({
        productId: it.product.id,
        title: it.product.title,
        price: it.product.price,
        quantity: it.quantity,
        imageUrl: it.product.image || it.product.imageUrl || "",
      })),
      address: {
        name: address.name,
        line1: address.line1,
        city: address.city,
        phone: address.phone,
      },
      promoCode: appliedPromo ? appliedPromo.code : null,
      total: grandTotal,
    };

    const createdOrder = await orderService.createOrder(orderInput);
    
    dispatch(clearCart());
    
    alert("Order placed successfully!");
    navigate("/orders");

  } catch (error) {
    console.error("Failed to place order:", error.response?.data || error.message);
    alert("Failed to place order. Please try again.");
  } finally {
    setPlacing(false);
  }
};

  return (
    <div style={{ padding: 20 }}>
      <h2>Cart</h2>

      {cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 20 }}>
          <div>
            {cart.map(it => (
              <div
                key={it.product.id}
                style={{
                  display: 'flex',
                  gap: 12,
                  alignItems: 'center',
                  borderBottom: '1px solid #eee',
                  padding: '12px 0',
                }}
              >
                <img
                  src={it.product.image}
                  alt={it.product.title}
                  style={{ width: 80, height: 80, objectFit: 'contain' }}
                />
                <div style={{ flex: 1 }}>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                    }}
                  >
                    <strong>{it.product.title}</strong>

                    <button
                      onClick={() => dispatch(removeFromCart(it.product.id))}
                      style={{
                        background: '#fff',
                        border: '1px solid #ff6f61',
                        color: '#ff6f61',
                        borderRadius: 6,
                        padding: '4px 10px',
                        cursor: 'pointer',
                        fontWeight: 500,
                        transition: 'all 0.3s ease',
                      }}
                      onMouseOver={(e) => {
                        e.target.style.background = '#ff6f61';
                        e.target.style.color = '#fff';
                      }}
                      onMouseOut={(e) => {
                        e.target.style.background = '#fff';
                        e.target.style.color = '#ff6f61';
                      }}
                    >
                      Remove
                    </button>
                  </div>

                  <div
                    style={{
                      marginTop: 8,
                      display: 'flex',
                      alignItems: 'center',
                      gap: 6,
                    }}
                  >
                    <button
                      onClick={() =>
                        dispatch(updateQuantity({
                          id: it.product.id,
                          quantity: Math.max(1, it.quantity - 1),
                        }))
                      }
                      style={{
                        background: '#fff',
                        border: '1px solid #ccc',
                        color: '#333',
                        width: 32,
                        height: 32,
                        borderRadius: 6,
                        fontWeight: 600,
                        cursor: 'pointer',
                        transition: 'all 0.2s ease',
                      }}
                      onMouseOver={(e) => (e.target.style.background = '#f0f0f0')}
                      onMouseOut={(e) => (e.target.style.background = '#fff')}
                    >
                      −
                    </button>

                    <span
                      style={{
                        display: 'inline-block',
                        minWidth: 30,
                        textAlign: 'center',
                        border: '1px solid #ddd',
                        borderRadius: 6,
                        background: '#fafafa',
                        padding: '4px 0',
                        fontWeight: 600,
                      }}
                    >
                      {it.quantity}
                    </span>

                    <button
                      onClick={() =>
                        dispatch(updateQuantity({
                          id: it.product.id,
                          quantity: it.quantity + 1,
                        }))
                      }
                      style={{
                        background: '#fff',
                        border: '1px solid #ccc',
                        color: '#333',
                        width: 32,
                        height: 32,
                        borderRadius: 6,
                        fontWeight: 600,
                        cursor: 'pointer',
                        transition: 'all 0.2s ease',
                      }}
                      onMouseOver={(e) => (e.target.style.background = '#f0f0f0')}
                      onMouseOut={(e) => (e.target.style.background = '#fff')}
                    >
                      +
                    </button>
                  </div>

                  <div style={{ marginTop: 8, fontWeight: 600 }}>
                    ${(it.product.price * it.quantity).toFixed(2)}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <aside style={{ border: '1px solid #eee', padding: 16, borderRadius: 8 }}>
            <h3>Summary</h3>
            <p>Subtotal: ${subtotal.toFixed(2)}</p>

            <div style={{ marginTop: 8 }}>
              <input
                placeholder="Promo code"
                value={promo}
                onChange={(e) => setPromo(e.target.value)}
                style={{
                  padding: 8,
                  width: '65%',
                  border: '1px solid #ccc',
                  borderRadius: 6,
                }}
              />
              <button
                onClick={applyPromo}
                style={{
                  marginLeft: 8,
                  background: '#ff6f61',
                  color: '#fff',
                  border: 'none',
                  padding: '8px 14px',
                  borderRadius: 6,
                  cursor: 'pointer',
                }}
              >
                Apply
              </button>
              {promoError && (
                <div style={{ color: 'red', marginTop: 8 }}>{promoError}</div>
              )}
              {appliedPromo && (
                <div style={{ color: 'green', marginTop: 8 }}>
                  Applied: {appliedPromo.code} ({appliedPromo.discountPercent}% off)
                </div>
              )}
            </div>

            <hr style={{ margin: '16px 0' }} />

            <div>
              <h4>Delivery Address</h4>
              <input
                value={address.name}
                onChange={(e) =>
                  setAddress({ ...address, name: e.target.value })
                }
                placeholder="Name"
                style={{ marginBottom: 8, padding: 8, width: '100%', borderRadius: 6, border: '1px solid #ddd' }}
              />
              <input
                value={address.line1}
                onChange={(e) =>
                  setAddress({ ...address, line1: e.target.value })
                }
                placeholder="Address line"
                style={{ marginBottom: 8, padding: 8, width: '100%', borderRadius: 6, border: '1px solid #ddd' }}
              />
              <input
                value={address.city}
                onChange={(e) =>
                  setAddress({ ...address, city: e.target.value })
                }
                placeholder="City"
                style={{ marginBottom: 8, padding: 8, width: '100%', borderRadius: 6, border: '1px solid #ddd' }}
              />
              <input
                value={address.phone}
                onChange={(e) =>
                  setAddress({ ...address, phone: e.target.value })
                }
                placeholder="Phone"
                style={{ marginBottom: 8, padding: 8, width: '100%', borderRadius: 6, border: '1px solid #ddd' }}
              />
            </div>

            <div style={{ marginTop: 12 }}>
              <p>
                <strong>Total: ${grandTotal}</strong>
              </p>
              <button
                disabled={placing || cart.length === 0 || !address.name || !address.line1}
                onClick={handleCheckout}
                style={{
                  padding: '10px 14px',
                  background: '#007bff',
                  color: '#fff',
                  border: 'none',
                  borderRadius: 6,
                  width: '100%',
                  fontWeight: 600,
                  cursor: placing ? 'not-allowed' : 'pointer',
                }}
              >
                {placing ? 'Placing...' : 'Checkout'}
              </button>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
