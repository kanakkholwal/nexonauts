<script lang="ts">
import IconArrowRight from "@tabler/icons-svelte/icons/arrow-right";
import IconArrowUpRight from "@tabler/icons-svelte/icons/arrow-up-right";
import IconPlus from "@tabler/icons-svelte/icons/plus";
import ProductArt from "$lib/components/home/product-art.svelte";
import { cn } from "$lib/utils";
import type { MenuGroup } from "./nav-data";

// One panel for every group, sliding and resizing between triggers, so the row reads as a
// single object rather than four popovers. A disclosure, not role="menu": these are links.
let { groups, pathname }: { groups: MenuGroup[]; pathname: string } = $props();

// The nav renders twice, shelf and phone bar, so a literal id would be duplicated.
const panelId = $props.id();

let active = $state(-1);
const open = $derived(active >= 0);

let panels = $state<(HTMLElement | null)[]>([]);
let triggers = $state<(HTMLElement | null)[]>([]);
let row: HTMLElement | undefined = $state();
let box = $state({ width: 0, height: 0, left: 0 });

function measure() {
	if (active < 0 || !row) return;
	const panel = panels[active];
	const trigger = triggers[active];
	if (!panel || !trigger) return;
	const rowRect = row.getBoundingClientRect();
	const triggerRect = trigger.getBoundingClientRect();
	const width = panel.scrollWidth;
	// Wide panels centre on the viewport; narrow ones sit under their trigger. Both stay 16px inside.
	const margin = 16;
	const under = triggerRect.left + triggerRect.width / 2 - width / 2;
	const wanted = width > 600 ? (window.innerWidth - width) / 2 : under;
	const clamped = Math.max(margin, Math.min(wanted, window.innerWidth - margin - width));
	box = { width, height: panel.scrollHeight, left: clamped - rowRect.left };
}

$effect(() => {
	void active;
	measure();
});

// A diagonal path to the panel leaves the row for a frame; closing instantly makes it unusable.
let closeTimer: ReturnType<typeof setTimeout> | null = null;
const cancelClose = () => {
	if (closeTimer) clearTimeout(closeTimer);
	closeTimer = null;
};
function scheduleClose() {
	cancelClose();
	closeTimer = setTimeout(() => (active = -1), 140);
}
function openGroup(i: number) {
	cancelClose();
	active = i;
}
function closeNow() {
	cancelClose();
	active = -1;
}

function onTriggerKeydown(e: KeyboardEvent, i: number) {
	if (e.key === "Enter" || e.key === " ") {
		e.preventDefault();
		active = active === i ? -1 : i;
	} else if (e.key === "ArrowDown") {
		e.preventDefault();
		openGroup(i);
		queueMicrotask(() => panels[i]?.querySelector<HTMLElement>("a")?.focus());
	} else if (e.key === "Escape") {
		closeNow();
		triggers[i]?.focus();
	}
}

const isCurrent = (href: string) => pathname === href || pathname.startsWith(`${href}/`);
const linkClass =
	"inline-flex h-9 items-center gap-1 whitespace-nowrap rounded-full px-3 text-body-sm font-medium transition-colors duration-(--duration-ui) ease-(--ease-out) outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none";
</script>

<svelte:window
	onkeydown={(e) => {
		if (e.key === "Escape") closeNow();
	}}
	onresize={measure}
/>

<div
	bind:this={row}
	class="relative hidden items-center gap-0.5 md:flex"
	onmouseleave={scheduleClose}
	onmouseenter={cancelClose}
	role="presentation"
>
	{#each groups as group, i (group.label)}
		{@const isOpen = active === i}
		<button
			bind:this={triggers[i]}
			type="button"
			aria-expanded={isOpen}
			aria-controls={panelId}
			onmouseenter={() => openGroup(i)}
			onfocus={() => openGroup(i)}
			onclick={() => (active = active === i ? -1 : i)}
			onkeydown={(e) => onTriggerKeydown(e, i)}
			class={cn(
				linkClass,
				"cursor-pointer bg-transparent",
				isOpen || isCurrent(group.href)
					? "text-foreground"
					: "text-muted-foreground hover:text-foreground"
			)}
		>
			{group.label}
			<IconPlus
				class={cn(
					"size-3.5 transition-transform duration-(--duration-ui) ease-(--ease-out) motion-reduce:transition-none",
					isOpen && "rotate-45"
				)}
				aria-hidden="true"
			/>
		</button>
	{/each}

	<div
		id={panelId}
		aria-hidden={!open}
		class={cn(
			"absolute top-full z-50 origin-top overflow-hidden rounded-3xl bg-popover shadow-(--overlay-shadow)",
			"transition-[width,height,transform,opacity] duration-(--duration-ui) ease-(--ease-out) motion-reduce:transition-none",
			open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
		)}
		style="width:{box.width}px;height:{box.height}px;transform:translate3d({box.left}px,{open
			? 30
			: 20}px,0) scale({open ? 1 : 0.98});"
		onmouseenter={cancelClose}
		onmouseleave={scheduleClose}
		role="presentation"
	>
		{#each groups as group, i (group.label)}
			{@const isOpen = active === i}
			<div
				bind:this={panels[i]}
				class={cn(
					"absolute inset-x-0 top-0 w-max transition-opacity duration-(--duration-ui) motion-reduce:transition-none",
					isOpen ? "opacity-100" : "pointer-events-none opacity-0"
				)}
				inert={!isOpen}
			>
				{#if group.items.length > 3 && group.items.every((i) => i.slug)}
					{@const [lead, ...rest] = group.items}
					{@const stacked = rest.slice(0, 2)}
					{@const chips = rest.slice(2)}
					<div class="grid w-[54rem] grid-cols-[1.2fr_1fr_1fr] gap-2 p-2">
						<a
							href={lead.href}
							target={lead.external ? "_blank" : undefined}
							rel={lead.external ? "noopener noreferrer" : undefined}
							onclick={closeNow}
							class="flex flex-col gap-4 rounded-2xl bg-linear-to-b from-foreground/[0.07] to-foreground/[0.02] p-3 transition-colors duration-(--duration-ui) hover:from-foreground/[0.1] motion-reduce:transition-none"
						>
							<span class="grid h-36 place-items-center overflow-clip rounded-xl bg-background p-2" aria-hidden="true">
								<ProductArt slug={lead.slug!} />
							</span>
							<span class="px-1 pb-1">
								<span class="flex items-center gap-1 text-body font-medium text-foreground">
									{lead.label}
									<IconArrowUpRight class="size-3.5 text-muted-foreground" aria-hidden="true" />
								</span>
								<span class="mt-0.5 block text-body-sm text-muted-foreground">{lead.description}</span>
							</span>
						</a>

						<div class="flex flex-col gap-2">
							{#each stacked as item (item.href)}
								<a
									href={item.href}
									target={item.external ? "_blank" : undefined}
									rel={item.external ? "noopener noreferrer" : undefined}
									onclick={closeNow}
									class="flex flex-1 flex-col justify-between gap-4 rounded-2xl bg-foreground/[0.045] p-3 transition-colors duration-(--duration-ui) hover:bg-foreground/[0.08] motion-reduce:transition-none"
								>
									<span class="grid h-10 w-14 place-items-center overflow-clip rounded-xl bg-background p-1.5" aria-hidden="true">
										<ProductArt slug={item.slug!} />
									</span>
									<span>
										<span class="flex items-center gap-1 text-body-sm font-medium text-foreground">
											{item.label}
											<IconArrowUpRight class="size-3 text-muted-foreground" aria-hidden="true" />
										</span>
										<span class="mt-0.5 block text-caption text-muted-foreground">{item.description}</span>
									</span>
								</a>
							{/each}
						</div>

						<div class="flex flex-col gap-2">
							<p class="px-1 pt-1 text-caption text-muted-foreground">Also from the lab</p>
							{#each chips as item (item.href)}
								<a
									href={item.href}
									target={item.external ? "_blank" : undefined}
									rel={item.external ? "noopener noreferrer" : undefined}
									onclick={closeNow}
									class="flex min-h-14 items-center gap-3 rounded-xl bg-foreground/[0.045] p-2 pr-3 transition-colors duration-(--duration-ui) hover:bg-foreground/[0.08] motion-reduce:transition-none"
								>
									<span class="grid h-10 w-14 shrink-0 place-items-center overflow-clip rounded-lg bg-background p-1.5" aria-hidden="true">
										<ProductArt slug={item.slug!} />
									</span>
									<span class="min-w-0">
										<span class="block text-body-sm font-medium text-foreground">{item.label}</span>
										<span class="block truncate text-caption text-muted-foreground">{item.description}</span>
									</span>
								</a>
							{/each}
						</div>
					</div>
				{:else}
					<ul class="grid w-[36rem] grid-cols-2 gap-2 p-2">
						{#each group.items as item, n (item.href)}
							{@const Icon = item.icon}
							{@const featured = n === 0 && Boolean(item.slug) && group.items.length > 2}
							<li class={cn(featured && "row-span-2")}>
								<a
									href={item.href}
									target={item.external ? "_blank" : undefined}
									rel={item.external ? "noopener noreferrer" : undefined}
									onclick={closeNow}
									aria-current={isCurrent(item.href) ? "page" : undefined}
									class={cn(
										"flex h-full gap-3 rounded-2xl bg-foreground/[0.045] p-3 transition-colors duration-(--duration-ui) hover:bg-foreground/[0.08] aria-[current=page]:bg-foreground/[0.08] motion-reduce:transition-none",
										featured && "flex-col"
									)}
								>
									{#if item.slug}
										<span
											class={cn(
												"grid shrink-0 place-items-center overflow-clip rounded-xl bg-background p-1.5",
												featured ? "h-32 w-full" : "h-10 w-14"
											)}
											aria-hidden="true"
										>
											<ProductArt slug={item.slug} />
										</span>
									{:else if Icon}
										<span class="grid size-9 shrink-0 place-items-center rounded-xl bg-background">
											<Icon class="size-4 text-muted-foreground" aria-hidden="true" />
										</span>
									{/if}
									<span class="min-w-0">
										<span class="flex items-center gap-1 text-body-sm font-medium text-foreground">
											{item.label}
											{#if item.external}
												<IconArrowUpRight class="size-3 text-muted-foreground" aria-hidden="true" />
											{/if}
										</span>
										<span class="mt-0.5 block text-caption text-muted-foreground">
											{item.description}
										</span>
									</span>
								</a>
							</li>
						{/each}
					</ul>
				{/if}

				{#if group.footer}
					<a
						href={group.footer.href}
						onclick={closeNow}
						class="group/cta m-2 mt-0 flex items-center justify-between gap-4 rounded-2xl bg-foreground/[0.045] px-4 py-3 transition-colors duration-(--duration-ui) hover:bg-foreground/[0.08] motion-reduce:transition-none"
					>
						<span class="text-body-sm font-medium text-foreground">{group.footer.label}</span>
						<span class="flex items-center gap-1.5 text-caption text-muted-foreground">
							{group.footer.hint}
							<IconArrowRight
								class="size-3.5 transition-transform group-hover/cta:translate-x-0.5 motion-reduce:transition-none"
								aria-hidden="true"
							/>
						</span>
					</a>
				{/if}
			</div>
		{/each}
	</div>
</div>
