import { motion } from 'framer-motion';
import { TIMER_PRESETS } from '../../constants/time.js';
import { formatTimer } from '../../utils/time.js';

export function TimerPresets({ disabled, onAdd }) {
	return (
		<div className="flex max-w-[250px] flex-wrap justify-center gap-2 sm:max-w-[270px]" aria-label="Add time">
			{TIMER_PRESETS.map((seconds) => (
				<motion.button
					className="min-h-9 min-w-[76px] rounded-full bg-[var(--button)] px-3 text-sm font-bold text-[var(--text)] transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60 sm:min-h-10 sm:min-w-[82px]"
					disabled={disabled}
					key={seconds}
					onClick={() => onAdd(seconds)}
					type="button"
					whileHover={{ y: -2 }}
					whileTap={{ scale: 0.94 }}
				>
					+{formatTimer(seconds)}
				</motion.button>
			))}
		</div>
	);
}
