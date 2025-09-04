import express from "express";
import { createClient } from "redis";
const app = express();
app.use(express.json());
const client = createClient();
async function connectToRedis() {
    try {
        await client.connect();
        console.log("Connected to Redis ✅");
        app.listen(3000, () => {
            console.log("Express server running on port 3000 🚀");
        });
    }
    catch (error) {
        console.error("Error in connecting to Redis or Express:", error);
    }
}
app.post("/submit", async (req, res) => {
    const { problemId, userId, code, language } = req.body;
    if (!problemId || !userId || !code || !language) {
        return res.json({ message: "data is incomplete" });
    }
    try {
        await client.lPush("submission", JSON.stringify({ problemId, userId, code, language }));
        res.json({ message: "message received" });
    }
    catch (error) {
        res.json({
            message: error,
        });
    }
});
connectToRedis();
//# sourceMappingURL=index.js.map