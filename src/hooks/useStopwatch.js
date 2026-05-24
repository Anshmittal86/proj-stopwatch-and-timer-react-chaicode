import { useEffect, useMemo, useRef, useState } from 'react';

const STOPWATCH_RING_INTERVAL_SECONDS = 4;

export function useStopwatch() {
	const [elapsedSeconds, setElapsedSeconds] = useState(0);
	const [isRunning, setIsRunning] = useState(false);
	const elapsedSecondsRef = useRef(0);
	const elapsedAtStart = useRef(0);
	const startedAt = useRef(0);

	useEffect(() => {
		if (!isRunning) return undefined;

		startedAt.current = performance.now();
		elapsedAtStart.current = elapsedSecondsRef.current;

		const interval = window.setInterval(() => {
			const nextElapsed = elapsedAtStart.current + (performance.now() - startedAt.current) / 1000;

			elapsedSecondsRef.current = nextElapsed;
			setElapsedSeconds(nextElapsed);
		}, 30);

		return () => window.clearInterval(interval);
	}, [isRunning]);

	const progress = useMemo(
		() => (elapsedSeconds % STOPWATCH_RING_INTERVAL_SECONDS) / STOPWATCH_RING_INTERVAL_SECONDS,
		[elapsedSeconds],
	);

	const reset = () => {
		setIsRunning(false);
		elapsedSecondsRef.current = 0;
		setElapsedSeconds(0);
	};

	const toggle = () => setIsRunning((running) => !running);

	return {
		elapsedSeconds,
		isRunning,
		progress,
		reset,
		toggle,
	};
}
