import axiosInstance from "./axiosInstance";
import { API_URLS } from "./apiUrls";

// Get reviews
export const getCourseReviews = async (courseId: string) => {
  const res = await axiosInstance.get(
    API_URLS.REVIEWS.BASE(courseId)
  );
  return res.data;
};

// Create review
export const createReview = async (
  courseId: string,
  data: { rating: number; comment: string }
) => {
  const res = await axiosInstance.post(
    API_URLS.REVIEWS.BASE(courseId),
    data
  );
  return res.data;
};