<script lang="ts">
	type Position = 'tl' | 'tr' | 'bl' | 'br';

	interface Props {
		position: Position;
		size?: number;
	}

	let { position, size = 14 }: Props = $props();
</script>

<svg class="cross" data-pos={position} width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
	<line x1="12" y1="0" x2="12" y2="24" stroke="var(--color-ink)" stroke-width="1"/>
	<line x1="0" y1="12" x2="24" y2="12" stroke="var(--color-ink)" stroke-width="1"/>
	<circle cx="12" cy="12" r="3" stroke="var(--color-ink)" stroke-width="1" fill="none"/>
</svg>

<style>
	.cross {
		position: absolute;
		pointer-events: none;
		opacity: 0.6;
	}

	.cross[data-pos='tl'] {
		top: 0;
		left: 0;
		transform: translate(-50%, -50%);
	}
	.cross[data-pos='tr'] {
		top: 0;
		right: 0;
		transform: translate(50%, -50%);
	}
	.cross[data-pos='bl'] {
		bottom: 0;
		left: 0;
		transform: translate(-50%, 50%);
	}
	.cross[data-pos='br'] {
		bottom: 0;
		right: 0;
		transform: translate(50%, 50%);
	}
</style>
