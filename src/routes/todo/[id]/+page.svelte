<script>   

    import { Button} from "#lib/components/ui/button/index.js";
    import{authClient} from "#lib/auth.client.js";
    import{goto} from "$app/navigation"
    let { data } = $props();
</script>


<h1>Task Details </h1>
<form method="POST" action="?/saveTask">
    <label for="task-text">Task text</label>
    <textarea id="task-text" name="text" value={data.task.text} rows="5" required></textarea>
    <Button type="submit">Save</Button>
</form>

<form method="POST" action="?/markDone">
    <Button type="submit">Mark done</Button>
</form>

<a href="/todos">Back to to dos</a>

<Button type="button" onclick={async () => {
  const { error } = await authClient.signOut();
  if (!error) await goto("/", { invalidateAll: true });
    }}>
  Log out
</Button>