import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import {
  createReview,
  getCourseReviews,
} from "../../api/review.api";
import type { ReviewState, Review } from "./review.types";

const initialState: ReviewState = {
  reviews: [],
  loading: false,
  error: null,
};

// Fetch reviews
export const fetchReviews = createAsyncThunk<
  Review[],
  string,
  { rejectValue: string }
>(
  "review/fetch",
  async (courseId, { rejectWithValue }) => {
    try {
      const res = await getCourseReviews(courseId);
      return res;
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch reviews"
      );
    }
  }
);

// Create review
export const createReviewThunk = createAsyncThunk<
  Review,
  { courseId: string; rating: number; comment: string },
  { rejectValue: string }
>(
  "review/create",
  async ({ courseId, rating, comment }, { rejectWithValue }) => {
    try {
      const res = await createReview(courseId, { rating, comment });
      return res;
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to create review"
      );
    }
  }
);

const reviewSlice = createSlice({
  name: "review",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchReviews.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchReviews.fulfilled, (state, action) => {
        state.loading = false;
        state.reviews = action.payload;
      })
      .addCase(fetchReviews.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? "Something went wrong";
      })
      .addCase(createReviewThunk.fulfilled, (state, action) => {
        state.reviews.push(action.payload);
      });
  },
});

export default reviewSlice.reducer;