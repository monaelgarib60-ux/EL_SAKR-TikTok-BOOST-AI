
const HashtagGenerator = {
  categories: {
    football: [
      "#كرة_القدم",
      "#Football",
      "#Soccer",
      "#اهداف",
      "#مهارات",
      "#اخبار_الكرة",
      "#تيك_توك"
    ],

    entertainment: [
      "#ترفيه",
      "#ضحك",
      "#كوميديا",
      "#مواقف",
      "#محتوى",
      "#اكسبلور"
    ],

    gaming: [
      "#Gaming",
      "#العاب",
      "#جيمر",
      "#ببجي",
      "#PUBG",
      "#Games"
    ],

    general: [
      "#اكسبلور",
      "#ترند",
      "#ForYou",
      "#FYP",
      "#TikTok",
      "#محتوى"
    ]
  },

  generate(topic, category = "general") {
    if (!topic || !topic.trim()) {
      return {
        error: "اكتب موضوع الفيديو أولاً."
      };
    }

    const selected =
      this.categories[category] ||
      this.categories.general;

    const cleanTopic = topic
      .trim()
      .replace(/[^\p{L}\p{N}_]/gu, "_");

    const tags = [
      "#" + cleanTopic,
      ...selected
    ];

    return [...new Set(tags)].slice(0, 10);
  },

  async generateWithAI(topic) {
    if (!window.SakrAI) {
      throw new Error("مساعد الذكاء الاصطناعي غير جاهز.");
    }

    return await window.SakrAI.generateHashtags(topic);
  },

  copy(tags) {
    return navigator.clipboard.writeText(
      Array.isArray(tags) ? tags.join(" ") : tags
    );
  }
};

window.HashtagGenerator = HashtagGenerator;
