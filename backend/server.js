import express from "express";
import cors from "cors";
import blogRoutes from "./routes/blogRoutes.js";

const app = express();

const corsOptions ={
    origin:["http://localhost:5173"]
}

app.use(cors(corsOptions));

app.use("/", blogRoutes);


app.listen(8080,() =>{
console.log("Server running on port 8080");
});
