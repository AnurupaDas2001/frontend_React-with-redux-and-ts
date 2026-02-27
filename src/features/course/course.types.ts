export interface Course {
  _id: string;
  title: string;
  description: string;
  price: number;
  instructor: Instructor ;
}

export interface CourseState {
  courses: Course[];
  selectedCourse: Course | null;
  loading: boolean;
  error: string | null;
}

export interface Instructor {
  _id: string;
  name: string;
  email: string;
}
