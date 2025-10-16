export default function Rating({ value = 0, max = 5 }) {
	return (
		<div className="flex">
			{Array.from({ length: max }).map((_, i) => (
				<span key={i}>{i + 1 <= Math.round(value) ? "★" : "☆"}</span>
			))}
		</div>
	);
}
