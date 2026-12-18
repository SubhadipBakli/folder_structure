export interface RegisterInput {
    username: string;
    email: string;
    password: string;
}

export interface CreateUserInput {
    username: string;
    email: string;
    passwordHash: string;
}

export interface User {
    id: string;
    username: string;
    email: string;
    role: string;
    created_at: Date;
}