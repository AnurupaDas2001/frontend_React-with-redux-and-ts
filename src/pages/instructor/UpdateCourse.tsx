import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import CourseForm from "../../components/course/CourseForm";
import axiosInstance from "../../api/axiosInstance";

const UpdateCourse = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [course, setCourse] = useState<any>(null);

  useEffect(() => {
    const fetchCourse = async () => {
      const res = await axiosInstance.get(`/courses/${id}`);
      setCourse(res.data);
    };
    fetchCourse();
  }, [id]);

  const handleUpdate = async (data: any) => {
    await axiosInstance.put(`/courses/${id}`, data);
    navigate("/");
  };

  if (!course) return <p>Loading...</p>;

  return (
    <div style={{ padding: "40px" }}>
      <h2>Update Course</h2>
      <CourseForm initialData={course} onSubmit={handleUpdate} />
    </div>
  );
};

export default UpdateCourse;