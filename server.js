
const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// الصفحة الرئيسية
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
h1 {
  color: #16a085;
}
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
button:disabled {
  opacity: 0.6;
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

<textarea id="command"
placeholder="اكتب طلبك هنا..."></textarea>

<br>

<button id="askButton" onclick="askAI()">
اسأل المساعد الذكي
</button>

<div id="result"></div>

<script>
async function askAI() {
  const command = document.getElementById("command").value;
  const result = document.getElementById("result");
  const button = document.getElementById("askButton");

  if (!command.trim()) {
    result.textContent = "اكتب طلبك أولاً";
    return;
  }

  button.disabled = true;
  result.textContent = "جارٍ التفكير...";

  try {
    const response = await fetch("/api/ask", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        command: command
      })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "حدث خطأ");
    }

    result.textContent = data.answer;

  } catch (error) {
    result.textContent = "حدث خطأ: " + error.message;
  } finally {
    button.disabled = false;
  }
}
</script>

</body>
</html>
  `);
});

// Groq API
app.post("/api/ask", async (req, res) => {
  try {
    const command = req.body.command;

    if (!command || typeof command !== "string" || !command.trim()) {
      return res.status(400).json({
        error: "اكتب طلبك أولاً"
      });
    }

    const apiKey = process.env.GROQ_API_KEY;

    if (!apiKey) {
      return res.status(500).json({
        error: "مفتاح Groq غير موجود في Render"
      });
    }

    const response = await fetch(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": "Bearer " + apiKey
        },
        body: JSON.stringify({
          model: "llama-3.3-70b-versatile",
          messages: [
            {
              role: "system",
              content: "أنت مساعد متخصص في Amazon Dropshipping. أجب باللغة العربية وساعد في البحث عن المنتجات وتحليل المنافسين والتسويق والإعلانات."
            },
            {
              role: "user",
              content: command.trim()
            }
          ],
          temperature: 0.7,
          max_tokens: 1500
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      console.error("Groq Error:", data);

      return res.status(500).json({
        error: data.error?.message || "فشل الاتصال بـ Groq"
      });
    }

    res.json({
      answer: data.choices[0].message.content
    });

  } catch (error) {
    console.error("Server Error:", error);

    res.status(500).json({
      error: "تعذر الاتصال بـ Groq"
    });
  }
});

// تشغيل الخادم
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("AI Dropshipping Pro with Groq is running on port " + PORT);
});
