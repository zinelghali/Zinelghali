
const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json({ limit: "20kb" }));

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
* {
  box-sizing: border-box;
}

body {
  background: #101827;
  color: white;
  font-family: Arial, sans-serif;
  text-align: center;
  padding: 18px;
  margin: 0;
}

.container {
  max-width: 700px;
  margin: auto;
}

h1 {
  color: #16a085;
  margin-top: 25px;
}

.subtitle {
  color: #bdc7d8;
  margin-bottom: 25px;
}

.panel {
  background: #1e293b;
  padding: 18px;
  border-radius: 12px;
  margin: 15px 0;
  text-align: right;
}

h3 {
  color: #16a085;
  margin-top: 5px;
}

textarea, input {
  width: 100%;
  padding: 13px;
  border-radius: 8px;
  border: 1px solid #475569;
  background: #0f172a;
  color: white;
  font-size: 16px;
  margin: 7px 0;
}

textarea {
  height: 120px;
  resize: vertical;
}

button {
  background: #16a085;
  color: white;
  padding: 13px 16px;
  border: none;
  border-radius: 8px;
  font-size: 15px;
  margin: 5px;
  cursor: pointer;
}

button:disabled {
  opacity: 0.5;
}

.buttons {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 5px;
}

.secondary {
  background: #334155;
}

#result {
  background: #0f172a;
  padding: 17px;
  border-radius: 10px;
  margin-top: 18px;
  white-space: pre-wrap;
  text-align: right;
  line-height: 1.9;
  overflow-wrap: anywhere;
  min-height: 60px;
}

.result-title {
  color: #16a085;
}

.small {
  color: #94a3b8;
  font-size: 13px;
}

</style>
</head>

<body>

<div class="container">

<h1>AI Dropshipping Pro</h1>

<p class="subtitle">
مساعدك الذكي لإدارة وتحليل أعمالك
</p>

<div class="panel">

<h3>أدوات الذكاء الاصطناعي</h3>

<div class="buttons">

<button onclick="sendPreset('products')">
🏆 اكتشف 5 منتجات
</button>

<button onclick="sendPreset('analysis')">
🔎 محلل المنتجات
</button>

<button onclick="sendPreset('competition')">
📊 تحليل المنافسين
</button>

<button onclick="sendPreset('marketing')">
📢 إنشاء إعلان
</button>

<button onclick="sendPreset('keywords')">
🔑 الكلمات المفتاحية
</button>

</div>

</div>

<div class="panel">

<h3>💰 حاسبة الأرباح</h3>

<label>سعر البيع بالدولار</label>
<input type="number" id="selling" placeholder="مثال: 30">

<label>تكلفة المنتج بالدولار</label>
<input type="number" id="cost" placeholder="مثال: 10">

<label>تكلفة الشحن بالدولار</label>
<input type="number" id="shipping" placeholder="مثال: 4">

<label>رسوم Amazon بالنسبة المئوية</label>
<input type="number" id="fees" value="15">

<label>تكاليف إضافية بالدولار</label>
<input type="number" id="extra" value="0">

<button onclick="calculateProfit()">
احسب الربح
</button>

<div id="profitResult"></div>

<p class="small">
الحساب تقديري. أدخل جميع التكاليف الفعلية للحصول على نتيجة أقرب للواقع.
</p>

</div>

<div class="panel">

<h3>🤖 اسأل المساعد الذكي</h3>

<textarea id="command"
placeholder="اكتب اسم المنتج أو السؤال الذي تريد تحليله..."></textarea>

<div class="buttons">
<button id="askButton" onclick="askAI()">
اسأل المساعد الذكي
</button>

<button class="secondary" onclick="clearResult()">
مسح
</button>
</div>

<div id="result">
مرحباً بك في AI Dropshipping Pro.
اختر إحدى الأدوات أو اكتب سؤالك.
</div>

</div>

<p class="small">
AI Dropshipping Pro | Powered by Groq
</p>

</div>

<script>

const presets = {

products:
"اقترح 5 منتجات واعدة للبيع في السوق الأمريكي عبر Amazon Dropshipping. حلل الطلب والمنافسة والأسعار والمخاطر، وقيّم كل منتج من 100. لا تخترع بيانات مبيعات أو بحث.",

analysis:
"حلل هذا المنتج للبيع في Amazon USA. أعطني تقييم الطلب والمنافسة والربحية والشحن والمخاطر، ثم تقييماً نهائياً من 100. المنتج: ",

competition:
"حلل المنافسة في السوق الأمريكي لهذا المنتج. اشرح كيفية دراسة المنافسين والأسعار والمراجعات ونقاط الضعف. المنتج: ",

marketing:
"أنشئ إعلاناً احترافياً باللغة الإنجليزية للسوق الأمريكي لهذا المنتج، ثم اشرح لي الإعلان بالعربية. المنتج: ",

keywords:
"اقترح الكلمات المفتاحية المناسبة لهذا المنتج في Amazon USA، وصنفها إلى كلمات رئيسية وطويلة الذيل. المنتج: "

};

function sendPreset(type) {
  const command = document.getElementById("command");

  command.value = presets[type];

  command.focus();
}

async function askAI(customCommand) {

  const command = customCommand ||
    document.getElementById("command").value;

  const result = document.getElementById("result");
  const button = document.getElementById("askButton");

  if (!command.trim()) {
    result.textContent = "اكتب طلبك أولاً.";
    return;
  }

  button.disabled = true;
  result.textContent = "⏳ جارٍ التحليل، يرجى الانتظار...";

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

    result.textContent =
      "حدث خطأ: " + error.message;

  } finally {

    button.disabled = false;

  }

}

function clearResult() {
  document.getElementById("command").value = "";
  document.getElementById("result").textContent =
    "اكتب طلبك للبدء.";
}

function calculateProfit() {

  const selling = Number(document.getElementById("selling").value);
  const cost = Number(document.getElementById("cost").value);
  const shipping = Number(document.getElementById("shipping").value);
  const fees = Number(document.getElementById("fees").value);
  const extra = Number(document.getElementById("extra").value);

  const output = document.getElementById("profitResult");

  if (
    selling <= 0 ||
    cost < 0 ||
    shipping < 0 ||
    fees < 0 ||
    fees > 100 ||
    extra < 0
  ) {
    output.textContent = "يرجى إدخال أرقام صحيحة.";
    return;
  }

  const amazonFees = selling * fees / 100;

  const profit =
    selling - cost - shipping - amazonFees - extra;

  const margin = (profit / selling) * 100;

  output.innerHTML =
    "<p>رسوم Amazon: $" + amazonFees.toFixed(2) + "</p>" +
    "<p>صافي الربح: $" + profit.toFixed(2) + "</p>" +
    "<p>هامش الربح: " + margin.toFixed(2) + "%</p>" +
    "<p class='result-title'>" +
    (profit > 0 ? "المنتج يحقق ربحاً حسب المدخلات." :
    "المنتج يحقق خسارة حسب المدخلات.") +
    "</p>";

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

    if (
      !command ||
      typeof command !== "string" ||
      !command.trim()
    ) {
      return res.status(400).json({
        error: "اكتب طلبك أولاً"
      });
    }

    if (command.length > 5000) {
      return res.status(400).json({
        error: "الطلب طويل جداً"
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

          model: "openai/gpt-oss-120b",

          messages: [

            {
              role: "system",

              content: `
أنت AI Dropshipping Pro،
خبير متخصص في Amazon Dropshipping
والسوق الأمريكي.

أجب باللغة العربية دائماً،
واستخدم الدولار في الحسابات.

لديك المهام التالية:

1- اكتشاف المنتجات الواعدة.
2- تحليل المنتجات من 100 نقطة.
3- تحليل المنافسين.
4- تقدير الأرباح والتكاليف.
5- إنشاء الإعلانات التسويقية.
6- اقتراح الكلمات المفتاحية.

نظام تقييم المنتجات:

الطلب: 25 نقطة.
المنافسة: 20 نقطة.
الربحية: 25 نقطة.
سهولة الشحن: 15 نقطة.
المخاطر: 15 نقطة.

اعرض في كل تحليل:

اسم المنتج.
الفئة.
سعر البيع المتوقع.
تكلفة المنتج.
تكلفة الشحن.
مستوى الطلب.
مستوى المنافسة.
هامش الربح المتوقع.
المخاطر.
التقييم النهائي من 100.
التوصية النهائية.

قواعد مهمة جداً:

- لا تختلق أرقام المبيعات أو حجم البحث.
- لا تدّع الوصول المباشر إلى بيانات Amazon.
- ميّز بين البيانات المؤكدة والتقديرات.
- لا تضمن تحقيق الأرباح.
- لا تقترح منتجات مخالفة لسياسات Amazon.
- راعِ أن البائع مسؤول عن خدمة العملاء والمرتجعات.
- إذا لم تتوفر تكاليف المنتج والشحن، وضح أن حساب الربح تقريبي.
- كن عملياً ومنظماً ومفيداً للمبتدئ.
`
            },

            {
              role: "user",
              content: command.trim()
            }

          ],

          temperature: 0.5,
          max_tokens: 2500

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

    const answer =
      data.choices?.[0]?.message?.content;

    if (!answer) {
      throw new Error("لم يصل رد من Groq");
    }

    res.json({
      answer: answer
    });

  } catch (error) {

    console.error("Server Error:", error);

    res.status(500).json({
      error: error.message || "تعذر الاتصال بـ Groq"
    });

  }

});

// تشغيل الخادم
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(
    "AI Dropshipping Pro PRO is running on port " + PORT
  );
});
