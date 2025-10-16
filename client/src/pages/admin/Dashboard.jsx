import { Link } from "react-router-dom";

export default function Dashboard() {
    return (
        <div>
            <h1 className="text-2xl font-bold mb-4">Admin Dashboard</h1>
            <div className="grid md:grid-cols-3 gap-4">
                <Link to="/admin/books" className="card hover:shadow-md">Manage Books →</Link>
                <Link to="/admin/orders" className="card hover:shadow-md">Manage Orders →</Link>
                <div className="card">Overview metrics placeholder</div>
            </div>
        </div>
    );
}
