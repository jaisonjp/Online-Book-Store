import { useEffect, useState } from "react";
import { getAllOrders } from "../../api/orders";
import api from "../../api/api";

export default function ManageOrders() {
    const [orders, setOrders] = useState([]);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const refresh = async () => {
        setLoading(true); setError("");
        try {
            const data = await getAllOrders();
            setOrders(Array.isArray(data) ? data : []);
        } catch (e) {
            setError("Failed to load orders. Ensure you are logged in as admin.");
        } finally { setLoading(false); }
    };
    useEffect(() => { refresh(); }, []);

    const approve = async (id) => {
        await api.put(`/orders/${id}/approve`);
        await refresh();
    };

    return (
        <div>
            <h1 className="text-2xl font-bold mb-4">Manage Orders</h1>
            <div className="flex items-center gap-2 mb-3">
                <button className="btn btn-secondary" onClick={refresh} disabled={loading}>{loading ? 'Refreshing...' : 'Refresh'}</button>
                {error && <div className="text-sm text-red-600">{error}</div>}
            </div>
            <div className="space-y-3">
                {orders.map(o => (
                    <div key={o._id} className="card flex items-center justify-between">
                        <div>
                            <div className="font-semibold">Order #{o._id}</div>
                            <div className="text-sm text-gray-600">User: {o.user?.name} | Items: {o.orderItems.length} | Total: ${o.totalPrice?.toFixed(2)}</div>
                            <div className="text-sm">Status: {o.status} {o.isPaid ? '(Paid)' : '(Unpaid)'} </div>
                        </div>
                        <div className="flex gap-2">
                            <button className="btn btn-secondary" disabled={!o.isPaid || o.status !== 'Paid'} onClick={() => approve(o._id)}>Approve (Ship)</button>
                        </div>
                    </div>
                ))}
                {!loading && !error && orders.length === 0 && (
                    <div className="text-sm text-gray-600">No orders yet.</div>
                )}
            </div>
        </div>
    );
}
