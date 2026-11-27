<script lang="ts">
import type { Snippet } from "svelte";
import { cn } from "$lib/utils";

type Props = { title: string; class?: string; children: Snippet };
let { title, class: className, children }: Props = $props();
</script>

<!-- Baby UI framed card: the card rim is the edge, no shadow. Inner radius = 16 - 6. -->
<div class={cn("absolute flex flex-col rounded-2xl bg-card p-1.5", className)}>
	<div class="flex h-8 shrink-0 items-center gap-3 px-2.5">
		<span class="flex gap-1.5" aria-hidden="true">
			<i class="size-2.5 rounded-full bg-foreground/15"></i>
			<i class="size-2.5 rounded-full bg-foreground/15"></i>
			<i class="size-2.5 rounded-full bg-foreground/15"></i>
		</span>
		<span class="font-mono text-caption text-muted-foreground">{title}</span>
	</div>
	<div class="relative min-h-0 flex-1 overflow-clip rounded-[10px] bg-background">
		{@render children()}
	</div>
</div>
