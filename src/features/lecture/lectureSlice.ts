import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { getCourseLectures } from "../../api/lectureApi";

interface Lecture {
  _id: string;
  title: string;
  videoUrl: string;
}

interface LectureState {
  lectures: Lecture[];
  loading: boolean;
}

const initialState: LectureState = {
  lectures: [],
  loading: false,
};

export const fetchLectures = createAsyncThunk(
  "lecture/fetchLectures",
  async (courseId: string) => {
    return await getCourseLectures(courseId);
  }
);

const lectureSlice = createSlice({
  name: "lecture",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchLectures.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchLectures.fulfilled, (state, action) => {
        state.loading = false;
        state.lectures = action.payload;
      })
      .addCase(fetchLectures.rejected, (state) => {
        state.loading = false;
      });
  },
});

export default lectureSlice.reducer;