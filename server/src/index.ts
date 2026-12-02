import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { log, timeStamp } from "node:console";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.json({
        message: "Enterprise Hub API is running",
    });
});


app.get("/api/health", (req, res) => {
    res.json({
        status: "ok",
        service: "Enterprise Hub API",
        timestamp: new Date().toISOString(),
    });
})

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
    
})