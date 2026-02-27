import axiosInstance from "./axiosInstance";
import { API_URLS } from "./apiUrls";

export const enrollInCourse = async (courseId: string) => {
  const res = await axiosInstance.post(
    API_URLS.ENROLLMENTS.ENROLL(courseId)
  );
  return res.data;
};

export const getMyCourses = async () => {
  const res = await axiosInstance.get(
    API_URLS.ENROLLMENTS.MY_COURSES
  );
  return res.data;
};