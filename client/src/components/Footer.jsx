export default function Footer() {
	return (
		<footer className="border-t">
			<div className="container py-6 text-sm text-gray-500">
				© {new Date().getFullYear()} BookStore. All rights reserved.
			</div>
		</footer>
	);
}
