/**
 * Responsibility: configure the Express application.
 * - Create the Express instance.
 * - Configure middleware (CORS).
 * - Register API routes.
 * - Export the configured application.
 */
import express from "express";
import cors from "cors";
import blogRoutes from "./routes/blogRoutes.js";

const app = express();

const corsOptions = {
  origin: ["http://localhost:5173"],
};

app.use(cors(corsOptions));
app.use("/", blogRoutes);

export default app;



