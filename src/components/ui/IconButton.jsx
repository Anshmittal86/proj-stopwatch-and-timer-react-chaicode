export function IconButton({ children, label }) {
	return (
		<button
			aria-label={label}
			className="grid size-7 place-items-center p-1 text-[var(--accent)] transition hover:-translate-y-0.5"
			type="button"
		>
			{children}
		</button>
	);
}
