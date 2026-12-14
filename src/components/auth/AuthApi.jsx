import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

export const signupUser = async (payload) => {
  const { data } = await api.post("/auth/signup", payload);
  return data;
};

export const verifyOtpUser = async (payload) => {
  const { data } = await api.post("/auth/verify-otp", payload);
  return data;
};

export const resendOtpUser = async (payload) => {
  const { data } = await api.post("/auth/resend-otp", payload);
  return data;
};

export const loginUser = async (payload) => {
  const { data } = await api.post("/auth/login", payload);
  return data;
};

export const forgotPasswordUser = async (payload) => {
  const { data } = await api.post("/auth/forgot-password", payload);
  return data;
};

export const resetPasswordUser = async (payload) => {
  const { data } = await api.post("/auth/reset-password", payload);
  return data;
};
