import React, { useEffect, useState } from "react";
import orderService from "../services/orderService";

function getStatus(order) {
  const sixHours = 6 * 60 * 60 * 1000;
  const placed = new Date(order.placedAt).getTime();
  const now = Date.now();
  if (order.status === "Cancelled") return "Cancelled";
  return now - placed >= sixHours ? "Delivered" : "Pending";
}

export default function OrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadOrders() {
      try {
        const all = await orderService.getAllOrders(); 
        const normalized = all.map((o) => ({
          ...o,
          derivedStatus: getStatus(o),
        }));
        setOrders(normalized);
      } catch (err) {
        console.error("Failed to load orders:", err);
      } finally {
        setLoading(false);
      }
    }
    loadOrders();
  }, []);

  if (loading) {
    return (
      <div style={{ padding: 20 }}>
        <h2>My Orders</h2>
        <p>Loading orders...</p>
      </div>
    );
  }

  if (!orders || orders.length === 0) {
    return (
      <div style={{ padding: 20 }}>
        <h2>My Orders</h2>
        <p>No orders yet.</p>
      </div>
    );
  }

  return (
    <div style={{ padding: 20, background: "#f9f9fb", minHeight: "90vh" }}>
      <h2 style={{ textAlign: "center", marginBottom: 20, color: "#333" }}>
        My Orders
      </h2>
      <div style={{ display: "grid", gap: 16, maxWidth: 900, margin: "0 auto" }}>
        {orders.map((order) => (
          <div
            key={order.id}
            style={{
              background: "#fff",
              border: "1px solid #eee",
              padding: 16,
              borderRadius: 12,
              boxShadow: "0 4px 10px rgba(0,0,0,0.05)",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                borderBottom: "1px solid #f0f0f0",
                paddingBottom: 10,
                marginBottom: 10,
              }}
            >
              <div>
                <strong>Order #{order.id}</strong>
                <div style={{ fontSize: 13, color: "#777" }}>
                  {new Date(order.placedAt).toLocaleString()}
                </div>
              </div>
              <div
                style={{
                  padding: "4px 10px",
                  borderRadius: 6,
                  background:
                    order.derivedStatus === "Delivered"
                      ? "#e6ffe6"
                      : order.derivedStatus === "Cancelled"
                      ? "#ffe6e6"
                      : "#fff7e6",
                  color:
                    order.derivedStatus === "Delivered"
                      ? "green"
                      : order.derivedStatus === "Cancelled"
                      ? "red"
                      : "#b58100",
                  fontWeight: 500,
                }}
              >
                {order.derivedStatus}
              </div>
            </div>

            <div>
              {order.items.map((it, i) => (
                <div
                  key={i}
                  style={{
                    display: "flex",
                    gap: 10,
                    alignItems: "center",
                    marginBottom: 10,
                  }}
                >
                  <img
                    src={it.image || it.imageUrl || ""}
                    alt={it.title}
                    style={{
                      width: 60,
                      height: 60,
                      objectFit: "contain",
                      background: "#fafafa",
                      borderRadius: 8,
                    }}
                  />
                  <div>
                    <div style={{ fontWeight: 500 }}>{it.title}</div>
                    <small>
                      {it.quantity} × ${it.price}
                    </small>
                  </div>
                </div>
              ))}
            </div>

            <hr />

            <div style={{ marginTop: 8, fontSize: 15, color: "#444" }}>
              <div>
                <strong>Total:</strong> ${order.total}
              </div>
              <div>
                <strong>Address:</strong> {order.address?.line1},{" "}
                {order.address?.city}
              </div>
              {order.promoCode && (
                <div>
                  <strong>Promo:</strong> {order.promoCode}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
