<script lang="ts">
import type { Snippet } from "svelte";
import { Container } from "$lib/components/surfaces";
import { Badge } from "$lib/components/ui/badge";
import {
	Breadcrumb,
	BreadcrumbItem,
	BreadcrumbLink,
	BreadcrumbList,
	BreadcrumbPage,
	BreadcrumbSeparator
} from "$lib/components/ui/breadcrumb";
import { Button } from "$lib/components/ui/button";
import type { IconComponent } from "$lib/icon";
import { cn } from "$lib/utils";

/** ToolShell: the chrome every dev tool page shares. `icon` takes a glyph
 *  string or a component; for custom SVG pass `iconSnippet` instead. */

let {
	title,
	description,
	icon,
	iconSnippet,
	clearLabel = "Clear",
	canClear = true,
	onClear,
	children,
	class: className = "",
	tags,
	category
}: {
	title: string;
	description: string;
	icon?: string | IconComponent;
	iconSnippet?: Snippet;
	clearLabel?: string;
	canClear?: boolean;
	onClear?: () => void;
	children?: Snippet;
	class?: string;
	tags?: string[];
	category: string;
} = $props();

const isStringIcon = $derived(typeof icon === "string");
const GlyphComponent = $derived(!isStringIcon && icon ? (icon as IconComponent) : null);
</script>

<div class={cn("relative w-full", className)}>
	<div class="border-b border-border">
		<Container class="pt-28 pb-10 md:pt-32 md:pb-12">
			<Breadcrumb>
				<BreadcrumbList>
					<BreadcrumbItem><BreadcrumbLink href="/dev-tools">Dev tools</BreadcrumbLink></BreadcrumbItem>
					<BreadcrumbSeparator />
					<BreadcrumbItem><BreadcrumbPage>{title}</BreadcrumbPage></BreadcrumbItem>
				</BreadcrumbList>
			</Breadcrumb>

			<div class="mt-6 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
				<div class="max-w-xl">
					<Badge variant="outline" class="gap-1.5">
						{#if iconSnippet}
							<span class="[&_svg]:size-4 [&_svg]:text-muted-foreground">
								{@render iconSnippet()}
							</span>
						{:else if isStringIcon}
							<span class="text-body leading-none">{@html icon}</span>
						{:else if GlyphComponent}
							<GlyphComponent class="size-4 text-muted-foreground" />
						{/if}
						{category}
					</Badge>

					<h1 class="mt-4 text-balance text-heading text-foreground md:text-heading-lg">
						{title}
					</h1>
					<p class="mt-3 text-pretty text-body-lg text-muted-foreground">
						{description}
					</p>

					{#if tags?.length}
						<p class="mt-4 flex flex-wrap gap-1.5">
							{#each tags as tag (tag)}
								<Badge variant="secondary" size="sm">{tag}</Badge>
							{/each}
						</p>
					{/if}
				</div>

				<Button
					variant="outline"
					size="sm"
					onclick={onClear}
					disabled={!canClear}
					class="shrink-0 self-start hover:border-destructive hover:text-destructive md:self-auto"
				>
					{clearLabel}
				</Button>
			</div>
		</Container>
	</div>

	<Container class="py-10 md:py-12">
		{@render children?.()}
	</Container>
</div>
