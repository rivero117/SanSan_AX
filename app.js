const lessons = [
  {
    id: "l1",
    title: "標本調査と信頼区間",
    subject: "数学",
    teacher: "石川先生",
    grade: "2年",
    date: "2026-07-03",
    period: "1限",
    year: "2026",
    summary: "地域アンケートを題材に、母集団と標本、信頼区間の考え方を扱う。",
    current: "標本の偏りと信頼区間",
    next: "統計データ分析の実践",
    progress: 64,
    keywords: ["統計", "アンケート", "地域課題", "データ分析"],
    concepts: ["母集団", "標本", "信頼区間"],
    transcript: "このアンケートだけで、地域全体の傾向だと言い切れるでしょうか。",
    duration: "00:43:12",
  },
  {
    id: "l2",
    title: "Future Scenario Pitch",
    subject: "英語",
    teacher: "田中先生",
    grade: "2年",
    date: "2026-07-03",
    period: "5限",
    year: "2026",
    summary: "未来のプロダクトやサービスを想定し、英語で短いピッチを構成する。",
    current: "課題、解決策、ユーザー価値の表現",
    next: "1分ピッチと質疑応答",
    progress: 58,
    keywords: ["Pitch", "未来", "プロダクト", "英語表現"],
    concepts: ["problem", "solution", "value proposition"],
    transcript: "そのプロダクトは、誰のどんな未来を少し良くするのでしょうか。",
    duration: "00:51:20",
  },
  {
    id: "l3",
    title: "倫理とテクノロジー",
    subject: "社会",
    teacher: "佐藤先生",
    grade: "2年",
    date: "2026-07-01",
    period: "3限",
    year: "2026",
    summary: "AIやデータ活用が社会に与える影響を、倫理の観点から考える。",
    current: "便利さと公平性のトレードオフ",
    next: "ケーススタディ討論",
    progress: 71,
    keywords: ["AI倫理", "データ", "公平性", "社会"],
    concepts: ["プライバシー", "バイアス", "説明責任"],
    transcript: "便利な技術が、誰かにとって不公平になる瞬間はどこにあるでしょうか。",
    duration: "00:32:05",
  },
  {
    id: "l4",
    title: "UI/UXリサーチ",
    subject: "デザイン",
    teacher: "山本先生",
    grade: "1年",
    date: "2026-06-30",
    period: "2限",
    year: "2026",
    summary: "ユーザー観察から課題を見つけ、画面設計の仮説を作る。",
    current: "ユーザーインタビューと行動観察",
    next: "ワイヤーフレーム作成",
    progress: 46,
    keywords: ["UI/UX", "リサーチ", "インタビュー", "プロトタイプ"],
    concepts: ["ユーザー観察", "ペルソナ", "情報設計"],
    transcript: "ユーザーが言ったことではなく、実際にやったことから何が見えますか。",
    duration: "00:48:18",
  },
  {
    id: "l5",
    title: "Webプログラミング I",
    subject: "テクノロジー",
    teacher: "石川先生",
    grade: "3年",
    date: "2026-07-02",
    period: "4限",
    year: "2026",
    summary: "HTML/CSS/JavaScriptを使って、動くWebページの基本構造を作る。",
    current: "DOM操作とイベント処理",
    next: "API連携の基礎",
    progress: 52,
    keywords: ["JavaScript", "DOM", "Web", "イベント"],
    concepts: ["HTML", "CSS", "イベントリスナー"],
    transcript: "ユーザーが押した瞬間に、画面では何が起きているのでしょうか。",
    duration: "01:18:04",
  },
  {
    id: "l6",
    title: "MVP検証ワークショップ",
    subject: "アントレ",
    teacher: "田中先生",
    grade: "3年",
    date: "2026-07-01",
    period: "6限",
    year: "2026",
    summary: "最小限の試作品を作り、ユーザーの反応から仮説を検証する。",
    current: "検証したい仮説の分解",
    next: "インタビュー設計",
    progress: 67,
    keywords: ["アントレ", "β版", "仮説検証", "ユーザー"],
    concepts: ["MVP", "フィードバック", "ピッチ"],
    transcript: "作り込みすぎる前に、どの仮説だけ確かめればよいでしょうか。",
    duration: "00:57:42",
  },
];

const collabs = [
  {
    id: "c1",
    origin: "l1",
    target: "l2",
    score: 92,
    theme: "統計から未来サービスの英語ピッチへ",
    reason: "数学の統計的な根拠と、英語のFuture Scenario Pitchが接続できます。",
    plan: "数学で根拠となるデータを整理し、英語で未来のサービス提案として発表する。",
    slides: ["問いの提示", "データの読み取り", "ユーザー価値の整理", "英語ピッチ", "振り返り"],
    worksheet: "データの読み取り欄、ユーザー価値メモ、英語ピッチテンプレ、振り返り欄。",
    rubric: "数学: データ解釈 / 英語: 主張構成と表現",
    grading: "成績は自動決定せず、各教科の観点に分けて補助記録として扱う。",
  },
  {
    id: "c2",
    origin: "l3",
    target: "l4",
    score: 86,
    theme: "AI倫理をUI/UXリサーチで可視化する",
    reason: "社会のAI倫理とデザインのユーザー観察がつながります。",
    plan: "AI活用のケースを調べ、利用者が不安を感じる場面をUI改善案に落とし込む。",
    slides: ["ケースの確認", "利用者の不安", "観察と仮説", "UI改善案", "相互レビュー"],
    worksheet: "ケース、利用者、懸念点、観察メモ、改善案。",
    rubric: "社会: 倫理的観点 / デザイン: ユーザー理解と情報設計",
    grading: "共同ルーブリックでコメントを共有し、成績反映は各教科で判断する。",
  },
  {
    id: "c3",
    origin: "l5",
    target: "l6",
    score: 81,
    theme: "WebプロトタイプでMVP検証を回す",
    reason: "Webプログラミングの実装力と、アントレの仮説検証が接続できます。",
    plan: "簡単なWebプロトタイプを作り、ユーザーの反応から仮説を検証する。",
    slides: ["課題仮説", "Webプロトタイプ", "検証設計", "ユーザーテスト", "次の改善"],
    worksheet: "仮説、プロトタイプURL、観察項目、ユーザー反応、改善案。",
    rubric: "テクノロジー: 実装の適切さ / アントレ: 検証設計の質",
    grading: "プロセス評価を中心にし、成果物だけで判断しない。",
  },
];

const views = document.querySelectorAll(".view");
const tabButtons = document.querySelectorAll("[data-view]");
const targetButtons = document.querySelectorAll("[data-view-target]");
const searchInput = document.getElementById("globalSearch");
const filters = {
  subject: document.getElementById("filterSubject"),
  grade: document.getElementById("filterGrade"),
  year: document.getElementById("filterYear"),
  teacher: document.getElementById("filterTeacher"),
};
const resetFilters = document.getElementById("resetFilters");
const lessonList = document.getElementById("lessonList");
const lessonDetail = document.getElementById("lessonDetail");
const dashboardResults = document.getElementById("dashboardResults");
const dashboardProgress = document.getElementById("dashboardProgress");
const dashboardCollabs = document.getElementById("dashboardCollabs");
const progressList = document.getElementById("progressList");
const collabList = document.getElementById("collabList");
const collabDetail = document.getElementById("collabDetail");
const originLesson = document.getElementById("originLesson");
const openButtons = document.querySelectorAll("[data-open]");
const closeButtons = document.querySelectorAll("[data-close]");

let selectedLessonId = "l1";
let selectedCollabId = "c1";

function showView(id) {
  views.forEach((view) => view.classList.toggle("active", view.id === id));
  tabButtons.forEach((button) => button.classList.toggle("active", button.dataset.view === id));
}

function filteredLessons() {
  const query = searchInput.value.trim().toLowerCase();
  return lessons.filter((lesson) => {
    const text = [
      lesson.title,
      lesson.subject,
      lesson.teacher,
      lesson.grade,
      lesson.summary,
      lesson.current,
      lesson.next,
      lesson.transcript,
      lesson.keywords.join(" "),
      lesson.concepts.join(" "),
    ].join(" ").toLowerCase();
    return (
      (!query || text.includes(query)) &&
      (filters.subject.value === "all" || lesson.subject === filters.subject.value) &&
      (filters.grade.value === "all" || lesson.grade === filters.grade.value) &&
      (filters.year.value === "all" || lesson.year === filters.year.value) &&
      (filters.teacher.value === "all" || lesson.teacher === filters.teacher.value)
    );
  });
}

function lessonCard(lesson) {
  return `
    <button class="lesson-card-mini ${lesson.id === selectedLessonId ? "active" : ""}" data-select-lesson="${lesson.id}">
      <div class="meta-row"><span>${lesson.subject}</span><span>${lesson.grade}</span><span>${lesson.teacher}</span></div>
      <h3>${lesson.title}</h3>
      <p>${lesson.summary}</p>
    </button>
  `;
}

function renderLessonDetail() {
  const lesson = lessons.find((item) => item.id === selectedLessonId) || lessons[0];
  const related = collabs.filter((item) => item.origin === lesson.id || item.target === lesson.id);
  lessonDetail.innerHTML = `
    <div class="detail-box">
      <div class="meta-row"><span>${lesson.subject}</span><span>${lesson.grade}</span><span>${lesson.duration}</span><span>全教員公開</span></div>
      <h3>${lesson.title}</h3>
      <p><b>授業概要:</b> ${lesson.summary}</p>
      <p><b>今回扱った内容:</b> ${lesson.current}</p>
      <p><b>次に扱う予定:</b> ${lesson.next}</p>
      <p><b>文字起こし要約:</b> ${lesson.transcript}</p>
      <div class="tag-row">${lesson.keywords.map((tag) => `<span>${tag}</span>`).join("")}</div>
      <p><b>元データ:</b> 文字起こしドキュメント / 録画 / 全教員公開</p>
    </div>
    <div class="detail-box">
      <h3>この授業から作れるコラボ候補</h3>
      ${
        related.length
          ? related.map((item) => `<button class="ghost" data-open-collab="${item.id}">${item.theme}</button>`).join(" ")
          : "<p>現在候補はありません。</p>"
      }
    </div>
  `;
}

function renderLessons() {
  const items = filteredLessons();
  lessonList.innerHTML = items.map(lessonCard).join("") || `<p class="detail-box">条件に合う授業がありません。</p>`;
  dashboardResults.innerHTML = items.map(lessonCard).join("") || `<p class="detail-box">条件に合う授業がありません。</p>`;
  document.getElementById("summaryLessons").textContent = items.length;
  renderLessonDetail();
}

function renderProgress() {
  const items = filteredLessons().sort((a, b) => b.date.localeCompare(a.date));
  const row = (lesson) => `
    <article class="progress-row">
      <div><b>${lesson.date}</b><p>${lesson.subject} / ${lesson.period}</p></div>
      <div><h3>${lesson.title}</h3><p>${lesson.current}</p></div>
      <div class="progress-bar"><span style="width:${lesson.progress}%"></span></div>
      <button class="ghost" data-open-lesson="${lesson.id}">詳細</button>
    </article>
  `;
  progressList.innerHTML = items.map(row).join("");
  dashboardProgress.innerHTML = items.slice(0, 3).map(row).join("");
}

function collabCard(item) {
  return `
    <button class="collab-card ${item.id === selectedCollabId ? "active" : ""}" data-select-collab="${item.id}">
      <span class="score">関連度 ${item.score}%</span>
      <h3>${item.theme}</h3>
      <p>${item.reason}</p>
    </button>
  `;
}

function renderCollabs() {
  const filtered = originLesson.value === "all"
    ? collabs
    : collabs.filter((item) => item.origin === originLesson.value || item.target === originLesson.value);
  collabList.innerHTML = filtered.map(collabCard).join("") || `<p class="detail-box">候補がありません。</p>`;
  dashboardCollabs.innerHTML = collabs.slice(0, 3).map(collabCard).join("");
  renderCollabDetail();
}

function renderCollabDetail() {
  const item = collabs.find((collab) => collab.id === selectedCollabId) || collabs[0];
  collabDetail.innerHTML = `
    <div class="detail-box">
      <span class="score">関連度 ${item.score}%</span>
      <h3>${item.theme}</h3>
      <p><b>関連理由:</b> ${item.reason}</p>
      <p><b>授業案:</b> ${item.plan}</p>
      <p><b>ワークシート案:</b> ${item.worksheet}</p>
      <p><b>ルーブリック評価:</b> ${item.rubric}</p>
      <p><b>成績評価の付け方:</b> ${item.grading}</p>
      <h3>スライド構成</h3>
      <ol>${item.slides.map((slide) => `<li>${slide}</li>`).join("")}</ol>
    </div>
  `;
}

function renderOriginOptions() {
  originLesson.innerHTML = `<option value="all">すべての授業</option>` + lessons.map((lesson) => `<option value="${lesson.id}">${lesson.title}</option>`).join("");
}

function renderAll() {
  renderLessons();
  renderProgress();
  renderCollabs();
}

document.addEventListener("click", (event) => {
  const lessonButton = event.target.closest("[data-select-lesson]");
  const openLessonButton = event.target.closest("[data-open-lesson]");
  const collabButton = event.target.closest("[data-select-collab]");
  const openCollabButton = event.target.closest("[data-open-collab]");

  if (lessonButton || openLessonButton) {
    selectedLessonId = (lessonButton || openLessonButton).dataset.selectLesson || (lessonButton || openLessonButton).dataset.openLesson;
    showView("lessons");
    renderAll();
  }

  if (collabButton || openCollabButton) {
    selectedCollabId = (collabButton || openCollabButton).dataset.selectCollab || (collabButton || openCollabButton).dataset.openCollab;
    showView("collab");
    renderAll();
  }
});

tabButtons.forEach((button) => button.addEventListener("click", () => showView(button.dataset.view)));
targetButtons.forEach((button) => button.addEventListener("click", () => showView(button.dataset.viewTarget)));
Object.values(filters).forEach((filter) => filter.addEventListener("change", renderAll));
searchInput.addEventListener("input", renderAll);
originLesson.addEventListener("change", renderCollabs);
resetFilters.addEventListener("click", () => {
  searchInput.value = "";
  Object.values(filters).forEach((filter) => {
    filter.value = "all";
  });
  renderAll();
});

openButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const dialog = document.getElementById(button.dataset.open);
    if (dialog instanceof HTMLDialogElement) dialog.showModal();
  });
});

closeButtons.forEach((button) => {
  button.addEventListener("click", () => button.closest("dialog")?.close());
});

renderOriginOptions();
renderAll();
