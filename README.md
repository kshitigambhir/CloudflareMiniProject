# 🚀 AI DSA Assistant (Cloudflare AI App)

An AI-powered DSA (Data Structures & Algorithms) assistant built using Cloudflare’s developer platform. This application allows users to ask coding-related questions and receive intelligent, context-aware responses using LLMs.
<img width="1811" height="864" alt="image" src="https://github.com/user-attachments/assets/e012fc62-aa24-4cae-bab1-5745e82aa69e" />

---

## 🌟 Features

- 💬 Chat-based interface for asking DSA questions  
- 🤖 Powered by LLM (Llama via Cloudflare Workers AI)  
- 🧠 Context-aware responses with conversation memory  
- ⚡ Fast and scalable backend using Cloudflare Workers  
- 🎨 Clean and modern UI  

---

## 🧩 Tech Stack

- **Frontend:** HTML, CSS, JavaScript  
- **Backend:** Cloudflare Workers  
- **AI Model:** Llama (via Workers AI)  
- **Deployment:** Cloudflare  

---

## 🏗️ Architecture

User (Frontend)  
⬇️  
Cloudflare Worker (Backend API)  
⬇️  
Workers AI (LLM)  
⬇️  
Response returned to frontend  

---

## 🧠 Memory Implementation

The application maintains short-term conversation memory by storing recent messages and sending them along with new queries to the LLM.  

> Note: Current implementation uses in-memory storage (resets on restart). This can be extended using Durable Objects for persistent state.

---

## 🚀 How to Run Locally

### 1. Clone the repository
```bash
git clone <your-repo-url>
cd ai-dsa-assistant
```

### 2. Setup backend
```bash
cd worker
npm install
wrangler dev
```

### 3. Run frontend
- Open `frontend/index.html` in browser  
- OR use Live Server extension in VS Code  

---

## 📸 Demo

Ask questions like:
- “What is binary search?”  
- “Explain arrays with examples”  
- “Give Java code for merge sort”  

---

## 🎯 Future Improvements

- Persistent memory using Durable Objects  
- Voice-based input  
- Code execution support  
- Better UI/UX  

---

## 🙌 Why this project?

This project demonstrates:
- Building AI-powered apps using Cloudflare  
- Working with LLMs at scale  
- Designing full-stack applications  
- Handling real-world problems like memory and API integration  

---

## 📌 Author

**Kshiti Gambhir**
