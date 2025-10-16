import { useEffect, useState } from "react";
import { listBooks } from "../api/books";
import BookCard from "../components/BookCard.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { Link } from "react-router-dom";

export default function BooksList() {
    const { user } = useAuth();
	const [keyword, setKeyword] = useState("");
	const [data, setData] = useState({ books: [], total: 0, page: 1, pages: 1 });
	const [loading, setLoading] = useState(false);

	const fetchBooks = async (page = 1) => {
		setLoading(true);
		try {
			const res = await listBooks({ keyword, page, pageSize: 12 });
			setData(res);
		} finally { setLoading(false); }
	};

	useEffect(() => { fetchBooks(1); }, []);

	return (
		<div>
            <div className="flex items-center justify-between mb-4">
                <div className="flex gap-2">
				<input className="input" placeholder="Search books..." value={keyword} onChange={(e) => setKeyword(e.target.value)} />
				<button className="btn btn-primary" onClick={() => fetchBooks(1)}>Search</button>
                </div>
                {user?.isAdmin && (
                    <Link to="/admin/books" className="btn btn-secondary">Create New Book</Link>
                )}
			</div>
            {loading ? <div className="text-gray-400 animate-pulse">Loading...</div> : (
                <>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
						{data.books.map((b) => <BookCard key={b._id} book={b} />)}
					</div>
                    <div className="flex gap-2 mt-4">
						{Array.from({ length: data.pages }).map((_, i) => (
                            <button key={i} className={`btn ${data.page === i + 1 ? "btn-primary" : "btn-secondary"}`} onClick={() => fetchBooks(i + 1)}>{i + 1}</button>
						))}
					</div>
				</>
			)}
		</div>
	);
}
