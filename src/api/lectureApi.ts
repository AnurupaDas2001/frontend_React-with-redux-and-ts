import axiosInstance from "./axiosInstance";
import { API_URLS } from "./apiUrls";

// Get lectures for a course
export const getCourseLectures = async (courseId: string) => {
  const res = await axiosInstance.get(
    API_URLS.LECTURES.GET(courseId)
  );
  return res.data;
};