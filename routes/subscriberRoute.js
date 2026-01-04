import express from "express"
import {getAll, postOne, getOne, patchOne, deleteOne} from "../controllers/subscriberController.js"
const subscriberRouter = express.Router();

// get all
subscriberRouter.get("/", getAll);

// get one
subscriberRouter.get("/:id", getOne);

// post one
subscriberRouter.post("/", postOne);

// update one (put, patch)
subscriberRouter.patch("/:id", patchOne)

// delete one
subscriberRouter.delete("/:id", deleteOne)

export default subscriberRouter