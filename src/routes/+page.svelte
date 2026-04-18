<script lang="ts">
	import CurveEditor from '$lib/components/CurveEditor.svelte';
	import PaperPanel from '$lib/components/PaperPanel.svelte';
	import Readout from '$lib/components/Readout.svelte';
	import Preview from '$lib/components/Preview.svelte';
	import PresetShelf from '$lib/components/PresetShelf.svelte';
	import { curve } from '$lib/state/curve.svelte';
	import { ui } from '$lib/state/ui.svelte';
	import { PRESETS } from '$lib/math/presets';
	import { formatCurve } from '$lib/media/copy';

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
		<h1 class="wordmark">curve<em class="sep">·and·</em>copy</h1>
		<p class="tag">a drafting-table for motion curves</p>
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
</main>

<style>
	main {
		min-height: 100dvh;
		display: flex;
		flex-direction: column;
		gap: 24px;
		padding: 28px 24px 60px;
		max-width: 1200px;
		margin: 0 auto;
	}

	.head {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: 4px;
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
