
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

const blogPosts = [
  { id: 1, title: "Getting Started with React", author: "Alex Morgan", content: "A quick introduction to building interfaces with components." },
  { id: 2, title: "Understanding Express Routes", author: "Jamie Lee", content: "Learn how Express routes connect URLs to server behavior." },
  { id: 3, title: "Working with JSON APIs", author: "Taylor Kim", content: "Explore how clients and servers exchange structured data." },
  { id: 4, title: "Node.js for Beginners", author: "Jordan Patel", content: "An overview of running JavaScript on the server." },
  { id: 5, title: "A First Look at Middleware", author: "Casey Rivera", content: "See how middleware can process requests before a route." },
  { id: 6, title: "Designing Reusable Components", author: "Riley Chen", content: "Keep user interfaces consistent with focused components." },
  { id: 7, title: "Handling API Errors", author: "Morgan Brooks", content: "Return clear responses when something goes wrong." },
  { id: 8, title: "Introducing REST", author: "Avery Smith", content: "Use familiar HTTP methods to organize API operations." },
  { id: 9, title: "Connecting a React App to an API", author: "Drew Wilson", content: "Fetch data from a backend and display it in a frontend." },
  { id: 10, title: "Keeping Projects Organized", author: "Quinn Davis", content: "Use a clear folder structure to make learning easier." },
];

export function fetchBlogPosts() {
  return blogPosts;
}
