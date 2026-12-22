
exports.handler = async (event) => {
  const headers = {
    "Content-Type": "application/json",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Allow-Methods": "POST, OPTIONS"
  };

  if (event.httpMethod === "OPTIONS") {
    return {
      statusCode: 200,
      headers,
      body: ""
    };
  }

  if (event.httpMethod !== "POST") {
    return {
      statusCode: 405,
      headers,
      body: JSON.stringify({
        error: "Method not allowed"
      })
    };
  }

  try {
    const { prompt, type } = JSON.parse(event.body || "{}");

    if (
      typeof prompt !== "string" ||
      !prompt.trim() ||
      prompt.length > 3000
    ) {
      return {
        statusCode: 400,
        headers,
        body: JSON.stringify({
          error: "الطلب غير صالح."
        })
      };
    }

    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      throw new Error("مفتاح الذكاء الاصطناعي غير مضبوط.");
    }

    const response = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": apiKey
        },
        body: JSON.stringify({
          systemInstruction: {
            parts: [{
              text: "أنت مساعد متخصص في تحسين محتوى تيك توك. قدم اقتراحات عربية عملية وصادقة، ولا تعد بمشاهدات أو متابعين مضمونين."
            }]
          },
          contents: [{
            parts: [{
              text: `نوع الطلب: ${String(type || "general")}\n${prompt}`
            }]
          }]
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      console.error("AI provider error:", response.status);
      return {
        statusCode: 502,
        headers,
        body: JSON.stringify({
          error: "تعذر الحصول على رد من مزود الذكاء الاصطناعي."
        })
      };
    }

    const answer =
      data.candidates?.[0]?.content?.parts
        ?.map(part => part.text || "")
        .join("\n")
        .trim();

    if (!answer) {
      throw new Error("لم يصل رد صالح.");
    }

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({ answer })
    };

  } catch (error) {
    console.error("AI function error:", error.message);

    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({
        error: "حدث خطأ أثناء تشغيل الذكاء الاصطناعي."
      })
    };
  }
};
