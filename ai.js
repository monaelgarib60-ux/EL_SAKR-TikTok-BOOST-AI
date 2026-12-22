
const SakrAI = {
  apiUrl: "/.netlify/functions/ai",

  async ask(prompt, type = "general") {
    if (!prompt || !prompt.trim()) {
      throw new Error("اكتب طلبك أولاً.");
    }

    const response = await fetch(this.apiUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        prompt: prompt.trim(),
        type
      })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "تعذر الاتصال بمساعد الذكاء الاصطناعي.");
    }

    if (!data.answer) {
      throw new Error("لم يصل رد من الذكاء الاصطناعي.");
    }

    return data.answer;
  },

  async generateIdeas(topic) {
    return this.ask(
      `اقترح 5 أفكار فيديوهات تيك توك مبتكرة عن: ${topic}. اجعلها مناسبة للجمهور العربي.`,
      "ideas"
    );
  },

  async generateCaption(description) {
    return this.ask(
      `اكتب كابشن جذاباً لفيديو تيك توك عن: ${description}.`,
      "caption"
    );
  },

  async analyzeContent(description) {
    return this.ask(
      `حلل فكرة فيديو تيك توك التالية واقترح تحسينات لزيادة فرص انتشاره: ${description}`,
      "analysis"
    );
  },

  async generateHashtags(topic) {
    return this.ask(
      `اقترح هاشتاجات مناسبة لمحتوى تيك توك عن: ${topic}.`,
      "hashtags"
    );
  }
};

window.SakrAI = SakrAI;
