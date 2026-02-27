import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";

import Footer from "../components/layout/Footer";
import ProtectedRoute from "../components/common/ProtectedRoute";

/* Student Pages */
import StudentDashboard from "../pages/student/StudentDashboard";
import BrowseCourses from "../pages/BrowseCourses";
import CourseDetails from "../pages/CourseDetails";
import MyCourses from "../pages/MyCourses";
import WatchCourse from "../pages/WatchCourse";
import Wishlist from "../pages/Wishlist";
import LearnCourse from "../pages/LearnCourse";
import Certificate from "../pages/Certificate";

/* Instructor Pages */
import InstructorDashboard from "../pages/instructor/InstructorDashboard";

/* Admin Pages */
import AdminDashboard from "../pages/admin/AdminDashboard";
import ManageUsers from "../pages/admin/ManageUsers";

const AppRoutes = () => {
  return (
    <>
     

      <Routes>
        {/* ================= PUBLIC ROUTES ================= */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* ================= STUDENT ROUTES ================= */}

        {/* Student Dashboard */}
        <Route
          path="/student-dashboard"
          element={
            <ProtectedRoute role="student">
              <StudentDashboard />
            </ProtectedRoute>
          }
        />

        {/* Browse Courses */}
        <Route
          path="/courses"
          element={
            <ProtectedRoute role="student">
              <BrowseCourses />
            </ProtectedRoute>
          }
        />

        {/* Course Details */}
        <Route
          path="/courses/:id"
          element={
            <ProtectedRoute role="student">
              <CourseDetails />
            </ProtectedRoute>
          }
        />

        {/* My Courses */}
        <Route
          path="/my-courses"
          element={
            <ProtectedRoute role="student">
              <MyCourses />
            </ProtectedRoute>
          }
        />

        {/* Watch Course */}
        <Route
  path="/watch/:courseId/:lectureId"
  element={
    <ProtectedRoute role="student">
      <WatchCourse />
    </ProtectedRoute>
  }
/>

        {/* Wishlist */}
        <Route
          path="/wishlist"
          element={
            <ProtectedRoute role="student">
              <Wishlist />
            </ProtectedRoute>
          }
        />

        <Route
  path="/learn/:id"
  element={
    <ProtectedRoute role="student">
      <LearnCourse />
    </ProtectedRoute>
  }
/>

        {/* Certificate */}
        <Route
          path="/certificate/:id"
          element={
            <ProtectedRoute role="student">
              <Certificate />
            </ProtectedRoute>
          }
        />

        {/* ================= INSTRUCTOR ROUTES ================= */}
        <Route
          path="/instructor-dashboard"
          element={
            <ProtectedRoute role="instructor">
              <InstructorDashboard />
            </ProtectedRoute>
          }
        />

        {/* ================= ADMIN ROUTES ================= */}
        <Route
          path="/admin-dashboard"
          element={
            <ProtectedRoute role="admin">
              <AdminDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/manage-users"
          element={
            <ProtectedRoute role="admin">
              <ManageUsers />
            </ProtectedRoute>
          }
        />
      </Routes>

      <Footer />
    </>
  );
};

export default AppRoutes;