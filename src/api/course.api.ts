import axiosInstance from "./axiosInstance";
import { API_URLS } from "./apiUrls";

export const getAllCourses = async () => {
  const res = await axiosInstance.get(API_URLS.COURSES.GET_ALL);
//   console.log("response",res.data)
  return res.data;
};

export const getCourseById = async (id: string) => {
  const res = await axiosInstance.get(API_URLS.COURSES.GET_BY_ID(id));
  return res.data;
};

export const createCourse = async (data: any) => {
  const res = await axiosInstance.post(API_URLS.COURSES.CREATE, data);
  return res.data;
};

export const updateCourse = async (id: string, data: any) => {
  const res = await axiosInstance.put(API_URLS.COURSES.UPDATE(id), data);
  return res.data;
};

export const deleteCourse = async (id: string) => {
  const res = await axiosInstance.delete(API_URLS.COURSES.DELETE(id));
  return res.data;
};