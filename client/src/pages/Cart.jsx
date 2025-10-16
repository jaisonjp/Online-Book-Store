import { useCart } from "../context/CartContext.jsx";
import { formatCurrency } from "../utils/formatCurrency.js";
import { Link } from "react-router-dom";

export default function Cart() {
	const { cart, updateQty, removeFromCart } = useCart();
	const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);

	return (
		<div>
			<h1 className="text-2xl font-bold mb-4">Cart</h1>
			{cart.length === 0 ? <div>Your cart is empty</div> : (
				<div className="grid md:grid-cols-3 gap-6">
					<div className="md:col-span-2 space-y-4">
						{cart.map((i) => (
							<div key={i.bookId} className="card flex items-center gap-4">
								<img src={i.image || 'https://via.placeholder.com/100'} alt={i.name} className="w-20 h-20 object-cover rounded" />
								<div className="flex-1">
									<div className="font-semibold">{i.name}</div>
									<div className="text-sm text-gray-600">{formatCurrency(i.price)}</div>
								</div>
								<input type="number" min="1" className="input w-24" value={i.qty} onChange={(e) => updateQty(i.bookId, Number(e.target.value))} />
								<button className="btn btn-secondary" onClick={() => removeFromCart(i.bookId)}>Remove</button>
							</div>
						))}
					</div>
					<div className="card space-y-3">
						<div className="font-semibold">Subtotal: {formatCurrency(total)}</div>
						<Link to="/checkout" className="btn btn-primary text-center">Proceed to Checkout</Link>
					</div>
				</div>
			)}
		</div>
	);
}
