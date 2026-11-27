<script lang="ts">
import IconCheck from "@tabler/icons-svelte/icons/check";
import IconFileTypePdf from "@tabler/icons-svelte/icons/file-type-pdf";
import { Button } from "$lib/components/ui/button";
import Stage from "./stage.svelte";
import Window from "./window.svelte";

const files = [
	{ name: "q3-report.pdf", size: "2.4 MB" },
	{ name: "invoice-0412.pdf", size: "310 KB" },
	{ name: "notes.pdf", size: "88 KB" }
];

// 0 idle, 1 merging, 2 saved. The poster is the saved frame.
let phase = $state(2);

async function script({ cursor, wait }: import("./cursor.svelte").StageCtx) {
	cursor.place(980, 500);
	await wait(300);
	await cursor.to("[data-t=merge]", 1000);
	await cursor.click();
	phase = 1;
	await wait(1100);
	phase = 2;
	await cursor.to("[data-t=out]", 900, [0.8, 0.5]);
}

let { active = true, plain = false }: { active?: boolean; plain?: boolean } = $props();
</script>

<Stage
	{active}
	width={1120}
	height={540}
	{script}
	reset={() => (phase = 0)}
	poster={() => (phase = 2)}
	hold={3200}
	plain
	class="w-full"
>
	<Window title="orbit.nexonauts.com" class="top-11 left-12 h-[520px] w-[1024px]">
		<div class="grid h-full grid-cols-[1fr_380px] gap-8 p-8">
			<div class="flex flex-col">
				<p class="text-body font-medium">Merge PDF</p>
				<ul class="mt-5 flex flex-col gap-2.5">
					{#each files as f, i (f.name)}
						<li class="flex h-14 items-center gap-3 rounded-xl bg-background px-4">
							<span class="grid size-8 place-items-center rounded-lg bg-card text-muted-foreground">
								<IconFileTypePdf class="size-4.5" aria-hidden="true" />
							</span>
							<span class="text-body-sm font-medium">{f.name}</span>
							<span class="ml-auto font-mono text-caption text-muted-foreground tabular-nums">{f.size}</span>
						</li>
					{/each}
				</ul>
				<div class="mt-6">
					<Button size="lg" data-t="merge" class="w-44 justify-center" tabindex={-1}>
						<span class="grid">
							<span class="col-start-1 row-start-1 transition-opacity duration-(--duration-base) {phase === 0 ? '' : 'opacity-0'}">Merge 3 files</span>
							<span class="col-start-1 row-start-1 transition-opacity duration-(--duration-base) {phase === 1 ? '' : 'opacity-0'}">Merging</span>
							<span class="col-start-1 row-start-1 flex items-center justify-center gap-1.5 transition-opacity duration-(--duration-base) {phase === 2 ? '' : 'opacity-0'}">
								<IconCheck class="size-4" aria-hidden="true" />Merged
							</span>
						</span>
					</Button>
				</div>
			</div>

			<div class="relative rounded-2xl bg-background" data-t="out">
				{#each [0, 1, 2] as n (n)}
					<div
						class="absolute top-10 left-1/2 h-48 w-36 rounded-lg bg-card shadow-(--surface-shadow) transition-transform duration-(--duration-slow) ease-(--ease-out)"
						style:transform={phase === 0
							? `translate(calc(-50% + ${(n - 1) * 52}px), ${n === 1 ? 0 : 8}px) rotate(${(n - 1) * 5}deg)`
							: `translate(calc(-50% + ${(2 - n) * 5}px), ${(2 - n) * -5}px)`}
						aria-hidden="true"
					>
						<div class="m-4 flex flex-col gap-2">
							<i class="h-1.5 w-2/3 rounded-full bg-foreground/15"></i>
							<i class="h-1.5 w-full rounded-full bg-foreground/8"></i>
							<i class="h-1.5 w-5/6 rounded-full bg-foreground/8"></i>
						</div>
					</div>
				{/each}
				<div
					class="absolute inset-x-6 bottom-6 flex items-center gap-3 rounded-xl bg-card px-4 py-3 transition-[opacity,translate] duration-(--duration-slow) ease-(--ease-out) {phase === 2 ? '' : 'translate-y-2 opacity-0'}"
				>
					<span class="grid size-6 place-items-center rounded-full bg-success text-success-foreground">
						<IconCheck class="size-3.5" aria-hidden="true" />
					</span>
					<span class="text-body-sm font-medium">merged.pdf</span>
					<span class="ml-auto font-mono text-caption text-muted-foreground">Saved to disk</span>
				</div>
			</div>
		</div>
	</Window>

	<div
		class="absolute top-4 right-20 z-10 flex items-center gap-2.5 rounded-xl bg-(--glass-bg) px-4 py-2.5 shadow-(--overlay-shadow) backdrop-blur-xl transition-[opacity,translate] duration-(--duration-slow) ease-(--ease-out) {phase === 2 ? '' : '-translate-y-2 opacity-0'}"
	>
		<span class="size-2 rounded-full bg-success"></span>
		<span class="font-mono text-caption text-muted-foreground">Network</span>
		<span class="font-mono text-caption font-medium tabular-nums">0 B sent</span>
	</div>
</Stage>
