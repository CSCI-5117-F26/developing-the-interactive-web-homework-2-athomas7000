<script>   

    import { Button} from "#lib/components/ui/button/index.js";
    import{authClient} from "#lib/auth.client.js";
    import{goto} from "$app/navigation"
    let { data } = $props();
</script>
<main class="mx-auto max-w-3xl space-y-6 px-4 py-8">
<header class="space-y-3 border-b pb-4">
  <h1  class="text-2xl font-bold">Task Details</h1>
    <nav aria-label="Task views" class="flex gap-4 text-sm">
      <a href="/todos" aria-current="page" class="font-semibold underline">Active</a>
      <a href="/done" class="text-muted-foreground hover:underline">Completed</a>
      <Button type="button" class="ml-auto" onclick={async () => {
      const { error} = await authClient.signOut();
      if(!error)await goto("/", { invalidateAll: true });
          }}>
      Log out
    </Button>
    </nav>

</header>
<form method="POST" action="?/saveTask">
    <label for="task-text">Details</label>
    <textarea id="task-text" name="text" value={data.task.text} rows="5" class="block w-full resize-y rounded-md border border-input bg-white px-3 py-2 text-sm" required></textarea>
    <Button type="submit">Save</Button>
</form>

<form method="POST" action="?/markDone">
    <Button type="submit">Mark done</Button>
</form>




</main>