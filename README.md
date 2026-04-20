# 🧠 Abhay AI — Backend API Server

> Express.js backend powering the **Abhay AI Voice Portfolio** — an AI assistant that answers questions about Abhay Pratap Yadav's portfolio using the Groq (LLaMA 3.1) language model and a structured JSON knowledge base.

---

## 🚀 Overview

This server acts as the brain behind the voice portfolio. It receives user questions from the frontend, extracts the most relevant section of portfolio data using keyword matching, then sends that context to the Groq API to generate a friendly, human-like AI response — strictly based on portfolio content only.

**Key design principle:** The AI never hallucinates. Every response is grounded in `data/portfolio.json`.

---

## ✨ Features

- 🤖 **Groq-Powered AI** — Uses `llama-3.1-8b-instant` model via the Groq SDK for fast, intelligent responses
- 📂 **JSON Knowledge Base** — Portfolio data stored in `data/portfolio.json` (bio, skills, projects, experience, education, etc.)
- 🔍 **Smart Data Extraction** — `relevantData.js` uses keyword matching to return only the portfolio section relevant to the user's query (avoids token waste)
- 🌐 **CORS Enabled** — Configured for cross-origin requests from the React frontend
- 🏥 **Health Check Endpoint** — `/health` route to verify server and data load status
- 🔇 **Graceful Error Handling** — All errors are caught and returned with meaningful messages

---

## 🛠️ Tech Stack

| Category         | Technology                    |
|------------------|-------------------------------|
| Runtime          | Node.js (ES Modules)          |
| Framework        | Express.js v5                 |
| AI Provider      | Groq SDK (LLaMA 3.1 8B)       |
| Config           | dotenv                        |
| Middleware       | cors, body-parser, compression|
| Data Storage     | Local JSON file               |

---

## 📁 Project Structure

```
abhay-backend-aicalling/
├── data/
│   └── portfolio.json       # Abhay's complete portfolio knowledge base
├── app.js                   # Main Express server (entry point)
├── relevantData.js          # Keyword-based data extractor utility
├── .env                     # Environment variables (GROQ_API_KEY, PORT)
├── .gitignore
└── package.json
```

---

## 📊 Portfolio Data Schema (`data/portfolio.json`)

The knowledge base is a structured JSON file with the following top-level sections:

```json
{
  "bio": {
    "name": "Abhay Pratap Yadav",
    "age": 21,
    "role": "prompt engineer",
    "summary": "...",
    "hobbies": [...]
  },
  "skills": {
    "languages": [...],
    "frontend": [...],
    "backend": [...],
    "databases": [...],
    "tools": [...],
    "other": [...]
  },
  "projects": [
    {
      "title": "...",
      "description": "...",
      "techStack": [...],
      "features": [...],
      "challenges": [...]
    }
  ],
  "experience": [...],
  "education": [...],
  "achievements": [...],
  "interests": [...],
  "contact": {
    "email": "...",
    "phone": "...",
    "location": "..."
  }
}
```

---

## 🔑 Environment Variables

Create a `.env` file in the root directory:

```env
GROQ_API_KEY=your_groq_api_key_here
PORT=2001
```

> Get your free Groq API key at [console.groq.com](https://console.groq.com)

---

## ⚙️ Getting Started

### Prerequisites

- Node.js v18+ installed
- npm v9+
- A Groq API key

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/kharetanishk/tanishk-aicalling-backend.git
cd tanishk-aicalling-backend

# 2. Install dependencies
npm install

# 3. Set up environment variables
# Create a .env file and add your GROQ_API_KEY and PORT

# 4. Start the server
npm start
```

The server will start on `http://localhost:2001` (or the PORT you set).

---

## 📦 Available Scripts

| Script       | Description                   |
|--------------|-------------------------------|
| `npm start`  | Start the server with Node.js |

---

## 🌐 API Endpoints

### `POST /chat`

Sends a user message and receives an AI-generated response based on portfolio data.

**Request Body:**
```json
{
  "userMessage": "What are Abhay's skills?"
}
```

**Response:**
```json
{
  "response": "Abhay is skilled in JavaScript, TypeScript, React, Next.js, Node.js, MongoDB, and more! 🚀"
}
```

**Error Responses:**

| Status | Description                          |
|--------|--------------------------------------|
| `400`  | `userMessage` field is missing       |
| `500`  | Portfolio data not loaded            |
| `500`  | Groq API call failed                 |

---

### `GET /health`

Returns the current health status of the server.

**Response:**
```json
{
  "status": "ok",
  "timestamp": "2026-04-20T18:00:00.000Z",
  "portfolioLoaded": true,
  "groqConfigured": true
}
```

---

## 🔍 How Smart Data Extraction Works

`relevantData.js` implements a lightweight keyword-matching engine to avoid sending the entire portfolio to Groq on every request (saves tokens and speeds up responses).

### Keyword-to-Section Map

| User Keywords                        | Portfolio Section Returned |
|--------------------------------------|----------------------------|
| `skills`, `tech`, `frontend`, `backend`, `stack` | `skills`       |
| `project`, `apps`, `applications`   | `projects`                 |
| `experience`, `internship`, `company` | `experience`             |
| `education`, `college`, `degree`    | `education`                |
| `achievements`, `marks`, `score`    | `achievements`             |
| `interests`, `hobbies`, `passion`   | `interests`                |
| `contact`, `email`, `phone`, `github` | `contact`                |
| `bio`, `about`, `who`, `name`, `role` | `bio`                    |

### Special: Project Setup Detection

If the user asks how to **clone, install, or run** the project, a dedicated setup guide response is returned immediately — bypassing the normal keyword map.

### Default Fallback

If no keyword is matched, only the basic `bio.name` and `bio.role` fields are sent to the model.

---

## 🛡️ Input Normalization

The backend includes a small normalization step that corrects common misspellings of the name:

```js
// "tanishq" → "Tanishk" (common typo correction)
function normalizeInput(msg) {
  return msg.replace(/\btanishq\b/gi, "Tanishk");
}
```

---

## 🚢 Deployment

The server can be deployed on any Node.js hosting platform:

- **Railway** — Push repo, set `GROQ_API_KEY` env var, deploy
- **Render** — Free tier available for hobby projects
- **AWS EC2** — For production-grade hosting
- **Fly.io** — Fast global edge deployment

Make sure to:
1. Set `PORT` and `GROQ_API_KEY` as environment variables on your platform
2. Update the frontend's `VITE_EC2_URL` to point to your deployed server URL

---

## 🔗 Related Repository

- **Frontend:** [abhay-aicalling-frontend](https://github.com/apy2704/aicalling-frontend) — React + Vite voice UI

---

## 👤 Author

**Abhay Pratap Yadav**  
📧 abhyadav2704@gmail.com  
📍 Bhilai, Chhattisgarh, India  
🎓 BCA Student at Shri Shankaracharya Mahavidyalaya (2023–2026)

---

## 📄 License

This project is open source and available under the [ISC License](LICENSE).
