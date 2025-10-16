import { useState } from "react";
import { useAuth } from "../context/AuthContext.jsx";
import { useNavigate } from "react-router-dom";

export default function Register() {
    const { register } = useAuth();
    const [form, setForm] = useState({ name: "", email: "", password: "" });
    const [errors, setErrors] = useState({});
	const navigate = useNavigate();

    return (
        <div className="max-w-sm mx-auto card space-y-3">
            <h1 className="text-xl font-bold">Register</h1>
            <div className="field">
                <label className="label">Name</label>
                <input className="input" placeholder="Your name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
            </div>
            <div className="field">
                <label className="label">Email</label>
                <input className="input" placeholder="you@example.com" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
            </div>
            <div className="field">
                <label className="label">Password</label>
                <input type="password" className="input" placeholder="Create a password" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} />
            </div>
            {Object.values(errors).length > 0 && (
                <div className="text-sm text-red-400">
                    {Object.values(errors).map((e, i) => <div key={i}>{e}</div>)}
                </div>
            )}
            <button
                className="btn btn-primary w-full"
                onClick={async () => {
                    const nextErrors = {};
                    if (!form.name.trim()) nextErrors.name = "Name is required";
                    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email);
                    if (!emailOk) nextErrors.email = "Enter a valid email";
                    const strong = /^(?=.*[A-Za-z])(?=.*\d).{6,}$/.test(form.password);
                    if (!strong) nextErrors.password = "Password must be 6+ chars with letters and numbers";
                    setErrors(nextErrors);
                    if (Object.keys(nextErrors).length > 0) return;
                    await register(form); navigate("/");
                }}
            >Create Account</button>
        </div>
    );
}
