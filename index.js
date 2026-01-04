import express, { json } from "express"
const app = express();

import dotenv, { parse } from "dotenv";
dotenv.config()

import connectDB from "./config/connectDB.js";
import subscriberRoute from "./routes/subscriberRoute.js"

app.use(express.json());

app.use("/subscribers", subscriberRoute)

app.listen(3000, () => {
    console.log("Connected to server");
    connectDB();
})