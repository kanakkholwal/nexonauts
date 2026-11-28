import { adminClient, inferAdditionalFields, usernameClient } from "better-auth/client/plugins";
import { createAuthClient } from "better-auth/svelte";
import { PUBLIC_BASE_URL } from "$app/env/public";
import type { auth } from "$lib/server/auth";

export const authClient = createAuthClient({
	baseURL: PUBLIC_BASE_URL,
	plugins: [usernameClient(), adminClient(), inferAdditionalFields<typeof auth>()]
});

export const { signIn, signUp, signOut, useSession, getSession } = authClient;
