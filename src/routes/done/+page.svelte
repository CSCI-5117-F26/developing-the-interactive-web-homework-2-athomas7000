<script>   

    import { Button} from "#lib/components/ui/button/index.js";
    import{authClient} from "#lib/auth.client.js";
    import{goto} from "$app/navigation"
    let { data } = $props();
</script>

<h1> Completed Tasks</h1>


{#if data.tasks.length === 0}
  <p>No completed tasks yet.</p>
{:else}
  <ul>
    {#each data.tasks as task}
      <li>
        <a class="block truncate underline" href={`/todo/${task._id.$oid}`}>
          <s>{task.text}</s>
        </a>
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

<a href="/todos">Back to to-dos</a>