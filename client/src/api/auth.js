import api from "./api";

export const register = (data) => api.post("/users/register", data).then(r => r.data);
export const login = (data) => api.post("/users/login", data).then(r => r.data);
export const getProfile = () => api.get("/users/profile").then(r => r.data);
export const updateProfile = (data) => api.put("/users/profile", data).then(r => r.data);
export const registerAdmin = (data) => api.post("/users/register-admin", data).then(r => r.data);
