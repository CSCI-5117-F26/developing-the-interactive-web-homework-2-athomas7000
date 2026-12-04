import { MongoClient } from'mongodb';

import { MONGO_MONGODB_URI}from'$app/env/private';

export const client =new MongoClient(MONGO_MONGODB_URI);

export function getDb() {


  return client.db('HW2');
}