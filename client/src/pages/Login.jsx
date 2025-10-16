import { useState } from "react";
import { useAuth } from "../context/AuthContext.jsx";
import { Link, useNavigate } from "react-router-dom";

export default function Login() {
    const { login } = useAuth();
    const [form, setForm] = useState({ email: "", password: "" });
    const [errors, setErrors] = useState({});
	const navigate = useNavigate();

    return (
        <div className="max-w-sm mx-auto card space-y-3">
            <h1 className="text-xl font-bold">Login</h1>
            <div className="field">
                <label className="label">Email</label>
                <input className="input" placeholder="you@example.com" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
            </div>
            <div className="field">
                <label className="label">Password</label>
                <input type="password" className="input" placeholder="••••••••" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} />
            </div>
            {Object.values(errors).length > 0 && (
                <div className="text-sm text-red-400">
                    {Object.values(errors).map((e, i) => <div key={i}>{e}</div>)}
                </div>
            )}
            <button className="btn btn-primary w-full" onClick={async () => {
                const nextErrors = {};
                const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email);
                if (!emailOk) nextErrors.email = "Enter a valid email";
                if (!form.password) nextErrors.password = "Password is required";
                setErrors(nextErrors);
                if (Object.keys(nextErrors).length > 0) return;
                await login(form); navigate("/");
            }}>Login</button>
            <div className="text-sm">No account? <Link className="underline" to="/register">Register</Link></div>
        </div>
    );
}
