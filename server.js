import express from "express";
import fetch from "node-fetch";

const app = express();

app.get("/*", async (req, res) => {
    const target = req.url.slice(1);
    if (!target.startsWith("http")) {
        return res.status(400).send("Invalid URL");
    }

    try {
        const response = await fetch(target);
        const text = await response.text();

        res.set("Access-Control-Allow-Origin", "*");
        res.set("Access-Control-Allow-Headers", "*");
        res.send(text);
    } catch (e) {
        res.status(500).send("Proxy error");
    }
});

app.listen(3000, () => console.log("Proxy running on port 3000"));
