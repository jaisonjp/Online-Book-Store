import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext.jsx";

export default function Profile() {
	const { user, updateProfile, refreshProfile } = useAuth();
	const [form, setForm] = useState({ name: user?.name || "", email: user?.email || "", password: "" });

	useEffect(() => { refreshProfile().catch(() => {}); }, []);

	return (
		<div className="max-w-md card space-y-3">
			<h1 className="text-xl font-bold">Profile</h1>
			<input className="input" placeholder="Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
			<input className="input" placeholder="Email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
			<input type="password" className="input" placeholder="New Password (optional)" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} />
			<button className="btn btn-primary" onClick={() => updateProfile(form)}>Save</button>
		</div>
	);
}
