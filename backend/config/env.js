import dotenv from "dotenv/config";



const parsedPort = Number(process.env.PORT ?? 8080);

if (!Number.isInteger(parsedPort) || parsedPort < 1 || parsedPort > 65535) {
  throw new Error("PORT must be an integer between 1 and 65535.");
}

export const PORT = parsedPort;
export const NODE_ENV = process.env.NODE_ENV?.trim() || "development";

const allowedNodeEnvironments = new Set(["development", "production", "test"]);

if (!allowedNodeEnvironments.has(NODE_ENV)) {
  console.error("Invalid NODE_ENV configuration setting");
  process.exit(1);
}
