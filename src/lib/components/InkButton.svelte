<script lang="ts">
	import type { Snippet } from 'svelte';

	type Variant = 'paper' | 'ink' | 'red' | 'cyan' | 'amber';
	type Size = 'sm' | 'md';

	interface Props {
		label?: string;
		ariaLabel?: string;
		variant?: Variant;
		size?: Size;
		disabled?: boolean;
		active?: boolean;
		onclick?: (e: MouseEvent) => void;
		children?: Snippet;
	}

	let {
		label,
		ariaLabel,
		variant = 'paper',
		size = 'md',
		disabled = false,
		active = false,
		onclick,
		children
	}: Props = $props();
</script>

<button
	type="button"
	class="ink-btn"
	data-variant={variant}
	data-size={size}
	data-active={active}
	aria-label={ariaLabel}
	{disabled}
	{onclick}
>
	{#if children}
		{@render children()}
	{:else}
		{label ?? ''}
	{/if}
</button>

<style>
	.ink-btn {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		gap: 6px;
		padding: 6px 14px;
		font-family: var(--font-mono);
		font-size: 11px;
		letter-spacing: 0.22em;
		text-transform: uppercase;
		background: var(--bg);
		color: var(--fg);
		border: 1px solid var(--color-ink);
		transition:
			background 100ms var(--ease-draft),
			transform 60ms var(--ease-draft);
	}

	.ink-btn[data-size='sm'] {
		padding: 4px 10px;
		font-size: 10px;
		letter-spacing: 0.18em;
	}

	.ink-btn:hover:not(:disabled) {
		background: var(--bg-hover);
	}

	.ink-btn:active:not(:disabled),
	.ink-btn[data-active='true'] {
		background: var(--bg-active);
		transform: translate(1px, 1px);
	}

	.ink-btn:disabled {
		opacity: 0.35;
		cursor: not-allowed;
	}

	.ink-btn[data-variant='paper'] {
		--bg: var(--color-paper);
		--bg-hover: var(--color-paper-deep);
		--bg-active: var(--color-ink);
		--fg: var(--color-ink);
	}
	.ink-btn[data-variant='paper']:active:not(:disabled),
	.ink-btn[data-variant='paper'][data-active='true'] {
		color: var(--color-paper);
	}
	.ink-btn[data-variant='ink'] {
		--bg: var(--color-ink);
		--bg-hover: #1a3a5f;
		--bg-active: #081a2e;
		--fg: var(--color-paper);
	}
	.ink-btn[data-variant='red'] {
		--bg: var(--color-red-pen);
		--bg-hover: #b83a30;
		--bg-active: #a03028;
		--fg: var(--color-paper);
	}
	.ink-btn[data-variant='cyan'] {
		--bg: var(--color-cyan);
		--bg-hover: #1695b2;
		--bg-active: #12839e;
		--fg: var(--color-paper);
	}
	.ink-btn[data-variant='amber'] {
		--bg: var(--color-amber);
		--bg-hover: #b67a20;
		--bg-active: #a06c1b;
		--fg: var(--color-ink);
	}

	.ink-btn:focus-visible {
		outline: 1px solid var(--color-cyan);
		outline-offset: 2px;
	}
</style>
