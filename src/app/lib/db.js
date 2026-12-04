import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI;

if (!uri) {
  throw new Error("Please define MONGODB_URI in your .env file");
}

const globalForMongo = globalThis;

if (!globalForMongo._mongoClient) {
  const mongoClient = new MongoClient(uri, {
    maxPoolSize: 10,
    minPoolSize: 0,
    maxIdleTimeMS: 10000,
    serverSelectionTimeoutMS: 5000,
  });

  mongoClient.on("topologyClosed", () => {
    if (globalForMongo._mongoClient === mongoClient) {
      globalForMongo._mongoClient = undefined;
    }
  });

  globalForMongo._mongoClient = mongoClient;
}

export const client = globalForMongo._mongoClient;
export const db = client.db(process.env.DB_NAME || "ulfha-events");
