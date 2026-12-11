// ==========================================================
//  BLOG ROUTES
// ==========================================================
//
// Responsibility:
// Define the API endpoints available to the frontend.
//
// These routes connect HTTP requests to controller methods.
//
// ==========================================================

import { Router } from "express";
import { getBlogPosts } from "../controller/blogController.js";

const router = Router();

router.get("/", getBlogPosts);

export default router;
