<script lang="ts">
import IconLock from "@tabler/icons-svelte/icons/lock";
import type { StageCtx } from "./cursor.svelte";
import Stage from "./stage.svelte";
import Window from "./window.svelte";

const question = "Summarise my meeting notes";
const answer = "Three decisions and two open questions. Nothing was sent anywhere.";
let { active = true, plain = false }: { active?: boolean; plain?: boolean } = $props();

let asked = $state(question.length);
let said = $state(answer.length);

async function script({ wait }: StageCtx) {
	for (let i = 1; i <= question.length; i++) {
		asked = i;
		await wait(40);
	}
	await wait(500);
	for (let i = 1; i <= answer.length; i++) {
		said = i;
		await wait(28);
	}
}
</script>

<Stage
	{active}
	{plain}
	width={720}
	height={450}
	{script}
	reset={() => {
		asked = 0;
		said = 0;
	}}
	poster={() => {
		asked = question.length;
		said = answer.length;
	}}
>
	<Window title="Airlock" class="top-4 left-4 h-[430px] w-[688px]">
		<div class="flex h-full flex-col gap-4 p-8">
			<div class="flex justify-end">
				<p class="min-h-10 max-w-[70%] rounded-2xl bg-primary px-4 py-2.5 text-body-sm text-primary-foreground {asked === 0 ? 'opacity-0' : ''}">
					{question.slice(0, asked)}
				</p>
			</div>
			<div class="flex">
				<p class="max-w-[80%] rounded-2xl bg-background px-4 py-3 text-body-sm {said === 0 ? 'opacity-0' : ''}">
					{answer.slice(0, said)}
				</p>
			</div>
			<span class="mt-auto flex w-fit items-center gap-2 rounded-full bg-background px-3 py-1.5 font-mono text-caption text-muted-foreground">
				<IconLock class="size-3.5" aria-hidden="true" />Local model
			</span>
		</div>
	</Window>
</Stage>
