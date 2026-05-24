import { useEffect } from 'react';
import { ClockFace } from '../../components/clock/ClockFace.jsx';
import { Controls } from '../../components/clock/Controls.jsx';
import { TimerInput } from '../../components/timer/TimerInput.jsx';
import { TimerPresets } from '../../components/timer/TimerPresets.jsx';
import { useTimer } from '../../hooks/useTimer.js';
import { formatTimer } from '../../utils/time.js';

export function TimerView({ onPausedChange }) {
	const { addTime, initialSeconds, isRunning, remainingSeconds, reset, setTimer, toggle } =
		useTimer();
	const progress = initialSeconds > 0 ? 1 - remainingSeconds / initialSeconds : 0;
	const isPaused = !isRunning && remainingSeconds > 0 && remainingSeconds < initialSeconds;

	useEffect(() => {
		onPausedChange(isPaused);

		return () => onPausedChange(false);
	}, [isPaused, onPausedChange]);

	return (
		<>
			<div className="flex min-h-9 items-center justify-center">
				<TimerInput
					disabled={isRunning}
					seconds={Math.round(remainingSeconds)}
					onChange={setTimer}
				/>
			</div>

			<ClockFace progress={progress} showMarker={isRunning || progress > 0} isPaused={isPaused}>
				<strong className="text-[clamp(2.8rem,13vw,3.45rem)] font-[390] leading-none tracking-normal text-[var(--text)] sm:text-[clamp(3.2rem,5vw,3.8rem)]">
					{formatTimer(remainingSeconds)}
				</strong>
				<span className="-mt-1.5 h-px w-[126px] bg-[color-mix(in_srgb,var(--muted)_34%,transparent)] sm:w-[150px]" />
				<TimerPresets disabled={false} onAdd={addTime} />
			</ClockFace>

			<Controls isRunning={isRunning} onReset={reset} onToggle={toggle} />
		</>
	);
}
