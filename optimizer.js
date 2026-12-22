
const VideoOptimizer = {
  async optimize(description) {
    if (!description || !description.trim()) {
      return "اكتب وصف الفيديو أولاً.";
    }

    if (window.SakrAI) {
      try {
        return await window.SakrAI.analyzeContent(description);
      } catch (error) {
        console.error(error);
      }
    }

    return [
      "اقتراحات تحسين الفيديو:",
      "1. ابدأ بمشهد يجذب الانتباه.",
      "2. اجعل الفكرة واضحة من أول ثانيتين.",
      "3. استخدم نصوصاً واضحة على الشاشة.",
      "4. أضف موسيقى مناسبة ومرخصة.",
      "5. اختم بسؤال يشجع الجمهور على التعليق.",
      "",
      "هذه اقتراحات أولية وليست تحليلاً فعلياً بالذكاء الاصطناعي."
    ].join("\n");
  }
};

window.VideoOptimizer = VideoOptimizer;
