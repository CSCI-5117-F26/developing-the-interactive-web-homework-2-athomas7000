import { redirect,error,fail} from "@sveltejs/kit";

import type { PageServerLoad } from './$types';
import {getDb} from '#lib/mongo.server.js'

import {BSON} from 'mongodb'

const EJSON=BSON.EJSON;




export const load: PageServerLoad = async ({ params,locals }) => {



        if (!locals.user) {
            redirect(303, "/");
        }
        
    try{
        const{id }=params;
        const bson_id=EJSON.deserialize({$oid:id});
        const task=await getDb().collection("todolist").findOne({
            _id: bson_id,
            ownerId: locals.user.id


        });

        if (task) {
            return {task:EJSON.serialize(task)}
        } else {
            error(404, 'Not found');
        }
    } catch {
        error(404, 'Not found');
    }
};



export const actions = {
  saveTask: async({ request ,params,locals }) => {
    if (!locals.user) {
        redirect(303, "/");
    }


    const form= await request.formData();
    const text =form.get('text');

    if (typeof text !== 'string' ||!text.trim()) {
      return fail(400, { message: 'Enter task' });
    }



    let bson_id;
    try{

        bson_id=EJSON.deserialize({$oid:params.id});
    }catch{error(404, 'Not found');

    }
    const result=await getDb().collection("todolist").updateOne(
            {_id: bson_id, ownerId: locals.user.id},

            {$set:{text: text.trim()} }




    );

    if (result.matchedCount===0) {

            error(404, 'Not found');

            
        } 
        return {saved:true};
    },



    markDone: async({ params,locals }) => {
    if (!locals.user) {
        redirect(303, "/");
    }






    let bson_id;
    try{

        bson_id=EJSON.deserialize({$oid:params.id});
    }catch{error(404, 'Not found');

    }
    const result=await getDb().collection("todolist").updateOne(
            {_id: bson_id, ownerId: locals.user.id},
            
            {$set:{done: true} }




    );

    if (result.matchedCount===0) {

            error(404, 'Not found');

            
        } 
        return {saved:true};
    
        redirect(303, "/");
    }

};
  
