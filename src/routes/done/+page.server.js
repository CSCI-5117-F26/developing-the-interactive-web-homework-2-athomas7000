import { redirect } from "@sveltejs/kit";
import { getDb } from "#lib/mongo.server.js";
import { BSON } from "mongodb";


export const load = async({ locals }) => {
  if (!locals.user) {
    redirect(303, "/");
  }

  const tasks=await  getDb().collection("todolist")
    .find({ownerId:locals.user.id,done:true})
    .sort({createdAt:-1})
    .toArray();

    

    return{ tasks: BSON.EJSON.serialize(tasks)};
    };

