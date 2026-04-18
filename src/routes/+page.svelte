<script lang="ts">
	import CurveEditor from '$lib/components/CurveEditor.svelte';
	import PaperPanel from '$lib/components/PaperPanel.svelte';
	import Readout from '$lib/components/Readout.svelte';
	import Preview from '$lib/components/Preview.svelte';
</script>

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

	.readout {
		max-width: 720px;
	}

	@media (max-width: 820px) {
		.bench {
			grid-template-columns: 1fr;
		}
	}
</style>
