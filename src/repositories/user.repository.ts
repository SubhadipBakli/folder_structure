import { pool } from "../lib/db.js";

import type {
    CreateUserInput,
    User
} from "../types/user.js";

export const findUserByEmail = async (email: string) => {
    const result = await pool.query<{ id: string }>(
        `SELECT id FROM users WHERE email = $1`,
        [email]
    );

    return result.rows[0];
};

export const createUser = async (
    data: CreateUserInput
): Promise<User> => {
    const { username, email, passwordHash } = data;

    const result = await pool.query<User>(
        `INSERT INTO users (
            username,
            email,
            password_hash
        )
        VALUES ($1, $2, $3)
        RETURNING
            id,
            username,
            email,
            role,
            created_at`,
        [username, email, passwordHash]
    );

    const user = result.rows[0];

    if (!user) {
        throw new Error("Failed to create user");
    }

    return user;
};