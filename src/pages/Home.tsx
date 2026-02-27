import { useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../app/hooks";
import { fetchCourses } from "../features/course/courseSlice";
import CourseCard from "../components/course/CourseCard";

const Home = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const { courses, loading } = useAppSelector(
    (state) => state.course
  );

  const user = JSON.parse(
    localStorage.getItem("user") || "null"
  );

  useEffect(() => {
    dispatch(fetchCourses());
  }, [dispatch]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div style={styles.page}>
      {/* NAVBAR */}
      <div style={styles.navbar}>
        <h2 style={styles.logo}>🎓 Udemy Clone</h2>

        <div style={styles.navLinks}>
          <Link to="/courses" style={styles.navButton}>
            Browse
          </Link>


          <Link to="/wishlist" style={styles.navButton}>
            Wishlist
          </Link>

          {user?.role === "student" && (
            <Link
              to="/student-dashboard"
              style={styles.navButton}
            >
              Dashboard
            </Link>
          )}

         {user && user.name && (
  <div style={styles.profileBox}>
    <div style={styles.avatar}>
      {user.name.charAt(0).toUpperCase()}
    </div>
    <span style={styles.userName}>
      {user.name}
    </span>
  </div>
)}

          <button
            style={styles.logoutBtn}
            onClick={handleLogout}
          >
            Logout
          </button>
        </div>
      </div>

      
      <div style={styles.hero}>
        <h1 style={{ marginBottom: "10px" }}>
          Start Learning Today 🚀
        </h1>
        <p>
          Upgrade your skills with top-rated
          courses from industry experts.
        </p>
      </div>

      
      <div style={styles.container}>
        <h2 style={{ marginBottom: "20px" }}>
          Available Courses
        </h2>

        {loading && <p>Loading courses...</p>}

        <div style={styles.grid}>
          {courses.map((course) => (
            <CourseCard
              key={course._id}
              course={course}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

const styles = {
  page: {
    minHeight: "100vh",
    backgroundColor: "#f9fafb",
  },

  navbar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "15px 40px",
    backgroundColor: "#111827",
    color: "#fff",
  },

  logo: {
    margin: 0,
    fontWeight: 600,
  },

  navLinks: {
    display: "flex",
    alignItems: "center",
    gap: "15px",
  },

  navButton: {
    padding: "8px 16px",
    backgroundColor: "#2563eb",
    color: "#fff",
    textDecoration: "none",
    borderRadius: "6px",
    fontSize: "14px",
    fontWeight: 500,
  },

  userName: {
    fontWeight: "bold",
    marginLeft: "10px",
  },

  logoutBtn: {
    padding: "8px 16px",
    backgroundColor: "#dc2626",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: 500,
  },

  hero: {
    padding: "60px 40px",
    textAlign: "center" as const,
    background:
      "linear-gradient(to right, #4f46e5, #6366f1)",
    color: "#fff",
  },

  container: {
    padding: "40px",
  },

  grid: {
    display: "flex",
    gap: "20px",
    flexWrap: "wrap" as const,
  },
  profileBox: {
  display: "flex",
  alignItems: "center",
  gap: "8px",
  marginLeft: "10px",
},

avatar: {
  width: "32px",
  height: "32px",
  borderRadius: "50%",
  backgroundColor: "#4f46e5",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  color: "#fff",
  fontWeight: "bold",
},

};

export default Home;