import { Link } from "react-router-dom";

const StudentDashboard = () => {
  return (
    <div style={{ padding: "40px" }}>
      <h2>Student Dashboard</h2>
      <Link to="/my-courses">Go to My Courses</Link>
    </div>
  );
};

export default StudentDashboard;