import axios from "axios";

const api = axios.create({
  baseURL: "https://planify-backend-yysz.onrender.com/api",
});
export default api;
