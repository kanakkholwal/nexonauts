<script lang="ts">
import type { Snippet } from "svelte";
import { Grain } from "$lib/components/ui/grain";
import { cn } from "$lib/utils";
import { type StageCtx, StageCursor } from "./cursor.svelte";

type Props = {
	width: number;
	height: number;
	/** The authored story. Runs only while the stage is on screen and motion is allowed. */
	script?: (ctx: StageCtx) => Promise<void>;
	/** Back to the first beat before each run. */
	reset?: () => void;
	/** The finished frame: what SSR, reduced motion and an offscreen stage show. */
	poster?: () => void;
	hold?: number;
	/** Chapters share one viewport, so only the shown one runs its script. */
	active?: boolean;
	/** No ground: the window sits on the page and bleeds off its edge. */
	plain?: boolean;
	class?: string;
	children: Snippet;
};
let { width, height, script, reset, poster, hold = 2600, active = true, plain = false, class: className, children }: Props =
	$props();

let box: HTMLElement | null = $state(null);
let canvas: HTMLElement | null = $state(null);
let scale = $state(1);
let visible = $state(false);
let fading = $state(false);
let run = 0;

const sleep = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));
const cursor = new StageCursor(() => canvas, () => scale, sleep);

$effect(() => {
	if (!box) return;
	const ro = new ResizeObserver(([e]) => {
		scale = e.contentRect.width / width;
	});
	ro.observe(box);
	const io = new IntersectionObserver(([e]) => {
		visible = e.isIntersecting;
	});
	io.observe(box);
	return () => {
		ro.disconnect();
		io.disconnect();
	};
});

$effect(() => {
	if (!script || !visible || !active) return;
	if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
	const id = ++run;
	const alive = () => run === id;
	const wait = async (ms: number) => {
		await sleep(ms);
		if (!alive()) throw new Error("stage-stop");
	};
	const ctx: StageCtx = { cursor, wait };
	(async () => {
		try {
			while (alive()) {
				fading = false;
				reset?.();
				cursor.hide();
				await wait(500);
				await script(ctx);
				await wait(hold);
				cursor.hide();
				fading = true;
				await wait(260);
			}
		} catch {
			// stopped by scroll-out or unmount
		}
	})();
	return () => {
		run++;
		cursor.hide();
		fading = false;
		poster?.();
	};
});
</script>

<div
	bind:this={box}
	class={cn("relative isolate", !plain && "overflow-clip rounded-2xl bg-foreground/[0.045] dark:bg-muted", className)}
	style:aspect-ratio="{width} / {height}"
>
	{#if !plain}
		<Grain strength={0.55} />
	{/if}
	<div
		bind:this={canvas}
		class="absolute top-0 left-0 origin-top-left transition-opacity duration-(--duration-base) ease-(--ease-out)"
		class:opacity-0={fading}
		style:width="{width}px"
		style:height="{height}px"
		style:transform="scale({scale})"
	>
		{@render children()}

		<svg
			class="pointer-events-none absolute top-0 left-0 z-50 size-6 text-foreground drop-shadow-sm"
			class:opacity-0={!cursor.visible}
			style:transform="translate({cursor.x}px, {cursor.y}px) scale({cursor.pressed ? 0.88 : 1})"
			style:transition="transform {cursor.ms}ms var(--ease-in-out), opacity var(--duration-base)"
			viewBox="0 0 24 24"
			aria-hidden="true"
		>
			<path
				d="M5 3l14 7.5-6.2 1.8L10 19.5z"
				fill="var(--background)"
				stroke="currentColor"
				stroke-width="1.5"
				stroke-linejoin="round"
			/>
		</svg>
	</div>
</div>
