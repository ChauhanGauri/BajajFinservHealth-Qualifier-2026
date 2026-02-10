# Chitkara Qualifier 1 - REST API Implementation

[cite_start]This repository contains the source code for the Qualifier 1 exam (Class of 2027)[cite: 3]. It features a robust Node.js backend implementing specific mathematical logic and AI integration.

## 🚀 Features
- [cite_start]**Strict API Response Structure**: Adheres to the mandatory format containing `is_success`, `official_email`, and `data`[cite: 36, 39, 40, 41].
- **Mathematical Logic**:
  - [cite_start]**Fibonacci**: Generates a series based on a given integer[cite: 34].
  - [cite_start]**Prime**: Filters an array for prime numbers[cite: 34].
  - [cite_start]**LCM/HCF**: Calculates values from an integer array[cite: 34].
- [cite_start]**AI Integration**: Integrates Google Gemini API to provide single-word answers to queries[cite: 100].
- [cite_start]**Security Guardrails**: Implemented using `helmet` for HTTP headers and payload size limits[cite: 13, 18].
- [cite_start]**Robust Error Handling**: Graceful handling of invalid inputs and boundary conditions without server crashes[cite: 12, 17].

## 🛠 Tech Stack
- [cite_start]**Runtime**: Node.js [cite: 26]
- [cite_start]**Framework**: Express.js [cite: 29]
- [cite_start]**AI SDK**: @google/generative-ai [cite: 100]
- [cite_start]**Security**: Helmet, CORS [cite: 13, 14]

## 📌 API Endpoints

### 1. GET /health
[cite_start]Returns the status of the API and the registered official email[cite: 23].
- **Response**:
  ```json
  {
    "is_success": true,
    "official_email": "gauri1742.be23@chitkara.edu.in"
  }