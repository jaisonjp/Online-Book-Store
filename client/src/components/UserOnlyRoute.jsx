import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function UserOnlyRoute({ children }) {
    const { user, isLoading } = useAuth();
    if (isLoading) return null;
    if (!user) return <Navigate to="/login" replace />;
    return user.isAdmin ? <Navigate to="/admin" replace /> : children;
}


