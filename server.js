
const express = require("express");
const cors = require("cors");
const OpenAI = require("openai");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

app.get("/", (req, res) => {
  res.send(`
    <html lang="ar" dir="rtl">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <title>AI Dropshipping Pro</title>
        <style>
          body {
            background: #101827;
            color: white;
            font-family: Arial;
            text-align: center;
            padding: 30px;
          }
          textarea {
            width: 90%;
            height: 110px;
            padding: 12px;
            border-radius: 8px;
          }
          button {
            background: #16a085;
            color: white;
            padding: 12px 25px;
            border: 0;
            border-radius: 8px;
            margin: 15px;
          }
          #result {
            white-space: pre-wrap;
            margin-top: 20px;
          }
        </style>
      </head>
      <body>
        <h1>AI Dropshipping Pro</h1>
        <p>مساعدك الذكي لإدارة أعمالك</p>
        <textarea id="command" placeholder="اكتب الأمر الذي تريد تنفيذه..."></textarea>
        <br>
        <button onclick="askAI()">اسأل المساعد الذكي</button>
        <div id="result"></div>

        <script>
          async function askAI() {
            const command = document.getElementById("command").value;
            const result = document.getElementById("result");

            if (!command.trim()) {
              result.textContent = "اكتب طلبك أولاً";
              return;
            }

            result.textContent = "جارٍ التفكير...";

            try {
              const response = await fetch("/api/ask", {
                method: "POST",
    
