export type CopyFormat = 'css' | 'js' | 'svelte' | 'framer' | 'tailwind';

class UIState {
	playing = $state(true);
	compareId = $state<string | null>(null);
	format = $state<CopyFormat>('css');
	copied = $state<string | null>(null);
	reducedMotion = $state(false);
	animCursor = $state(0); // 0..1, position along time during playback

	#copyResetTimer: ReturnType<typeof setTimeout> | null = null;

	constructor() {
		if (typeof window !== 'undefined') {
			const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
			this.reducedMotion = mq.matches;
			mq.addEventListener?.('change', (e) => (this.reducedMotion = e.matches));
		}
	}

	togglePlay() {
		this.playing = !this.playing;
	}

	setFormat(f: CopyFormat) {
		this.format = f;
	}

	setCompare(id: string | null) {
		this.compareId = id;
	}

	flashCopied(what: string) {
		this.copied = what;
		if (this.#copyResetTimer) clearTimeout(this.#copyResetTimer);
		this.#copyResetTimer = setTimeout(() => (this.copied = null), 1500);
	}
}

export const ui = new UIState();
