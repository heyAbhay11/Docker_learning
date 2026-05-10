import express from "express";
import morgan from "morgan";
import path from "path";
import { fileURLToPath } from "url";

const app = express();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(morgan("dev"));


// API Routes
app.get("/api/health", (req, res) => {
    res.status(200).json({ status: "ok" });
});

app.get("/api/hello", (req, res) => {
    res.status(200).json({ message: "hello dosto" });
});

app.get("/api/users", (req, res) => {
    const users = [
        { id: 1, name: "palash" },
        { id: 2, name: "tinku" },
        { id: 3, name: "hitesh" },
    ];

    res.status(200).json({ users });
});


// Serve Frontend
app.use(express.static(path.join(__dirname, "../public")));

app.use((req, res) => {
    res.sendFile(path.join(__dirname, "../public/index.html"));
});

export default app;