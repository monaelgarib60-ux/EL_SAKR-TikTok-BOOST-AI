
const pageContent = document.getElementById("pageContent");
const sidebar = document.getElementById("sidebar");
const menuBtn = document.getElementById("menuBtn");

const pages = {
  home: `
    <div class="grid">
      <div class="stat-card">
        <span>📊 تحليل الحساب</span>
        <div class="number">AI</div>
        <p>حلل أرقام حسابك.</p>
      </div>
      <div class="stat-card">
        <span>🔥 أفكار الفيديوهات</span>
        <div class="number">Ideas</div>
        <p>اكتشف أفكاراً جديدة.</p>
      </div>
      <div class="stat-card">
        <span>#️⃣ الهاشتاجات</span>
        <div class="number">Tags</div>
        <p>أنشئ هاشتاجات مناسبة.</p>
      </div>
      <div class="stat-card">
        <span>🚀 تحسين الفيديو</span>
        <div class="number">PRO</div>
        <p>حسّن محتواك.</p>
      </div>
    </div>
    <div class="card">
      <h3>🦅 مرحباً بك في EL_SAKR</h3>
      <p>استخدم أدوات الصقر لتحسين المحتوى وزيادة فرص الوصول الحقيقي.</p>
    </div>
  `,

  analysis: `
    <div class="card">
      <h3>📊 تحليل الحساب</h3>
      <input id="accountName" placeholder="@username">
      <input id="followers" type="number" min="0" placeholder="عدد المتابعين">
      <input id="views" type="number" min="0" placeholder="متوسط المشاهدات">
      <input id="likes" type="number" min="0" placeholder="الإعجابات">
      <input id="comments" type="number" min="0" placeholder="التعليقات">
      <input id="shares" type="number" min="0" placeholder="المشاركات">
      <button class="primary-btn" onclick="analyzeAccount()">حلل الحساب</button>
      <div id="analysisResult"></div>
    </div>
  `,

  ideas: `
    <div class="card">
      <h3>💡 مولّد الأفكار</h3>
      <input id="ideaTopic" placeholder="مجال المحتوى">
      <button class="primary-btn" onclick="generateIdeas()">إنشاء أفكار</button>
      <button class="primary-btn" onclick="generateIdeasAI()">توليد بالذكاء الاصطناعي</button>
      <div id="ideasResult"></div>
    </div>
  `,

  hashtags: `
    <div class="card">
      <h3>#️⃣ مولّد الهاشتاجات</h3>
      <input id="tagTopic" placeholder="موضوع الفيديو">
      <select id="tagCategory">
        <option value="general">عام</option>
        <option value="football">كرة القدم</option>
        <option value="gaming">ألعاب</option>
        <option value="entertainment">ترفيه</option>
      </select>
      <button class="primary-btn" onclick="generateHashtags()">إنشاء هاشتاجات</button>
      <button class="primary-btn" onclick="generateHashtagsAI()">هاشتاجات بالذكاء الاصطناعي</button>
      <div id="tagsResult"></div>
    </div>
  `,

  captions: `
    <div class="card">
      <h3>✍️ الكابشن الذكي</h3>
      <textarea id="captionTopic" placeholder="اكتب وصف الفيديو"></textarea>
      <button class="primary-btn" onclick="generateCaptionAI()">إنشاء كابشن بالذكاء الاصطناعي</button>
      <div id="captionResult"></div>
    </div>
  `,

  schedule: `
    <div class="card">
      <h3>📅 تنظيم مواعيد النشر</h3>
      <input id="postDate" type="datetime-local">
      <button class="primary-btn" onclick="saveSchedule()">حفظ الموعد</button>
      <div id="scheduleResult"></div>
    </div>
  `,

  optimizer: `
    <div class="card">
      <h3>🚀 تحسين الفيديو</h3>
      <textarea id="videoDescription" placeholder="اكتب فكرة الفيديو"></textarea>
      <button class="primary-btn" onclick="optimizeVideo()">تحسين الفيديو</button>
      <div id="optimizerResult"></div>
    </div>
  `
};

function openPage(page) {
  if (!pages[page]) return;

  pageContent.innerHTML = pages[page];

  document.querySelectorAll(".nav-item").forEach(button => {
    button.classList.toggle("active", button.dataset.page === page);
  });

  sidebar.classList.remove("open");
}

document.querySelectorAll(".nav-item").forEach(button => {
  button.addEventListener("click", () => openPage(button.dataset.page));
});

menuBtn.addEventListener("click", () => {
  sidebar.classList.toggle("open");
});

function showResult(id, message) {
  const element = document.getElementById(id);
  if (!element) return;

  const box = document.createElement("div");
  box.className = "result";
  box.textContent = message;
  element.replaceChildren(box);
}

function analyzeAccount() {
  const fields = ["followers", "views", "likes", "comments", "shares"];
  const values = {};

  for (const field of fields) {
    const raw = document.getElementById(field).value;
    const value = Number(raw);

    if (raw === "" || !Number.isSafeInteger(value) || value < 0) {
      return showResult("analysisResult", "راجع الأرقام وأدخل قيماً صحيحة.");
    }

    values[field] = value;
  }

  const result = TikTokAnalysis.analyze(values);

  if (result.error) {
    return showResult("analysisResult", result.error);
  }

  showResult(
    "analysisResult",
    `مستوى التفاعل: ${result.level}\nنسبة التفاعل: ${result.engagement}\nنسبة المشاهدات للمتابعين: ${result.viewRatio}\n\nنصائح:\n${result.tips.join("\n")}`
  );
}

function generateIdeas() {
  const topic = document.getElementById("ideaTopic").value;
  const result = VideoIdeas.generate(topic);

  if (result.error) {
    return showResult("ideasResult", result.error);
  }

  showResult("ideasResult", VideoIdeas.format(result));
}

async function generateIdeasAI() {
  const topic = document.getElementById("ideaTopic").value;

  try {
    showResult("ideasResult", "جاري إنشاء الأفكار...");
    const result = await SakrAI.generateIdeas(topic);
    showResult("ideasResult", result);
  } catch (error) {
    showResult("ideasResult", error.message);
  }
}

function generateHashtags() {
  const topic = document.getElementById("tagTopic").value;
  const category = document.getElementById("tagCategory").value;
  const result = HashtagGenerator.generate(topic, category);

  if (result.error) {
    return showResult("tagsResult", result.error);
  }

  showResult("tagsResult", result.join(" "));
}

async function generateHashtagsAI() {
  const topic = document.getElementById("tagTopic").value;

  try {
    showResult("tagsResult", "جاري إنشاء الهاشتاجات...");
    const result = await SakrAI.generateHashtags(topic);
    showResult("tagsResult", result);
  } catch (error) {
    showResult("tagsResult", error.message);
  }
}

async function generateCaptionAI() {
  const topic = document.getElementById("captionTopic").value;

  try {
    showResult("captionResult", "جاري إنشاء الكابشن...");
    const result = await SakrAI.generateCaption(topic);
    showResult("captionResult", result);
  } catch (error) {
    showResult("captionResult", error.message);
  }
}

function saveSchedule() {
  const value = document.getElementById("postDate").value;
  const date = new Date(value);

  if (!value || Number.isNaN(date.getTime()) || date <= new Date()) {
    return showResult("scheduleResult", "اختر موعداً مستقبلياً صحيحاً.");
  }

  showResult(
    "scheduleResult",
    "موعد النشر المسجل: " + date.toLocaleString("ar-EG") +
    "\nهذا تذكير فقط ولا ينشر الفيديو تلقائياً."
  );
}

async function optimizeVideo() {
  const description = document.getElementById("videoDescription").value;

  try {
    showResult("optimizerResult", "جاري تحسين المحتوى...");
    const result = await VideoOptimizer.optimize(description);
    showResult("optimizerResult", result);
  } catch (error) {
    showResult("optimizerResult", error.message);
  }
}

openPage("home");
