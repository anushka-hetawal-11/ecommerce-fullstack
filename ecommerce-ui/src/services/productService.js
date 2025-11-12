import API from "./api";

const FALLBACK_IMG = "https://dummyimage.com/300x300/cccccc/000000.jpg&text=No+Image";

const normalize = (p) => ({
  ...p,
  imageUrl: p.image_url || p.imageUrl || p.image || FALLBACK_IMG,
  image: p.image_url || p.imageUrl || p.image || FALLBACK_IMG,
});

const productService = {
  async getAll() {
    const res = await API.get("/products");
    return res.data.map(normalize);
  },

  async getById(id) {
    const res = await API.get(`/products/${id}`);
    return normalize(res.data);
  },

  async getByCategory(category) {
    const res = await API.get(`/products/category/${encodeURIComponent(category)}`);
    return res.data.map(normalize);
  },
};

export default productService;
