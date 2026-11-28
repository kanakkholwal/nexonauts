<script lang="ts">
import type { Snippet } from "svelte";
import { Alert } from "$lib/components/ui/alert";

let {
	type = "info",
	children
}: { type?: "info" | "success" | "warning" | "destructive"; children?: Snippet } = $props();
</script>

<Alert variant={type} class="not-prose my-6 text-body-sm [&_p]:m-0">
	{@render children?.()}
</Alert>
