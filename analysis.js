
const TikTokAnalysis = {
  analyze(data) {
    const followers = Number(data.followers);
    const views = Number(data.views);
    const likes = Number(data.likes);
    const comments = Number(data.comments || 0);
    const shares = Number(data.shares || 0);

    if (
      ![followers, views, likes, comments, shares].every(
        value => Number.isFinite(value) && value >= 0
      )
    ) {
      return {
        error: "تأكد من إدخال أرقام صحيحة."
      };
    }

    const engagement = views > 0
      ? ((likes + comments + shares) / views) * 100
      : 0;

    const viewRatio = followers > 0
      ? (views / followers) * 100
      : 0;

    let level = "يحتاج إلى تحسين";

    if (engagement >= 8) {
      level = "تفاعل مرتفع";
    } else if (engagement >= 4) {
      level = "تفاعل جيد";
    } else if (engagement >= 2) {
      level = "تفاعل متوسط";
    }

    const tips = [];

    if (views === 0) {
      tips.push("أدخل متوسط المشاهدات للحصول على تحليل أدق.");
    }

    if (engagement < 2) {
      tips.push("جرب بداية أقوى للفيديو.");
      tips.push("اطرح سؤالاً مرتبطاً بالمحتوى.");
    }

    if (viewRatio < 50) {
      tips.push("اختبر أفكاراً جديدة للوصول لجمهور أوسع.");
    }

    if (comments === 0) {
      tips.push("شجع المشاهدين على كتابة آرائهم.");
    }

    if (shares === 0) {
      tips.push("قدم محتوى مفيداً أو ممتعاً يستحق المشاركة.");
    }

    if (tips.length === 0) {
      tips.push("استمر في اختبار أنواع المحتوى المختلفة.");
    }

    return {
      engagement: engagement.toFixed(2) + "%",
      viewRatio: viewRatio.toFixed(2) + "%",
      level,
      tips
    };
  }
};

window.TikTokAnalysis = TikTokAnalysis;
