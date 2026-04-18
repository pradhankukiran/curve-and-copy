export interface CurvePoints {
	x1: number;
	y1: number;
	x2: number;
	y2: number;
}

/** Cubic bezier along one axis with implicit P0=0 and P3=1. */
export function sample(t: number, p1: number, p2: number): number {
	const u = 1 - t;
	return 3 * u * u * t * p1 + 3 * u * t * t * p2 + t * t * t;
}

/** Derivative with respect to t (used for Newton-Raphson). */
function sampleDerivative(t: number, p1: number, p2: number): number {
	const u = 1 - t;
	return 3 * u * u * p1 + 6 * u * t * (p2 - p1) + 3 * t * t * (1 - p2);
}

/**
 * Given x in [0, 1], find t so that sample(t, x1, x2) = x. Uses Newton-Raphson
 * with a bisection fallback — the same approach WebKit's `UnitBezier` uses.
 */
export function solveForT(x: number, x1: number, x2: number): number {
	if (x <= 0) return 0;
	if (x >= 1) return 1;

	let t = x;
	for (let i = 0; i < 8; i++) {
		const currentX = sample(t, x1, x2) - x;
		if (Math.abs(currentX) < 1e-6) return t;
		const d = sampleDerivative(t, x1, x2);
		if (Math.abs(d) < 1e-6) break;
		t -= currentX / d;
	}

	// Fallback: bisection
	let lo = 0;
	let hi = 1;
	t = x;
	while (lo < hi) {
		const mid = (lo + hi) / 2;
		const sampleX = sample(mid, x1, x2);
		if (Math.abs(sampleX - x) < 1e-5) return mid;
		if (sampleX < x) lo = mid;
		else hi = mid;
		if (hi - lo < 1e-6) break;
	}
	return t;
}

/** Evaluate the easing — x in [0, 1] → y (not necessarily in [0, 1]). */
export function evaluate(x: number, points: CurvePoints): number {
	const t = solveForT(x, points.x1, points.x2);
	return sample(t, points.y1, points.y2);
}

/**
 * Produce N sample points on the bezier curve for SVG rendering.
 * Returns (x, y) pairs where x is along canonical time and y is the eased value.
 */
export function samplePath(points: CurvePoints, n = 64): Array<[number, number]> {
	const out: Array<[number, number]> = [];
	for (let i = 0; i <= n; i++) {
		const t = i / n;
		out.push([sample(t, points.x1, points.x2), sample(t, points.y1, points.y2)]);
	}
	return out;
}

/** Format a number for the css string with up to 2 decimals, no trailing zeros. */
export function fmt(v: number): string {
	const rounded = Math.round(v * 100) / 100;
	return Number.isInteger(rounded) ? rounded.toFixed(2) : rounded.toString();
}

/** Convert points into `cubic-bezier(...)` form. */
export function cssString(points: CurvePoints): string {
	return `cubic-bezier(${fmt(points.x1)}, ${fmt(points.y1)}, ${fmt(points.x2)}, ${fmt(points.y2)})`;
}
