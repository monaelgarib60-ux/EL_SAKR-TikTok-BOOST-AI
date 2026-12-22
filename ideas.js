
const VideoIdeas = {
  templates: [
    "5 حقائق لا تعرفها عن {topic}",
    "القصة الكاملة وراء {topic}",
    "أغرب موقف حصل في عالم {topic}",
    "هل تعرف هذه المعلومة عن {topic}؟",
    "مقارنة بين أشهر الأشياء في {topic}",
    "أخطاء شائعة يجب أن تتجنبها في {topic}",
    "أفضل 3 نصائح للمبتدئين في {topic}",
    "تحدي جديد متعلق بـ {topic}",
    "معلومة ستغير نظرتك إلى {topic}",
    "السؤال الذي يريد الجميع معرفة إجابته عن {topic}"
  ],

  generate(topic) {
    if (!topic || !topic.trim()) {
      return {
        error: "اكتب مجال الفيديو أولاً."
      };
    }

    return this.templates.map((idea, index) => ({
      number: index + 1,
      title: idea.replace(
        "{topic}",
        topic.trim()
      )
    }));
  },

  async generateWithAI(topic) {
    if (!window.SakrAI) {
      throw new Error(
        "مساعد الذكاء الاصطناعي غير جاهز."
      );
    }

    return await window.SakrAI.generateIdeas(topic);
  },

  format(ideas) {
    return ideas.map(item =>
      `${item.number}. ${item.title}`
    ).join("\n\n");
  }
};

window.VideoIdeas = VideoIdeas;
