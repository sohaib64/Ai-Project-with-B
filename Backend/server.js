import express from "express";
import fetch from "node-fetch";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// 🔹 Quick API Key Test
const testAPIKey = async () => {
  try {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash`,
      {
        method: "GET",
        headers: { "x-goog-api-key": process.env.GEMINI_API_KEY }
      }
    );

    const text = await res.text(); // Raw response
    console.log("API Key Test Response:", text);
  } catch (err) {
    console.error("API Key Test Error:", err);
  }
};

testAPIKey();

// --------------------
// List available models endpoint
// --------------------
app.get("/models", async (req, res) => {
  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models?key=${process.env.GEMINI_API_KEY}`,
      { method: "GET" }
    );

    const data = await response.json();
    res.json(data);
  } catch (error) {
    console.error("List models error:", error);
    res.status(500).json({ error: "Failed to list models" });
  }
});

// --------------------
// Chat endpoint (API KEY BASED) with debug logs
// --------------------
app.post("/chat", async (req, res) => {
  try {
    const userPrompt = req.body.message;
    console.log("Incoming prompt:", userPrompt);

    if (!userPrompt) {
      return res.status(400).json({ error: "Message is required" });
    }

    const MODEL = "models/gemini-2.5-flash"; // replace if different

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent?key=${process.env.GEMINI_API_KEY}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [
            { parts: [{ text: userPrompt }] }
          ]
        })
      }
    );

    console.log("Gemini response status:", response.status);

    const data = await response.json();
    console.log("Gemini raw data:", data);

    if (!response.ok) {
      return res.status(500).json({ error: data?.error?.message || "Gemini API failed" });
    }

    const botText =
      data?.candidates?.[0]?.content?.parts?.[0]?.text ||
      "Sorry, I couldn't generate a response.";

    res.json({ text: botText });
  } catch (error) {
    console.error("Chat error:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// --------------------
// Start server
// --------------------
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});
