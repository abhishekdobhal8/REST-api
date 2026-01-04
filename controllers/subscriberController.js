import Subscriber from "../models/subscriberModel.js";

export const getAll = async (req, res) => {
    try {
        const subscribers = await Subscriber.find();
        return res.status(200).json(subscribers);
    } catch (error) {
        return res.status(500).json({
            message : `getAll error : ${error}`
        })
    }
}

export const getOne = async (req, res) => {
    try {
        const { id } = req.params
        const subscriber = await Subscriber.findById(id);
        if(!subscriber){
            return res.status(404).json({
                message : "Subscriber not found"
            })
        }
        return res.status(200).json(subscriber)
    } catch (error) {
        return res.status(500).json({
            message : `getOne error : ${error}`
        })
    }
}

export const postOne = async (req, res) => {
    try {
        const { name, subscribedToChannel } = req.body;
        if(!name || !subscribedToChannel){
            return res.status(400).json({
                message : "Some fields are missing"
            })
        }
        const newSubscriber = await Subscriber.create({
            name,
            subscribedToChannel
        })
        return res.status(201).json(newSubscriber)
    } catch (error) {
        return res.status(500).json({
            message : `postOne error : ${error}`
        })
    }
}

export const patchOne = async (req, res) => {
    try {
        const {id} = req.params
        const {name, subscribedToChannel } = req.body;
        
        let subscriber = await Subscriber.findById(id);
        if(!subscriber) {
            return res.status(404).json({
                message : "Subscriber not found"
            })
        }

        subscriber = await Subscriber.findByIdAndUpdate(id, {
            name,
            subscribedToChannel
        }, {new : true, runValidators : true})
        
        return res.status(200).json(subscriber);
    } catch (error) {
        return res.status(500).json({
            message : `patchOne error : ${error}`
        })
    }
}

export const deleteOne = async (req, res) => {
    try {
        const { id } = req.params;

        const subscriber = await Subscriber.findById(id)
        if(!subscriber) {
            return res.status(404).json({
                message : "Subscriber not found"
            })
        }

        await Subscriber.findByIdAndDelete(id);
        return res.status(200).json({
            message : "Delete user successfully"
        })
    } catch (error) {
        return res.status(500).json({
            message : `deleteOne error : ${error}`
        })
    }
}