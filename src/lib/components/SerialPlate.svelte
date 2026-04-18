<script lang="ts">
	interface Props {
		serial?: string;
		title?: string;
		year?: string;
	}

	let {
		serial = 'A-001',
		title = 'MOTION CURVE',
		year = String(new Date().getFullYear())
	}: Props = $props();
</script>

<div class="plate">
	<span class="key">SER</span>
	<span class="value">{serial}</span>
	<span class="dot">·</span>
	<span class="value">{title}</span>
	<span class="dot">·</span>
	<span class="value">{year}</span>
</div>

<style>
	.plate {
		display: inline-flex;
		align-items: center;
		gap: 6px;
		padding: 4px 10px;
		background: var(--color-paper-deep);
		border: 1px solid var(--color-ink);
		font-family: var(--font-mono);
		font-size: 9px;
		letter-spacing: 0.24em;
		text-transform: uppercase;
		color: var(--color-ink-soft);
	}

	.key {
		color: var(--color-red-pen);
	}

	.value {
		color: var(--color-ink);
	}

	.dot {
		color: var(--color-ink-ghost);
	}
</style>
