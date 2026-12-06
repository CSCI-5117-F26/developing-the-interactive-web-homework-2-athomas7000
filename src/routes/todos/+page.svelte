<script>
  import { Button} from "#lib/components/ui/button/index.js";
	import { Input } from "#lib/components/ui/input/index.js";
  import{authClient} from "#lib/auth.client.js";
  import{goto} from "$app/navigation"
	


    
  let { data } = $props();
</script>

<h1>To dos</h1>
<Button type="button" onclick={async () => {
  const { error} = await authClient.signOut();
  if(!error)await goto("/", { invalidateAll: true });
}}>
  Log out
</Button>

<form>
    <label for="task-text">New Task</label>
    <Input id ="task-text" name ="text"  required/>
    <Button type="button">Add Task</Button>
</form>


{data.count}
