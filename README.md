# MERN Learning Reference

## Purpose

This application is an educational reference for learning how a TypeScript-powered React frontend works with a Node.js and Express backend. TypeScript defines the blog post data shape and API response types. The project is intended for study and experimentation, not as a portfolio piece or production-ready application.

The backend serves ten sample blog posts from an in-memory array. Each post includes a title, author, content, category, and ISO-formatted creation date. The frontend fetches the posts and displays loading feedback, request errors, or a card for each post. Cards show the category and format the creation date as `DD-Mth-YY` (for example, `10-Jan-26`).

## Project structure

```text
react_node_express_app/
├── backend/
│   ├── config/
│   │   └── env.js                    # Loads environment configuration and port
│   ├── controller/
│   │   └── blogController.js         # Builds the JSON response
│   ├── routes/
│   │   └── blogRoutes.js             # Defines GET /
│   ├── service/
│   │   └── blogService.js            # In-memory blog post data
│   ├── package.json
│   └── server.js                     # Express app, CORS, and route mounting
└── frontend/
    ├── package.json
    └── src/
        ├── App.tsx                    # Fetch lifecycle and loading/error states
        ├── components/
        │   └── BlogPostCard.tsx       # Renders one post and formats its date
        ├── service/
        │   └── api.ts                 # HTTP request and response validation
        └── types/
            └── BlogPost.ts            # TypeScript shape shared by posts and API
```

## Frontend-to-backend request workflow

```text
Frontend (React, localhost:5173)
└── App.tsx
    ├── useEffect starts on mount and creates an AbortController
    └── api.fetchData({ signal })
        └── frontend/src/service/api.ts
            └── GET http://localhost:8080/
                └── backend/server.js
                    ├── CORS allows http://localhost:5173
                    └── mounts blogRoutes at /
                        └── backend/routes/blogRoutes.js (GET /)
                            └── backend/controller/blogController.js
                                └── backend/service/blogService.js
                                    └── in-memory array of 10 blog posts
                                        └── each post has title, author, content,
                                            category, and createdDate

Response: res.json({ blogPosts }) → API helper checks status and confirms
         blogPosts is an array → App.tsx stores posts and displays loading,
         error, or a list of BlogPostCard components
```

When `App.tsx` mounts, it calls the frontend API helper with an abort signal. The helper sends a GET request to the backend root route, checks the HTTP response, parses the JSON, and confirms that `blogPosts` is an array. The `BlogPost` TypeScript interface describes each post's data, including its category and ISO creation date. The Express route passes the request to the controller, which retrieves the in-memory data through the service and returns it as JSON. `App.tsx` stores the returned posts and displays loading feedback, an error, or a list of `BlogPostCard` components. Each card renders the post content and category and formats the creation date as `DD-Mth-YY`. If the component unmounts while a request is in flight, the abort controller cancels it.

## Running the project

Run each app from its own directory:

Backend (`backend/`):

- `npm run dev` starts the API with Node.js watch mode.
- `npm run build` checks the server entrypoint syntax.
- `npm start` starts the API. Its port defaults to `8080` and can be overridden with `PORT`.

Frontend (`frontend/`):

- `npm run dev` starts the Vite development server, which defaults to port `5173`.
