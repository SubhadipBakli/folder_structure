import fs from "node:fs/promises";
import path from "node:path";
import { pool } from "../lib/db.js";

const migrationsDir = path.join(process.cwd(), "migrations");

async function migrate() {
    const client = await pool.connect();

    try {
        // 1. Prevent concurrent migrations
        await client.query("SELECT pg_advisory_lock(123456)");

        // 2. Create migration tracking table
        await client.query(`
            CREATE TABLE IF NOT EXISTS migrations (
                id SERIAL PRIMARY KEY,
                filename TEXT UNIQUE NOT NULL,
                executed_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
            );
        `);

        // 3. Read and sort all SQL files
        const files = (await fs.readdir(migrationsDir))
            .filter(file => file.endsWith(".sql"))
            .sort();

        // 4. Get previously executed migrations
        const result = await client.query(
            "SELECT filename FROM migrations"
        );

        const executed = new Set(
            result.rows.map(row => row.filename)
        );

        // 5. Execute pending migrations
        for (const file of files) {

            if (executed.has(file)) {
                console.log(`Skipped: ${file}`);
                continue;
            }

            const filePath = path.join(migrationsDir, file);

            const sql = await fs.readFile(filePath, "utf-8");

            try {
                await client.query("BEGIN");

                // Execute SQL
                await client.query(sql);

                // Save migration history
                await client.query(
                    "INSERT INTO migrations (filename) VALUES ($1)",
                    [file]
                );

                await client.query("COMMIT");

                console.log(`Migrated: ${file}`);

            } catch (error) {
                await client.query("ROLLBACK");

                console.error(`Failed: ${file}`);

                throw error;
            }
        }

        console.log("All migrations completed successfully.");

    } finally {
        // Close connection and release advisory lock
        client.release(true);
    }
}

migrate()
    .catch(error => {
        console.error("Migration failed:", error);
        process.exitCode = 1;
    })
    .finally(async () => {
        await pool.end();
    });