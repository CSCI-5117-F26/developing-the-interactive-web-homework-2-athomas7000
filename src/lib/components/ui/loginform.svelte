<script lang="ts">
	import { Button} from "#lib/components/ui/button/index.js";
	import { Input } from "#lib/components/ui/input/index.js";

    import { authClient } from "#lib/auth.client.js";

	import { goto } from "$app/navigation";
	import { resolve } from "$app/paths";
    import { FieldGroup, Field, FieldLabel, FieldDescription } from "#lib/components/ui/field/index.js";
    import * as Dialog from "#lib/components/ui/dialog/index.js";
    import { toast } from "svelte-sonner";

	let loginOpen = $state(true);

	

	let email = $state("")
    let pass = $state("")


	const id = $props.id();
	async function sign_in( event: SubmitEvent) {
        event.preventDefault();

		const res = await authClient.signIn.email({email, password:pass} )
		
		if (res.data) {
			goto(resolve("/todos"))
		} else {
			toast.error(res.error?.message ?? "Login Failed", { position: "top-center" })
		}
	}
    
</script>

<Dialog.Root bind:open={loginOpen}>
  <Dialog.Trigger class="inline-flex rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground">
    Sign in
  </Dialog.Trigger>
	<Dialog.Content class="sm:max-w-sm">
		<Dialog.Header>

			<Dialog.Title class="text-2xl">Your To-do list!</Dialog.Title>
            <Dialog.Description>Sign in through the portal to manage your tasks.</Dialog.Description>
		</Dialog.Header>
		<form onsubmit={sign_in}>
				<FieldGroup>
					<Field>
						<FieldLabel for="email-{id}">Email</FieldLabel>
						<Input bind:value={email} id="email-{id}" type="email" placeholder="m@example.com" required />
					</Field>
					<Field>
						<div class="flex items-center">
							<FieldLabel for="password-{id}">Password</FieldLabel>
							<!-- <a href="##" class="ms-auto inline-block text-sm underline"> Forgot your password? </a> -->
						</div>
						<Input bind:value={pass} id="password-{id}" type="password" required />
					</Field>
					<Field>
						<Button type="submit" class="w-full">Login</Button>
						<FieldDescription class="text-center">
							Don't have an account? <a href="/signup">Sign up</a>
						</FieldDescription>
					</Field>
				</FieldGroup>
			</form>

		

	</Dialog.Content>
</Dialog.Root>
