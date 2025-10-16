import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { useCart } from "../context/CartContext.jsx";

export default function Header() {
	const { user, logout } = useAuth();
	const { cart } = useCart();
	const navigate = useNavigate();
	const count = cart.reduce((n, i) => n + i.qty, 0);

    return (
        <header className="bg-surface-800/70 backdrop-blur border-b border-surface-700 sticky top-0 z-40">
            <div className="container flex items-center justify-between h-16">
                <Link to={user ? "/" : "/login"} className="font-bold text-xl text-primary-400 hover:text-primary-300 transition">BookStore</Link>
                <nav className="flex items-center gap-4 nav-link">
                    {user ? (
                        <>
                            <NavLink to="/books" className="hover:underline">Books</NavLink>
                            {!user.isAdmin ? (
                                <NavLink to="/cart" className="hover:underline">Cart ({count})</NavLink>
                            ) : undefined}
                            <NavLink to="/orders" className="hover:underline">Orders</NavLink>
                            <NavLink to="/profile" className="hover:underline">{user.name}</NavLink>
                            {user.isAdmin && <NavLink to="/admin" className="hover:underline">Admin</NavLink>}
                            <button className="btn btn-secondary" onClick={() => { logout(); navigate("/login"); }}>Logout</button>
                        </>
                    ) : (
                        <>
                            <NavLink to="/login" className="hover:underline">Login</NavLink>
                            <NavLink to="/register" className="hover:underline">Register</NavLink>
                            <NavLink to="/admin/login" className="hover:underline">Admin</NavLink>
                            <NavLink to="/admin/register" className="hover:underline">Admin Register</NavLink>
                        </>
                    )}
                </nav>
            </div>
        </header>
    );
}
