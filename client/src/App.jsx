import { Routes, Route, Navigate } from "react-router-dom";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./pages/Home.jsx";
import BooksList from "./pages/BooksList.jsx";
import BookDetail from "./pages/BookDetail.jsx";
import Cart from "./pages/Cart.jsx";
import Checkout from "./pages/Checkout.jsx";
import PaymentSuccess from "./pages/PaymentSuccess.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import Profile from "./pages/Profile.jsx";
import Orders from "./pages/Orders.jsx";
import Dashboard from "./pages/admin/Dashboard.jsx";
import AdminLogin from "./pages/admin/AdminLogin.jsx";
import AdminRegister from "./pages/admin/AdminRegister.jsx";
import ManageBooks from "./pages/admin/ManageBooks.jsx";
import ManageOrders from "./pages/admin/ManageOrders.jsx";
import ManageUsers from "./pages/admin/ManageUsers.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import AdminRoute from "./components/AdminRoute.jsx";
import UserOnlyRoute from "./components/UserOnlyRoute.jsx";

export default function App() {
    return (
        <div className="min-h-screen flex flex-col">
            <Header />
            <main className="container flex-1 py-6">
                <Routes>
                    {/* Public auth pages */}
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />
                    <Route path="/admin/login" element={<AdminLogin />} />
                    <Route path="/admin/register" element={<AdminRegister />} />

                    {/* Gate the rest of the site behind auth */}
                    <Route
                        path="/"
                        element={
                            <ProtectedRoute>
                                <Home />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/books"
                        element={
                            <ProtectedRoute>
                                <BooksList />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/books/:id"
                        element={
                            <ProtectedRoute>
                                <BookDetail />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/cart"
                        element={
                            <UserOnlyRoute>
                                <Cart />
                            </UserOnlyRoute>
                        }
                    />
                    <Route path="/checkout" element={<UserOnlyRoute><Checkout /></UserOnlyRoute>} />
                    <Route path="/payment-success" element={<UserOnlyRoute><PaymentSuccess /></UserOnlyRoute>} />
                    <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
                    <Route path="/orders" element={<ProtectedRoute><Orders /></ProtectedRoute>} />

                    {/* Admin area */}
                    <Route path="/admin" element={<AdminRoute><Dashboard /></AdminRoute>} />
                    <Route path="/admin/books" element={<AdminRoute><ManageBooks /></AdminRoute>} />
                    <Route path="/admin/orders" element={<AdminRoute><ManageOrders /></AdminRoute>} />
                    <Route path="/admin/users" element={<AdminRoute><ManageUsers /></AdminRoute>} />

                    {/* Fallback */}
                    <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
            </main>
            <Footer />
        </div>
    );
}
