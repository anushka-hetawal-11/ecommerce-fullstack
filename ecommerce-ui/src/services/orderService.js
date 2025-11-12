import API from "./api";

const orderService = {
  async validatePromo(code) {
    if (!code) return null;
    try {
      const res = await API.get(`/promos/validate?code=${encodeURIComponent(code)}`);
      return res.data;
    } catch (error) {
      console.error("Promo validation failed:", error);
      return null;
    }
  },

  async createOrder(orderInput) {
    const payload = {
      items: orderInput.items.map(item => ({
        productId: item.productId,
        title: item.title,
        quantity: item.quantity,
        price: item.price,
        imageUrl: item.imageUrl || "",
      })),
      address: orderInput.address,
      promoCode: orderInput.promoCode,
      total: orderInput.total,
    };

    try {
      const res = await API.post("/orders", payload);
      return res.data;
    } catch (error) {
      console.error("Order creation failed:", error.response?.data || error.message);
      throw error;
    }
  },

  async getAllOrders() {
    try {
      const res = await API.get("/orders");
      return res.data.map(order => ({
        ...order,
        items: order.items.map(it => ({
          ...it,
          image: it.imageUrl || "",
        })),
      }));
    } catch (error) {
      console.error("Failed to fetch orders:", error);
      return [];
    }
  },
};

export default orderService;