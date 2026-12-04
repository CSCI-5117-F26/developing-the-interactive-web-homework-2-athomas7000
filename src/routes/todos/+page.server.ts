
import {getDb} from'#lib/mongo.server.js';



export const load = async ({ }) => {
    const db=getDb()
	const todolist = await db.collection("todolist").find()
    

    const tasks =await todolist.toArray()
    return{ count: tasks.length};
    
    


};