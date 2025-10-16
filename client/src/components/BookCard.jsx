import { Link } from "react-router-dom";
import Rating from "./Rating.jsx";
import { formatCurrency } from "../utils/formatCurrency.js";

export default function BookCard({ book }) {
	return (
    <div className="card hover:shadow-glow">
			<Link to={`/books/${book._id}`}>
				<img src={book.image || "https://via.placeholder.com/300x400?text=Book"} alt={book.title} className="w-full h-56 object-cover rounded" />
			</Link>
			<div className="mt-3">
				<Link to={`/books/${book._id}`} className="font-semibold hover:underline">{book.title}</Link>
				<div className="text-sm text-gray-600">{book.author}</div>
				<div className="flex items-center gap-2 mt-1">
					<Rating value={book.rating} /> <span className="text-xs text-gray-500">({book.numReviews})</span>
				</div>
				<div className="mt-2 font-bold">{formatCurrency(book.price)}</div>
			</div>
		</div>
	);
}
