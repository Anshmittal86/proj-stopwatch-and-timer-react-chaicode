function BaseIcon({ children }) {
	return (
		<svg
			aria-hidden="true"
			className="size-[1.25em] fill-none stroke-current stroke-[2.3] [stroke-linecap:round] [stroke-linejoin:round]"
			viewBox="0 0 24 24"
		>
			{children}
		</svg>
	);
}

export function CheckIcon() {
	return (
		<BaseIcon>
			<path d="m20 6-11 11-5-5" />
		</BaseIcon>
	);
}

export function ClockIcon() {
	return (
		<BaseIcon>
			<circle cx="12" cy="12" r="9" />
			<path d="M12 7v5l3 3" />
		</BaseIcon>
	);
}

export function HourglassIcon() {
	return (
		<BaseIcon>
			<path d="M6 3h12M6 21h12M8 3c0 4 2.7 6.2 4 7 1.3-.8 4-3 4-7M8 21c0-4 2.7-6.2 4-7 1.3.8 4 3 4 7" />
		</BaseIcon>
	);
}

export function PauseIcon() {
	return (
		<svg aria-hidden="true" className="size-5 fill-current sm:size-6" viewBox="0 0 24 24">
			<path d="M7 5h4v14H7ZM13 5h4v14h-4Z" />
		</svg>
	);
}

export function PlayIcon() {
	return (
		<svg aria-hidden="true" className="size-5 fill-current sm:size-6" viewBox="0 0 24 24">
			<path d="M8 5v14l11-7Z" />
		</svg>
	);
}

export function ResetIcon() {
	return (
		<BaseIcon>
			<path d="M6 8a8 8 0 1 1-1.8 8.9" />
			<path d="M6 3v5h5" />
		</BaseIcon>
	);
}

export function SquareIcon() {
	return (
		<BaseIcon>
			<rect height="14" rx="1.5" width="14" x="5" y="5" />
		</BaseIcon>
	);
}

export function VolumeIcon() {
	return (
		<BaseIcon>
			<path d="M4 9v6h4l5 4V5L8 9H4Z" />
			<path d="M16.5 8.5a5 5 0 0 1 0 7" />
		</BaseIcon>
	);
}
