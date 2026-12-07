<script>
  import { Button} from "#lib/components/ui/button/index.js";
	import { Input } from "#lib/components/ui/input/index.js";
  import{authClient} from "#lib/auth.client.js";
  import{goto} from "$app/navigation"
	


    
  let { data } = $props();
</script>

<h1>Your To-do list!</h1>
<Button type="button" onclick={async () => {
  const { error} = await authClient.signOut();
  if(!error)await goto("/", { invalidateAll: true });
}}>
  Log out
</Button>

<a href="/done" class="underline">View completed tasks</a>
<form method="POST" action="?/createTask">
    <label for="task-text">New Task</label>
    <Input id="task-text" name ="text"  required/>
    <Button type="submit">Add Task</Button>
</form>


{#if data.tasks.length===0}
<h2>No unfinished tasks </h2>
{:else}
  <ul>
    {#each data.tasks as task}
      <li>
        <a class="block truncate underline" href={`/todo/${task._id.$oid}`}>
          {task.text}
        </a>
        <form method="POST" action={'/todo/${task._id.$oid}?/markDone'}>
          <Button type="submit">Mark Done</Button>
        
        </form>
      </li>
    {/each}

  
  </ul>
{/if}