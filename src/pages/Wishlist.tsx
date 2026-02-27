import { useEffect, useState } from "react";
import {
  getWishlist,
  removeFromWishlist,
} from "../api/wishlistApi";
import { Link } from "react-router-dom";

const Wishlist = () => {
  const [courses, setCourses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchWishlist = async () => {
    const data = await getWishlist();
    setCourses(data.data || data);
    setLoading(false);
  };

  useEffect(() => {
    fetchWishlist();
  }, []);

  const handleRemove = async (id: string) => {
    await removeFromWishlist(id);
    fetchWishlist();
  };

  if (loading) return <p>Loading Wishlist...</p>;
console.log(courses)
  return (
    <div style={{ padding: 40 }}>
      <h2>My Wishlist ❤️</h2>

      {courses.length === 0 && (
        <p>No courses in wishlist</p>
      )}

    {courses.map((item) => (
  <div
    key={item._id}
    style={{
      border: "1px solid #ddd",
      padding: 20,
      marginBottom: 20,
      borderRadius: 8,
      background: "#fff",
    }}
  >
    <h3>{item.course.title}</h3>
    <p>{item.course.description}</p>
    <p>₹{item.course.price}</p>

    <Link to={`/courses/${item.course._id}`}>
      <button style={styles.viewBtn}>View</button>
    </Link>

    <button
      onClick={() => handleRemove(item.course._id)}
      style={styles.removeBtn}
    >
      Remove
    </button>
  </div>
))}

    </div>
  );
};
 const styles = {
  viewBtn: {
    padding: "6px 14px",
    backgroundColor: "#2563eb",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  },
  removeBtn: {
    marginLeft: 10,
    padding: "6px 14px",
    backgroundColor: "#dc2626",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  },
};
export default Wishlist;