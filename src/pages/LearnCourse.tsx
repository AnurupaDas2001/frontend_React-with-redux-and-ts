import { useEffect } from "react";
import { useParams } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../app/hooks";
import { fetchLectures } from "../features/lecture/lectureSlice";

const LearnCourse = () => {
  const { id } = useParams();
  const dispatch = useAppDispatch();

  const { lectures, loading } = useAppSelector(
    (state) => state.lecture
  );

  useEffect(() => {
    if (id) dispatch(fetchLectures(id));
  }, [id, dispatch]);

  if (loading) return <p>Loading lectures...</p>;
console.log("lecture", lectures);
  return (
    <div style={{ padding: "40px" }}>
      <h2>Course Content</h2>

      {lectures.map((lecture) => (
        <div key={lecture._id} style={{ marginBottom: "30px" }}>
          <h4>{lecture.title}</h4>

          <iframe
            width="600"
            height="350"
            src={lecture.videoUrl.replace(
              "watch?v=",
              "embed/"
            )}
            title={lecture.title}
            allowFullScreen
          ></iframe>
        </div>
      ))}
    </div>
  );
};

export default LearnCourse;