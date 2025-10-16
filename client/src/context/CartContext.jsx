import { createContext, useContext, useEffect, useMemo, useState } from "react";

const CartContext = createContext(null);
export const useCart = () => useContext(CartContext);

export function CartProvider({ children }) {
    const [cart, setCart] = useState([]);
    const [hydrated, setHydrated] = useState(false);

    useEffect(() => {
        const cached = localStorage.getItem("cart");
        if (cached) {
            try { setCart(JSON.parse(cached)); } catch {}
        }
        setHydrated(true);
    }, []);

    useEffect(() => {
        if (!hydrated) return; // avoid overwriting before first load
        localStorage.setItem("cart", JSON.stringify(cart));
    }, [cart, hydrated]);

	const addToCart = (item) => {
		setCart((prev) => {
			const idx = prev.findIndex((p) => p.bookId === item.bookId);
			if (idx >= 0) {
				const next = [...prev];
				next[idx] = { ...next[idx], qty: next[idx].qty + item.qty };
				return next;
			}
			return [...prev, item];
		});
	};

	const removeFromCart = (bookId) => setCart((prev) => prev.filter((i) => i.bookId !== bookId));
	const updateQty = (bookId, qty) => setCart((prev) => prev.map((i) => (i.bookId === bookId ? { ...i, qty } : i)));
	const clearCart = () => setCart([]);

	const value = useMemo(() => ({ cart, addToCart, removeFromCart, updateQty, clearCart }), [cart]);

	return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
