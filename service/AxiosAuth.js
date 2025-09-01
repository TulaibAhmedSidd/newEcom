import { useAuth } from "@clerk/nextjs";
import axios from "axios";

// Accept a function that returns a Promise for the token
export const AxiosAuth = () => {
  const instance = axios.create();
  const { getToken } = useAuth()

  instance.interceptors.request.use(
    async (config) => {
      const token = await getToken();
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    },
    (error) => Promise.reject(error)
  );

  return instance;
};