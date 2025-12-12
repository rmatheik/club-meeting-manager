import dotenv from "dotenv";
dotenv.config();

import { MongoClient, ServerApiVersion } from "mongodb";

const uri = process.env.ATLAS_URI;
if (!uri || !/^mongodb(\+srv)?:\/\//.test(uri)) {
  throw new Error("Invalid MongoDB connection string");
}

const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});

try {
  await client.connect();
  await client.db("admin").command({ ping: 1 });
  console.log(" Pinged your deployment. You successfully connected to MongoDB!");
} catch (err) {
  console.error(" MongoDB connection failed:", err.message);
}

let db = client.db("myapp");
export default db;
