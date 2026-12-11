import express from "express";
import cors from "cors";
import blogRoutes from "./routes/blogRoutes.js";
import { PORT, NODE_ENV } from "./config/env.js";

const app = express();

const corsOptions ={
    origin:["http://localhost:5173"]
}

app.use(cors(corsOptions));

app.use("/", blogRoutes);


app.listen(PORT, () => {
  console.log(`Server running on port ${PORT} (${NODE_ENV})`);
});
