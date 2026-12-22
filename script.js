
const pageContent = document.getElementById("pageContent");
const sidebar = document.getElementById("sidebar");
const menuBtn = document.getElementById("menuBtn");

const pages = {
  home: `
    <div class="grid">
      <div class="stat-card">
        <span>📊 تحليل الحساب</span>
        <div class="number">AI</div>
        <p>اكتشف نقاط القوة والضعف.</p>
      </div>
      <div class="stat-card">
        <span>🔥 أفكار المحتوى</span>
        <div class="number">Ideas</div>
        <p>اكتشف أفكار فيديوهات جديدة.</p>
      </div>
      <div class="stat-card">
        <span>#️⃣ الهاشتاجات</span>
        <div class="number">Tags</div>
        <p>أنشئ هاشتاجات مناسبة لمحتواك.</p>
      </div>
      <div class="stat-card">
        <span>🚀 تحسين الفيديو</span>
        <div class="number">PRO</div>
        <p>حسّن عنوان ووصف الفيديو.</p>
      </div>
    </div>

    <div class="card">
      <h3>🦅 مرحباً بك في EL_SAKR</h3>
      <p>من هنا تقدر تستخدم أدوات تحليل المحتوى وتحسين فرص انتشار فيديوهاتك.</p>
    </div>

    <div class="card">
      <h3>ابدأ الآن</h3>
      <p>اختار القسم اللي عاوز تستخدمه من القائمة الجانبية.</p>
    </div>
  `,

  analysis: `
    <div class="card">
      <h3>📊 تحليل حساب تيك توك</h3>
      <p>أدخل بيانات حسابك لتحصل على تحليل مبدئي.</p>
      <input id="accountName" placeholder="@username">
      <input id="followers" type="number" min="0" placeholder="عدد المتابعين">
      <input id="views" type="number" min="0" placeholder="متوسط المشاهدات">
      <input id="likes" type="number" min="0" placeholder="متوسط الإعجابات">
      <button class="primary-btn" onclick="analyzeAccount()">حلل حسابي</button>
      <div id="analysisResult"></div>
    </div>
  `,

  ideas: `
    <div class="card">
      <h3>💡 مولّد أفكار الفيديوهات</h3>
      <p>اكتب مجال حسابك.</p>
      <input id="ideaTopic" placeholder="مثلاً: كرة القدم">
      <button class="primary-btn" onclick="generateIdeas()">اقترح أفكاراً</button>
      <div id="ideasResult"></div>
    </div>
  `,

  hashtags: `
    <div class="card">
      <h3>#️⃣ مولّد الهاشتاجات</h3>
      <input id="tagTopic" placeholder="موضوع الفيديو">
      <button class="primary-btn" onclick="generateHashtags()">إنشاء هاشتاجات</button>
      <div id="tagsResult"></div>
    </div>
  `,

  captions: `
    <div class="card">
      <h3>✍️ الكابشن الذكي</h3>
      <textarea id="captionTopic" placeholder="اشرح محتوى الفيديو..."></textarea>
      <button class="primary-btn" onclick="generateCaption()">إنشاء كابشن</button>
      <div id="captionResult"></div>
    </div>
  `,

  schedule: `
    <div class="card">
      <h3>📅 تنظيم مواعيد النشر</h3>
      <p>حدد موعد النشر الذي تريد تذكّرَه.</p>
      <input id="postDate" type="datetime-local">
      <button class="primary-btn" onclick="saveSchedule()">حفظ الموعد</button>
      <div id="scheduleResult"></div>
    </div>
  `,

  optimizer: `
    <div class="card">
      <h3>🚀 تحسين الفيديو</h3>
      <textarea id="videoDescription" placeholder="اكتب فكرة الفيديو أو وصفه..."></textarea>
      <button class="primary-btn" onclick="optimizeVideo()">حلل وحسّن الفيديو</button>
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
  button.addEventListener("click", () => {
    openPage(button.dataset.page);
  });
});

menuBtn.addEventListener("click", () => {
  sidebar.classList.toggle("open");
});

function showResult(id, message) {
  const element = document.getElementById(id);
  if (element) {
    element.innerHTML = "";
    const box = document.createElement("div");
    box.className = "result";
    box.textContent = message;
    element.appendChild(box);
  }
}

function analyzeAccount() {
  const name = document.getElementById("accountName").value.trim();
  const followers = Number(document.getElementById("followers").value);
  const views = Number(document.getElementById("views").value);
  const likes = Number(document.getElementById("likes").value);

  if (!name || !Number.isFinite(followers) ||
      !Number.isFinite(views) || !Number.isFinite(likes) ||
      followers < 0 || views < 0 || likes < 0 ||
      !Number.isSafeInteger(followers) ||
      !Number.isSafeInteger(views) ||
      !Number.isSafeInteger(likes)) {
    return showResult("analysisResult", "من فضلك أدخل بيانات صحيحة.");
  }

  const ratio = views > 0 ? (likes / views) * 100 : 0;

  let advice = ratio >= 8
    ? "تفاعل الإعجابات جيد وفق هذه البيانات."
    : "جرّب تحسين بداية الفيديو وتشجيع الجمهور على التفاعل.";

  showResult(
    "analysisResult",
    `الحساب: ${name}\nالمتابعون: ${followers.toLocaleString("ar-EG")}\nالمشاهدات: ${views.toLocaleString("ar-EG")}\nمتوسط نسبة الإعجابات إلى المشاهدات: ${ratio.toFixed(2)}%\n\n${advice}\n\nهذا تحليل مبدئي للبيانات التي أدخلتها وليس بيانات مباشرة من تيك توك.`
  );
}

function generateIdeas() {
  const topic = document.getElementById("ideaTopic").value.trim();
  if (!topic) return showResult("ideasResult", "اكتب مجال حسابك أولاً.");

  const ideas = [
    `اعمل فيديو: 5 حقائق لا تعرفها عن ${topic}.`,
    `اعرض قصة مثيرة مرتبطة بـ ${topic}.`,
    `اعمل مقارنة بين أشهر الأشياء في ${topic}.`,
    `جاوب عن سؤال مشهور في مجال ${topic}.`,
    `اعرض معلومة مفاجئة عن ${topic}.`
  ];

  showResult("ideasResult", ideas.join("\n\n"));
}

function generateHashtags() {
  const topic = document.getElementById("tagTopic").value.trim();
  if (!topic) return showResult("tagsResult", "اكتب موضوع الفيديو أولاً.");

  const tags = [
    "#تيك_توك",
    "#اكسبلور",
    "#محتوى",
    "#ترند",
    "#ForYou",
    "#FYP",
    "#" + topic.replace(/\s+/g, "_")
  ];

  showResult("tagsResult", tags.join(" "));
}

function generateCaption() {
  const topic = document.getElementById("captionTopic").value.trim();
  if (!topic) return showResult("captionResult", "اكتب وصف الفيديو أولاً.");

  const caption =
    `🔥 ${topic}\n\nإيه رأيكم؟ شاركونا في التعليقات 👇\n\n#تيك_توك #اكسبلور #محتوى`;

  showResult("captionResult", caption);
}

function saveSchedule() {
  const date = document.getElementById("postDate").value;
  if (!date) return showResult("scheduleResult", "حدد موعد النشر أولاً.");

  const selected = new Date(date);

  if (Number.isNaN(selected.getTime()) || selected <= new Date()) {
    return showResult("scheduleResult", "اختار موعداً مستقبلياً صحيحاً.");
  }

  showResult(
    "scheduleResult",
    "تم تسجيل الموعد في هذه الجلسة: " +
    selected.toLocaleString("ar-EG") +
    "\nهذه الميزة لا تنشر الفيديو تلقائياً."
  );
}

function optimizeVideo() {
  const description = document.getElementById("videoDescription").value.trim();
  if (!description) return showResult("optimizerResult", "اكتب وصف الفيديو أولاً.");

  showResult(
    "optimizerResult",
    `فكرة الفيديو: ${description}\n\nنصائح التحسين:\n1- ابدأ بلقطة تشد الانتباه.\n2- اجعل الفكرة واضحة من البداية.\n3- استخدم نصاً واضحاً على الشاشة.\n4- أضف نهاية تشجع المشاهد على التفاعل.\n5- اجعل العنوان مرتبطاً بمحتوى الفيديو.\n\nهذه اقتراحات أولية وليست تحليلاً بالذكاء الاصطناعي بعد.`
  );
}

openPage("home");
