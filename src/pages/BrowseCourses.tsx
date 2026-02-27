import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../app/hooks";
import { fetchCourses } from "../features/course/courseSlice";
import { Link } from "react-router-dom";

const BrowseCourses = () => {
  const dispatch = useAppDispatch();
  const { courses, loading } = useAppSelector((state) => state.course);

  useEffect(() => {
    dispatch(fetchCourses());
  }, [dispatch]);

  if (loading) return <p>Loading...</p>;

  return (
    <div style={{ padding: 40 }}>
      <h2>Browse Courses</h2>

      {courses.map((course: any) => (
        <div key={course._id} style={{ marginBottom: 20 }}>
          <h3>{course.title}</h3>
          <p>{course.description}</p>
          <p>₹{course.price}</p>

          <Link to={`/courses/${course._id}`}>
            <button>View Details</button>
          </Link>
        </div>
      ))}
    </div>
  );
};

export default BrowseCourses;