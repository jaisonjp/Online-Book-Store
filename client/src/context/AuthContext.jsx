import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { getProfile, login as apiLogin, register as apiRegister, updateProfile as apiUpdate } from "../api/auth";

const AuthContext = createContext(null);
export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const token = localStorage.getItem("token");
        const cached = localStorage.getItem("user");
        if (token && cached) {
            try { setUser(JSON.parse(cached)); } catch {}
        }
        setIsLoading(false);
    }, []);

	const setAuth = (u, token) => {
		if (token) localStorage.setItem("token", token);
		if (u) localStorage.setItem("user", JSON.stringify(u));
		setUser(u);
	};

	const register = async (data) => {
		const res = await apiRegister(data);
		setAuth({ _id: res._id, name: res.name, email: res.email, isAdmin: res.isAdmin }, res.token);
	};

	const login = async (data) => {
		const res = await apiLogin(data);
		setAuth({ _id: res._id, name: res.name, email: res.email, isAdmin: res.isAdmin }, res.token);
	};

	const refreshProfile = async () => {
		const profile = await getProfile();
		localStorage.setItem("user", JSON.stringify(profile));
		setUser(profile);
	};

	const updateProfile = async (data) => {
		const res = await apiUpdate(data);
		setAuth({ _id: res._id, name: res.name, email: res.email, isAdmin: res.isAdmin }, res.token);
	};

	const logout = () => {
		localStorage.removeItem("token");
		localStorage.removeItem("user");
		setUser(null);
	};

    const value = useMemo(() => ({ user, isLoading, register, login, logout, refreshProfile, updateProfile }), [user, isLoading]);

	return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
