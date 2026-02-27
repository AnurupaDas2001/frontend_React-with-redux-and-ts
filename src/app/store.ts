import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../features/auth/authSlice";
import courseReducer from "../features/course/courseSlice";
import reviewReducer from "../features/review/reviewSlice";
import enrollmentReducer from "../features/enrollment/enrollmentSlice";
import adminReducer from "../features/admin/adminSlice";
import lectureReducer from "../features/lecture/lectureSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    course: courseReducer,
    review: reviewReducer,
    enrollment: enrollmentReducer,
    admin: adminReducer,
    lecture: lectureReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;