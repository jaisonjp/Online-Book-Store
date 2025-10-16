import { useState } from "react";
import { useAuth } from "../../context/AuthContext.jsx";
import { useNavigate } from "react-router-dom";

export default function AdminLogin() {
	const { login } = useAuth();
	const [form, setForm] = useState({ email: "", password: "" });
	const [error, setError] = useState("");
	const navigate = useNavigate();

	const onSubmit = async () => {
		try {
			await login(form);
			const cached = localStorage.getItem("user");
			const u = cached ? JSON.parse(cached) : null;
			if (!u?.isAdmin) {
				setError("This account is not an admin.");
				return;
			}
			navigate("/admin");
		} catch (e) {
			setError("Login failed");
		}
	};

    return (
        <div className="max-w-sm mx-auto card space-y-3">
            <h1 className="text-xl font-bold">Admin Login</h1>
            {error && <div className="text-red-600 text-sm">{error}</div>}
            <div className="field">
                <label className="label">Admin Email</label>
                <input className="input" placeholder="admin@example.com" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
            </div>
            <div className="field">
                <label className="label">Password</label>
                <input type="password" className="input" placeholder="••••••••" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} />
            </div>
            <button className="btn btn-primary w-full" onClick={onSubmit}>Login as Admin</button>
        </div>
    );
}
