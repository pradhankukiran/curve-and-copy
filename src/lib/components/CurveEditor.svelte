<script lang="ts">
	import { curve } from '$lib/state/curve.svelte';
	import { ui } from '$lib/state/ui.svelte';
	import { draggable, type DragInfo } from '$lib/actions/draggable';

	const PAD_TOP = 50; // allow overshoot above 1
	const PAD_BOTTOM = 50; // allow overshoot below 0
	const SIZE = 440;
	const VB_W = SIZE;
	const VB_H = SIZE + PAD_TOP + PAD_BOTTOM;
	const UNIT_TOP = PAD_TOP;
	const UNIT_BOTTOM = PAD_TOP + SIZE;
	const UNIT_LEFT = 0;
	const UNIT_RIGHT = SIZE;

	function toSvgX(x: number): number {
		return UNIT_LEFT + x * SIZE;
	}
	function toSvgY(y: number): number {
		return UNIT_BOTTOM - y * SIZE;
	}

	let svgEl: SVGSVGElement | null = $state(null);

	const p1X = $derived(toSvgX(curve.x1));
	const p1Y = $derived(toSvgY(curve.y1));
	const p2X = $derived(toSvgX(curve.x2));
	const p2Y = $derived(toSvgY(curve.y2));

	const pathD = $derived(
		`M ${toSvgX(0)} ${toSvgY(0)} C ${p1X} ${p1Y}, ${p2X} ${p2Y}, ${toSvgX(1)} ${toSvgY(1)}`
	);

	// Keyboard focus tracking so arrow-nudge targets the focused handle
	let focused = $state<'p1' | 'p2' | null>(null);

	function nudge(target: 'p1' | 'p2', dx: number, dy: number) {
		if (target === 'p1') curve.setP1(curve.x1 + dx, curve.y1 + dy);
		else curve.setP2(curve.x2 + dx, curve.y2 + dy);
	}

	function onHandleKey(target: 'p1' | 'p2', e: KeyboardEvent) {
		const step = e.shiftKey ? 0.05 : 0.01;
		let handled = true;
		switch (e.key) {
			case 'ArrowLeft':
				nudge(target, -step, 0);
				break;
			case 'ArrowRight':
				nudge(target, step, 0);
				break;
			case 'ArrowUp':
				nudge(target, 0, step);
				break;
			case 'ArrowDown':
				nudge(target, 0, -step);
				break;
			default:
				handled = false;
		}
		if (handled) {
			e.preventDefault();
			e.stopPropagation();
		}
	}

	function svgPointerToUnit(clientX: number, clientY: number): { x: number; y: number } {
		if (!svgEl) return { x: 0, y: 0 };
		const pt = svgEl.createSVGPoint();
		pt.x = clientX;
		pt.y = clientY;
		const inv = svgEl.getScreenCTM()?.inverse();
		if (!inv) return { x: 0, y: 0 };
		const loc = pt.matrixTransform(inv);
		return {
			x: (loc.x - UNIT_LEFT) / SIZE,
			y: (UNIT_BOTTOM - loc.y) / SIZE
		};
	}

	function p1Drag(info: DragInfo) {
		const u = svgPointerToUnit(info.x, info.y);
		curve.setP1(u.x, u.y);
	}
	function p2Drag(info: DragInfo) {
		const u = svgPointerToUnit(info.x, info.y);
		curve.setP2(u.x, u.y);
	}

	// Moving t-cursor during preview playback
	const cursorT = $derived(ui.animCursor);
	const cursorX = $derived(toSvgX(sampleBezier(cursorT, curve.x1, curve.x2)));
	const cursorY = $derived(toSvgY(sampleBezier(cursorT, curve.y1, curve.y2)));

	function sampleBezier(t: number, p1: number, p2: number): number {
		const u = 1 - t;
		return 3 * u * u * t * p1 + 3 * u * t * t * p2 + t * t * t;
	}

	const ticks = [0, 0.25, 0.5, 0.75, 1];
</script>

<div class="wrap">
	<svg
		bind:this={svgEl}
		viewBox="0 0 {VB_W} {VB_H}"
		preserveAspectRatio="xMidYMid meet"
		class="svg"
		aria-label="Cubic bezier curve editor"
	>
		<!-- Overshoot zone (dashed) -->
		<rect
			x={UNIT_LEFT}
			y={0}
			width={SIZE}
			height={PAD_TOP}
			fill="var(--color-paper-margin)"
			opacity="0.6"
		/>
		<rect
			x={UNIT_LEFT}
			y={UNIT_BOTTOM}
			width={SIZE}
			height={PAD_BOTTOM}
			fill="var(--color-paper-margin)"
			opacity="0.6"
		/>

		<!-- Minor grid (fine) -->
		<g class="grid">
			{#each Array(21) as _, i (i)}
				<line
					x1={UNIT_LEFT + (i * SIZE) / 20}
					y1={UNIT_TOP}
					x2={UNIT_LEFT + (i * SIZE) / 20}
					y2={UNIT_BOTTOM}
					stroke="var(--color-graph)"
					stroke-width="1"
				/>
				<line
					x1={UNIT_LEFT}
					y1={UNIT_TOP + (i * SIZE) / 20}
					x2={UNIT_RIGHT}
					y2={UNIT_TOP + (i * SIZE) / 20}
					stroke="var(--color-graph)"
					stroke-width="1"
				/>
			{/each}
		</g>

		<!-- Major grid (tick axes) -->
		<g class="axes">
			{#each ticks as t (t)}
				<line
					x1={toSvgX(t)}
					y1={UNIT_TOP}
					x2={toSvgX(t)}
					y2={UNIT_BOTTOM}
					stroke="var(--color-graph-strong)"
					stroke-width="1"
				/>
				<line
					x1={UNIT_LEFT}
					y1={toSvgY(t)}
					x2={UNIT_RIGHT}
					y2={toSvgY(t)}
					stroke="var(--color-graph-strong)"
					stroke-width="1"
				/>
			{/each}
		</g>

		<!-- Unit-box border -->
		<rect
			x={UNIT_LEFT}
			y={UNIT_TOP}
			width={SIZE}
			height={SIZE}
			fill="none"
			stroke="var(--color-ink)"
			stroke-width="1.2"
		/>

		<!-- Tick labels -->
		<g class="tick-labels" font-family="var(--font-mono)" font-size="10" fill="var(--color-amber)">
			{#each ticks as t (`xl-${t}`)}
				<text x={toSvgX(t)} y={UNIT_BOTTOM + 18} text-anchor="middle">{t.toFixed(2)}</text>
			{/each}
			{#each ticks as t (`yl-${t}`)}
				<text x={UNIT_LEFT - 8} y={toSvgY(t) + 3} text-anchor="end">{t.toFixed(2)}</text>
			{/each}
		</g>

		<!-- Guide dashed lines from corners to handles -->
		<line
			x1={toSvgX(0)}
			y1={toSvgY(0)}
			x2={p1X}
			y2={p1Y}
			stroke="var(--color-cyan)"
			stroke-width="1"
			stroke-dasharray="3 3"
		/>
		<line
			x1={toSvgX(1)}
			y1={toSvgY(1)}
			x2={p2X}
			y2={p2Y}
			stroke="var(--color-cyan)"
			stroke-width="1"
			stroke-dasharray="3 3"
		/>

		<!-- The bezier curve -->
		<path d={pathD} stroke="var(--color-red-pen)" stroke-width="2.2" fill="none" stroke-linecap="round" />

		<!-- Anchor dots at (0,0) and (1,1) -->
		<circle cx={toSvgX(0)} cy={toSvgY(0)} r="3" fill="var(--color-ink)" />
		<circle cx={toSvgX(1)} cy={toSvgY(1)} r="3" fill="var(--color-ink)" />

		<!-- Animation t-cursor (only visible during playback) -->
		{#if ui.playing}
			<circle cx={cursorX} cy={cursorY} r="4.5" fill="var(--color-amber)" stroke="var(--color-ink)" stroke-width="1" />
		{/if}

		<!-- P1 handle -->
		<g
			class="handle"
			data-focused={focused === 'p1'}
			tabindex="0"
			role="slider"
			aria-label="P1 control point"
			aria-valuemin="0"
			aria-valuemax="1"
			aria-valuenow={curve.x1}
			onfocus={() => (focused = 'p1')}
			onblur={() => (focused = focused === 'p1' ? null : focused)}
			onkeydown={(e) => onHandleKey('p1', e)}
			use:draggable={{ ondrag: p1Drag, cursor: 'grabbing' }}
		>
			<circle cx={p1X} cy={p1Y} r="14" fill="transparent" />
			<circle cx={p1X} cy={p1Y} r="8" fill="var(--color-paper)" stroke="var(--color-cyan)" stroke-width="2" />
			<text x={p1X + 14} y={p1Y - 10} font-family="var(--font-mono)" font-size="10" fill="var(--color-ink-soft)">
				P1 ({curve.x1.toFixed(2)}, {curve.y1.toFixed(2)})
			</text>
		</g>

		<!-- P2 handle -->
		<g
			class="handle"
			data-focused={focused === 'p2'}
			tabindex="0"
			role="slider"
			aria-label="P2 control point"
			aria-valuemin="0"
			aria-valuemax="1"
			aria-valuenow={curve.x2}
			onfocus={() => (focused = 'p2')}
			onblur={() => (focused = focused === 'p2' ? null : focused)}
			onkeydown={(e) => onHandleKey('p2', e)}
			use:draggable={{ ondrag: p2Drag, cursor: 'grabbing' }}
		>
			<circle cx={p2X} cy={p2Y} r="14" fill="transparent" />
			<circle cx={p2X} cy={p2Y} r="8" fill="var(--color-paper)" stroke="var(--color-cyan)" stroke-width="2" />
			<text x={p2X + 14} y={p2Y - 10} font-family="var(--font-mono)" font-size="10" fill="var(--color-ink-soft)">
				P2 ({curve.x2.toFixed(2)}, {curve.y2.toFixed(2)})
			</text>
		</g>
	</svg>
</div>

<style>
	.wrap {
		width: 100%;
		display: grid;
		place-items: center;
		padding: 12px;
	}

	.svg {
		width: 100%;
		max-width: 640px;
		max-height: 640px;
		height: auto;
		display: block;
	}

	.handle {
		cursor: grab;
		outline: none;
	}

	.handle:hover circle:nth-of-type(2),
	.handle[data-focused='true'] circle:nth-of-type(2) {
		fill: var(--color-cyan);
	}

	.handle[data-focused='true'] circle:nth-of-type(2) {
		stroke: var(--color-ink);
	}
</style>
