
import {getDb} from'#lib/mongo.server.js';

import{redirect} from "@sveltejs/kit"

export const load = async ({ locals}) => {
    if (!locals.user) {
    redirect(303, "/");
  }




    const db=getDb()
	const todolist = await db.collection("todolist").find()
    

    const tasks =await todolist.toArray()
    return{ count: tasks.length};
    
    


};