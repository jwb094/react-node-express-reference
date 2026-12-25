# MERN Learning Reference

## Purpose

This application is an educational reference for learning how a TypeScript-powered React frontend and a TypeScript-powered Node.js and Express backend work together. Both sides use TypeScript to describe blog post data and support the request workflow. The project is intended for study and experimentation, not as a portfolio piece or production-ready application.

The backend serves ten sample blog posts from an in-memory array. Each post includes a title, author, content, category, and ISO-formatted creation date. The frontend fetches the posts and displays loading feedback, request errors, or a card for each post. Cards show the category and format the creation date as `DD-Mth-YY` (for example, `10-Jan-26`).

## Project structure

```text
react_node_express_app/
├── backend/
│   ├── src/
│   │   ├── app.ts                    # Configures Express middleware and routes
│   │   ├── config/
│   │   │   └── env.ts                # Loads and validates environment settings
│   │   ├── controller/
│   │   │   └── blogController.ts     # Builds the typed JSON response
│   │   ├── routes/
│   │   │   └── blogRoutes.ts         # Defines GET /
│   │   ├── service/
│   │   │   └── blogService.ts        # Typed in-memory blog post data
│   │   ├── types/
│   │   │   └── BlogPost.ts           # Backend blog post interface
│   │   └── server.ts                 # Starts the HTTP server
│   ├── package.json
│   └── tsconfig.json                 # Backend TypeScript compiler settings
└── frontend/
    ├── package.json
    └── src/
        ├── main.tsx                  # React application entry point
        ├── App.tsx                    # Fetch lifecycle and loading/error states
        ├── components/
        │   └── BlogPostCard.tsx       # Renders one post and formats its date
        ├── service/
        │   └── api.ts                 # HTTP request and response validation
        └── types/
            └── BlogPost.ts            # Frontend blog post interface
```

## Frontend-to-backend request workflow

```text
Frontend (React, localhost:5173)
└── App.tsx
    ├── useEffect starts on mount and creates an AbortController
    └── api.fetchData({ signal })
        └── frontend/src/service/api.ts
            └── GET http://localhost:8080/
                └── backend/src/server.ts listens on the configured port
                    └── backend/src/app.ts configures the Express app
                        ├── CORS allows http://localhost:5173
                        └── mounts blogRoutes at /
                            └── backend/src/routes/blogRoutes.ts (GET /)
                                └── backend/src/controller/blogController.ts
                                    └── backend/src/service/blogService.ts
                                        └── typed in-memory array of 10 posts
                                            └── each post has title, author,
                                                content, category, createdDate

Response: res.json({ blogPosts }) → API helper checks status and confirms
         blogPosts is an array → App.tsx stores posts and displays loading,
         error, or a list of BlogPostCard components
```

When `App.tsx` mounts, it calls the frontend API helper with an abort signal. The helper sends a GET request to the backend root route, checks the HTTP response, parses the JSON, and confirms that `blogPosts` is an array. The backend's `server.ts` starts listening, while `app.ts` configures Express, CORS, and the API routes. The typed route passes requests to the controller, which retrieves the `BlogPost[]` data from the service and returns it as JSON. The frontend and backend each define a `BlogPost` TypeScript interface for their side of the API. `App.tsx` stores the returned posts and displays loading feedback, an error, or a list of `BlogPostCard` components. Each card renders the post content and category and formats the creation date as `DD-Mth-YY`. If the component unmounts while a request is in flight, the abort controller cancels it.

## Running the project

Run each app from its own directory:

Backend (`backend/`):

- `npm run dev` runs the TypeScript server with `tsx` watch mode.
- `npm run build` compiles the backend TypeScript into `dist/`.
- `npm start` starts the compiled server from `dist/server.js`. Its port defaults to `8080` and can be overridden with `PORT`.

Frontend (`frontend/`):

- `npm run dev` starts the Vite development server, which defaults to port `5173`.
