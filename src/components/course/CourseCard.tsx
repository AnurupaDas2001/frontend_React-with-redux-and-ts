import { Link } from "react-router-dom";
import type { Course } from "../../features/course/course.types";
interface Props {
  course: Course;
}

const CourseCard = ({ course }: Props) => {
  return (
    <div style={styles.card}>
      <h3>{course.title}</h3>
      <p>{course.description.substring(0, 80)}...</p>
      <p><strong>₹{course.price}</strong></p>

      <Link to={`/courses/${course._id}`}>
        <button>View Details</button>
      </Link>
    </div>
  );
};

const styles = {
  card: {
    border: "1px solid #ddd",
    padding: "15px",
    borderRadius: "8px",
    width: "250px",
    background: "white",
  },
};

export default CourseCard;