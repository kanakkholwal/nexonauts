<script lang="ts">
import IconCheck from "@tabler/icons-svelte/icons/check";
import IconFileTypePdf from "@tabler/icons-svelte/icons/file-type-pdf";
import { Button } from "$lib/components/ui/button";
import type { StageCtx } from "./cursor.svelte";
import Stage from "./stage.svelte";
import Window from "./window.svelte";

// 0 idle, 1 compressing, 2 done. The poster is the done frame.
let phase = $state(2);
let pct = $state(100);

async function script({ cursor, wait }: StageCtx) {
	cursor.place(640, 380);
	await wait(200);
	await cursor.to("[data-t=go]", 900);
	await cursor.click();
	phase = 1;
	for (const p of [18, 46, 71, 100]) {
		pct = p;
		await wait(260);
	}
	phase = 2;
}

let { active = true, plain = false }: { active?: boolean; plain?: boolean } = $props();
</script>

<Stage
	{active}
	{plain}
	width={720}
	height={450}
	{script}
	reset={() => {
		phase = 0;
		pct = 0;
	}}
	poster={() => {
		phase = 2;
		pct = 100;
	}}
>
	<Window title="orbit.nexonauts.com/compress" class="top-4 left-4 h-[430px] w-[688px]">
		<div class="flex flex-col gap-3 p-8">
			<div class="flex items-center gap-4 rounded-2xl bg-background p-5">
				<span class="grid size-12 place-items-center rounded-xl bg-card text-muted-foreground">
					<IconFileTypePdf class="size-6" aria-hidden="true" />
				</span>
				<div class="min-w-0">
					<p class="text-body font-medium">contract.pdf</p>
					<p class="mt-0.5 font-mono text-caption text-muted-foreground tabular-nums">
						{phase === 2 ? "1.2 MB" : "8.4 MB"}
					</p>
				</div>
				<span
					class="ml-auto flex items-center gap-1 rounded-full bg-success/15 px-2.5 py-1 font-mono text-caption font-medium text-success-strong transition-[opacity,scale] duration-(--duration-slow) ease-(--ease-out) {phase === 2 ? '' : 'scale-95 opacity-0'}"
				>
					<IconCheck class="size-3.5" aria-hidden="true" />-86%
				</span>
			</div>
			{#each [["photos.pdf", "5.2 MB"], ["slides.pdf", "12 MB"]] as [name, size] (name)}
				<div class="flex items-center gap-4 rounded-2xl bg-background px-5 py-3">
					<span class="grid size-9 place-items-center rounded-lg bg-card text-muted-foreground">
						<IconFileTypePdf class="size-5" aria-hidden="true" />
					</span>
					<p class="text-body-sm font-medium">{name}</p>
					<p class="ml-auto font-mono text-caption text-muted-foreground tabular-nums">{size}</p>
				</div>
			{/each}
			<div class="my-2 h-2 overflow-clip rounded-full bg-(--track)" aria-hidden="true">
				<div
					class="h-full origin-left rounded-full bg-primary transition-transform duration-(--duration-slow) ease-(--ease-out)"
					style:transform="scaleX({pct / 100})"
				></div>
			</div>
			<Button size="lg" data-t="go" class="w-40 justify-center" tabindex={-1}>
				{phase === 1 ? "Compressing" : phase === 2 ? "Compressed" : "Compress"}
			</Button>
		</div>
	</Window>
</Stage>
