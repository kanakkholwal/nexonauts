<script lang="ts">
import IconArrowRight from "@tabler/icons-svelte/icons/arrow-right";
import type { StageCtx } from "./cursor.svelte";
import Stage from "./stage.svelte";
import Window from "./window.svelte";

const out = [
	"export const meta = {",
	'  title: "Install",',
	"  headings: 3,",
	"};",
	"export const html: string;"
];
// How many output lines are showing. The poster shows all of them.
let lines = $state(out.length);
let building = $state(false);

async function script({ wait }: StageCtx) {
	await wait(500);
	building = true;
	await wait(700);
	building = false;
	for (let i = 1; i <= out.length; i++) {
		lines = i;
		await wait(160);
	}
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
		lines = 0;
		building = false;
	}}
	poster={() => {
		lines = out.length;
		building = false;
	}}
>
	<Window title="docvia build" class="top-4 left-4 h-[430px] w-[688px]">
		<div class="grid h-full grid-cols-[1fr_auto_1fr] items-start gap-4 p-8">
			<div class="rounded-xl bg-background p-5 font-mono text-body-sm leading-7">
				<p class="text-caption text-muted-foreground">guide.md</p>
				<p class="mt-2 font-medium"># Install</p>
				<p class="text-muted-foreground">Run the build.</p>
				<p class="mt-2 text-muted-foreground">docvia build</p>
			</div>
			<span
				class="mt-24 grid size-9 place-items-center rounded-full bg-card text-muted-foreground shadow-(--surface-shadow) transition-colors duration-(--duration-base) {building ? 'text-primary' : ''}"
			>
				<IconArrowRight class="size-4" aria-hidden="true" />
			</span>
			<div class="rounded-xl bg-background p-5 font-mono text-body-sm leading-7">
				<p class="text-caption text-muted-foreground">guide.ts</p>
				<div class="mt-2">
					{#each out as line, i (line)}
						<p
							class="whitespace-pre transition-[opacity,translate] duration-(--duration-slow) ease-(--ease-out) {i < lines ? '' : 'translate-y-1 opacity-0'}"
						>
							{line}
						</p>
					{/each}
				</div>
			</div>
		</div>
	</Window>
</Stage>
