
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
                headers: {"Content-Type": "application/json"},
                body: JSON.stringify({command})
              });

              const data = await response.json();
              result.textContent = data.answer || data.error;
            } catch (error) {
              result.textContent = "حدث خطأ في الاتصال";
            }
          }
        </script>
      </body>
    </html>
  `);
});

app.post("/api/ask", async (req, res) => {
  try {
    const command = req.body.command;

    if (!command || typeof command !== "string") {
      return res.status(400).json({error: "اكتب طلباً صحيحاً"});
    }

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: "أنت مساعد متخصص في الدروبشيبينغ والبحث عن المنتجات والمنافسين والتسويق. أجب باللغة العربية."
        },
        {role: "user", content: command}
      ]
    });

    res.json({
      answer: completion.choices[0].message.content
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({error: "تعذر الاتصال بالذكاء الاصطناعي. تحقق من إعدادات المفتاح."});
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log("AI Dropshipping Pro is running on port " + PORT);
});
