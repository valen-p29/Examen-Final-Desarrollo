import axios from "axios";

const BASE_URL = "https://api.escuelajs.co/api/v1";

export async function getUsers(limit = 12) {
  const { data } = await axios.get(`${BASE_URL}/users`, { params: { limit } });
  return data;
}
