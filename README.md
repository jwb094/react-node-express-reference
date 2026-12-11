# MERN Learning Reference

## Purpose

This application is an educational reference for learning how React, Node.js, and Express work together. It is intended for study and experimentation, not as a portfolio piece or production-ready application.

The backend serves ten sample blog posts from an in-memory array. The frontend fetches the posts and displays loading feedback, request errors, or the returned post content.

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
        ├── App.jsx                    # Fetch lifecycle and UI states
        └── service/
            └── api.js                 # HTTP request and response validation
```

## Frontend-to-backend request workflow

```text
Frontend (React, localhost:5173)
└── App.jsx
    ├── useEffect starts on mount and creates an AbortController
    └── api.fetchData({ signal })
        └── frontend/src/service/api.js
            └── GET http://localhost:8080/
                └── backend/server.js
                    ├── CORS allows http://localhost:5173
                    └── mounts blogRoutes at /
                        └── backend/routes/blogRoutes.js (GET /)
                            └── backend/controller/blogController.js
                                └── backend/service/blogService.js
                                    └── in-memory array of 10 blog posts
                                        └── res.json({ blogPosts })

Response: JSON → API helper checks status and validates blogPosts
         → App.jsx stores posts and displays loading, error, or post content
```

When the component mounts, `App.jsx` calls the frontend API helper with an abort signal. The helper sends a GET request to the backend root route, checks the HTTP response, parses the JSON, and verifies that `blogPosts` is an array. The Express route passes the request to the controller, which retrieves the in-memory data through the service and returns it as JSON. The component stores the returned posts and uses a ternary to display loading feedback, an error, or the list of posts. If the component unmounts while a request is in flight, the abort controller cancels it.

## Running the project

Run each app from its own directory:

Backend (`backend/`):

- `npm run dev` starts the API with Node.js watch mode.
- `npm run build` checks the server entrypoint syntax.
- `npm start` starts the API. Its port defaults to `8080` and can be overridden with `PORT`.

Frontend (`frontend/`):

- `npm run dev` starts the Vite development server, which defaults to port `5173`.
