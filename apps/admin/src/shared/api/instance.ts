import axios from "axios";
import { readAdminSession } from "../model/adminSession";

// 개발 환경에서는 Vite proxy(/api)를 거치도록 baseURL을 비운다.
export const adminApi = axios.create({
  baseURL: import.meta.env.DEV ? undefined : import.meta.env.VITE_API_URL,
});

export const getAdminAccessToken = () => readAdminSession()?.accessToken ?? null;
