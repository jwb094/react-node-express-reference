
// ==========================================================
// USER CONTROLLER
// ==========================================================
//
// Responsibility:
// Handle incoming HTTP requests and outgoing responses.
//
// Workflow:
// Route -> Controller -> Service -> Data
//
// The controller receives the request, calls the service,
// and sends the resulting data back as JSON.
//
// ==========================================================

import type { Request, Response } from "express";
import { fetchBlogPosts } from "../service/blogService.js";

export function getBlogPosts(_req: Request, res: Response ): void {
  const blogPosts = fetchBlogPosts();
  res.status(200).json({ blogPosts });
}
