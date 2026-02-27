import axiosInstance from "./axiosInstance";
import { API_URLS } from "./apiUrls";

export const getWishlist = async () => {
  const res = await axiosInstance.get(
    API_URLS.WISHLIST.GET
  );
  return res.data;
};

export const addToWishlist = async (
  courseId: string
) => {
  const res = await axiosInstance.post(
    API_URLS.WISHLIST.ADD(courseId)
  );
  return res.data;
};

export const removeFromWishlist = async (
  courseId: string
) => {
  const res = await axiosInstance.delete(
    API_URLS.WISHLIST.REMOVE(courseId)
  );
  return res.data;
};