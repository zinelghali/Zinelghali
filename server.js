
const express = require("express");
const cors = require("cors");
const OpenAI = require("openai");

const app = express();

app.use(cors());
app.use(express.json());

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

app.get("/", (req, res) => {
  res.send(`
<!DOCTYPE html>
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
  padding: 25px;
}
h1 { color: #16a085; }
textarea {
  width: 90%;
  height: 120px;
  padding: 12px;
  border-radius: 10px;
  font-size: 16px;
}
button {
  background: #16a085;
  color: white;
  padding: 14px 25px;
  border: none;
  border-radius: 8px;
  font-size: 16px;
  margin: 15px;
}
#result {
  background: #1e293b;
  padding: 15px;
  border-radius: 10px;
  margin-top: 20px;
  white-space: pre-wrap;
  text-align: right;
  line-height: 1.8;
}
</style>
</head>
<body>
<h1>AI Dropshipping Pro</h1>
<p>مساعدك الذكي لإدارة أعمالك</p>
<textarea id="command" placeholder="اكتب طلبك هنا..."></textarea>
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
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ command: command })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "حدث خطأ");
    }

    result.textContent = data.answer;

  } catch (error) {
    result.textContent = "حدث خطأ: " + error.message;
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

    if (!command || !command.trim()) {
      return res.status(400).json({
        error: "اكتب طلبك أولاً"
      });
    }

    const response = await openai.responses.create({
      model: "gpt-4.1-mini",
      instructions: "أنت مساعد متخصص في الدروبشيبينغ. أجب باللغة العربية وساعد في البحث عن المنتجات والتسويق وتحليل المنافسين.",
      input: command
    });

    res.json({
      answer: response.output_text
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      error: "تعذر الاتصال بالذكاء الاصطناعي"
    });
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});
