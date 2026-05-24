import { useEffect } from 'react';
import { ClockFace } from '../../components/clock/ClockFace.jsx';
import { Controls } from '../../components/clock/Controls.jsx';
import { useStopwatch } from '../../hooks/useStopwatch.js';
import { formatStopwatch } from '../../utils/time.js';

export function StopwatchView({ onPausedChange }) {
	const { elapsedSeconds, isRunning, progress, reset, toggle } = useStopwatch();
	const isPaused = !isRunning && elapsedSeconds > 0;

	useEffect(() => {
		onPausedChange(isPaused);

		return () => onPausedChange(false);
	}, [isPaused, onPausedChange]);

	return (
		<>
			<ClockFace
				progress={progress}
				showMarker={elapsedSeconds > 0}
				isPaused={isPaused}
				showProgress={false}
			>
				<strong className="text-[clamp(2.8rem,13vw,3.45rem)] font-[390] leading-none tracking-normal text-[var(--text)] sm:text-[clamp(3.2rem,5vw,3.8rem)]">
					{formatStopwatch(elapsedSeconds)}
				</strong>
			</ClockFace>

			<Controls isRunning={isRunning} onReset={reset} onToggle={toggle} />
		</>
	);
}
