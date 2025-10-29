import { BASE_URL } from "@/constants/baseUrl";
import axios from "axios";

export const axiosInstance = axios.create({
  baseURL: BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

export default axiosInstance;
