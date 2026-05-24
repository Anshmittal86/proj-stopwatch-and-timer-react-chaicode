import { useEffect, useRef, useState } from 'react';
import { TIMER_DEFAULT_SECONDS, TIMER_MAX_SECONDS } from '../constants/time.js';
import { clamp } from '../utils/time.js';

export function useTimer() {
	const [initialSeconds, setInitialSeconds] = useState(TIMER_DEFAULT_SECONDS);
	const [isRunning, setIsRunning] = useState(false);
	const [remainingSeconds, setRemainingSeconds] = useState(TIMER_DEFAULT_SECONDS);
	const remainingSecondsRef = useRef(TIMER_DEFAULT_SECONDS);
	const remainingAtStart = useRef(TIMER_DEFAULT_SECONDS);
	const startedAt = useRef(0);

	useEffect(() => {
		if (!isRunning) return undefined;

		startedAt.current = performance.now();
		remainingAtStart.current = remainingSecondsRef.current;

		const interval = window.setInterval(() => {
			const elapsed = (performance.now() - startedAt.current) / 1000;
			const nextRemaining = Math.max(0, remainingAtStart.current - elapsed);

			remainingSecondsRef.current = nextRemaining;
			setRemainingSeconds(nextRemaining);

			if (nextRemaining <= 0) {
				setIsRunning(false);
			}
		}, 100);

		return () => window.clearInterval(interval);
	}, [isRunning]);

	const syncRunningBase = (seconds) => {
		if (!isRunning) return;
		startedAt.current = performance.now();
		remainingAtStart.current = seconds;
	};

	const addTime = (seconds) => {
		setInitialSeconds((current) => clamp(current + seconds, 0, TIMER_MAX_SECONDS));
		const nextSeconds = clamp(remainingSecondsRef.current + seconds, 0, TIMER_MAX_SECONDS);

		remainingSecondsRef.current = nextSeconds;
		syncRunningBase(nextSeconds);
		setRemainingSeconds(nextSeconds);
	};

	const reset = () => {
		setIsRunning(false);
		remainingSecondsRef.current = initialSeconds;
		setRemainingSeconds(initialSeconds);
	};

	const setTimer = (seconds) => {
		const nextSeconds = clamp(seconds, 0, TIMER_MAX_SECONDS);
		setInitialSeconds(nextSeconds);
		remainingSecondsRef.current = nextSeconds;
		setRemainingSeconds(nextSeconds);
	};

	const toggle = () => {
		if (remainingSeconds > 0) {
			setIsRunning((running) => !running);
		}
	};

	return {
		addTime,
		initialSeconds,
		isRunning,
		remainingSeconds,
		reset,
		setTimer,
		toggle,
	};
}
