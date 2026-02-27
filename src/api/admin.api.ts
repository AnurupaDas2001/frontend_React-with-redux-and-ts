import axiosInstance from "./axiosInstance";
import { API_URLS } from "./apiUrls";

export const getAdminDashboard = async () => {
  const res = await axiosInstance.get(API_URLS.ADMIN.DASHBOARD);
  return res.data;
};

export const getAllUsers = async () => {
  const res = await axiosInstance.get(API_URLS.ADMIN.USERS);
  return res.data;
};

export const updateUserRole = async (id: string, role: string) => {
  const res = await axiosInstance.put(
    API_URLS.ADMIN.UPDATE_ROLE(id),
    { role }
  );
  return res.data;
};

export const deleteUser = async (id: string) => {
  const res = await axiosInstance.delete(
    API_URLS.ADMIN.DELETE_USER(id)
  );
 
  return res.data;
};