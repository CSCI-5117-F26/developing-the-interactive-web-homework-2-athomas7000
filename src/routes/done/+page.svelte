<script>   

    import { Button} from "#lib/components/ui/button/index.js";
    import{authClient} from "#lib/auth.client.js";
    import{goto} from "$app/navigation"
    import * as Card from "#lib/components/ui/card/index.js";
    let { data } = $props();
</script>
<main class="mx-auto max-w-3xl space-y-6 px-4 py-8">
<header class="space-y-3 border-b pb-4">
  <h1  class="text-2xl font-bold">Your To-do list!</h1>
    <nav aria-label="Task views" class="flex gap-4 text-sm">
      <a href="/todos" class="text-muted-foreground hover:underline">Active</a>
      <a href="/done" aria-current="page" class="font-semibold underline">Completed</a>
    </nav>


  </header>


{#if data.tasks.length === 0}
  <p>No completed tasks yet.</p>
{:else}
  <ul>
    {#each data.tasks as task}
      <li class="mb-2">
  <Card.Root class="py-3">
    <Card.Content>
      <a class="block truncate underline" href={`/todo/${task._id.$oid}`}>
        <s>{task.text}</s>
      </a>
    </Card.Content>
  </Card.Root>
</li>
    {/each}
  </ul>
{/if}

<Button type="button" onclick={async () => {
  const { error } = await authClient.signOut();
  if (!error) await goto("/", { invalidateAll: true });
}}>
  Log out
</Button>


</main>