import api from "./api";

export const createOrder = (data) => api.post("/orders", data).then(r => r.data);
export const getMyOrders = () => api.get("/orders/myorders").then(r => r.data);
export const getAllOrders = () => api.get("/orders").then(r => r.data);
export const markOrderPaid = (id, data) => api.put(`/orders/${id}/pay`, data).then(r => r.data);
