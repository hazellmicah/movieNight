import { MongoClient, ServerApiVersion } from "mongodb";
import { MDBURI } from "./config.js";

const client = new MongoClient(MDBURI, {
    serverApi: {
        version: ServerApiVersion.v1,
        strict: true,
        deprecationErrors: true,
    }, 
});

const mfixDB = client.db("sample_mflix");
const moviesCollection = mfixDB.collection("movies");
const favCollection = mfixDB.collection("faves");


export { moviesCollection, favCollection };