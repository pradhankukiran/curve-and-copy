<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		title?: string;
		tag?: string;
		gridded?: boolean;
		pad?: 'sm' | 'md' | 'lg';
		children?: Snippet;
	}

	let { title, tag, gridded = false, pad = 'md', children }: Props = $props();
</script>

<div class="panel" data-pad={pad} class:gridded>
	{#if title || tag}
		<div class="head">
			{#if title}
				<span class="title">{title}</span>
			{/if}
			{#if tag}
				<span class="tag">{tag}</span>
			{/if}
		</div>
	{/if}

	<div class="body">
		{#if children}
			{@render children()}
		{/if}
	</div>
</div>

<style>
	.panel {
		position: relative;
		background: var(--color-paper);
		border: 1px solid var(--color-ink);
	}

	.panel.gridded .body {
		position: relative;
		background-image:
			linear-gradient(to right, var(--color-graph) 1px, transparent 1px),
			linear-gradient(to bottom, var(--color-graph) 1px, transparent 1px);
		background-size: 10px 10px;
	}

	.panel[data-pad='sm'] .body {
		padding: 10px 12px;
	}
	.panel[data-pad='md'] .body {
		padding: 16px 18px;
	}
	.panel[data-pad='lg'] .body {
		padding: 24px 26px;
	}

	.head {
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 6px 12px;
		border-bottom: 1px solid var(--color-ink);
		background: var(--color-paper-deep);
	}

	.title {
		font-family: var(--font-mono);
		font-size: 10px;
		letter-spacing: 0.28em;
		text-transform: uppercase;
		color: var(--color-ink);
	}

	.tag {
		font-family: var(--font-mono);
		font-size: 9px;
		letter-spacing: 0.2em;
		color: var(--color-ink-soft);
		text-transform: uppercase;
	}
</style>
