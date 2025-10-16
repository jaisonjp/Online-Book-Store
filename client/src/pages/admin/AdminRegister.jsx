import { useState } from "react";
import { useAuth } from "../../context/AuthContext.jsx";
import { registerAdmin as apiRegisterAdmin } from "../../api/auth";
import { useNavigate } from "react-router-dom";

export default function AdminRegister() {
	const { } = useAuth();
	const [form, setForm] = useState({ name: "", email: "", password: "", inviteCode: "" });
	const [error, setError] = useState("");
	const navigate = useNavigate();

	const onSubmit = async () => {
		try {
			const res = await apiRegisterAdmin(form);
			localStorage.setItem("token", res.token);
			localStorage.setItem("user", JSON.stringify({ _id: res._id, name: res.name, email: res.email, isAdmin: res.isAdmin }));
			navigate("/admin");
		} catch (e) {
			setError("Registration failed");
		}
	};

    return (
        <div className="max-w-sm mx-auto card space-y-3">
            <h1 className="text-xl font-bold">Admin Registration</h1>
            {error && <div className="text-red-600 text-sm">{error}</div>}
            <div className="field">
                <label className="label">Name</label>
                <input className="input" placeholder="Admin name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
            </div>
            <div className="field">
                <label className="label">Email</label>
                <input className="input" placeholder="admin@example.com" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
            </div>
            <div className="field">
                <label className="label">Password</label>
                <input type="password" className="input" placeholder="Create a password" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} />
            </div>
            <div className="field">
                <label className="label">Invite Code</label>
                <input className="input" placeholder="Your admin invite code" value={form.inviteCode} onChange={e => setForm({ ...form, inviteCode: e.target.value })} />
            </div>
            <button className="btn btn-primary w-full" onClick={onSubmit}>Register Admin</button>
        </div>
    );
}
