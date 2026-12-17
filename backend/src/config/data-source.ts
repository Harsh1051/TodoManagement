import "reflect-metadata";
import { DataSource } from "typeorm";
import dotenv from "dotenv";
import mysql from "mysql2/promise";
import { Company } from "../entities/Company";
import { User } from "../entities/User";
import { Todo } from "../entities/Todo";

dotenv.config();

const parseDatabaseUrl = (urlString?: string) => {
  if (!urlString) return undefined;
  try {
    const parsed = new URL(urlString);
    const sslParam =
      parsed.searchParams.get("ssl-mode") || parsed.searchParams.get("ssl");
    return {
      host: parsed.hostname,
      port: parsed.port ? parseInt(parsed.port, 10) : 3306,
      username: decodeURIComponent(parsed.username),
      password: decodeURIComponent(parsed.password),
      database: parsed.pathname.replace(/^\//, ""),
      sslEnabled:
        sslParam !== null &&
        sslParam.toLowerCase() !== "disabled" &&
        sslParam.toLowerCase() !== "false",
    };
  } catch {
    return undefined;
  }
};

const parsedUrl = parseDatabaseUrl(process.env.DATABASE_URL);

const host = process.env.DB_HOST || parsedUrl?.host || "localhost";
const port = process.env.DB_PORT
  ? parseInt(process.env.DB_PORT, 10)
  : parsedUrl?.port || 3306;
const username = process.env.DB_USER || parsedUrl?.username || "root";
const password = process.env.DB_PASSWORD || parsedUrl?.password || "";
const database = process.env.DB_NAME || parsedUrl?.database || "todo_list";

const useSsl =
  process.env.DB_SSL === "true" ||
  (process.env.DB_SSL !== "false" && Boolean(parsedUrl?.sslEnabled));

const sslConfig = useSsl
  ? process.env.DB_CA_CERT
    ? {
        ca: process.env.DB_CA_CERT.replace(/\\n/g, "\n"),
        rejectUnauthorized: true,
      }
    : { rejectUnauthorized: false }
  : undefined;

export async function ensureDatabaseExists(): Promise<void> {
  try {
    const connection = await mysql.createConnection({
      host,
      port,
      user: username,
      password,
      ...(sslConfig ? { ssl: sslConfig } : {}),
    });
    await connection.query(`CREATE DATABASE IF NOT EXISTS \`${database}\`;`);
    await connection.end();
  } catch (error) {
    console.warn("⚠️ Could not ensure database exists via raw connection:", error);
  }
}

export const AppDataSource = new DataSource({
  type: "mysql",
  host,
  port,
  username,
  password,
  database,
  ...(sslConfig ? { ssl: sslConfig } : {}),
  synchronize: process.env.DB_SYNCHRONIZE !== "false",
  logging: process.env.NODE_ENV === "development",
  entities: [Company, User, Todo],
  migrations: [],
  subscribers: [],
});
