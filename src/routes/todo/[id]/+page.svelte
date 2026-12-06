<script>   

    import { Button} from "#lib/components/ui/button/index.js";
    import{authClient} from "#lib/auth.client.js";
    import{goto} from "$app/navigation"
    let { data } = $props();
</script>

<h1> <p style="white-space: pre-wrap; overflow-wrap: anywhere;">{data.task.text}</p>
<a href="/todos">Back to to dos</a></h1>

<Button type="button" onclick={async () => {
  const { error } = await authClient.signOut();
  if (!error) await goto("/", { invalidateAll: true });
    }}>
  Log out
</Button>