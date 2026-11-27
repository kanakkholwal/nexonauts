<script lang="ts">
import type { StageCtx } from "./cursor.svelte";
import Stage from "./stage.svelte";
import Window from "./window.svelte";

// The poster is the zoomed frame with both timeline markers placed.
let zoomed = $state(true);

async function script({ cursor, wait }: StageCtx) {
	cursor.place(120, 120);
	await wait(300);
	await cursor.to("[data-t=btn]", 1100);
	await cursor.click();
	zoomed = true;
	await wait(900);
	await cursor.to("[data-t=field]", 900, [0.3, 0.5]);
}

let { active = true, plain = false }: { active?: boolean; plain?: boolean } = $props();
</script>

<Stage
	{active}
	{plain}
	width={720}
	height={450}
	{script}
	reset={() => (zoomed = false)}
	poster={() => (zoomed = true)}
>
	<Window title="Recast" class="top-4 left-4 h-[430px] w-[688px]">
		<div class="flex h-full flex-col">
			<div class="relative m-4 mb-0 flex-1 overflow-clip rounded-xl bg-background">
				<div
					class="absolute inset-0 origin-[40%_55%] transition-transform duration-700 ease-(--ease-in-out)"
					style:transform={zoomed ? "scale(1.45)" : "scale(1)"}
				>
					<div class="absolute top-8 left-10 flex flex-col gap-2.5">
						<i class="h-2.5 w-40 rounded-full bg-foreground/15"></i>
						<i class="h-2 w-64 rounded-full bg-foreground/8"></i>
					</div>
					<div data-t="field" class="absolute top-28 left-10 h-9 w-72 rounded-lg bg-card"></div>
					<div
						data-t="btn"
						class="absolute top-28 left-[22rem] grid h-9 w-24 place-items-center rounded-lg bg-primary text-caption font-medium text-primary-foreground"
					>
						Deploy
					</div>
				</div>
				<div class="absolute top-3 left-3 flex items-center gap-2 rounded-full bg-card px-3 py-1 shadow-(--surface-shadow)">
					<span class="size-2 rounded-full bg-destructive"></span>
					<span class="font-mono text-caption tabular-nums">00:12</span>
				</div>
			</div>
			<div class="relative m-4 h-16 rounded-xl bg-background px-3">
				<div class="absolute inset-x-3 top-3 h-4 rounded-md bg-foreground/10"></div>
				<span
					class="absolute top-8 left-24 rounded-md bg-primary/15 px-2 py-0.5 text-caption font-medium text-primary transition-[opacity,translate] duration-(--duration-slow) ease-(--ease-out) {zoomed ? '' : 'translate-y-1 opacity-0'}"
				>
					Zoom
				</span>
				<span
					class="absolute top-8 left-52 rounded-md bg-foreground/10 px-2 py-0.5 text-caption font-medium text-muted-foreground transition-[opacity,translate] duration-(--duration-slow) ease-(--ease-out) {zoomed ? '' : 'translate-y-1 opacity-0'}"
				>
					Silence cut
				</span>
			</div>
		</div>
	</Window>
</Stage>
