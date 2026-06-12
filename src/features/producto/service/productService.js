import axios from "axios";

const BASE_URL = "https://api.escuelajs.co/api/v1";

export async function getProducts(limit = 12) {
  const { data } = await axios.get(`${BASE_URL}/products`, { params: { limit } });
  return data;
}

export async function getProductById(id) {
  const { data } = await axios.get(`${BASE_URL}/products/${id}`);
  return data;
}
