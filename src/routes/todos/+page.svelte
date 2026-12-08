<script>
  import { Button} from "#lib/components/ui/button/index.js";
	import { Input } from "#lib/components/ui/input/index.js";
  import{authClient} from "#lib/auth.client.js";
  import{goto} from "$app/navigation"
  import * as Card from "#lib/components/ui/card/index.js";
	


    
  let { data } = $props();
</script>
<main class="mx-auto max-w-3xl space-y-6 px-4 py-8">
<header class="space-y-3 border-b pb-4">
  <h1 class="text-2xl font-bold">{data.userName}’s To-do list!</h1>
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
      <li class="mb-2">
        <Card.Root class="py-3">
          <Card.Content>
            <div class="flex items-center gap-4">

              <a class="min-w-0 flex-1 truncate underline" href={`/todo/${task._id.$oid}`}>
                {task.text}
              </a>
          <form class="shrink-0" method="POST" action={`/todo/${task._id.$oid}?/markDone`}>
            <Button type="submit">Mark Done</Button>
        
          </form>
        </div>
        </Card.Content>
      </Card.Root>
    </li>
    {/each}

  
  </ul>
{/if}
</main>