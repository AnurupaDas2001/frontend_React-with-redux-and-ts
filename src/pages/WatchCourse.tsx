import { useParams, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../app/hooks";
import { fetchLectures } from "../features/lecture/lectureSlice";

const WatchCourse = () => {
  const { courseId, lectureId } = useParams();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const { lectures, loading } = useAppSelector(
    (state) => state.lecture
  );

  useEffect(() => {
    if (courseId) {
      dispatch(fetchLectures(courseId));
    }
  }, [courseId, dispatch]);

  useEffect(() => {
    if (lectures.length && !lectureId) {
      navigate(`/watch/${courseId}/${lectures[0]._id}`);
    }
  }, [lectures, lectureId, navigate, courseId]);

  const activeLecture = lectures.find(
    (lec) => lec._id === lectureId
  );

  const getYoutubeEmbedUrl = (url: string) => {
    const videoId = url.split("v=")[1];
    return `https://www.youtube.com/embed/${videoId}`;
  };

  const changeLecture = (id: string) => {
    navigate(`/watch/${courseId}/${id}`);
  };

  if (loading) {
    return <p style={{ padding: 40 }}>Loading lectures...</p>;
  }

  if (!lectures.length) {
    return <p style={{ padding: 40 }}>No lectures found</p>;
  }

  return (
    <div style={styles.container}>
     
      <div style={styles.videoSection}>
        {activeLecture && (
          <>
            <div style={styles.videoWrapper}>
              <iframe
                width="100%"
                height="500"
                src={getYoutubeEmbedUrl(activeLecture.videoUrl)}
                title="Video Player"
                allowFullScreen
              />
            </div>

            <div style={styles.videoInfo}>
              <h2 style={styles.videoTitle}>
                {activeLecture.title}
              </h2>
              <p style={styles.videoSubtitle}>
                Lecture {lectures.findIndex(l => l._id === activeLecture._id) + 1} of {lectures.length}
              </p>
            </div>
          </>
        )}
      </div>

      {/* RIGHT: Sidebar */}
      <div style={styles.sidebar}>
        <div style={styles.sidebarHeader}>
          <h3>Course content</h3>
          <p>{lectures.length} lectures</p>
        </div>

        <div style={styles.lectureList}>
          {lectures.map((lecture, index) => (
            <div
              key={lecture._id}
              onClick={() => changeLecture(lecture._id)}
              style={{
                ...styles.lectureItem,
                background:
                  activeLecture?._id === lecture._id
                    ? "#2d2f31"
                    : "transparent",
                color:
                  activeLecture?._id === lecture._id
                    ? "#fff"
                    : "#1c1d1f",
              }}
            >
              <div>
                <span style={styles.lectureIndex}>
                  {index + 1}.
                </span>{" "}
                {lecture.title}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    display: "flex",
    height: "100vh",
    background: "#f7f9fa",
  },

  videoSection: {
    flex: 1,
    background: "#1c1d1f",
    color: "#fff",
    padding: "30px",
    overflowY: "auto" as const,
  },

  videoWrapper: {
    borderRadius: "10px",
    overflow: "hidden",
    background: "#000",
  },

  videoInfo: {
    marginTop: "20px",
  },

  videoTitle: {
    fontSize: "24px",
    fontWeight: 600,
    marginBottom: "8px",
  },

  videoSubtitle: {
    color: "#c0c4fc",
    fontSize: "14px",
  },

  sidebar: {
    width: "350px",
    background: "#ffffff",
    borderLeft: "1px solid #e5e7eb",
    display: "flex",
    flexDirection: "column" as const,
  },

  sidebarHeader: {
    padding: "20px",
    borderBottom: "1px solid #e5e7eb",
  },

  lectureList: {
    overflowY: "auto" as const,
    padding: "10px",
  },

  lectureItem: {
    padding: "14px",
    borderRadius: "6px",
    cursor: "pointer",
    marginBottom: "8px",
    transition: "all 0.2s ease",
  },

  lectureIndex: {
    fontWeight: 600,
    marginRight: "6px",
  },
};

export default WatchCourse;