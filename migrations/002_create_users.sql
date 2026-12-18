

CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    
    email VARCHAR(255) UNIQUE NOT NULL,

    password_hash TEXT NOT NULL,

    google_id VARCHAR(255) UNIQUE,

    role VARCHAR(50) DEFAULT 'user' check (role in ('user', 'admin')),

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);