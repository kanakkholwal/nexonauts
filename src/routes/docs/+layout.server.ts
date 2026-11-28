import { loadDocsNav } from "$lib/docs/sections";
import type { LayoutServerLoad } from "./$types";

export const load: LayoutServerLoad = async () => ({ nav: await loadDocsNav() });
