//server.ts — Server startup
import app from "./app.js";
import { PORT, NODE_ENV } from "./config/env.js";

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT} (${NODE_ENV})`);
});
