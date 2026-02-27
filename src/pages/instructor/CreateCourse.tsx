import { useNavigate } from "react-router-dom";
import CourseForm from "../../components/course/CourseForm";
import axiosInstance from "../../api/axiosInstance";

const CreateCourse = () => {
  const navigate = useNavigate();

  const handleCreate = async (data: any) => {
    await axiosInstance.post("/courses", data);
    navigate("/");
  };

  return (
    <div style={{ padding: "40px" }}>
      <h2>Create Course</h2>
      <CourseForm onSubmit={handleCreate} />
    </div>
  );
};

export default CreateCourse;