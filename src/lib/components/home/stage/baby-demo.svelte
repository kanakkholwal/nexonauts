<script lang="ts">
import { Button } from "$lib/components/ui/button";
import { Switch } from "$lib/components/ui/switch";
import type { StageCtx } from "./cursor.svelte";
import Stage from "./stage.svelte";
import Window from "./window.svelte";

const cmd = "npx @baby-ui/cli add button";
let { active = true, plain = false }: { active?: boolean; plain?: boolean } = $props();

let n = $state(cmd.length);
let shown = $state(true);
let on = $state(true);

async function script({ wait }: StageCtx) {
	for (let i = 1; i <= cmd.length; i++) {
		n = i;
		await wait(45);
	}
	await wait(400);
	shown = true;
	await wait(900);
	on = true;
}
</script>

<Stage
	{active}
	{plain}
	width={720}
	height={450}
	{script}
	reset={() => {
		n = 0;
		shown = false;
		on = false;
	}}
	poster={() => {
		n = cmd.length;
		shown = true;
		on = true;
	}}
>
	<Window title="terminal" class="top-4 left-4 h-[430px] w-[688px]">
		<div class="flex flex-col gap-6 p-8">
			<p class="rounded-xl bg-background px-5 py-4 font-mono text-body-sm">
				<span class="text-muted-foreground">$</span>
				{cmd.slice(0, n)}<span class="ml-px inline-block h-4 w-px translate-y-0.5 bg-foreground"></span>
			</p>
			<div
				class="flex flex-col gap-5 rounded-2xl bg-background p-6 transition-[opacity,translate] duration-(--duration-slow) ease-(--ease-out) {shown ? '' : 'translate-y-2 opacity-0'}"
			>
				<div class="flex flex-wrap items-center gap-3">
					<Button size="sm" tabindex={-1}>Save</Button>
					<Button size="md" variant="secondary" tabindex={-1}>Cancel</Button>
					<Button size="lg" variant="outline" tabindex={-1}>Share</Button>
				</div>
				<div class="flex items-center gap-3 text-body-sm">
					<Switch checked={on} tabindex={-1} />
					<span class="text-muted-foreground">Own the source</span>
				</div>
			</div>
		</div>
	</Window>
</Stage>
