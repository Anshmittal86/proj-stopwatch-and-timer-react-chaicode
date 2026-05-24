import { TIMER_MAX_SECONDS } from '../../constants/time.js';
import { clamp } from '../../utils/time.js';

export function TimerInput({ disabled, onChange, seconds }) {
	const minutesValue = Math.floor(seconds / 60);
	const secondsValue = seconds % 60;

	const updatePart = (part, value) => {
		const nextValue = Number(value);
		const minutes = part === 'minutes' ? nextValue : minutesValue;
		const nextSeconds = part === 'seconds' ? nextValue : secondsValue;

		if (Number.isFinite(nextValue)) {
			onChange(clamp(minutes * 60 + nextSeconds, 0, TIMER_MAX_SECONDS));
		}
	};

	return (
		<label className="flex items-center gap-2 text-xs font-bold text-[var(--muted)] sm:text-sm">
			<span>Set timer</span>
			<input
				aria-label="Timer minutes"
				className="w-12 rounded-lg border border-[var(--panel-border)] bg-[#252b3b] px-2 py-1.5 text-center text-sm text-[var(--text)] outline-none focus:border-[var(--accent)] focus:ring-3 focus:ring-[color-mix(in_srgb,var(--accent)_24%,transparent)] sm:w-14"
				disabled={disabled}
				max="99"
				min="0"
				onChange={(event) => updatePart('minutes', event.target.value)}
				type="number"
				value={minutesValue}
			/>
			<span className="-mx-1 text-base text-[var(--text)]">:</span>
			<input
				aria-label="Timer seconds"
				className="w-12 rounded-lg border border-[var(--panel-border)] bg-[#252b3b] px-2 py-1.5 text-center text-sm text-[var(--text)] outline-none focus:border-[var(--accent)] focus:ring-3 focus:ring-[color-mix(in_srgb,var(--accent)_24%,transparent)] sm:w-14"
				disabled={disabled}
				max="59"
				min="0"
				onChange={(event) => updatePart('seconds', clamp(Number(event.target.value), 0, 59))}
				type="number"
				value={secondsValue}
			/>
		</label>
	);
}
