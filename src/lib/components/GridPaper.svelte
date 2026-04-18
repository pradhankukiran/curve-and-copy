<script lang="ts">
	interface Props {
		minor?: number;
		major?: number;
		color?: string;
		opacity?: number;
	}

	let { minor = 10, major = 50, color = 'var(--color-ink)', opacity = 0.12 }: Props = $props();
</script>

<div
	class="grid"
	style="
		--minor: {minor}px;
		--major: {major}px;
		--c: {color};
		--o: {opacity};
	"
></div>

<style>
	.grid {
		position: absolute;
		inset: 0;
		pointer-events: none;
		background-image:
			linear-gradient(to right, color-mix(in srgb, var(--c) calc(var(--o) * 100%), transparent) 1px, transparent 1px),
			linear-gradient(to bottom, color-mix(in srgb, var(--c) calc(var(--o) * 100%), transparent) 1px, transparent 1px),
			linear-gradient(to right, color-mix(in srgb, var(--c) calc(var(--o) * 260%), transparent) 1px, transparent 1px),
			linear-gradient(to bottom, color-mix(in srgb, var(--c) calc(var(--o) * 260%), transparent) 1px, transparent 1px);
		background-size:
			var(--minor) var(--minor),
			var(--minor) var(--minor),
			var(--major) var(--major),
			var(--major) var(--major);
	}
</style>
