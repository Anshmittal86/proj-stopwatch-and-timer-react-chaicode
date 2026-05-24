export function clamp(value, min, max) {
	return Math.min(Math.max(value, min), max);
}

export function formatTimer(totalSeconds) {
	const safeSeconds = Math.max(0, Math.ceil(totalSeconds));
	const minutes = Math.floor(safeSeconds / 60);
	const seconds = safeSeconds % 60;

	return `${minutes}:${seconds.toString().padStart(2, '0')}`;
}

export function formatStopwatch(totalSeconds) {
	const seconds = Math.floor(totalSeconds);
	const hundredths = Math.floor((totalSeconds - seconds) * 100);

	return `${seconds}.${hundredths.toString().padStart(2, '0')}`;
}
