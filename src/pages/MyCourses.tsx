import { useEffect, useState } from "react";
import { getMyCourses } from "../api/enrollment.api";
import { useNavigate } from "react-router-dom";

const MyCourses = () => {
  const [lectures, setLectures] = useState<any[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    getMyCourses().then((res) =>
      setLectures(res.data || res)
    );
  }, []);

  const openCourse = () => {
    navigate(`/watch`, { state: lectures });
  };

  return (
    <div style={{ padding: 40 }}>
      <h1>📚 My Learning</h1>

      <button
        onClick={openCourse}
        style={{
          padding: "12px 20px",
          background: "#6366f1",
          color: "#fff",
          border: "none",
          borderRadius: 8,
          cursor: "pointer",
          marginTop: 20,
        }}
      >
        ▶ Start Learning
      </button>
    </div>
  );
};

export default MyCourses;