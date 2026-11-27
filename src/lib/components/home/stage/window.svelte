<script lang="ts">
import type { Snippet } from "svelte";
import { cn } from "$lib/utils";

type Props = { title: string; class?: string; children: Snippet };
let { title, class: className, children }: Props = $props();
</script>

<div
	class={cn(
		"absolute flex flex-col overflow-clip rounded-2xl bg-card shadow-(--overlay-shadow)",
		className
	)}
>
	<div class="flex h-10 shrink-0 items-center gap-3 bg-foreground/[0.04] px-4">
		<span class="flex gap-1.5" aria-hidden="true">
			<i class="size-2.5 rounded-full bg-foreground/15"></i>
			<i class="size-2.5 rounded-full bg-foreground/15"></i>
			<i class="size-2.5 rounded-full bg-foreground/15"></i>
		</span>
		<span class="font-mono text-caption text-muted-foreground">{title}</span>
	</div>
	<div class="relative min-h-0 flex-1">{@render children()}</div>
</div>
