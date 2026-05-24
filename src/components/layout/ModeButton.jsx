import { motion } from 'framer-motion';
import { CheckIcon } from '../icons/Icons.jsx';

export function ModeButton({ active, icon, label, onClick }) {
	return (
		<motion.button
			animate={{ scale: active ? 1.02 : 1 }}
			className={`inline-flex min-h-10 items-center gap-2 rounded-full px-3 text-[0.9rem] font-bold text-[var(--text)] transition hover:-translate-y-0.5 sm:min-h-11 sm:px-4 sm:text-base ${
				active ? 'bg-[var(--accent-strong)]' : 'bg-transparent'
			}`}
			whileHover={{ y: -2 }}
			whileTap={{ scale: 0.96 }}
			onClick={onClick}
			type="button"
		>
			<span className="grid place-items-center">{active ? <CheckIcon /> : icon}</span>
			{label}
		</motion.button>
	);
}
