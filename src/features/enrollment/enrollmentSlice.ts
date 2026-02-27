import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import {
  enrollInCourse,
  getMyCourses,
} from "../../api/enrollment.api";
import type { EnrollmentState } from "./enrollment.types";

const initialState: EnrollmentState = {
  enrollments: [],
  loading: false,
  error: null,
};

//
// 🔹 ENROLL COURSE
//
export const enrollCourse = createAsyncThunk(
  "enrollment/enrollCourse",
  async (courseId: string, { rejectWithValue }) => {
    try {
      const res = await enrollInCourse(courseId);
      return res; // already res.data
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message || "Enrollment failed"
      );
    }
  }
);

//
// 🔹 FETCH MY ENROLLMENTS
//
export const fetchMyEnrollments = createAsyncThunk(
  "enrollment/fetchMyEnrollments",
  async (_, { rejectWithValue }) => {
    try {
      const res = await getMyCourses();
      return res; // already res.data
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch enrollments"
      );
    }
  }
);

const enrollmentSlice = createSlice({
  name: "enrollment",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchMyEnrollments.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchMyEnrollments.fulfilled, (state, action) => {
        state.loading = false;
        state.enrollments = action.payload;
      })
      .addCase(fetchMyEnrollments.rejected, (state, action: any) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(enrollCourse.fulfilled, (state, action) => {
        state.enrollments.push(action.payload);
      });
  },
});

export default enrollmentSlice.reducer;