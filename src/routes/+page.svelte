<svelte:head>
	<title>curve-and-copy · a drafting-table for motion curves</title>
	<meta
		name="description"
		content="A drafting-table bezier easing editor. Drag two control points, feel the motion, copy the cubic-bezier string. Built with Svelte."
	/>
</svelte:head>

<main>
	<h1 class="wordmark">curve<em class="sep">·and·</em>copy</h1>
	<p class="tag">a drafting-table for motion curves</p>
</main>

<style>
	main {
		min-height: 100dvh;
		display: grid;
		place-items: center;
		gap: 8px;
	}

	.wordmark {
		margin: 0;
		font-family: var(--font-serif);
		font-weight: 500;
		font-size: 52px;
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
		font-size: 11px;
		letter-spacing: 0.24em;
		text-transform: uppercase;
		color: var(--color-ink-soft);
	}
</style>
