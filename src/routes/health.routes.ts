import express from "express";



export const healthRouter = express.Router();



healthRouter.get("/health", (_req, res) => {
    res.status(200).json({
        success: true,
        message: "Server is healthy",
    });
})