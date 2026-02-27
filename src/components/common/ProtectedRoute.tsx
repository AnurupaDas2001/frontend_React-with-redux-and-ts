import { Navigate } from "react-router-dom";
import { useAppSelector } from "../../app/hooks";

const ProtectedRoute = ({ children }: any) => {
  const { token } = useAppSelector((state) => state.auth);

  if (!token) {
    return <Navigate to="/login" />;
  }

  return children;
};

export default ProtectedRoute;