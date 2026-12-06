
import { betterAuth } from "better-auth";
import { getDb,client } from "./mongo.server.js";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { sveltekitCookies } from "better-auth/svelte-kit";
import { getRequestEvent } from "$app/server";

export const auth = betterAuth({
  database: mongodbAdapter(getDb(), {client
  }),

  advanced: {
    database: {
      joins: true,
    },
  },

  plugins: [sveltekitCookies(getRequestEvent)],
  emailAndPassword: {
  enabled: true
  },

  
});
