<script lang="ts">
	import { curve } from '$lib/state/curve.svelte';
	import { ui } from '$lib/state/ui.svelte';
	import { PRESETS, presetById } from '$lib/math/presets';
	import { cssString } from '$lib/math/bezier';
	import { onMount } from 'svelte';
	import InkButton from './InkButton.svelte';

	const mainEasing = $derived(curve.css);
	const compare = $derived(ui.compareId ? presetById(ui.compareId) : null);
	const compareEasing = $derived(compare ? cssString(compare.points) : null);

	// Animation key restarts the CSS animation when the curve changes
	const animKey = $derived(`${curve.css}|${curve.duration}`);

	// rAF cursor to drive the dot on the curve
	let raf: number | null = null;
	let start = performance.now();

	onMount(() => {
		function tick(now: number) {
			if (ui.playing) {
				const d = Math.max(50, curve.duration);
				const elapsed = (now - start) / d;
				const mod = elapsed % 2;
				ui.animCursor = mod <= 1 ? mod : 2 - mod;
			} else {
				start = performance.now() - ui.animCursor * curve.duration;
			}
			raf = requestAnimationFrame(tick);
		}
		raf = requestAnimationFrame(tick);
		return () => {
			if (raf !== null) cancelAnimationFrame(raf);
		};
	});

	const compareOptions = $derived(['none', ...PRESETS.map((p) => p.id)]);
</script>

<div class="preview">
	<div class="track">
		<div class="rail"></div>
		<div
			class="block"
			data-playing={ui.playing}
			style="--easing: {mainEasing}; --dur: {curve.duration}ms;"
			aria-hidden="true"
		></div>
		<div class="rail-label">main</div>
	</div>

	{#if compareEasing}
		<div class="track compare">
			<div class="rail"></div>
			<div
				class="block compare-block"
				data-playing={ui.playing}
				style="--easing: {compareEasing}; --dur: {curve.duration}ms;"
				aria-hidden="true"
			></div>
			<div class="rail-label">{compare?.label}</div>
		</div>
	{/if}

	<div class="controls">
		<InkButton
			size="sm"
			variant={ui.playing ? 'paper' : 'cyan'}
			ariaLabel={ui.playing ? 'Pause' : 'Play'}
			onclick={() => ui.togglePlay()}
		>
			{#snippet children()}<span class="ctl-label">{ui.playing ? 'pause' : 'play'}</span>{/snippet}
		</InkButton>

		<label class="slider">
			<span class="sl-label">DUR</span>
			<input
				type="range"
				min="100"
				max="3000"
				step="50"
				value={curve.duration}
				oninput={(e) => curve.setDuration(Number((e.target as HTMLInputElement).value))}
			/>
			<span class="sl-val">{curve.duration}<span class="unit">ms</span></span>
		</label>

		<label class="compare-pick">
			<span class="sl-label">COMPARE</span>
			<select
				value={ui.compareId ?? 'none'}
				onchange={(e) => {
					const v = (e.target as HTMLSelectElement).value;
					ui.setCompare(v === 'none' ? null : v);
				}}
			>
				{#each compareOptions as opt (opt)}
					<option value={opt}>{opt === 'none' ? '—' : opt}</option>
				{/each}
			</select>
		</label>
	</div>
</div>

<!-- Keying via :global replays animation when curve changes -->
<style>
	.preview {
		display: flex;
		flex-direction: column;
		gap: 12px;
		padding: 8px 0;
	}

	.track {
		position: relative;
		height: 44px;
		display: flex;
		align-items: center;
	}

	.rail {
		position: absolute;
		inset: auto 0;
		height: 1px;
		background: var(--color-ink);
		opacity: 0.3;
	}

	.rail::before,
	.rail::after {
		content: '';
		position: absolute;
		top: -5px;
		width: 1px;
		height: 11px;
		background: var(--color-ink);
	}
	.rail::before {
		left: 0;
	}
	.rail::after {
		right: 0;
	}

	.rail-label {
		position: absolute;
		right: 0;
		bottom: -14px;
		font-family: var(--font-mono);
		font-size: 9px;
		letter-spacing: 0.22em;
		text-transform: uppercase;
		color: var(--color-ink-soft);
	}

	.block {
		position: absolute;
		left: 0;
		top: 50%;
		width: 28px;
		height: 28px;
		transform: translate(0, -50%);
		background: var(--color-red-pen);
		border: 1px solid var(--color-ink);
	}

	.block[data-playing='true'] {
		animation: run var(--dur) var(--easing) infinite alternate;
	}

	.compare-block {
		background: var(--color-cyan);
	}

	@keyframes run {
		from {
			left: 0;
		}
		to {
			left: calc(100% - 28px);
		}
	}

	.controls {
		display: flex;
		align-items: center;
		gap: 16px;
		flex-wrap: wrap;
		margin-top: 18px;
	}

	.ctl-label {
		font-family: var(--font-mono);
		font-size: 11px;
		letter-spacing: 0.22em;
		text-transform: uppercase;
	}

	.slider {
		display: inline-flex;
		align-items: center;
		gap: 8px;
	}

	.sl-label {
		font-family: var(--font-mono);
		font-size: 9px;
		letter-spacing: 0.24em;
		text-transform: uppercase;
		color: var(--color-ink-soft);
	}

	.sl-val {
		font-family: var(--font-mono);
		font-size: 11px;
		color: var(--color-ink);
		min-width: 58px;
	}

	.unit {
		font-size: 9px;
		color: var(--color-ink-soft);
		margin-left: 2px;
	}

	input[type='range'] {
		accent-color: var(--color-red-pen);
		width: 140px;
	}

	.compare-pick {
		display: inline-flex;
		align-items: center;
		gap: 8px;
	}

	.compare-pick select {
		font-family: var(--font-mono);
		font-size: 11px;
		padding: 4px 6px;
		background: var(--color-paper);
		border: 1px solid var(--color-ink);
	}

	@media (prefers-reduced-motion: reduce) {
		.block[data-playing='true'] {
			animation: none;
		}
	}
</style>
