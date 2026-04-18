<script lang="ts">
	import { curve } from '$lib/state/curve.svelte';
	import { ui, type CopyFormat } from '$lib/state/ui.svelte';
	import { formatCurve, formatLabel } from '$lib/media/copy';
	import InkButton from './InkButton.svelte';

	const formats: CopyFormat[] = ['css', 'js', 'svelte', 'framer', 'tailwind'];
	const output = $derived(formatCurve(curve.points, ui.format));

	async function copy() {
		try {
			await navigator.clipboard.writeText(output);
			ui.flashCopied(output);
		} catch (err) {
			console.warn('copy failed', err);
		}
	}
</script>

<div class="readout">
	<div class="format-row">
		{#each formats as f (f)}
			<button
				type="button"
				class="tab"
				data-active={ui.format === f}
				onclick={() => ui.setFormat(f)}
			>
				{formatLabel(f)}
			</button>
		{/each}
	</div>

	<div class="output-row">
		<pre class="output">{output}</pre>
		<InkButton variant={ui.copied ? 'amber' : 'ink'} size="md" ariaLabel="Copy to clipboard" onclick={copy}>
			{#snippet children()}
				<span class="copy-label">{ui.copied ? 'copied ✓' : 'copy'}</span>
			{/snippet}
		</InkButton>
	</div>
</div>

<style>
	.readout {
		display: flex;
		flex-direction: column;
		gap: 10px;
	}

	.format-row {
		display: flex;
		gap: 0;
		border: 1px solid var(--color-ink);
		background: var(--color-paper-deep);
	}

	.tab {
		flex: 1;
		padding: 6px 4px;
		background: transparent;
		border: 0;
		border-right: 1px solid var(--color-ink);
		font-family: var(--font-mono);
		font-size: 10px;
		letter-spacing: 0.18em;
		text-transform: uppercase;
		color: var(--color-ink-soft);
	}

	.tab:last-child {
		border-right: 0;
	}

	.tab[data-active='true'] {
		background: var(--color-ink);
		color: var(--color-paper);
	}

	.output-row {
		display: flex;
		gap: 10px;
		align-items: stretch;
	}

	.output {
		flex: 1;
		margin: 0;
		padding: 12px 14px;
		background: var(--color-paper-deep);
		border: 1px solid var(--color-ink);
		font-family: var(--font-mono);
		font-size: 14px;
		letter-spacing: 0.01em;
		color: var(--color-ink);
		user-select: all;
		white-space: pre-wrap;
		word-break: break-all;
	}

	.copy-label {
		font-family: var(--font-mono);
		font-size: 11px;
		letter-spacing: 0.22em;
		text-transform: uppercase;
	}
</style>
