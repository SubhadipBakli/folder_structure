import type {
    Request,
    Response,
    NextFunction
} from "express";

import { logger } from "../lib/logger.js";
import { AppError } from "../errors/AppError.js";

export function errorHandler(
    err: unknown,
    req: Request,
    res: Response,
    next: NextFunction
) {
    if (res.headersSent) {
        return next(err);
    }

    if (err instanceof AppError) {
        return res.status(err.statusCode).json({
            success: false,
            message: err.message
        });
    }

    logger.error(
        {
            err,
            method: req.method,
            url: req.path
        },
        "Request failed"
    );

    return res.status(500).json({
        success: false,
        message: "Internal Server Error"
    });
}