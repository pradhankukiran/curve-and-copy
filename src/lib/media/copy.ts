import { fmt } from '$lib/math/bezier';
import type { CurvePoints } from '$lib/math/bezier';
import type { CopyFormat } from '$lib/state/ui.svelte';

function f4(p: CurvePoints): string {
	return `${fmt(p.x1)}, ${fmt(p.y1)}, ${fmt(p.x2)}, ${fmt(p.y2)}`;
}

export function formatCurve(p: CurvePoints, format: CopyFormat): string {
	switch (format) {
		case 'css':
			return `cubic-bezier(${f4(p)})`;
		case 'js':
			return `easing: 'cubic-bezier(${f4(p)})'`;
		case 'svelte':
			return `cubicBezier(${f4(p)})`;
		case 'framer':
			return `ease: [${fmt(p.x1)}, ${fmt(p.y1)}, ${fmt(p.x2)}, ${fmt(p.y2)}]`;
		case 'tailwind':
			return `ease-[cubic-bezier(${f4(p)})]`;
	}
}

export function formatLabel(f: CopyFormat): string {
	switch (f) {
		case 'css':
			return 'CSS';
		case 'js':
			return 'WAAPI';
		case 'svelte':
			return 'Svelte';
		case 'framer':
			return 'Framer';
		case 'tailwind':
			return 'Tailwind';
	}
}
