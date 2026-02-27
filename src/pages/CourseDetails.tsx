import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../app/hooks";
import { fetchCourseById } from "../features/course/courseSlice";
import { enrollCourse } from "../features/enrollment/enrollmentSlice";
import {
  getCourseReviews,
  createReview,
} from "../api/review.api";
import { getCourseLectures } from "../api/lectureApi"

const CourseDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const { selectedCourse, loading } = useAppSelector(
    (state) => state.course
  );

  const [reviews, setReviews] = useState<any[]>([]);
  const [rating, setRating] = useState<number>(5);
  const [comment, setComment] = useState<string>("");
  const [isEnrolled, setIsEnrolled] = useState(false);


  useEffect(() => {
    if (!id) return;

    dispatch(fetchCourseById(id));

    const fetchReviews = async () => {
      try {
        const data = await getCourseReviews(id);
        setReviews(data);
      } catch (error) {
        console.error("Error fetching reviews:", error);
      }
    };

    fetchReviews();
  }, [id, dispatch]);

  const handleEnroll = async () => {
  if (!selectedCourse) return;

  try {
    await dispatch(
      enrollCourse(selectedCourse._id)
    ).unwrap();

    setIsEnrolled(true);

  } catch (error: any) {
  console.log("Actual error:", error);

  if (
    typeof error === "string" &&
    error.toLowerCase().includes("enroll")
  ) {
    setIsEnrolled(true);
  } else {
    alert(error);
  }
}
};

  const handleReviewSubmit = async () => {
    if (!id || !comment.trim()) return;

    try {
      const newReview = await createReview(id, {
        rating,
        comment,
      });

      setReviews((prev) => [...prev, newReview]);
      setComment("");
      setRating(5);

      alert("Review submitted successfully!");
    } catch (error: any) {
      alert(error);
    }
  };

  if (loading)
    return <p style={{ padding: 40 }}>Loading...</p>;

  if (!selectedCourse)
    return (
      <p style={{ padding: 40 }}>
        Course not found
      </p>
    );

  return (
    <div style={styles.page}>
      <div style={styles.container}>
    
        <div style={styles.left}>
          <h1>{selectedCourse.title}</h1>

          <p style={styles.description}>
            {selectedCourse.description}
          </p>

          <div style={styles.rating}>
            ⭐{" "}
            {reviews.length
              ? (
                  reviews.reduce(
                    (acc, r) => acc + r.rating,
                    0
                  ) / reviews.length
                ).toFixed(1)
              : "No ratings"}{" "}
            ({reviews.length} Reviews)
          </div>

          <h3 style={styles.sectionTitle}>
            Instructor
          </h3>
          <p>
            <strong>
              {selectedCourse.instructor?.name ||
                "Instructor"}
            </strong>
          </p>

         
          <h3 style={styles.sectionTitle}>
            Student Reviews
          </h3>

          {reviews.length === 0 && (
            <p>No reviews yet.</p>
          )}

          {reviews.map((review) => (
            <div
              key={review._id}
              style={styles.reviewBox}
            >
              <p>
                <strong>
                  {review.user?.name ||
                    "Student"}{" "}
                  ⭐ {review.rating}
                </strong>
              </p>
              <p>{review.comment}</p>
            </div>
          ))}

        
          <div style={styles.reviewForm}>
            <h4>Add Review</h4>

            <select
              value={rating}
              onChange={(e) =>
                setRating(Number(e.target.value))
              }
            >
              {[5, 4, 3, 2, 1].map((num) => (
                <option key={num} value={num}>
                  {num} ⭐
                </option>
              ))}
            </select>

            <textarea
              placeholder="Write your review..."
              value={comment}
              onChange={(e) =>
                setComment(e.target.value)
              }
              style={{
                width: "100%",
                marginTop: 10,
                padding: 8,
              }}
            />

            <button
              onClick={handleReviewSubmit}
              style={styles.submitBtn}
            >
              Submit Review
            </button>
          </div>
        </div>

       
        <div style={styles.card}>
          <h2>₹{selectedCourse.price}</h2>

     <button
  onClick={async () => {
    if (!selectedCourse) return;

    if (!isEnrolled) {
      await handleEnroll();
      return;
    }

    const lectures = await getCourseLectures(selectedCourse._id);

    if (lectures.length > 0) {
      navigate(
        `/watch/${selectedCourse._id}/${lectures[0]._id}`
      );
    } else {
      alert("No lectures found");
    }
  }}
  style={styles.enrollBtn}
>
  {isEnrolled ? "Go to Course" : "Enroll Now"}
</button>

          <button style={styles.wishlistBtn}>
            ❤️ Add to Wishlist
          </button>

          <div style={styles.infoBox}>
            <p>
              ✔ 30-Day Money Back Guarantee
            </p>
            <p>✔ Full Lifetime Access</p>
            <p>✔ Access on All Devices</p>
          </div>
        </div>
      </div>
    </div>
  );
};

const styles = {
  page: {
    padding: "40px",
    background: "#f9fafb",
    minHeight: "100vh",
  },
  container: {
    display: "flex",
    gap: "40px",
  },
  left: {
    flex: 2,
  },
  description: {
    marginTop: "10px",
    color: "#555",
    lineHeight: "1.6",
  },
  rating: {
    marginTop: "10px",
    color: "#f59e0b",
    fontWeight: "bold",
  },
  sectionTitle: {
    marginTop: "25px",
  },
  reviewBox: {
    background: "#fff",
    padding: "10px",
    borderRadius: "8px",
    marginTop: "10px",
    boxShadow:
      "0 2px 5px rgba(0,0,0,0.1)",
  },
  reviewForm: {
    marginTop: "20px",
    padding: "15px",
    background: "#fff",
    borderRadius: "8px",
    boxShadow:
      "0 2px 5px rgba(0,0,0,0.1)",
  },
  card: {
    flex: 1,
    background: "#fff",
    padding: "20px",
    borderRadius: "12px",
    boxShadow:
      "0 5px 15px rgba(0,0,0,0.1)",
    height: "fit-content",
  },
  enrollBtn: {
    width: "100%",
    padding: "12px",
    background: "#5624d0",
    color: "white",
    border: "none",
    borderRadius: "8px",
    marginBottom: "10px",
    cursor: "pointer",
    fontWeight: "bold",
  },
  submitBtn: {
    width: "100%",
    padding: "10px",
    background: "#5624d0",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    marginTop: "10px",
    cursor: "pointer",
  },
  wishlistBtn: {
    width: "100%",
    padding: "12px",
    background: "#fff",
    border: "1px solid #5624d0",
    color: "#5624d0",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "bold",
  },
  infoBox: {
    marginTop: "15px",
    fontSize: "14px",
    color: "#444",
  },
};

export default CourseDetails;