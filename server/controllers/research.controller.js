import Research from "../models/Research.model.js";
import { ApiError } from "../utils/ApiError.js";

export const getMyResearch = async (req, res, next) => {
    try {
        // In a real app, we'd filter by userId from clerk token
        // const userId = req.userId;
        // const research = await Research.find({ userId });
        
        const research = await Research.find().sort({ createdAt: -1 });
        res.status(200).json({ success: true, data: research });
    } catch (error) { next(error); }
};

export const submitResearch = async (req, res, next) => {
    try {
        const research = await Research.create(req.body);
        res.status(201).json({ success: true, research });
    } catch (error) { next(error); }
};
