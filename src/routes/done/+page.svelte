<script>   

    import { Button} from "#lib/components/ui/button/index.js";
    import{authClient} from "#lib/auth.client.js";
    import{goto} from "$app/navigation"
</script>

<h1> Completed Tasks</h1>

<Button type="button" onclick={async () => {
  const { error } = await authClient.signOut();
  if (!error) await goto("/", { invalidateAll: true });
}}>
  Log out
</Button>

<a href="/todos">Back to to-dos</a>