import express from "express";
import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from "dotenv";
import cors from "cors";
import helmet from "helmet"; // Added for Security Guardrails

dotenv.config();

const app = express();

// --- Middleware ---
app.use(helmet()); // Sets security-related HTTP headers [cite: 13]
app.use(express.json({ limit: '10kb' })); // Guardrail against large payloads 
app.use(cors()); // Enables public accessibility [cite: 14]

const PORT = process.env.PORT || 3000;
const USER_EMAIL = "gauri1742.be23@chitkara.edu.in"; // [cite: 40]

// --- Configuration ---
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// --- Utility Functions ---
const isPrime = (n) => {
    if (n < 2) return false;
    for (let i = 2, s = Math.sqrt(n); i <= s; i++)
        if (n % i === 0) return false;
    return n > 1;
};

const gcd = (a, b) => (b === 0 ? Math.abs(a) : gcd(b, a % b));
const lcm = (a, b) => (a === 0 || b === 0 ? 0 : Math.abs(a * b) / gcd(a, b));

// --- GET /health ---
app.get("/health", (req, res) => {
    res.status(200).json({
        is_success: true, // [cite: 96]
        official_email: USER_EMAIL // [cite: 97]
    });
});

// --- POST /bfhl ---
app.post("/bfhl", async (req, res) => {
    try {
        const body = req.body;

        // Robust input validation [cite: 11]
        if (!body || typeof body !== 'object' || Array.isArray(body)) {
            return res.status(400).json({ is_success: false, official_email: USER_EMAIL });
        }

        // Determine Key - exactly one of: fibonacci, prime, lcm, hcf, AI 
        const validKeys = ["fibonacci", "prime", "lcm", "hcf", "AI"];
        const keysInBody = Object.keys(body).filter(k => validKeys.includes(k));

        if (keysInBody.length !== 1) {
            return res.status(400).json({ 
                is_success: false, 
                official_email: USER_EMAIL 
            });
        }

        const key = keysInBody[0];
        const value = body[key];
        let data;

        switch (key) {
            case "fibonacci":
                if (!Number.isInteger(value) || value < 0) throw new Error("Invalid Input"); // 
                data = [];
                let [n1, n2] = [0, 1];
                for (let i = 0; i < value; i++) {
                    data.push(n1);
                    [n1, n2] = [n2, n1 + n2];
                }
                break;

            case "prime":
                if (!Array.isArray(value)) throw new Error("Invalid Input"); // 
                data = value.filter((n) => Number.isInteger(n) && isPrime(n));
                break;

            case "lcm":
                if (!Array.isArray(value) || value.length === 0) throw new Error("Invalid Input"); // 
                data = value.reduce((acc, cur) => lcm(acc, cur));
                break;

            case "hcf":
                if (!Array.isArray(value) || value.length === 0) throw new Error("Invalid Input"); // 
                data = value.reduce((acc, cur) => gcd(acc, cur));
                break;

            case "AI":
                if (typeof value !== "string") throw new Error("Invalid Input"); // 
                const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
                const prompt = `Answer the following question with exactly one single word. No punctuation. Question: ${value}`;
                const result = await model.generateContent(prompt);
                // Sanitize: remove punctuation and take the first word 
                data = result.response.text().replace(/[^\w\s]/gi, '').trim().split(/\s+/)[0]; 
                break;
        }

        // Strict Response Structure [cite: 36, 39, 40, 41]
        res.status(200).json({
            is_success: true,
            official_email: USER_EMAIL,
            data: data
        });

    } catch (err) {
        // Graceful error handling [cite: 12, 42]
        res.status(400).json({
            is_success: false,
            official_email: USER_EMAIL
        });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});