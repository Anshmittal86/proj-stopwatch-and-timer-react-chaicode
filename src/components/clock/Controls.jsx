import { motion } from 'framer-motion';
import { PauseIcon, PlayIcon, ResetIcon } from '../icons/Icons.jsx';

export function Controls({ isRunning, onReset, onToggle }) {
	return (
		<div className="flex flex-col gap-2 min-[431px]:flex-row sm:gap-2.5">
			<motion.button
				aria-label={isRunning ? 'Pause' : 'Start'}
				className="grid h-12 min-w-0 flex-1 place-items-center rounded-full bg-[var(--primary-control)] text-[var(--primary-control-text)] transition hover:-translate-y-0.5 sm:h-14"
				onClick={onToggle}
				type="button"
				whileHover={{ y: -2 }}
				whileTap={{ scale: 0.97 }}
			>
				{isRunning ? <PauseIcon /> : <PlayIcon />}
			</motion.button>
			<motion.button
				aria-label="Reset"
				className="grid h-12 min-w-0 flex-1 place-items-center rounded-full bg-[var(--button)] text-[var(--text)] transition hover:-translate-y-0.5 sm:h-14"
				onClick={onReset}
				type="button"
				whileHover={{ y: -2 }}
				whileTap={{ scale: 0.97, rotate: -12 }}
			>
				<ResetIcon />
			</motion.button>
		</div>
	);
}
