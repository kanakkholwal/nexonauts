<script lang="ts">
import IconCheck from "@tabler/icons-svelte/icons/check";
import type { StageCtx } from "./cursor.svelte";
import Stage from "./stage.svelte";
import Window from "./window.svelte";

const source = String.raw`\int_0^1 \frac{x^2}{1+x}\,dx`;
let n = $state(source.length);
let compiled = $state(true);

async function script({ wait }: StageCtx) {
	for (let i = 1; i <= source.length; i++) {
		n = i;
		await wait(70);
	}
	await wait(300);
	compiled = true;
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
		n = 0;
		compiled = false;
	}}
	poster={() => {
		n = source.length;
		compiled = true;
	}}
>
	<Window title="main.tex" class="top-4 left-4 h-[430px] w-[688px]">
		<div class="grid h-full grid-cols-2">
			<div class="p-8 font-mono text-body-sm leading-7">
				<p class="text-muted-foreground">{String.raw`\begin{equation}`}</p>
				<p class="pl-4">
					{source.slice(0, n)}<span class="ml-px inline-block h-4 w-px translate-y-0.5 bg-foreground"></span>
				</p>
				<p class="text-muted-foreground">{String.raw`\end{equation}`}</p>
			</div>
			<div class="relative m-4 ml-0 grid place-items-center rounded-xl bg-background">
				<div
					class="flex items-center gap-2 font-serif transition-[opacity,scale] duration-(--duration-slow) ease-(--ease-out) {compiled ? '' : 'scale-95 opacity-0'}"
				>
					<span class="relative pr-4 text-6xl font-light">∫<sub class="leading-0 absolute bottom-0 left-6 text-body-sm">0</sub><sup class="leading-0 absolute top-0 left-7 text-body-sm">1</sup></span>
					<span class="inline-flex flex-col items-center text-2xl leading-tight">
						<span class="px-1">x<sup class="leading-0 text-caption">2</sup></span>
						<span class="h-px w-full bg-foreground"></span>
						<span class="px-1">1+x</span>
					</span>
					<span class="text-2xl italic">dx</span>
				</div>
				<span
					class="absolute right-3 bottom-3 flex items-center gap-1.5 rounded-full bg-card px-3 py-1 font-mono text-caption shadow-(--surface-shadow) transition-opacity duration-(--duration-slow) {compiled ? '' : 'opacity-0'}"
				>
					<IconCheck class="size-3.5 text-success-strong" aria-hidden="true" />Compiled in 0.4s
				</span>
			</div>
		</div>
	</Window>
</Stage>
