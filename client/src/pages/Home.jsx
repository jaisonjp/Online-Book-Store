import { useEffect, useState } from "react";
import { listBooks } from "../api/books";
import BookCard from "../components/BookCard.jsx";

export default function Home() {
	const [data, setData] = useState({ books: [], total: 0, page: 1, pages: 1 });
	useEffect(() => {
		listBooks({ pageSize: 8 }).then(setData).catch(() => setData({ books: [], total: 0, page: 1, pages: 1 }));
	}, []);
	return (
		<div>
			<h1 className="text-2xl font-bold mb-4">Featured Books</h1>
			<div className="grid grid-cols-2 md:grid-cols-4 gap-4">
				{data.books.map((b) => <BookCard key={b._id} book={b} />)}
			</div>
		</div>
	);
}
