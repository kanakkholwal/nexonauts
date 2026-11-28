<script lang="ts">
import {
	Empty,
	EmptyDescription,
	EmptyHeader,
	EmptyMedia,
	EmptyTitle
} from "$lib/components/ui/empty";
import type { IconComponent } from "$lib/icon";

type Props = {
	title: string;
	description?: string;
	icon: IconComponent;
	tone?: "neutral" | "destructive";
};

let { title, description, icon: Icon, tone = "neutral" }: Props = $props();
</script>

<Empty class="flex-1">
	<EmptyHeader>
		<EmptyMedia variant="icon" {tone}><Icon aria-hidden="true" /></EmptyMedia>
		<EmptyTitle>{title}</EmptyTitle>
		{#if description}<EmptyDescription class="break-all">{description}</EmptyDescription>{/if}
	</EmptyHeader>
</Empty>
