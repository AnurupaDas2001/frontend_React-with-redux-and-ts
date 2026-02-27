import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../../app/hooks";
import { fetchUsers } from "../../features/admin/adminSlice";

const ManageUsers = () => {
  const dispatch = useAppDispatch();
  const { users } = useAppSelector((state: any) => state.admin);

  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  return (
    <div style={{ padding: "40px" }}>
      <h2>All Users</h2>

      {users.map((user: any) => (
        <div key={user._id}>
          {user.name} - {user.role}
        </div>
      ))}
    </div>
  );
};

export default ManageUsers;