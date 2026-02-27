import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../../app/hooks";
import { fetchMyEnrollments } from "../../features/enrollment/enrollmentSlice";

const MyCourses = () => {
  const dispatch = useAppDispatch();
  const { enrollments } = useAppSelector((state) => state.enrollment);

  useEffect(() => {
    dispatch(fetchMyEnrollments());
  }, [dispatch]);

  return (
    <div style={{ padding: "40px" }}>
      <h2>My Courses</h2>

      {enrollments.map((enroll) => (
        <div key={enroll._id}>
          <h4>{enroll.course.title}</h4>
        </div>
      ))}
    </div>
  );
};

export default MyCourses;