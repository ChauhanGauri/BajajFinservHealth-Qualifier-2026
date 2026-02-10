import express from "express";
import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from "dotenv";
import cors from "cors";

dotenv.config();

const app = express();
app.use(express.json());
app.use(cors());

const PORT = process.env.PORT || 3000;
const USER_EMAIL = "gauri1742.be23@chitkara.edu.in"; 

// --- Configuration ---
// Initialize the stable client
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// --- Utility Functions ---
const isPrime = (n) => {
  if (n < 2) return false;
  if (n === 2 || n === 3) return true;
  if (n % 2 === 0 || n % 3 === 0) return false;
  for (let i = 5; i * i <= n; i += 6) {
    if (n % i === 0 || n % (i + 2) === 0) return false;
  }
  return true;
};

const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
const lcm = (a, b) => {
    if (a === 0 || b === 0) return 0;
    return Math.abs((a * b) / gcd(a, b));
};

// --- GET /health ---
app.get("/health", (req, res) => {
  res.status(200).json({
    is_success: true,
    official_email: USER_EMAIL
  });
});

// --- POST /bfhl ---
app.post("/bfhl", async (req, res) => {
  try {
    const body = req.body;
    
    // Basic validation
    if (!body || typeof body !== 'object') {
       return res.status(400).json({ is_success: false, official_email: USER_EMAIL, message: "Invalid request body" });
    }

    // Determine Key
    let key, value;
    if ("AI" in body) key = "AI";
    else if ("fibonacci" in body) key = "fibonacci";
    else if ("prime" in body) key = "prime";
    else if ("lcm" in body) key = "lcm";
    else if ("hcf" in body) key = "hcf";
    else {
        return res.status(400).json({ 
            is_success: false, 
            official_email: USER_EMAIL,
            message: "Invalid key. Must be one of: fibonacci, prime, lcm, hcf, AI" 
        });
    }

    value = body[key];
    let data;

    switch (key) {
      case "fibonacci": 
        if (!Number.isInteger(value) || value < 0) throw new Error("Input must be a non-negative integer");
        if (value > 100) throw new Error("Limit exceeded (max 100)");
        data = [];
        let n1 = 0, n2 = 1;
        for (let i = 0; i < value; i++) {
          data.push(n1);
          [n1, n2] = [n2, n1 + n2];
        }
        break;

      case "prime":
        if (!Array.isArray(value)) throw new Error("Input must be an array");
        data = value.filter((n) => Number.isInteger(n) && isPrime(n));
        break;

      case "lcm":
        if (!Array.isArray(value)) throw new Error("Input must be an array");
        data = value.reduce((acc, cur) => lcm(acc, cur));
        break;

      case "hcf":
        if (!Array.isArray(value)) throw new Error("Input must be an array");
        data = value.reduce((acc, cur) => gcd(acc, cur));
        break;

      case "AI":
        if (typeof value !== "string") throw new Error("Input must be a string");
        
        // --- STABLE SDK IMPLEMENTATION ---
        const model = genAI.getGenerativeModel({ model: "gemini-3-flash-preview" });

        const prompt = `Answer the following question with exactly one single word. No punctuation. Question: ${value}`;
        
        const result = await model.generateContent(prompt);
        const response = await result.response;
        const rawText = response.text();
        
        data = rawText.trim().split(/\s+/)[0]; 
        break;
    }

    res.status(200).json({
      is_success: true,
      official_email: USER_EMAIL,
      data: data
    });

  } catch (err) {
    console.error("Processing Error:", err);
    res.status(400).json({
      is_success: false,
      official_email: USER_EMAIL,
      message: err.message || "Internal Server Error"
    });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});