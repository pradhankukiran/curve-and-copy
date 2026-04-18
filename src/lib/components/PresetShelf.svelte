<script lang="ts">
	import { curve } from '$lib/state/curve.svelte';
	import { PRESETS, type Preset } from '$lib/math/presets';

	function apply(p: Preset) {
		curve.applyPoints(p.points);
	}

	function isActive(p: Preset): boolean {
		return (
			Math.abs(curve.x1 - p.points.x1) < 0.005 &&
			Math.abs(curve.y1 - p.points.y1) < 0.005 &&
			Math.abs(curve.x2 - p.points.x2) < 0.005 &&
			Math.abs(curve.y2 - p.points.y2) < 0.005
		);
	}
</script>

<div class="shelf" role="group" aria-label="Easing presets">
	{#each PRESETS as p, i (p.id)}
		{@const active = isActive(p)}
		<button
			type="button"
			class="chip"
			data-active={active}
			onclick={() => apply(p)}
			title={p.hint}
		>
			<span class="num">{i + 1}</span>
			<span class="label">{p.label}</span>
			{#if p.hint}
				<span class="hint">{p.hint}</span>
			{/if}
		</button>
	{/each}
</div>

<style>
	.shelf {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
		gap: 8px;
	}

	.chip {
		display: grid;
		grid-template-columns: auto 1fr;
		grid-template-rows: auto auto;
		column-gap: 8px;
		row-gap: 2px;
		padding: 8px 10px;
		background: var(--color-paper);
		border: 1px solid var(--color-ink);
		text-align: left;
		transition: background 100ms var(--ease-draft);
	}

	.chip:hover {
		background: var(--color-paper-deep);
	}

	.chip[data-active='true'] {
		background: var(--color-ink);
		color: var(--color-paper);
	}

	.num {
		grid-row: 1 / 3;
		align-self: center;
		width: 18px;
		height: 18px;
		display: grid;
		place-items: center;
		background: var(--color-red-pen);
		color: var(--color-paper);
		font-family: var(--font-mono);
		font-size: 9px;
		letter-spacing: 0;
	}

	.chip[data-active='true'] .num {
		background: var(--color-amber);
		color: var(--color-ink);
	}

	.label {
		grid-column: 2;
		grid-row: 1;
		font-family: var(--font-mono);
		font-size: 11px;
		letter-spacing: 0.12em;
		text-transform: uppercase;
	}

	.hint {
		grid-column: 2;
		grid-row: 2;
		font-family: var(--font-mono);
		font-size: 9px;
		letter-spacing: 0.18em;
		text-transform: uppercase;
		color: var(--color-ink-soft);
	}

	.chip[data-active='true'] .hint {
		color: var(--color-paper);
		opacity: 0.7;
	}
</style>
