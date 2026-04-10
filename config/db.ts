import env from "dotenv";
import { access, readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { Pool } from "pg";

env.config();

const pool = new Pool({
  database: process.env.DB_DATABASE,
  user: process.env.DB_USER,
  port: Number(process.env.DB_PORT || 5432),
  host: process.env.DB_HOST,
  password: process.env.DB_PASSWORD,
});

const currentDir = path.dirname(fileURLToPath(import.meta.url));

const resolveMigrationsDir = async () => {
  const candidates = [
    path.resolve(currentDir, "migrations"),
    path.resolve(currentDir, "..", "..", "config", "migrations"),
    path.resolve(process.cwd(), "config", "migrations"),
  ];

  for (const candidate of candidates) {
    try {
      await access(candidate);
      return candidate;
    } catch {
      continue;
    }
  }

  throw new Error("Migrations directory was not found");
};

const createTables = async () => {
  const migrationsDir = await resolveMigrationsDir();

  await pool.query(`
    CREATE TABLE IF NOT EXISTS migrations (
      id BIGSERIAL PRIMARY KEY,
      file_name VARCHAR(255) NOT NULL UNIQUE
    );
  `);

  const appliedMigrations = await pool.query<{ file_name: string }>(
    "SELECT file_name FROM migrations;",
  );
  const appliedFiles = new Set(
    appliedMigrations.rows.map((migration) => migration.file_name),
  );

  const files = (await readdir(migrationsDir, { withFileTypes: true }))
    .filter(
      (item) =>
        !item.isDirectory() &&
        item.name.endsWith(".sql") &&
        !appliedFiles.has(item.name),
    )
    .map((file) => file.name)
    .sort();

  for (const file of files) {
    const sql = await readFile(path.join(migrationsDir, file), "utf-8");
    if (!sql.trim()) {
      continue;
    }

    await pool.query(sql);
    await pool.query("INSERT INTO migrations(file_name) VALUES($1);", [file]);
  }
};

const initializeDatabase = async () => {
  await pool.query("SELECT 1;");
  await createTables();
  console.log("DB connected and tables are ready");
};

export { createTables, initializeDatabase, pool };
