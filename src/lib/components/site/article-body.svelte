<script lang="ts">
import { Renderer } from "@docvia/renderer-svelte";
import ArrowLeft from "@tabler/icons-svelte/icons/arrow-left";
import ArrowRight from "@tabler/icons-svelte/icons/arrow-right";
import type { ComponentProps } from "svelte";
import {
	Breadcrumb,
	BreadcrumbItem,
	BreadcrumbLink,
	BreadcrumbList,
	BreadcrumbPage,
	BreadcrumbSeparator
} from "$lib/components/ui/breadcrumb";
import type { NavLink } from "$lib/docs/pages";
import { guideRegistry } from "$lib/guides/registry";

type Props = {
	crumbs: NavLink[];
	title: string;
	description?: string | null;
	content: ComponentProps<typeof Renderer>["nodes"];
	prev?: NavLink | null;
	next?: NavLink | null;
};

let { crumbs, title, description, content, prev, next }: Props = $props();
</script>

<article class="prose prose-zinc dark:prose-invert max-w-none">
	<header class="not-prose mb-8">
		<Breadcrumb>
			<BreadcrumbList>
				{#each crumbs as crumb (crumb.href)}
					<BreadcrumbItem>
						<BreadcrumbLink href={crumb.href}>{crumb.label}</BreadcrumbLink>
					</BreadcrumbItem>
					<BreadcrumbSeparator />
				{/each}
				<BreadcrumbItem>
					<BreadcrumbPage>{title}</BreadcrumbPage>
				</BreadcrumbItem>
			</BreadcrumbList>
		</Breadcrumb>
		<h1 class="text-foreground mt-4 text-4xl font-bold tracking-tight sm:text-5xl">{title}</h1>
		{#if description}
			<p class="text-muted-foreground mt-3 text-body">{description}</p>
		{/if}
	</header>

	<Renderer nodes={content} registry={guideRegistry} />
</article>

{#if prev || next}
	<nav class="border-border mt-16 grid gap-3 border-t pt-8 sm:grid-cols-2" aria-label="Pagination">
		{#if prev}
			<a
				href={prev.href}
				class="text-muted-foreground hover:text-foreground inline-flex min-w-0 items-center gap-2 text-body-sm transition-colors"
			>
				<ArrowLeft class="size-4 shrink-0" />
				<span class="truncate">{prev.label}</span>
			</a>
		{:else}
			<span></span>
		{/if}
		{#if next}
			<a
				href={next.href}
				class="text-muted-foreground hover:text-foreground inline-flex min-w-0 items-center gap-2 text-body-sm transition-colors sm:justify-end"
			>
				<span class="truncate">{next.label}</span>
				<ArrowRight class="size-4 shrink-0" />
			</a>
		{/if}
	</nav>
{/if}
