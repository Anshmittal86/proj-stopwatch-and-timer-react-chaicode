import { ClockIcon, HourglassIcon } from '../icons/Icons.jsx';
import { ModeButton } from './ModeButton.jsx';

export function AppHeader({ mode, onModeChange }) {
	return (
		<header className="flex min-h-12 items-center">
			<nav className="flex flex-wrap gap-2 sm:gap-3" aria-label="Clock mode">
				<ModeButton
					active={mode === 'timer'}
					icon={<HourglassIcon />}
					label="Timer"
					onClick={() => onModeChange('timer')}
				/>
				<ModeButton
					active={mode === 'stopwatch'}
					icon={<ClockIcon />}
					label="Stopwatch"
					onClick={() => onModeChange('stopwatch')}
				/>
			</nav>
		</header>
	);
}
