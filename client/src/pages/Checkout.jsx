import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import { createOrder, markOrderPaid } from "../api/orders";
import { createPaymentIntent } from "../api/payments";
import { useState } from "react";

export default function Checkout() {
	const { cart, clearCart } = useCart();
	const navigate = useNavigate();
	const [address, setAddress] = useState({ address: "", city: "", postalCode: "", country: "" });
	const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);

    const payAndMark = async (token) => {
		await createPaymentIntent({ amount: Math.round(total * 100), currency: "usd" });

		const order = await createOrder({
			orderItems: cart.map(i => ({ name: i.name, qty: i.qty, image: i.image, price: i.price, book: i.bookId })),
			shippingAddress: address,
			paymentMethod: "Stripe",
			itemsPrice: total,
			taxPrice: 0,
			shippingPrice: 0,
			totalPrice: total
		});

		await markOrderPaid(order._id, {
			id: token.id,
			status: "succeeded",
			update_time: new Date().toISOString(),
			email_address: token.email
		});

		clearCart();
		navigate("/payment-success");
	};

    const mockPay = async () => {
        const fakeToken = { id: `tok_mock_${Date.now()}`, email: "mock@example.com" };
        await payAndMark(fakeToken);
    };

	return (
		<div className="max-w-xl">
			<h1 className="text-2xl font-bold mb-4">Checkout</h1>
            <div className="card space-y-3">
                {cart.length === 0 && (
                    <div className="text-sm text-red-600">Your cart is empty. <Link className="underline" to="/books">Browse books</Link>.</div>
                )}
				<input className="input" placeholder="Address" value={address.address} onChange={e => setAddress({ ...address, address: e.target.value })} />
				<input className="input" placeholder="City" value={address.city} onChange={e => setAddress({ ...address, city: e.target.value })} />
				<input className="input" placeholder="Postal Code" value={address.postalCode} onChange={e => setAddress({ ...address, postalCode: e.target.value })} />
				<input className="input" placeholder="Country" value={address.country} onChange={e => setAddress({ ...address, country: e.target.value })} />
                <button className="btn btn-primary w-full" disabled={cart.length === 0 || total <= 0} onClick={mockPay}>Pay ${total.toFixed(2)}</button>
			</div>
		</div>
	);
}
