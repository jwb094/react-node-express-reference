// Workflow: load .env values, validate PORT and NODE_ENV, then export them for server startup.
import "dotenv/config"; // Load .env settings into process.env before reading configuration.

// Read PORT, default to 8080, and convert it to a number.
const parsedPort = Number(process.env.PORT ?? 8080); 

// Ensure PORT is a valid TCP port.
if (!Number.isInteger(parsedPort) || parsedPort < 1 || parsedPort > 65535) { 
   // Stop startup when PORT is invalid.
  throw new Error("PORT must be an integer between 1 and 65535.");
}

// Make the validated port available to the server.
export const PORT = parsedPort; 

const allowedNodeEnvironments = [
  "development", // Allow the development environment.
  "production", // Allow the production environment.
  "test", // Allow the test environment.
] as const; // Keep each entry as a literal type for deriving the union below.

 // Derive a type from the allowed environment names.
type NodeEnvironment = (typeof allowedNodeEnvironments)[number];

// Read NODE_ENV, trim whitespace, and default to development.
const nodeEnv = process.env.NODE_ENV?.trim() || "development"; 

// Check NODE_ENV against the allowed values.
if (!allowedNodeEnvironments.includes(nodeEnv as NodeEnvironment)) { 
  // Report the invalid environment setting.
  console.error("Invalid NODE_ENV configuration setting"); 
  // Exit with a failure code to prevent startup with invalid configuration.
  process.exit(1); 
}

// Export the validated environment with its TypeScript union type.
export const NODE_ENV = nodeEnv as NodeEnvironment; 