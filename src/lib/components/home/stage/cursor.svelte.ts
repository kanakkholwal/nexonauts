export type StageCtx = {
	cursor: StageCursor;
	wait: (ms: number) => Promise<void>;
};

// Coordinates are design pixels inside the scaled canvas, so a target's screen rect is divided by scale.
export class StageCursor {
	x = $state(0);
	y = $state(0);
	pressed = $state(false);
	visible = $state(false);
	ms = $state(0);

	constructor(
		private canvas: () => HTMLElement | null,
		private scale: () => number,
		private sleep: (ms: number) => Promise<void>
	) {}

	place(x: number, y: number) {
		this.ms = 0;
		this.x = x;
		this.y = y;
		this.visible = true;
	}

	async to(target: string | HTMLElement, ms = 700, at: [number, number] = [0.5, 0.5]) {
		const canvas = this.canvas();
		const el = typeof target === "string" ? canvas?.querySelector<HTMLElement>(target) : target;
		if (!canvas || !el) return;
		const c = canvas.getBoundingClientRect();
		const r = el.getBoundingClientRect();
		const s = this.scale();
		this.ms = ms;
		this.visible = true;
		this.x = (r.left - c.left + r.width * at[0]) / s;
		this.y = (r.top - c.top + r.height * at[1]) / s;
		await this.sleep(ms);
	}

	async click(hold = 110) {
		this.pressed = true;
		await this.sleep(hold);
		this.pressed = false;
		await this.sleep(60);
	}

	hide() {
		this.visible = false;
		this.pressed = false;
	}
}
