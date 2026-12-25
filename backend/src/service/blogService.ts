// ==========================================================
// BLOG SERVICE
// ==========================================================
//
// Responsibility:
// Handle data-related operations.
//
// The controller does not need to know how the data is
// stored. It simply calls the appropriate service method.
//
// Currently, the service retrieves data from an in-memory
// JavaScript array.
//
// ==========================================================

import { BlogPost } from "../types/BlogPost.js";



/**
* Let's understand the syntax:
* blogPosts – variable name.
* : BlogPost[] – variable is must an array of BlogPost Interface "Object".
*/
const blogPosts: BlogPost[] = [
  {
    id: 1,
    title: "Getting Started with React",
    author: "Alex Morgan",
    content: "A quick introduction to building interfaces with components.",
    createdDate: "2026-01-10",
    category: "React",
  },
  {
    id: 2,
    title: "Understanding Express Routes",
    author: "Jamie Lee",
    content: "Learn how Express routes connect URLs to server behavior.",
    createdDate: "2026-01-17",
    category: "Express",
  },
  {
    id: 3,
    title: "Working with JSON APIs",
    author: "Taylor Kim",
    content: "Explore how clients and servers exchange structured data.",
    createdDate: "2026-01-24",
    category: "APIs",
  },
  {
    id: 4,
    title: "Node.js for Beginners",
    author: "Jordan Patel",
    content: "An overview of running JavaScript on the server.",
    createdDate: "2026-01-31",
    category: "Node.js",
  },
  {
    id: 5,
    title: "A First Look at Middleware",
    author: "Casey Rivera",
    content: "See how middleware can process requests before a route.",
    createdDate: "2026-02-07",
    category: "Express",
  },
  {
    id: 6,
    title: "Designing Reusable Components",
    author: "Riley Chen",
    content: "Keep user interfaces consistent with focused components.",
    createdDate: "2026-02-14",
    category: "React",
  },
  {
    id: 7,
    title: "Handling API Errors",
    author: "Morgan Brooks",
    content: "Return clear responses when something goes wrong.",
    createdDate: "2026-02-21",
    category: "APIs",
  },
  {
    id: 8,
    title: "Introducing REST",
    author: "Avery Smith",
    content: "Use familiar HTTP methods to organize API operations.",
    createdDate: "2026-02-28",
    category: "APIs",
  },
  {
    id: 9,
    title: "Connecting a React App to an API",
    author: "Drew Wilson",
    content: "Fetch data from a backend and display it in a frontend.",
    createdDate: "2026-03-07",
    category: "Full Stack",
  },
  {
    id: 10,
    title: "Keeping Projects Organized",
    author: "Quinn Davis",
    content: "Use a clear folder structure to make learning easier.",
    createdDate: "2026-03-14",
    category: "Development",
  },
];

export function fetchBlogPosts(): BlogPost[] {
  return blogPosts;
}
/**
* Let's understand the syntax:
* fetchBlogPosts – function name.
* () – no parameters.
* : BlogPost[] – the function must return an array of BlogPost objects.
* return blogPosts – returns the array.
*/