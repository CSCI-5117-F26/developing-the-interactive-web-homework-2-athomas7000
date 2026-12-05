<script>
    import { Button} from "#lib/components/ui/button/index.js";
	import { Input } from "#lib/components/ui/input/index.js";
	


    
  let { data } = $props();
</script>

<h1>To dos</h1>

<form>
    <label for="task-text">New Task</label>
    <Input id ="task-text" name ="text"  required/>
    <Button type="button">Add Task</Button>
</form>


{data.count}
