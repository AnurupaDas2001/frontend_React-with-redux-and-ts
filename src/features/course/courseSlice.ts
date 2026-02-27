import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { getAllCourses, getCourseById } from "../../api/course.api";
import type { CourseState, Course } from "./course.types";

const initialState: CourseState = {
  courses: [],
  selectedCourse: null,
  loading: false,
  error: null,
};

export const fetchCourses = createAsyncThunk<
  Course[],
  void,
  { rejectValue: string }
>(
  "courses/fetchAll",
  async (_, { rejectWithValue }) => {
    try {
      const response = await getAllCourses();
    //   console.log("response",response)
      return response; // already res.data
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch courses"
      );
    }
  }
);

export const fetchCourseById = createAsyncThunk<
  Course,
  string,
  { rejectValue: string }
>(
  "courses/fetchById",
  async (id, { rejectWithValue }) => {
    try {
      const response = await getCourseById(id);
      console.log("response",response)
      return response; // already res.data
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch course"
      );
    }
  }
);

const courseSlice = createSlice({
  name: "course",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCourses.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCourses.fulfilled, (state, action) => {
        state.loading = false;
        state.courses = action.payload;
      })
      .addCase(fetchCourses.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? "Something went wrong";
      })
      .addCase(fetchCourseById.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchCourseById.fulfilled, (state, action) => {
        state.loading = false;
        state.selectedCourse = action.payload;
      })
      .addCase(fetchCourseById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? "Something went wrong";
      });
  },
});

export default courseSlice.reducer;