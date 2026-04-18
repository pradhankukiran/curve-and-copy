<script lang="ts">
	import CurveEditor from '$lib/components/CurveEditor.svelte';
	import PaperPanel from '$lib/components/PaperPanel.svelte';
	import Readout from '$lib/components/Readout.svelte';
	import Preview from '$lib/components/Preview.svelte';
	import PresetShelf from '$lib/components/PresetShelf.svelte';
	import InkButton from '$lib/components/InkButton.svelte';
	import SerialPlate from '$lib/components/SerialPlate.svelte';
	import CornerCrosshair from '$lib/components/CornerCrosshair.svelte';
	import { curve } from '$lib/state/curve.svelte';
	import { ui } from '$lib/state/ui.svelte';
	import { PRESETS } from '$lib/math/presets';
	import { formatCurve } from '$lib/media/copy';
	import { onMount } from 'svelte';

	onMount(() => {
		if (window.location.hash) curve.fromHash(window.location.hash);
	});

	let hashWriteTimer: ReturnType<typeof setTimeout> | null = null;
	$effect(() => {
		const hash = curve.toHash();
		if (hashWriteTimer) clearTimeout(hashWriteTimer);
		hashWriteTimer = setTimeout(() => {
			if (typeof window !== 'undefined') {
				history.replaceState(null, '', `${window.location.pathname}${hash}`);
			}
		}, 220);
	});

	async function shareUrl() {
		if (typeof window === 'undefined') return;
		const url = `${window.location.origin}${window.location.pathname}${curve.toHash()}`;
		try {
			await navigator.clipboard.writeText(url);
			ui.flashCopied(url);
		} catch (err) {
			console.warn('share copy failed', err);
		}
	}

	function onKey(e: KeyboardEvent) {
		const target = e.target as HTMLElement | null;
		if (target && (target.tagName === 'INPUT' || target.tagName === 'SELECT' || target.tagName === 'TEXTAREA')) return;
		if (e.metaKey || e.ctrlKey || e.altKey) return;

		if (e.key === 'p' || e.key === 'P') {
			e.preventDefault();
			ui.togglePlay();
			return;
		}
		if (e.key === 'r' || e.key === 'R') {
			e.preventDefault();
			curve.reset();
			return;
		}
		if (e.key === 'c' || e.key === 'C') {
			e.preventDefault();
			const text = formatCurve(curve.points, ui.format);
			navigator.clipboard?.writeText(text).then(() => ui.flashCopied(text));
			return;
		}
		const n = Number(e.key);
		if (!Number.isNaN(n) && n >= 1 && n <= PRESETS.length) {
			e.preventDefault();
			curve.applyPoints(PRESETS[n - 1].points);
		}
	}
</script>

<svelte:window onkeydown={onKey} />

<svelte:head>
	<title>curve-and-copy · a drafting-table for motion curves</title>
	<meta
		name="description"
		content="A drafting-table bezier easing editor. Drag two control points, feel the motion, copy the cubic-bezier string. Built with Svelte."
	/>
</svelte:head>

<main>
	<header class="head">
		<div class="title-block">
			<h1 class="wordmark">curve<em class="sep">·and·</em>copy</h1>
			<p class="tag">a drafting-table for motion curves</p>
		</div>
		<div class="head-actions">
			<InkButton size="sm" variant="paper" ariaLabel="Share URL" onclick={shareUrl}>
				{#snippet children()}<span class="ctl-label">share link</span>{/snippet}
			</InkButton>
		</div>
	</header>

	<div class="bench">
		<section class="editor">
			<PaperPanel title="CURVE" tag="unit box">
				<CurveEditor />
			</PaperPanel>
		</section>

		<section class="preview">
			<PaperPanel title="PREVIEW" tag="run &amp; compare" pad="lg">
				<Preview />
			</PaperPanel>
		</section>
	</div>

	<section class="readout">
		<PaperPanel title="OUTPUT" tag="paste anywhere">
			<Readout />
		</PaperPanel>
	</section>

	<section class="presets">
		<PaperPanel title="PRESETS" tag="press 1–9" pad="md">
			<PresetShelf />
		</PaperPanel>
	</section>

	<footer class="footer">
		<SerialPlate serial="A-001" title="MOTION CURVE" />
		<span class="caveat">drafted locally. pasted anywhere.</span>
		<span class="shortcut-note">
			<kbd>P</kbd> play · <kbd>C</kbd> copy · <kbd>R</kbd> reset · <kbd>1…9</kbd> preset
		</span>
	</footer>

	<!-- Corner registration crosshairs around the whole bench -->
	<CornerCrosshair position="tl" />
	<CornerCrosshair position="tr" />
	<CornerCrosshair position="bl" />
	<CornerCrosshair position="br" />
</main>

<style>
	main {
		position: relative;
		min-height: 100dvh;
		display: flex;
		flex-direction: column;
		gap: 24px;
		padding: 28px 36px 60px;
		max-width: 1200px;
		margin: 0 auto;
	}

	.footer {
		display: flex;
		align-items: center;
		flex-wrap: wrap;
		gap: 14px;
		padding-top: 16px;
		border-top: 1px dashed var(--color-ink-ghost);
	}

	.caveat {
		font-family: var(--font-hand);
		font-size: 20px;
		color: var(--color-red-pen);
		transform: rotate(-1.2deg);
	}

	.shortcut-note {
		margin-left: auto;
		font-family: var(--font-mono);
		font-size: 10px;
		letter-spacing: 0.14em;
		color: var(--color-ink-soft);
		text-transform: uppercase;
		display: inline-flex;
		flex-wrap: wrap;
		gap: 6px;
	}

	.shortcut-note kbd {
		display: inline-block;
		padding: 1px 6px;
		background: var(--color-paper);
		border: 1px solid var(--color-ink);
		font-family: var(--font-mono);
		font-size: 10px;
	}

	.head {
		display: flex;
		align-items: flex-end;
		justify-content: space-between;
		gap: 24px;
		flex-wrap: wrap;
	}

	.title-block {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: 4px;
	}

	.head-actions {
		display: flex;
		gap: 8px;
	}

	.ctl-label {
		font-family: var(--font-mono);
		font-size: 11px;
		letter-spacing: 0.22em;
		text-transform: uppercase;
	}

	.wordmark {
		margin: 0;
		font-family: var(--font-serif);
		font-weight: 500;
		font-size: 44px;
		letter-spacing: -0.01em;
		color: var(--color-ink);
	}

	.sep {
		font-style: italic;
		color: var(--color-red-pen);
		margin: 0 2px;
	}

	.tag {
		margin: 0;
		font-family: var(--font-mono);
		font-size: 10px;
		letter-spacing: 0.28em;
		text-transform: uppercase;
		color: var(--color-ink-soft);
	}

	.bench {
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(320px, 1fr);
		gap: 24px;
		align-items: start;
	}

	.editor,
	.preview {
		min-width: 0;
	}

	.readout,
	.presets {
		max-width: 900px;
	}

	@media (max-width: 820px) {
		.bench {
			grid-template-columns: 1fr;
		}
	}
</style>
