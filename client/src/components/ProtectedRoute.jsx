import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function ProtectedRoute({ children }) {
    const { user, isLoading } = useAuth();
    if (isLoading) return <div className="container py-6 text-sm text-gray-500">Loading...</div>; // avoid blank screen
    return user ? children : <Navigate to="/login" replace />;
}
