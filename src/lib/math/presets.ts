import type { CurvePoints } from './bezier';

export interface Preset {
	id: string;
	label: string;
	points: CurvePoints;
	hint?: string;
}

export const PRESETS: Preset[] = [
	{ id: 'linear', label: 'linear', points: { x1: 0, y1: 0, x2: 1, y2: 1 }, hint: 'constant speed' },
	{ id: 'ease', label: 'ease', points: { x1: 0.25, y1: 0.1, x2: 0.25, y2: 1 }, hint: 'css default' },
	{ id: 'ease-in', label: 'ease-in', points: { x1: 0.42, y1: 0, x2: 1, y2: 1 }, hint: 'accelerate' },
	{ id: 'ease-out', label: 'ease-out', points: { x1: 0, y1: 0, x2: 0.58, y2: 1 }, hint: 'decelerate' },
	{ id: 'ease-in-out', label: 'ease-in-out', points: { x1: 0.42, y1: 0, x2: 0.58, y2: 1 }, hint: 'both' },
	{ id: 'snappy', label: 'snappy', points: { x1: 0.87, y1: 0, x2: 0.13, y2: 1 }, hint: 'quick whip' },
	{ id: 'overshoot', label: 'overshoot', points: { x1: 0.34, y1: 1.56, x2: 0.64, y2: 1 }, hint: 'bouncy land' },
	{ id: 'lazy', label: 'lazy', points: { x1: 0.25, y1: 0, x2: 0.75, y2: 0.25 }, hint: 'slow then slower' },
	{ id: 'anticipate', label: 'anticipate', points: { x1: 0.68, y1: -0.55, x2: 0.27, y2: 1.55 }, hint: 'pull-back fling' }
];

export const DEFAULT_PRESET_ID = 'ease';

export function presetById(id: string): Preset | undefined {
	return PRESETS.find((p) => p.id === id);
}
