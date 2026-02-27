import axiosInstance from "./axiosInstance";
import { API_URLS } from "./apiUrls";

export const loginUser = async (data: {
  email: string;
  password: string;
}) => {
  const response = await axiosInstance.post(API_URLS.AUTH.LOGIN, data);
  return response.data;
};

export const registerUser = async (data: {
  name: string;
  email: string;
  password: string;
}) => {
  const response = await axiosInstance.post(API_URLS.AUTH.REGISTER, data);
  return response.data;
};