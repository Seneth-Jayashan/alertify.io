import axios from "axios";

export const apiClient = axios.create({
  baseURL: process.env.API_BASE_URL,
  timeout: 15000,
  headers: {
    "x-worker-secret": process.env.WORKER_SECRET,
    "Content-Type": "application/json",
  },
});
