import { redirect,error} from "@sveltejs/kit";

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