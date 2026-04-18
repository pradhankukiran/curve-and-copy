import { cssString, type CurvePoints } from '$lib/math/bezier';
import { PRESETS, presetById } from '$lib/math/presets';

function clamp(v: number, lo: number, hi: number): number {
	return Math.max(lo, Math.min(v, hi));
}

function round3(v: number): number {
	return Math.round(v * 1000) / 1000;
}

class CurveState {
	x1 = $state(0.25);
	y1 = $state(0.1);
	x2 = $state(0.25);
	y2 = $state(1);
	duration = $state(700);

	points = $derived<CurvePoints>({ x1: this.x1, y1: this.y1, x2: this.x2, y2: this.y2 });
	css = $derived(cssString(this.points));

	reset() {
		this.applyPresetId('ease');
	}

	applyPresetId(id: string) {
		const p = presetById(id);
		if (!p) return;
		this.applyPoints(p.points);
	}

	applyPoints(p: CurvePoints) {
		this.x1 = clamp(round3(p.x1), 0, 1);
		this.y1 = round3(p.y1);
		this.x2 = clamp(round3(p.x2), 0, 1);
		this.y2 = round3(p.y2);
	}

	/** Update P1 (first control point). x clamped to [0,1]; y unbounded. */
	setP1(x: number, y: number) {
		this.x1 = clamp(round3(x), 0, 1);
		this.y1 = round3(y);
	}

	setP2(x: number, y: number) {
		this.x2 = clamp(round3(x), 0, 1);
		this.y2 = round3(y);
	}

	setDuration(ms: number) {
		this.duration = Math.max(100, Math.min(5000, Math.round(ms)));
	}

	/** Parse "#0.42,0,0.58,1,700" style hash. */
	fromHash(hash: string): boolean {
		const clean = hash.replace(/^#/, '').trim();
		if (!clean) return false;
		const parts = clean.split(',').map((p) => Number(p.trim()));
		if (parts.length < 4 || parts.some((n) => !Number.isFinite(n))) return false;
		this.applyPoints({ x1: parts[0], y1: parts[1], x2: parts[2], y2: parts[3] });
		if (parts.length >= 5) this.setDuration(parts[4]);
		return true;
	}

	toHash(): string {
		const p = this.points;
		return `#${round3(p.x1)},${round3(p.y1)},${round3(p.x2)},${round3(p.y2)},${this.duration}`;
	}
}

export const curve = new CurveState();
export { PRESETS };
