import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AppHeader } from './components/layout/AppHeader.jsx';
import { StopwatchView } from './features/stopwatch/StopwatchView.jsx';
import { TimerView } from './features/timer/TimerView.jsx';

export default function App() {
	const [mode, setMode] = useState('timer');
	const [isPaused, setIsPaused] = useState(false);

	return (
		<main
			className={`app-theme ${isPaused ? 'paused' : ''} flex min-h-screen items-center justify-center p-3 sm:p-5`}
		>
			<motion.div
				animate={{ opacity: 1, scale: 1, y: 0 }}
				className="min-h-[min(620px,calc(100vh-24px))] w-full max-w-[580px] overflow-hidden rounded-[10px] border border-[var(--panel-border)] bg-[var(--panel)] p-4 shadow-[0_18px_55px_rgba(5,8,14,0.22)] sm:min-h-[clamp(500px,66vh,560px)] sm:p-5"
				initial={{ opacity: 0, scale: 0.98, y: 12 }}
				transition={{ duration: 0.28, ease: 'easeOut' }}
			>
				<AppHeader mode={mode} onModeChange={setMode} />
				<div className="grid min-h-[calc(100vh-120px)] grid-rows-[auto_1fr_auto] sm:min-h-[455px]">
					<AnimatePresence mode="wait">
						<motion.div
							animate={{ opacity: 1, x: 0 }}
							className="grid min-h-full grid-rows-[auto_1fr_auto]"
							exit={{ opacity: 0, x: mode === 'timer' ? -18 : 18 }}
							initial={{ opacity: 0, x: mode === 'timer' ? 18 : -18 }}
							key={mode}
							transition={{ duration: 0.18, ease: 'easeOut' }}
						>
							{mode === 'timer' ? (
								<TimerView onPausedChange={setIsPaused} />
							) : (
								<StopwatchView onPausedChange={setIsPaused} />
							)}
						</motion.div>
					</AnimatePresence>
				</div>
			</motion.div>
		</main>
	);
}
