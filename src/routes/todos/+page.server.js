
import {getDb} from'#lib/mongo.server.js';
import { BSON } from "mongodb";
import{fail,redirect} from "@sveltejs/kit"


export const load = async ({ locals}) => {


    if (!locals.user) {
    redirect(303, "/");
  }




    const db=getDb()
	const todolist =  db.collection("todolist")
    .find({ownerId:locals.user.id,done:false})
    .sort({createdAt:-1});

    

    const tasks =await todolist.toArray()
    return{ 
        count: tasks.length,tasks: BSON.EJSON.serialize(tasks), userName: locals.user.name} 
    
    


};

export const actions = {
  createTask: async({ request ,locals }) => {
    if (!locals.user) {
  redirect(303, "/");
    }


    const form= await request.formData();
    const text =form.get('text');

    if (typeof text !== 'string' ||!text.trim()) {
      return fail(400, { message: 'Enter task' });
    }


await getDb().collection('todolist').insertOne({
      text:text.trim(),
      ownerId:locals.user.id,
      createdAt:new Date(),
      done: false

    
    });
    redirect(303, "/todos");
  }
};
