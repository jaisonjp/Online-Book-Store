import { useEffect, useState } from "react";
import { getAllOrders, getMyOrders } from "../api/orders";
import { formatCurrency } from "../utils/formatCurrency.js";
import { useAuth } from "../context/AuthContext.jsx";
import api from "../api/api";

export default function Orders() {
    const { user } = useAuth();
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(false);
    useEffect(() => {
        const load = async () => {
            setLoading(true);
            try {
                if (user?.isAdmin) {
                    const all = await getAllOrders();
                    setOrders(all);
                } else {
                    const mine = await getMyOrders();
                    setOrders(mine);
                }
            } finally { setLoading(false); }
        };
        load();
    }, [user]);

    const approve = async (id) => {
        await api.put(`/orders/${id}/approve`);
        // reload after approve
        if (user?.isAdmin) {
            const all = await getAllOrders();
            setOrders(all);
        }
    };

	return (
		<div>
			<h1 className="text-2xl font-bold mb-4">My Orders</h1>
            <div className="space-y-4">
                {orders.map((o) => (
                    <div key={o._id} className="card">
                        <div className="font-semibold">Order #{o._id}</div>
                        <div className="text-sm text-gray-600">Items: {o.orderItems.length}</div>
                        <div className="text-sm text-gray-600">Total: {formatCurrency(o.totalPrice)}</div>
                        <div className="text-sm">Status: {o.status} {o.isPaid ? '(Paid)' : '(Unpaid)'} </div>
                        {user?.isAdmin && (
                            <div className="flex items-center gap-2 mt-2">
                                <div className="text-xs text-gray-500">Customer: {o.user?.name}</div>
                                <button className="btn btn-secondary" disabled={!o.isPaid || o.status !== 'Paid'} onClick={() => approve(o._id)}>Approve (Ship)</button>
                            </div>
                        )}
                    </div>
                ))}
                {!loading && orders.length === 0 && (
                    <div className="text-sm text-gray-600">No orders found.</div>
                )}
            </div>
		</div>
	);
}
