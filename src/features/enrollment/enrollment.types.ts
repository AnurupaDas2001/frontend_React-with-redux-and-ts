import type { Course } from "../../features/course/course.types";

export interface Enrollment {
  _id: string;
  course: Course;
  student: string;
  createdAt: string;
}

export interface EnrollmentState {
  enrollments: Enrollment[];
  loading: boolean;
  error: string | null;
}