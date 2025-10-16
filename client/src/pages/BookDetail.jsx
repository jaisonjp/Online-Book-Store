import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { addReview, getBook, deleteBook } from "../api/books";
import Rating from "../components/Rating.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { useCart } from "../context/CartContext.jsx";
import { formatCurrency } from "../utils/formatCurrency.js";
import { useNavigate } from "react-router-dom";

export default function BookDetail() {
	const { id } = useParams();
	const [book, setBook] = useState(null);
	const [rating, setRating] = useState(5);
	const [comment, setComment] = useState("");
  const { user } = useAuth();
	const { addToCart } = useCart();
  const navigate = useNavigate();

	useEffect(() => {
		getBook(id).then(setBook);
	}, [id]);

	if (!book) return <div>Loading...</div>;

	const onReview = async () => {
		await addReview(id, { rating, comment });
		const updated = await getBook(id);
		setBook(updated);
		setComment("");
	};

  return (
		<div className="grid md:grid-cols-2 gap-6">
			<img src={book.image || "https://via.placeholder.com/600x800?text=Book"} alt={book.title} className="w-full rounded" />
			<div>
				<h1 className="text-2xl font-bold">{book.title}</h1>
				<div className="text-gray-600">{book.author}</div>
				<div className="flex items-center gap-2 mt-1">
					<Rating value={book.rating} /> <span className="text-xs text-gray-500">({book.numReviews})</span>
				</div>
				<div className="mt-3">{book.description}</div>
				<div className="mt-4 font-bold text-xl">{formatCurrency(book.price)}</div>
        {user?.isAdmin ? (
          <div className="mt-4 flex gap-2">
            <button className="btn btn-secondary" onClick={async () => {
              if (confirm('Delete this book?')) {
                await deleteBook(book._id);
                navigate('/books');
              }
            }}>Delete Book</button>
          </div>
        ) : (
          <div className="mt-4">
            <button className="btn btn-primary" onClick={() => addToCart({ bookId: book._id, name: book.title, price: book.price, image: book.image, qty: 1 })}>
              Add to Cart
            </button>
          </div>
        )}

        {!user?.isAdmin && (
          <div className="mt-8">
            <h2 className="font-semibold mb-2">Write a review</h2>
            {user ? (
              <div className="space-y-2">
                <select className="input" value={rating} onChange={(e) => setRating(Number(e.target.value))}>
                  {[5,4,3,2,1].map(v => <option key={v} value={v}>{v}</option>)}
                </select>
                <textarea className="input" rows="3" placeholder="Your thoughts..." value={comment} onChange={(e) => setComment(e.target.value)} />
                <button className="btn btn-secondary" onClick={onReview}>Submit</button>
              </div>
            ) : <div>Please login to review</div>}
          </div>
        )}
			</div>
		</div>
	);
}
