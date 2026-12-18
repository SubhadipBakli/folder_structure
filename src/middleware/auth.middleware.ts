import type {
    Request,
    Response,
    NextFunction
} from "express";

import { AppError } from "../errors/AppError.js";

import {
    MIN_PASSWORD_LENGTH,
    MAX_PASSWORD_BYTES,
    MAX_USERNAME_LENGTH,
    MAX_EMAIL_LENGTH
} from "../constants/auth.constants.js";

export const validateRegister = (
    req: Request,
    _res: Response,
    next: NextFunction
) => {
    const { username, email, password } = req.body ?? {};

    if (
        typeof username !== "string" ||
        typeof email !== "string" ||
        typeof password !== "string" ||
        !username.trim() ||
        !email.trim() ||
        !password
    ) {
        throw new AppError("All fields are required", 400);
    }

    if (username.trim().length > MAX_USERNAME_LENGTH) {
        throw new AppError("Username is too long", 400);
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (
        email.trim().length > MAX_EMAIL_LENGTH ||
        !emailRegex.test(email.trim())
    ) {
        throw new AppError("Invalid email address", 400);
    }

    if ([...password].length < MIN_PASSWORD_LENGTH) {
        throw new AppError(
            `Password must be at least ${MIN_PASSWORD_LENGTH} characters`,
            400
        );
    }

    if (Buffer.byteLength(password, "utf8") > MAX_PASSWORD_BYTES) {
        throw new AppError(
            `Password must not exceed ${MAX_PASSWORD_BYTES} bytes`,
            400
        );
    }

    next();
};