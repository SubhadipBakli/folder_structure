import { AppError } from "../errors/AppError.js";

import {
    findUserByEmail,
    createUser
} from "../repositories/user.repository.js";

import { hashPassword } from "../utils/password.js";

import type { RegisterInput } from "../types/user.js";

const checkUserExists = async (email: string) => {
    const existingUser = await findUserByEmail(email);

    if (existingUser) {
        throw new AppError("User already exists", 409);
    }
};

export const registerUser = async (data: RegisterInput) => {
    const username = data.username.trim();
    const email = data.email.trim().toLowerCase();
    const password = data.password;

    // Step 1: Check existing user
    await checkUserExists(email);

    // Step 2: Hash password
    const passwordHash = await hashPassword(password);

    // Step 3: Store user in database
    try {
        const user = await createUser({
            username,
            email,
            passwordHash
        });

        return user;

    } catch (error) {
        if (
            typeof error === "object" &&
            error !== null &&
            "code" in error &&
            error.code === "23505" &&
            "constraint" in error &&
            error.constraint === "users_email_key"
        ) {
            throw new AppError("User already exists", 409);
        }

        throw error;
    }
};