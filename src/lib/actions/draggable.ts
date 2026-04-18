import type { Action } from 'svelte/action';

export interface DragInfo {
	x: number;
	y: number;
	dx: number;
	dy: number;
	sx: number;
	sy: number;
	shiftKey: boolean;
	altKey: boolean;
}

export interface DraggableOptions {
	ondrag?: (info: DragInfo) => void;
	onstart?: (info: DragInfo) => void;
	onend?: (info: DragInfo) => void;
	cursor?: string;
}

export const draggable: Action<Element, DraggableOptions> = (node, params = {}) => {
	let opts = params;
	let startX = 0;
	let startY = 0;
	let lastX = 0;
	let lastY = 0;
	let active = false;
	let pointerId: number | null = null;
	let priorCursor = '';
	const target = node as unknown as HTMLElement & SVGElement;
	const priorTouchAction = target.style.touchAction;
	target.style.touchAction = 'none';

	function infoFrom(e: PointerEvent, dx: number, dy: number): DragInfo {
		return {
			x: e.clientX,
			y: e.clientY,
			dx,
			dy,
			sx: startX,
			sy: startY,
			shiftKey: e.shiftKey,
			altKey: e.altKey
		};
	}

	function onPointerDown(e: PointerEvent) {
		if (e.button !== 0) return;
		active = true;
		pointerId = e.pointerId;
		startX = lastX = e.clientX;
		startY = lastY = e.clientY;
		target.setPointerCapture(pointerId);
		priorCursor = document.body.style.cursor;
		if (opts.cursor) document.body.style.cursor = opts.cursor;
		opts.onstart?.(infoFrom(e, 0, 0));
		window.addEventListener('pointermove', onPointerMove);
		window.addEventListener('pointerup', onPointerUp);
		window.addEventListener('pointercancel', onPointerUp);
	}

	function onPointerMove(e: PointerEvent) {
		if (!active) return;
		const dx = e.clientX - lastX;
		const dy = e.clientY - lastY;
		lastX = e.clientX;
		lastY = e.clientY;
		opts.ondrag?.(infoFrom(e, dx, dy));
	}

	function onPointerUp(e: PointerEvent) {
		if (!active) return;
		active = false;
		if (pointerId !== null) {
			try {
				target.releasePointerCapture(pointerId);
			} catch {
				// noop
			}
		}
		pointerId = null;
		document.body.style.cursor = priorCursor;
		window.removeEventListener('pointermove', onPointerMove);
		window.removeEventListener('pointerup', onPointerUp);
		window.removeEventListener('pointercancel', onPointerUp);
		opts.onend?.(infoFrom(e, e.clientX - startX, e.clientY - startY));
	}

	node.addEventListener('pointerdown', onPointerDown as EventListener);

	return {
		update(next: DraggableOptions) {
			opts = next;
		},
		destroy() {
			node.removeEventListener('pointerdown', onPointerDown as EventListener);
			window.removeEventListener('pointermove', onPointerMove);
			window.removeEventListener('pointerup', onPointerUp);
			window.removeEventListener('pointercancel', onPointerUp);
			target.style.touchAction = priorTouchAction;
		}
	};
};
