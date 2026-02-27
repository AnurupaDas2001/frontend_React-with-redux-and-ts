import { useEffect, useState } from "react";
import {
  getAdminDashboard,
  getAllUsers,
  updateUserRole,
  deleteUser,
} from "../api/admin.api";

const AdminDashboard = () => {
  const [stats, setStats] = useState<any>(null);
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    try {
      const dashboardData = await getAdminDashboard();
      const usersData = await getAllUsers();

      setStats(dashboardData.data || dashboardData);
      setUsers(usersData.data || usersData);
    } catch (error) {
      console.log("Admin fetch error:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleRoleChange = async (id: string, role: string) => {
    try {
      await updateUserRole(id, role);
      fetchData();
    } catch (error) {
      console.log("Role update error:", error);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Are you sure?")) return;

    try {
      await deleteUser(id);
      fetchData();
    } catch (error) {
      console.log("Delete error:", error);
    }
  };

  if (loading) return <p>Loading Admin Panel...</p>;

  return (
    <div style={{ padding: 40 }}>
      <h1>Admin Dashboard</h1>

      <div style={{ marginBottom: 30 }}>
        <h3>Statistics</h3>
        <p>Total Users: {stats?.totalUsers}</p>
        <p>Total Courses: {stats?.totalCourses}</p>
        <p>Total Enrollments: {stats?.totalEnrollments}</p>
      </div>

    
      <h3>All Users</h3>

      <table border={1} cellPadding={10}>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
            <th>Change Role</th>
            <th>Delete</th>
          </tr>
        </thead>

        <tbody>
          {users.map((user: any) => (
            <tr key={user._id}>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>{user.role}</td>

              <td>
                <select
                  value={user.role}
                  onChange={(e) =>
                    handleRoleChange(user._id, e.target.value)
                  }
                >
                  <option value="user">User</option>
                  <option value="admin">Admin</option>
                </select>
              </td>

              <td>
                <button
                  onClick={() => handleDelete(user._id)}
                  style={{ color: "red" }}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdminDashboard;