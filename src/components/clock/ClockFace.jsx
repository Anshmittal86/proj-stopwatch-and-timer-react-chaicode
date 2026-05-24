import { AnimatePresence, motion } from 'framer-motion';

export function ClockFace({ children, isPaused, progress, showMarker, showProgress = true }) {
	return (
		<section
			className="flex items-center justify-center py-[clamp(14px,2.5vw,24px)]"
			aria-label="Time display"
		>
			<motion.div
				animate={{ scale: isPaused ? 0.985 : 1 }}
				className={`progress-ring grid aspect-square w-[var(--ring-size)] place-items-center rounded-full p-2.5 ${
					isPaused ? 'paused' : ''
				} ${showProgress ? '' : 'static-track'}`}
				style={{ '--progress': `${progress * 360}deg` }}
				transition={{ duration: 0.22, ease: 'easeOut' }}
			>
				<AnimatePresence>
					{showMarker && (
						<span className="ring-marker">
							<motion.span
								animate={{ opacity: 1, scale: 1 }}
								className="ring-marker-dot"
								exit={{ opacity: 0, scale: 0.65 }}
								initial={{ opacity: 0, scale: 0.65 }}
								transition={{ duration: 0.16, ease: 'easeOut' }}
							/>
						</span>
					)}
				</AnimatePresence>
				<div className="relative z-10 flex flex-col items-center gap-4 sm:gap-5">
					{children}
				</div>
			</motion.div>
		</section>
	);
}
