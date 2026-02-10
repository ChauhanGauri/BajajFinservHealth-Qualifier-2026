# Chitkara Qualifier 1 – REST API Implementation

This repository contains the source code for **Qualifier 1 (Class of 2027)**.  
It implements a robust Node.js REST API as per the given problem statement, including mathematical operations and external AI integration.

---

## 🚀 Features

- **Strict API Response Structure**
  - All responses include `is_success`, `official_email`, and `data`
- **Mathematical Logic APIs**
  - **Fibonacci**: Generates a Fibonacci series for a given integer
  - **Prime**: Filters prime numbers from an integer array
  - **LCM / HCF**: Calculates LCM or HCF from an integer array
- **AI Integration**
  - Uses **Google Gemini API** to return a **single-word answer** for a given question
- **Robust Error Handling**
  - Validates inputs
  - Handles boundary and invalid cases gracefully
  - Ensures no server crashes
- **Security & Stability**
  - CORS enabled
  - Safe request handling

---

## 🛠 Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **AI SDK**: `@google/generative-ai`
- **Other Libraries**: dotenv, cors

