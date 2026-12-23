const kwiktokSupabase = window.supabase && window.KWIKTOK_SUPABASE ? window.supabase.createClient(window.KWIKTOK_SUPABASE.url, window.KWIKTOK_SUPABASE.publishableKey) : null;
"use strict";
/* KwikTok — free-stack PWA. No build step, no dependencies.
   Seed videos are CC0 sample media for demo only; replace with real
   user uploads from the free backend (see README / supabase/schema.sql). */

const SEED_VIDEOS = [
  { id: "seed-flower", author: "itsdavincci", name: "it's Davincci", verified: true,
    caption: "Welcome to KwikTok 🌺 seed video — real uploads coming soon",
    src: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4", likes: 128 },
  { id: "seed-friday", author: "dahmaster", name: "Dah-Master Studios", verified: true,
    caption: "Seed video 2 — one audio at a time, always",
    src: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/friday.mp4", likes: 86 },
  { id: "seed-flower2", author: "kwiktok", name: "KwikTok Official", verified: true,
    caption: "Seed video 3 — tap twice to like ❤️",
    src: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4", likes: 42 }
];

const I18N = {
  en:{forYou:"For You",following:"Following",followers:"Followers",likes:"Likes",home:"Home",upload:"Upload",admin:"Admin",profile:"Profile",signIn:"Sign in",signOut:"Sign out",comments:"Comments",post:"Post",publish:"Publish",continue:"Continue",notNow:"Not now",announcement:"Announcement",follow:"Follow",videos:"Videos",reports:"Reports",publishAnnouncement:"Publish announcement",announcementTextLabel:"Announcement text",uploadHint:"Pick a video to preview it here. Publishing needs a free backend account (see README).",signInHint:"Sign in to like, comment, follow and upload. Browsing stays free as a guest.",adminHint:"Local demo controls. Real moderation runs on the backend with staff roles.",tapSound:"Tap for sound",discover:"Discover",inbox:"Inbox",sounds:"Sounds",trending:"Trending",settings:"Settings"},
  es:{forYou:"Para ti",following:"Siguiendo",followers:"Seguidores",likes:"Me gusta",home:"Inicio",upload:"Subir",admin:"Admin",profile:"Perfil",signIn:"Iniciar sesión",signOut:"Cerrar sesión",comments:"Comentarios",post:"Publicar",publish:"Publicar",continue:"Continuar",notNow:"Ahora no",announcement:"Anuncio",follow:"Seguir",videos:"Videos",reports:"Reportes",publishAnnouncement:"Publicar anuncio",announcementTextLabel:"Texto del anuncio",uploadHint:"Elige un video para verlo aquí. Publicar necesita una cuenta gratuita de backend (ver README).",signInHint:"Inicia sesión para dar me gusta, comentar, seguir y subir. Navegar es gratis como invitado.",adminHint:"Controles locales de demostración. La moderación real va en el backend.",tapSound:"Toca para sonido",discover:"Descubrir",inbox:"Bandeja",sounds:"Sonidos",trending:"Tendencias",settings:"Ajustes"},
  pt:{forYou:"Para você",following:"Seguindo",followers:"Seguidores",likes:"Curtidas",home:"Início",upload:"Enviar",admin:"Admin",profile:"Perfil",signIn:"Entrar",signOut:"Sair",comments:"Comentários",post:"Publicar",publish:"Publicar",continue:"Continuar",notNow:"Agora não",announcement:"Anúncio",follow:"Seguir",videos:"Vídeos",reports:"Denúncias",publishAnnouncement:"Publicar anúncio",announcementTextLabel:"Texto do anúncio",uploadHint:"Escolha um vídeo para pré-visualizar. Publicar precisa de conta gratuita de backend (ver README).",signInHint:"Entre para curtir, comentar, seguir e enviar. Navegar é grátis como convidado.",adminHint:"Controles locais de demonstração. Moderação real fica no backend.",tapSound:"Toque para som",discover:"Descobrir",inbox:"Caixa de entrada",sounds:"Sons",trending:"Em alta",settings:"Configurações"},
  fr:{forYou:"Pour toi",following:"Abonnements",followers:"Abonnés",likes:"J'aime",home:"Accueil",upload:"Publier",admin:"Admin",profile:"Profil",signIn:"Se connecter",signOut:"Se déconnecter",comments:"Commentaires",post:"Envoyer",publish:"Publier",continue:"Continuer",notNow:"Pas maintenant",announcement:"Annonce",follow:"Suivre",videos:"Vidéos",reports:"Signalements",publishAnnouncement:"Publier l'annonce",announcementTextLabel:"Texte de l'annonce",uploadHint:"Choisis une vidéo pour l'aperçu. Publier demande un compte backend gratuit (voir README).",signInHint:"Connecte-toi pour aimer, commenter, suivre et publier. Navigation gratuite en invité.",adminHint:"Contrôles locaux de démo. Modération réelle sur le backend.",tapSound:"Touche pour le son",discover:"Découvrir",inbox:"Boîte de réception",sounds:"Sons",trending:"Tendances",settings:"Réglages"},
  de:{forYou:"Für dich",following:"Folge ich",followers:"Follower",likes:"Likes",home:"Start",upload:"Hochladen",admin:"Admin",profile:"Profil",signIn:"Anmelden",signOut:"Abmelden",comments:"Kommentare",post:"Posten",publish:"Veröffentlichen",continue:"Weiter",notNow:"Nicht jetzt",announcement:"Ankündigung",follow:"Folgen",videos:"Videos",reports:"Meldungen",publishAnnouncement:"Ankündigung veröffentlichen",announcementTextLabel:"Ankündigungstext",uploadHint:"Video zur Vorschau wählen. Veröffentlichen braucht ein kostenloses Backend-Konto (siehe README).",signInHint:"Anmelden zum Liken, Kommentieren, Folgen und Hochladen. Stöbern bleibt als Gast frei.",adminHint:"Lokale Demo-Steuerung. Echte Moderation läuft im Backend.",tapSound:"Tippen für Ton"},
  zh:{forYou:"推荐",following:"关注",followers:"粉丝",likes:"喜欢",home:"首页",upload:"上传",admin:"管理",profile:"主页",signIn:"登录",signOut:"退出",comments:"评论",post:"发布",publish:"发布",continue:"继续",notNow:"暂不",announcement:"公告",follow:"关注",videos:"视频",reports:"举报",publishAnnouncement:"发布公告",announcementTextLabel:"公告内容",uploadHint:"选择视频在此预览。发布需要免费后端账户（见 README）。",signInHint:"登录后可点赞、评论、关注和上传。访客浏览免费。",adminHint:"本地演示控制。真实审核在后端进行。",tapSound:"点击开启声音"},
  hi:{forYou:"आपके लिए",following:"फ़ॉलोइंग",followers:"फ़ॉलोअर्स",likes:"पसंद",home:"होम",upload:"अपलोड",admin:"एडमिन",profile:"प्रोफ़ाइल",signIn:"साइन इन",signOut:"साइन आउट",comments:"टिप्पणियाँ",post:"पोस्ट",publish:"प्रकाशित करें",continue:"जारी रखें",notNow:"अभी नहीं",announcement:"घोषणा",follow:"फ़ॉलो करें",videos:"वीडियो",reports:"रिपोर्ट",publishAnnouncement:"घोषणा प्रकाशित करें",announcementTextLabel:"घोषणा पाठ",uploadHint:"पूर्वावलोकन के लिए वीडियो चुनें। प्रकाशन के लिए मुफ़्त बैकएंड खाता चाहिए (README देखें)।",signInHint:"पसंद, टिप्पणी, फ़ॉलो और अपलोड के लिए साइन इन करें। अतिथि ब्राउज़िंग मुफ़्त है।",adminHint:"स्थानीय डेमो नियंत्रण। असली मॉडरेशन बैकएंड पर होता है।",tapSound:"आवाज़ के लिए टैप करें"},
  ar:{forYou:"لك",following:"أتابع",followers:"المتابِعون",likes:"الإعجابات",home:"الرئيسية",upload:"رفع",admin:"الإدارة",profile:"الملف",signIn:"تسجيل الدخول",signOut:"تسجيل الخروج",comments:"التعليقات",post:"نشر",publish:"نشر",continue:"متابعة",notNow:"ليس الآن",announcement:"إعلان",follow:"متابعة",videos:"الفيديوهات",reports:"البلاغات",publishAnnouncement:"نشر الإعلان",announcementTextLabel:"نص الإعلان",uploadHint:"اختر فيديو للمعاينة هنا. النشر يحتاج حسابًا مجانيًا للخادم (انظر README).",signInHint:"سجّل الدخول للإعجاب والتعليق والمتابعة والرفع. التصفح مجاني كضيف.",adminHint:"أدوات تجريبية محلية. الإشراف الحقيقي على الخادم.",tapSound:"اضغط للصوت"},
  ja:{forYou:"おすすめ",following:"フォロー中",followers:"フォロワー",likes:"いいね",home:"ホーム",upload:"アップロード",admin:"管理",profile:"プロフィール",signIn:"ログイン",signOut:"ログアウト",comments:"コメント",post:"投稿",publish:"公開",continue:"続ける",notNow:"今はしない",announcement:"お知らせ",follow:"フォロー",videos:"動画",reports:"通報",publishAnnouncement:"お知らせを公開",announcementTextLabel:"お知らせ文",uploadHint:"動画を選んでプレビュー。公開には無料バックエンドアカウントが必要です（README参照）。",signInHint:"いいね・コメント・フォロー・投稿にはログインが必要です。ゲスト閲覧は無料です。",adminHint:"ローカルデモ操作。本番のモデレーションはバックエンドで行います。",tapSound:"タップで音声オン"},
  ko:{forYou:"추천",following:"팔로잉",followers:"팔로워",likes:"좋아요",home:"홈",upload:"업로드",admin:"관리",profile:"프로필",signIn:"로그인",signOut:"로그아웃",comments:"댓글",post:"게시",publish:"게시",continue:"계속",notNow:"나중에",announcement:"공지",follow:"팔로우",videos:"동영상",reports:"신고",publishAnnouncement:"공지 게시",announcementTextLabel:"공지 내용",uploadHint:"미리보기할 동영상을 선택하세요. 게시는 무료 백엔드 계정이 필요합니다(README 참조).",signInHint:"좋아요, 댓글, 팔로우, 업로드는 로그인 후 가능합니다. 게스트 탐색은 무료입니다.",adminHint:"로컬 데모 컨트롤입니다. 실제 운영은 백엔드에서 합니다.",tapSound:"탭하여 소리 켜기"}
};

const store = {
  get(k, d) { try { const v = localStorage.getItem("kwiktok:" + k); return v ? JSON.parse(v) : d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem("kwiktok:" + k, JSON.stringify(v)); } catch { toast("Flash is not supported on this camera."); } }
};

let lang = store.get("lang", "en");
let user = store.get("user", null);               // {name} local demo session
let liked = new Set(store.get("liked", []));      // one like per user per video
let follows = new Set(store.get("follows", []));
let comments = store.get("comments", {});         // videoId -> [{who,text}]
let reports = store.get("reports", []);
let muted = true;
let currentVideoId = null;
let feedTab = "forYou";
let pendingAction = null;
let blockedAuthors = new Set(store.get("blocked", []));

const $ = (s) => document.querySelector(s);
const t = (k) => (I18N[lang] && I18N[lang][k]) || I18N.en[k] || k;

function applyLang() {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.querySelectorAll("[data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n); });
  $("#langSelect").value = lang;
  renderFeed();
}

function requireSignIn(action) {
  if (user) { action(); return; }
  pendingAction = action;
  $("#signInPrompt").hidden = false;
}

let authUser = null, authMode = "in";
const isUuid = (x) => /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(x || "");
let toastTimer = null;
function toast(msg) {
  const el = $("#toast"); if (!el) { alert(msg); return; }
  el.textContent = msg; el.hidden = false;
  clearTimeout(toastTimer); toastTimer = setTimeout(() => { el.hidden = true; }, 4200);
}
async function sbWrite(label, promise) {
  try { const { error } = await promise; if (error) throw error; return true; }
  catch (e) { toast(label + " saved on this phone only: " + (e.message || e)); return false; }
}

function likeCount(v) { return v.likes + (liked.has(v.id) ? 1 : 0); }

function toggleLike(v, card) {
  requireSignIn(() => {
    if (liked.has(v.id)) liked.delete(v.id); else { liked.add(v.id); playSound("like"); }
    store.set("liked", [...liked]);
    const btn = card.querySelector(".like-btn");
    btn.classList.toggle("liked", liked.has(v.id));
    btn.querySelector(".count").textContent = likeCount(v);
    updateStats();
    if (authUser && kwiktokSupabase && isUuid(v.id)) {
      sbWrite("Like", liked.has(v.id)
        ? kwiktokSupabase.from("likes").insert({ user_id: authUser.id, video_id: v.id })
        : kwiktokSupabase.from("likes").delete().eq("user_id", authUser.id).eq("video_id", v.id));
    }
  });
}

function heartPop(card) {
  const h = document.createElement("div");
  h.className = "heart-pop"; h.textContent = "❤️";
  card.appendChild(h);
  setTimeout(() => h.remove(), 750);
}

let localVideos = store.get("localVideos", []);
let remoteVideos = [];
function allVideos() { return [...remoteVideos, ...localVideos, ...SEED_VIDEOS]; }
function renderFeed() {
  const feed = $("#feed");
  feed.innerHTML = "";
  const feedVideos = allVideos().filter((v) => !blockedAuthors.has(v.author) && (feedTab === "forYou" || follows.has(v.author)));
  if (!feedVideos.length) feed.innerHTML = '<div class="empty-feed"><h2>Following</h2><p>Follow creators and their videos will appear here.</p></div>';
  feedVideos.forEach((v) => {
    const card = document.createElement("article");
    card.className = "card"; card.dataset.id = v.id;
    card.innerHTML = `
      <video src="${v.src}" loop playsinline muted preload="metadata"></video>
      ${muted ? `<div class="sound-hint">${t("tapSound")}</div>` : ""}
      <div class="meta">
        <div class="author">@${v.author} ${v.verified ? '<span class="k-badge small" title="Verified">K</span>' : ""}</div>
        <p></p>
        <button class="follow-btn ${follows.has(v.author) ? "following" : ""}">${follows.has(v.author) ? t("following") : t("follow")}</button>
      </div>
      <div class="actions">
        <button class="action like-btn ${liked.has(v.id) ? "liked" : ""}" aria-label="Like">
          <span class="icon">❤️</span><span class="count">${likeCount(v)}</span></button>
        <button class="action comment-btn" aria-label="Comments">
          <span class="icon">💬</span><span class="count">${(comments[v.id] || []).length}</span></button>
        <button class="action share-btn" aria-label="Share">
          <span class="icon">↗</span><span>Share</span></button>
        <button class="action report-btn" aria-label="Report">
          <span class="icon">⚑</span><span>Report</span></button>
      </div>`;
    card.querySelector(".meta p").textContent = v.caption;
    const video = card.querySelector("video");
    let lastTap = 0;
    video.addEventListener("click", () => {
      const now = Date.now();
      if (now - lastTap < 320) { heartPop(card); if (!liked.has(v.id)) toggleLike(v, card); }
      else if (muted) { muted = false; document.querySelectorAll(".sound-hint").forEach((e) => e.remove()); playVisible(); }
      else if (video.paused) playOnly(video); else video.pause();
      lastTap = now;
    });
    card.querySelector(".like-btn").addEventListener("click", () => { heartPop(card); toggleLike(v, card); });
    card.querySelector(".share-btn").addEventListener("click", () => openShare(v));
    card.querySelector(".comment-btn").addEventListener("click", () => openComments(v.id));
    card.querySelector(".report-btn").addEventListener("click", () => requireSignIn(() => {
      reports.push({ videoId: v.id, at: new Date().toISOString(), reason: "user report" });
      store.set("reports", reports); if(authUser&&kwiktokSupabase&&isUuid(v.id)) sbWrite("Report",kwiktokSupabase.from("reports").insert({reporter_id:authUser.id,video_id:v.id,reason:"user report"})); renderAdmin(); toast("Reported. Thank you — our team will review.");
    }));
    card.querySelector(".follow-btn").addEventListener("click", (e) => requireSignIn(() => {
      if (follows.has(v.author)) follows.delete(v.author); else follows.add(v.author);
      store.set("follows", [...follows]);
      e.target.textContent = follows.has(v.author) ? t("following") : t("follow");
      e.target.classList.toggle("following", follows.has(v.author));
      updateStats();
      if (authUser && kwiktokSupabase && isUuid(v.authorId)) {
        sbWrite("Follow", follows.has(v.author)
          ? kwiktokSupabase.from("follows").insert({ follower_id: authUser.id, following_id: v.authorId })
          : kwiktokSupabase.from("follows").delete().eq("follower_id", authUser.id).eq("following_id", v.authorId));
      }
    }));
    feed.appendChild(card);
  });
  observeCards();
}

/* Exactly one active audio/video at a time */
function playOnly(video) {
  document.querySelectorAll("#feed video").forEach((v) => {
    if (v !== video) { v.pause(); }
  });
  video.muted = muted;
  video.play().catch(() => {});
}
function playVisible() {
  const card = document.querySelector(`.card[data-id="${currentVideoId}"] video`);
  if (card) playOnly(card);
}
let observer;
function observeCards() {
  if (observer) observer.disconnect();
  observer = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      const video = e.target.querySelector("video");
      if (e.intersectionRatio >= 0.6) { currentVideoId = e.target.dataset.id; playOnly(video); }
      else video.pause();
    });
  }, { root: $("#feed"), threshold: [0.6] });
  document.querySelectorAll(".card").forEach((c) => observer.observe(c));
}

/* Comments (local until backend) */
let commentVideoId = null;
function openComments(id) {
  commentVideoId = id;
  renderComments();
  $("#commentDrawer").hidden = false;
}
function renderComments() {
  const list = $("#commentList");
  list.innerHTML = "";
  (comments[commentVideoId] || []).forEach((c) => {
    const li = document.createElement("li");
    const who = document.createElement("span"); who.className = "who"; who.textContent = c.who;
    li.append(who, document.createTextNode(c.text));
    list.appendChild(li);
  });
}
$("#commentClose").addEventListener("click", () => { $("#commentDrawer").hidden = true; });
$("#commentForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const text = $("#commentInput").value.trim();
  if (!text) return;
  requireSignIn(() => {
    (comments[commentVideoId] = comments[commentVideoId] || []).push({ who: user.name, text });
    store.set("comments", comments);
    $("#commentInput").value = "";
    renderComments(); renderFeed();
    if (authUser && kwiktokSupabase && isUuid(commentVideoId)) {
      sbWrite("Comment", kwiktokSupabase.from("comments").insert({ user_id: authUser.id, video_id: commentVideoId, body: text }));
    }
  });
});

/* Sign-in (real KwikTok account, free tier) */
function refreshUser() {
  $("#signInBtn").hidden = !!user;
  $("#signOutBtn").hidden = !user;
  $("#profileName").textContent = user ? user.name : "Guest";
  $("#profileAvatar").textContent = user ? user.name.trim()[0].toUpperCase() : "K";
  const phone = user?.phone || "";
  $("#profilePhone").hidden = !phone;
  $("#profilePhone").textContent = phone ? "📱 " + phone : "";
  $("#settingsPhoneRow").hidden = !phone;
  $("#settingsPhone").textContent = phone;
  updateStats();
}
function updateStats() {
  $("#statFollowing").textContent = follows.size;
  $("#statLikes").textContent = liked.size;
}
$("#signInBtn").addEventListener("click", () => requireSignIn(() => {}));
$("#signOutBtn").addEventListener("click", async () => {
  try { if (kwiktokSupabase) await kwiktokSupabase.auth.signOut(); } catch {}
  authUser = null; user = null; store.set("user", null); refreshUser(); toast("Signed out.");
});
$("#signInCancel").addEventListener("click", () => { $("#signInPrompt").hidden = true; pendingAction = null; hideOtp(); });
function setAuthMode(mode) {
  authMode = mode;
  hideOtp();
  $("#emailCodeBtn").hidden = mode !== "in";
  const up = mode === "up";
  ["#signInFirstName", "#signInLastName", "#signInUsername", "#signInPhone", "#signInPasswordConfirm"]
    .forEach((id) => { $(id).hidden = !up; });
  $("#signInConfirm").textContent = up ? "Create account" : "Sign in";
  $("#signInToggle").textContent = up ? "Already have an account? Sign in" : "New here? Create account";
  $("#signInEmail").placeholder = up ? "Email" : "Username or email";
  $("#signInEmail").autocomplete = up ? "email" : "username";
  $("#signInPassword").placeholder = up ? "Create password" : "Password";
  $("#signInPassword").autocomplete = up ? "new-password" : "current-password";
  $("#signInStatus").textContent = "";
}
$("#signInToggle").addEventListener("click", () => setAuthMode(authMode === "in" ? "up" : "in"));
async function saveProfile(auth, details = {}) {
  if (!kwiktokSupabase || !auth) return details.displayName || "";
  const meta = auth.user_metadata || {};
  const name = details.displayName || meta.display_name ||
    [details.firstName || meta.first_name, details.lastName || meta.last_name].filter(Boolean).join(" ") ||
    (auth.email || "KwikTok user").split("@")[0];
  const wanted = (details.username || meta.username || "").toLowerCase().replace(/[^a-z0-9._]/g, "").slice(0, 30);
  const username = wanted || ((name.toLowerCase().replace(/[^a-z0-9]+/g, "").slice(0, 20) || "kwiktok") + "-" + auth.id.slice(0, 6));
  const base = { id: auth.id, username, display_name: name };
  const phone = details.phone || meta.phone || "";
  const attempts = [
    { ...base, email: auth.email || details.email || null, ...(phone ? { phone } : {}),
      first_name: details.firstName || meta.first_name || null, last_name: details.lastName || meta.last_name || null },
    { ...base, email: auth.email || details.email || null, ...(phone ? { phone } : {}) },
    base
  ];
  let error = null;
  for (const row of attempts) {
    ({ error } = await kwiktokSupabase.from("profiles").upsert(row, { onConflict: "id" }));
    if (!error) break;
  }
  if (error) toast("Signed in, but profile save failed: " + error.message);
  return name;
}
async function applySession(session, details = {}) {
  authUser = session?.user || null;
  if (!authUser) { if (user && !user.id) { user = null; store.set("user", null); } refreshUser(); return; }
  const meta = authUser.user_metadata || {};
  let name = details.displayName || meta.display_name || "";
  let phone = (details.phone || "").trim() || meta.phone || "";
  let username = details.username || meta.username || "";
  try {
    let { data, error } = await kwiktokSupabase.from("profiles")
      .select("display_name,phone,username,email").eq("id", authUser.id).maybeSingle();
    if (error) ({ data } = await kwiktokSupabase.from("profiles").select("display_name,username").eq("id", authUser.id).maybeSingle());
    if (data?.display_name) name = data.display_name;
    if (!phone && data?.phone) phone = data.phone;
    if (!username && data?.username) username = data.username;
    if (!data?.display_name || details.username || details.phone) {
      name = await saveProfile(authUser, { ...details, displayName: name, phone, username }) || name;
    }
  } catch {}
  user = { id: authUser.id, email: authUser.email, name: name || "KwikTok user", phone, username };
  store.set("user", user); refreshUser(); refreshSecurity();
}

/* Email code verification (KwikTok code, no link needed) */
const KWIKTOK_URL = "https://kwiktok.github.io/KwikTok/";
let pendingOtp = null;
function hideOtp() {
  pendingOtp = null;
  const sec = $("#otpSection"); if (sec) sec.hidden = true;
  const code = $("#otpCode"); if (code) code.value = "";
}
function showOtp(email, type, details = {}) {
  pendingOtp = { email, type, details };
  $("#otpEmailLabel").textContent = email;
  $("#otpSection").hidden = false;
  $("#signInStatus").textContent = "Enter the code from your KwikTok email.";
  setTimeout(() => $("#otpCode").focus(), 50);
}
async function finishSignIn(session, details = {}) {
  await applySession(session, details);
  hideOtp();
  $("#signInPrompt").hidden = true; $("#signInStatus").textContent = "";
  toast("Welcome, " + user.name + " 🎉");
  if (pendingAction) { const a = pendingAction; pendingAction = null; a(); }
}
$("#otpBack").addEventListener("click", () => { hideOtp(); $("#signInStatus").textContent = ""; $("#signInEmail").focus(); });
$("#otpVerify").addEventListener("click", async () => {
  const status = $("#signInStatus"), btn = $("#otpVerify");
  const token = $("#otpCode").value.replace(/\D/g, "");
  if (!pendingOtp) { status.textContent = "Request a new KwikTok code first."; return; }
  if (token.length < 6 || token.length > 8) { status.textContent = "Enter the code from your email."; return; }
  if (!kwiktokSupabase) { status.textContent = "KwikTok is unreachable right now. Try again."; return; }
  btn.disabled = true; status.textContent = "Checking your code…";
  try {
    const { data, error } = await kwiktokSupabase.auth.verifyOtp({ email: pendingOtp.email, token, type: pendingOtp.type });
    if (error) throw error;
    if (!data.session) throw new Error("Code accepted, but no session. Sign in with your password.");
    await finishSignIn(data.session, pendingOtp.details || {});
  } catch (e) {
    status.textContent = "Code did not work: " + (e.message || e) + " Check the code or tap Resend code.";
  } finally { btn.disabled = false; }
});
$("#otpResend").addEventListener("click", async () => {
  const status = $("#signInStatus"), btn = $("#otpResend");
  if (!pendingOtp || !kwiktokSupabase) { status.textContent = "Request a new KwikTok code first."; return; }
  btn.disabled = true; status.textContent = "Sending a new code…";
  try {
    const res = pendingOtp.type === "signup"
      ? await kwiktokSupabase.auth.resend({ type: "signup", email: pendingOtp.email, options: { emailRedirectTo: KWIKTOK_URL } })
      : await kwiktokSupabase.auth.signInWithOtp({ email: pendingOtp.email, options: { shouldCreateUser: false, emailRedirectTo: KWIKTOK_URL } });
    if (res.error) {
      if (authMode === "in" && /confirm/i.test(res.error.message || "")) {
        showOtp(email, "signup", {});
        toast("Confirm your KwikTok account with the email code 📧");
        return;
      }
      throw res.error;
    }
    status.textContent = "New KwikTok code sent to " + pendingOtp.email + ".";
    toast("New code sent 📧");
  } catch (e) {
    status.textContent = "Could not resend: " + (e.message || e);
  } finally { btn.disabled = false; }
});
$("#emailCodeBtn").addEventListener("click", async () => {
  const status = $("#signInStatus"), btn = $("#emailCodeBtn");
  const identifier = $("#signInEmail").value.trim();
  if (!kwiktokSupabase) { status.textContent = "KwikTok is unreachable right now. Try again."; return; }
  if (!identifier) { status.textContent = "Enter your username or email first, then tap Email me a code."; return; }
  btn.disabled = true; status.textContent = "Sending your KwikTok code…";
  try {
    let email = identifier;
    if (!identifier.includes("@")) {
      const { data, error } = await kwiktokSupabase.from("profiles")
        .select("email").eq("username", identifier.toLowerCase().replace(/^@/, "")).maybeSingle();
      if (error || !data?.email) throw new Error("Username not found. Try your email instead.");
      email = data.email;
    }
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) throw new Error("Enter a valid email.");
    const { error } = await kwiktokSupabase.auth.signInWithOtp({ email, options: { shouldCreateUser: false, emailRedirectTo: KWIKTOK_URL } });
    if (error) throw error;
    showOtp(email, "email", {});
    toast("KwikTok code sent 📧");
  } catch (e) {
    status.textContent = e.message || "Could not send a code. Try again.";
  } finally { btn.disabled = false; }
});
$("#signInConfirm").addEventListener("click", async () => {
  const firstName = $("#signInFirstName").value.trim();
  const lastName = $("#signInLastName").value.trim();
  const username = $("#signInUsername").value.trim().toLowerCase().replace(/^@/, "");
  const phone = $("#signInPhone").value.trim();
  const identifier = $("#signInEmail").value.trim();
  const password = $("#signInPassword").value;
  const confirm = $("#signInPasswordConfirm").value;
  const status = $("#signInStatus");
  const displayName = [firstName, lastName].filter(Boolean).join(" ");
  if (!kwiktokSupabase) { // CDN/offline fallback: local-only session
    user = { name: displayName || username || identifier || "KwikTok user", phone, username }; store.set("user", user);
    $("#signInPrompt").hidden = true; refreshUser();
    toast("Backend unreachable — signed in on this phone only.");
    if (pendingAction) { const a = pendingAction; pendingAction = null; a(); }
    return;
  }
  if (authMode === "up") {
    if (!firstName || !lastName) { status.textContent = "Enter your first name and last name."; return; }
    if (!/^[a-z0-9._]{3,30}$/.test(username)) { status.textContent = "Username: 3-30 letters, numbers, dot or underscore."; return; }
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(identifier)) { status.textContent = "Enter a valid email."; return; }
    if (phone && phone.replace(/\D/g, "").length < 7) { status.textContent = "Check the phone number, or leave it empty."; return; }
    if (password.length < 6) { status.textContent = "Password needs at least 6 characters."; return; }
    if (password !== confirm) { status.textContent = "Passwords do not match. Try again."; return; }
  } else if (!identifier || !password) { status.textContent = "Enter your username or email, and password."; return; }
  const btn = $("#signInConfirm"); btn.disabled = true; status.textContent = "Please wait…";
  try {
    let email = identifier;
    if (authMode === "in" && !identifier.includes("@")) {
      const { data, error } = await kwiktokSupabase.from("profiles")
        .select("email").eq("username", identifier.toLowerCase().replace(/^@/, "")).maybeSingle();
      if (error || !data?.email) throw new Error("Username not found. Try your email instead.");
      email = data.email;
    }
    const details = { firstName, lastName, username, phone, email, displayName };
    const res = authMode === "up"
      ? await kwiktokSupabase.auth.signUp({ email, password, options: { emailRedirectTo: KWIKTOK_URL, data: {
          display_name: displayName, first_name: firstName, last_name: lastName, username,
          ...(phone ? { phone } : {}) } } })
      : await kwiktokSupabase.auth.signInWithPassword({ email, password });
    if (res.error) {
      if (authMode === "in" && /confirm/i.test(res.error.message || "")) {
        showOtp(email, "signup", {});
        toast("Confirm your KwikTok account with the email code 📧");
        return;
      }
      throw res.error;
    }
    if (!res.data.session) { showOtp(email, "signup", details); toast("KwikTok code sent to your email 📧"); return; }
    await finishSignIn(res.data.session, authMode === "up" ? details : {});
  } catch (e) {
    status.textContent = e.message || "Sign-in failed. Try again.";
    toast("Sign-in failed: " + (e.message || e));
  } finally { btn.disabled = false; }
});

/* Security settings: Face ID/passkey (WebAuthn) + 2-step (authenticator TOTP), free */
let mfaFactorId = null;
function refreshSecurity() {
  const hasPasskey = !!store.get("passkey", null);
  const btn = $("#faceIdBtn"); if (!btn) return;
  btn.textContent = hasPasskey ? "On ✓ Turn off" : "Enable";
  btn.setAttribute("aria-pressed", String(hasPasskey));
  if (!window.PublicKeyCredential) $("#faceIdStatus").textContent = "Face ID / passkey is not supported in this browser.";
  else if (hasPasskey) $("#faceIdStatus").textContent = "Passkey registered on this device. Server passkey login comes with the next backend step.";
}
$("#faceIdBtn").addEventListener("click", async () => {
  const status = $("#faceIdStatus");
  if (store.get("passkey", null)) { store.set("passkey", null); refreshSecurity(); toast("Face ID / passkey turned off on this device."); return; }
  if (!authUser || !user) { status.textContent = "Sign in first, then enable Face ID / passkey."; requireSignIn(() => {}); return; }
  if (!window.PublicKeyCredential || !navigator.credentials?.create) { status.textContent = "Face ID / passkey is not supported in this browser."; return; }
  try {
    const cred = await navigator.credentials.create({ publicKey: {
      challenge: crypto.getRandomValues(new Uint8Array(32)),
      rp: { name: "KwikTok", id: location.hostname },
      user: { id: new TextEncoder().encode(authUser.id), name: user.email || user.username || "kwiktok",
        displayName: user.name || "KwikTok user" },
      pubKeyCredParams: [{ type: "public-key", alg: -7 }, { type: "public-key", alg: -257 }],
      authenticatorSelection: { authenticatorAttachment: "platform", userVerification: "preferred" },
      timeout: 60000
    }});
    store.set("passkey", { id: cred.id, created: Date.now() });
    refreshSecurity(); toast("Face ID / passkey enabled on this device ✓");
  } catch (e) { status.textContent = "Face ID / passkey setup cancelled or failed: " + (e.message || e); }
});
$("#twoStepBtn").addEventListener("click", async () => {
  const status = $("#twoStepStatus");
  if (!authUser || !kwiktokSupabase) { status.textContent = "Sign in first, then set up 2-step verification."; requireSignIn(() => {}); return; }
  if (!kwiktokSupabase.auth.mfa?.enroll) { status.textContent = "2-step (TOTP) is not available in this app version yet."; return; }
  try {
    status.textContent = "Setting up 2-step…";
    const { data, error } = await kwiktokSupabase.auth.mfa.enroll({ factorType: "totp", friendlyName: "KwikTok" });
    if (error) throw error;
    mfaFactorId = data.id;
    $("#twoStepSetup").hidden = false;
    const qr = data.totp?.qr_code || "";
    $("#twoStepQr").hidden = !qr; if (qr) $("#twoStepQr").src = qr;
    $("#twoStepSecret").textContent = data.totp?.secret ? "Secret key: " + data.totp.secret : "";
    status.textContent = "Scan the QR code, then enter the 6-digit code to finish.";
  } catch (e) { status.textContent = "2-step setup failed: " + (e.message || e); }
});
$("#twoStepVerify").addEventListener("click", async () => {
  const status = $("#twoStepStatus"), code = $("#twoStepCode").value.trim();
  if (!mfaFactorId || code.length !== 6) { status.textContent = "Enter the 6-digit code from your authenticator app."; return; }
  try {
    const ch = await kwiktokSupabase.auth.mfa.challenge({ factorId: mfaFactorId });
    if (ch.error) throw ch.error;
    const v = await kwiktokSupabase.auth.mfa.verify({ factorId: mfaFactorId, challengeId: ch.data.id, code });
    if (v.error) throw v.error;
    $("#twoStepSetup").hidden = true;
    status.textContent = "2-step verification is ON ✓ Free authenticator code, no SMS.";
    toast("2-step verification on ✓");
  } catch (e) { status.textContent = "Code did not verify: " + (e.message || e); }
});
refreshSecurity();
async function loadRemoteVideos() {
  if (!kwiktokSupabase) return;
  try {
    const { data, error } = await kwiktokSupabase.from("videos")
      .select("id,author_id,title,video_url,created_at").order("created_at", { ascending: false }).limit(50);
    if (error) throw error;
    if (!data?.length) return; // keep seed videos
    const authorIds = [...new Set(data.map((v) => v.author_id).filter(Boolean))];
    const { data: profs } = await kwiktokSupabase.from("profiles")
      .select("id,username,display_name,is_verified").in("id", authorIds);
    const byId = Object.fromEntries((profs || []).map((x) => [x.id, x]));
    const { data: likeRows } = await kwiktokSupabase.from("likes").select("video_id").in("video_id", data.map((v) => v.id));
    const likeCounts = {}; (likeRows || []).forEach((r) => { likeCounts[r.video_id] = (likeCounts[r.video_id] || 0) + 1; });
    remoteVideos = data.filter((v) => v.video_url).map((v) => ({
      id: v.id, authorId: v.author_id,
      author: byId[v.author_id]?.username || "kwiktok",
      name: byId[v.author_id]?.display_name || "KwikTok user",
      verified: !!byId[v.author_id]?.is_verified,
      caption: v.title || "KwikTok video", src: v.video_url, likes: likeCounts[v.id] || 0
    }));
    if (remoteVideos.length) renderFeed();
  } catch (e) { toast("Could not load online videos — showing seed videos."); }
}
if (kwiktokSupabase) {
  kwiktokSupabase.auth.getSession().then(({ data }) => applySession(data.session)).catch(() => {});
  kwiktokSupabase.auth.onAuthStateChange((_e, session) => { if (!session) applySession(null); });
  loadRemoteVideos(); kwiktokSupabase.from("announcements").select("body").eq("active",true).order("created_at",{ascending:false}).limit(1).then(({data})=>{if(data?.[0]?.body)showAnnouncement(data[0].body);}).catch(()=>{});
}

/* Views */
function showView(name) {
  $("#feed").hidden = name !== "feed";
  $("#discoverView").hidden = name !== "discover";
  $("#soundsView").hidden = name !== "sounds";
  $("#createView").hidden = name !== "create";
  $("#liveSetupView").hidden = name !== "liveSetup";
  $("#liveRoomView").hidden = name !== "liveRoom";
  $("#inboxView").hidden = name !== "inbox";
  const cv=$("#chatView"); if(cv) cv.hidden = name !== "chat";
  $("#settingsView").hidden = name !== "settings";
  $("#adminView").hidden = name !== "admin";
  $("#profileView").hidden = name !== "profile";
  $("#walletView").hidden = name !== "wallet";
  $("#peopleView").hidden = name !== "people";
  $("#topbar").hidden = ["create","liveRoom"].includes(name);
  $("#bottomNav").hidden = ["create","liveRoom"].includes(name);
  if (name !== "create" && name !== "liveSetup" && name !== "liveRoom") stopCamera();
  if (name === "discover") renderDiscover();
  if (name === "sounds") renderSounds();
  if (name === "inbox") renderInbox();
  if (name === "profile") { renderProfileGrid(); renderWallet(); }
  if (name === "wallet") renderWallet();
  if (name === "people") renderPeople(peopleTab);
  if (name === "settings") $("#settingsLang").textContent = $("#langSelect").selectedOptions[0].textContent;
  document.querySelectorAll("#bottomNav button").forEach((b) => b.classList.toggle("active", b.dataset.view === name));
  if (name !== "feed") document.querySelectorAll("#feed video").forEach((v) => v.pause());
  else playVisible();
  if (name === "admin") renderAdmin();
}
document.querySelectorAll("#bottomNav button").forEach((b) =>
  b.addEventListener("click", () => {
    if (b.dataset.view === "create") requireSignIn(() => { showView("create"); startCamera(); });
    else showView(b.dataset.view);
  }));

/* Announcement + admin (local demo) */
function showAnnouncement(text) {
  if (!text) { $("#announcement").hidden = true; return; }
  $("#announcementText").textContent = text;
  $("#announcement").hidden = false;
}
$("#announcementClose").addEventListener("click", () => { $("#announcement").hidden = true; });
$("#adminPublishAnnouncement").addEventListener("click", async () => {
  const text = $("#adminAnnouncement").value.trim(); if (!text) { toast("Write an announcement first."); return; }
  store.set("announcement", text); showAnnouncement(text);
  if (kwiktokSupabase && authUser) { const {error}=await kwiktokSupabase.from("announcements").insert({body:text,active:true}); toast(error ? "Saved on this phone: "+error.message : "Announcement published ✓"); }
});
function renderAdmin() {
  const rl = $("#reportList"); rl.innerHTML = reports.length ? "" : "<li>No reports</li>";
  reports.forEach((r) => { const li = document.createElement("li"); li.textContent = `${r.videoId} — ${r.reason} — ${r.at}`; rl.appendChild(li); });
  const vl = $("#adminVideoList"); vl.innerHTML = "";
  allVideos().forEach((v) => { const li = document.createElement("li"); li.textContent = `${v.id} · @${v.author} · ${likeCount(v)} likes`; vl.appendChild(li); });
}

$("#langSelect").addEventListener("change", (e) => { lang = e.target.value; store.set("lang", lang); applyLang(); });

applyLang();
refreshUser();
showAnnouncement(store.get("announcement", "Welcome to KwikTok — Dah-Master Studios"));

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("sw.js").catch(() => {});
}

/* ===== Discover / Sounds / Inbox / Profile grid ===== */
const TRENDS = ["#kwiktok", "#dancehall", "#dahmaster", "#live", "#comedy", "#music"];
const SOUNDS = [
  { name: "Island Vibe — it's Davincci", uses: "Dah-Master" },
  { name: "DEMON TIME — it's Davincci", uses: "Dah-Master" },
  { name: "Original sound — Dah-Master Studios", uses: "Dah-Master" },
  { name: "Dancehall riddim 2026", uses: "KwikTok" }
];
let blocked = blockedAuthors;
let profileTab = "videos";

function tile(v) {
  const b = document.createElement("button");
  b.className = "tile";
  b.innerHTML = `<video src="${v.src}" muted playsinline preload="metadata"></video><span>❤️ ${likeCount(v)}</span>`;
  b.addEventListener("click", () => { feedTab="forYou"; showView("feed"); renderFeed(); document.querySelector(`.card[data-id="${v.id}"]`)?.scrollIntoView(); });
  return b;
}
function renderDiscover() {
  const q = ($("#searchInput").value || "").toLowerCase();
  const chips = $("#trendChips"); chips.innerHTML = "";
  TRENDS.forEach((tag) => {
    const c = document.createElement("button"); c.className = "chip"; c.textContent = tag;
    c.addEventListener("click", () => { $("#searchInput").value = tag.replace("#", ""); renderDiscover(); });
    chips.appendChild(c);
  });
  const grid = $("#discoverGrid"); grid.innerHTML = "";
  const hits = allVideos().filter((v) => !blocked.has(v.author) &&
    (!q || (v.caption + v.author + v.name).toLowerCase().includes(q)));
  hits.forEach((v) => grid.appendChild(tile(v)));
  $("#discoverEmpty").hidden = hits.length > 0;
}
$("#searchInput").addEventListener("input", renderDiscover);
$("#soundsBtn").addEventListener("click", () => showView("sounds"));
function renderSounds() {
  const list = $("#soundList"); list.innerHTML = "";
  SOUNDS.forEach((s) => {
    const li = document.createElement("li"); li.className = "sound-row";
    li.innerHTML = `<span>🎵 <strong></strong><br><span class="muted">${s.uses}</span></span>`;
    li.querySelector("strong").textContent = s.name;
    const use = document.createElement("button"); use.className = "primary"; use.textContent = "Use sound";
    use.addEventListener("click", () => requireSignIn(() => { showView("create"); startCamera(); $("#postCaption").value = "🎵 " + s.name + " "; toast("Sound selected: " + s.name); }));
    li.appendChild(use); list.appendChild(li);
  });
}
function renderInbox() {
  const items = store.get("inbox", []);
  const list = $("#inboxList"); list.innerHTML = items.length ? "" : '<li class="muted">No notifications yet. Likes, comments and followers will appear here.</li>';
  items.forEach((n) => { const li=document.createElement("li"); li.textContent=(n.icon||"🔔")+" "+n.text+" · "+(n.when||""); list.appendChild(li); });
  const badge=$("#inboxBadge"); badge.textContent=items.length; badge.hidden=items.length===0;
}
function renderProfileGrid() {
  const grid = $("#profileGrid"); grid.innerHTML = "";
  const mine = profileTab === "liked"
    ? allVideos().filter((v) => liked.has(v.id))
    : allVideos().filter((v) => v.author === "itsdavincci" || v.mine);
  if (!mine.length) grid.innerHTML = '<p class="muted">Nothing here yet.</p>';
  mine.forEach((v) => grid.appendChild(tile(v)));
}
document.querySelectorAll(".ptab").forEach((b) => b.addEventListener("click", () => {
  profileTab = b.dataset.ptab;
  document.querySelectorAll(".ptab").forEach((x) => x.classList.toggle("active", x === b));
  renderProfileGrid();
}));
$("#settingsBtn").addEventListener("click", () => showView("settings"));
$("#settingsAdmin").addEventListener("click", () => { if (user?.email !== "kwiktokapp@gmail.com") { toast("Admin is for the app owner account only."); return; } showView("admin"); });
document.querySelectorAll("[data-back]").forEach((b) =>
  b.addEventListener("click", () => showView(b.dataset.back)));
function setFeedTab(tab){feedTab=tab;$("#tabForYou").classList.toggle("active",tab==="forYou");$("#tabFollowing").classList.toggle("active",tab==="following");showView("feed");renderFeed();}
$("#tabForYou").addEventListener("click",()=>setFeedTab("forYou"));
$("#tabFollowing").addEventListener("click",()=>setFeedTab("following"));
$("#tabLive").addEventListener("click", () => requireSignIn(() => { showView("liveSetup"); startCamera($("#liveSetupPreview")); }));

/* ===== Share sheet / Duet / Stitch / Report / Block ===== */
let shareVideo = null;
function openShare(v) { shareVideo = v; $("#shareStatus").textContent = ""; $("#shareSheet").hidden = false; }
$("#shareClose").addEventListener("click", () => { $("#shareSheet").hidden = true; });
document.querySelectorAll("[data-share]").forEach((b) => b.addEventListener("click", async () => {
  const url = location.href.split("#")[0] + "#video=" + (shareVideo ? shareVideo.id : "");
  const kind = b.dataset.share;
  if (kind === "copy") {
    try { await navigator.clipboard.writeText(url); $("#shareStatus").textContent = "Link copied."; }
    catch { $("#shareStatus").textContent = url; }
  } else if (kind === "whatsapp") window.open("https://wa.me/?text=" + encodeURIComponent(url), "_blank");
  else if (kind === "x") window.open("https://twitter.com/intent/tweet?url=" + encodeURIComponent(url), "_blank");
  else if (kind === "facebook") window.open("https://www.facebook.com/sharer/sharer.php?u=" + encodeURIComponent(url), "_blank");
  else if (kind === "duet" || kind === "stitch") {
    $("#shareSheet").hidden = true;
    requireSignIn(() => { showView("create"); startCamera();
      $("#postStatus").textContent = (kind === "duet" ? "Duet" : "Stitch") + " with @" + shareVideo.author + " — record your side."; });
  } else if (kind === "report") requireSignIn(() => {
    reports.push({ videoId: shareVideo.id, at: new Date().toISOString(), reason: "share-sheet report" });
    store.set("reports", reports); $("#shareStatus").textContent = "Reported. Thank you.";
  });
  else if (kind === "block") requireSignIn(() => {
    blocked.add(shareVideo.author); store.set("blocked", [...blocked]);
    $("#shareSheet").hidden = true; renderFeed();
    toast("Blocked @" + shareVideo.author + ". You will not see their videos.");
  });
}));

/* ===== Create camera (real getUserMedia + MediaRecorder) ===== */
let camStream = null, facing = "user", flashOn = false, timerSecs = 0;
let speed = 1, currentFilter = "none", beauty = 0, smoothLevel = 0;
let recorder = null, recordedChunks = [], recordedBlob = null, recordStart = 0, recordTick = null;
const FILTERS = [
  ["None", "none"], ["Vivid", "saturate(1.6) contrast(1.1)"], ["Warm", "sepia(.45) saturate(1.3)"],
  ["Cool", "hue-rotate(18deg) saturate(1.2)"], ["Mono", "grayscale(1) contrast(1.15)"],
  ["Glow", "brightness(1.15) saturate(1.25)"], ["Vintage", "sepia(.7) contrast(.95) brightness(1.05)"]
];
function applyCameraLook() {
  const beautyCss = beauty ? ` brightness(${1 + beauty / 500}) contrast(${1 - beauty / 900}) saturate(${1 + beauty / 600})` : "";
  const smoothCss = smoothLevel ? ` blur(${smoothLevel * 0.6}px) brightness(${1 + smoothLevel * 0.05}) contrast(${1 - smoothLevel * 0.04}) saturate(${1 + smoothLevel * 0.08})` : "";
  ["#cameraPreview", "#liveSetupPreview", "#liveHostVideo"].forEach((sel) => {
    const el = $(sel); if (el) el.style.filter = (currentFilter === "none" ? "" : currentFilter) + beautyCss + smoothCss;
  });
}
async function startCamera(target) {
  const preview = target || $("#cameraPreview");
  stopCamera();
  try {
    try {
      camStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: facing, width: { ideal: 1440 }, height: { ideal: 2560 }, frameRate: { ideal: 60 } },
        audio: true
      });
    } catch {
      camStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: facing }, audio: false });
    }
    preview.srcObject = camStream;
    preview.muted = true; preview.playsInline = true;
    await preview.play().catch(() => {});
    const tr = camStream.getVideoTracks()[0], st = tr && tr.getSettings ? tr.getSettings() : {};
    const q = $("#camQuality"); if (q && st.width) q.textContent = st.width + "×" + st.height + (st.height >= 2160 ? " 4K" : st.height >= 1440 ? " 2K" : " HD");
    if (preview === $("#cameraPreview")) $("#cameraFallback").hidden = true;
    applyCameraLook();
  } catch (err) {
    if (preview === $("#cameraPreview")) $("#cameraFallback").hidden = false;
  }
}
function stopCamera() {
  if (camStream) { camStream.getTracks().forEach((tr) => tr.stop()); camStream = null; }
}
$("#camRetry")?.addEventListener("click", () => startCamera());
$("#camClose").addEventListener("click", () => showView("feed"));
$("#flipBtn").addEventListener("click", () => { facing = facing === "user" ? "environment" : "user"; startCamera(); });
$("#flashBtn").addEventListener("click", async (e) => {
  flashOn = !flashOn; e.currentTarget.classList.toggle("on", flashOn);
  const track = camStream && camStream.getVideoTracks()[0];
  if (!(track && track.getCapabilities && track.getCapabilities().torch)) { toast("Flash is not supported on this camera."); flashOn=false; e.currentTarget.classList.remove("on"); return; }
  if (track) {
    try { await track.applyConstraints({ advanced: [{ torch: flashOn }] }); } catch { toast("Flash is not supported on this camera."); }
  }
});
$("#timerBtn").addEventListener("click", () => {
  timerSecs = timerSecs === 0 ? 3 : timerSecs === 3 ? 10 : 0;
  $("#timerLabel").textContent = timerSecs ? timerSecs + "s" : "Timer";
});
$("#speedBtn").addEventListener("click", () => {
  const speeds = [0.5, 1, 2, 3];
  speed = speeds[(speeds.indexOf(speed) + 1) % speeds.length];
  $("#speedLabel").textContent = speed + "x";
});
const BACKGROUNDS = [["No bg",""],["Living room","linear-gradient(180deg,#f6d365,#b5651d 55%,#5b3413)"],["Balcony","linear-gradient(180deg,#87ceeb 0 45%,#f7c873 46% 60%,#8b5a2b 61%)"],["Forest","linear-gradient(180deg,#a8e063 0 35%,#2e7d32 36% 75%,#1b4332)"],["Disco neon","linear-gradient(160deg,#12002f,#7209b7 40%,#f72585 75%,#4cc9f0)"],["Beach","linear-gradient(180deg,#4cc9f0 0 40%,#ffe8a3 41% 70%,#f4a261)"],["City night","linear-gradient(180deg,#0b0b2a 0 55%,#23235f 56% 80%,#f72585)"],["Studio","linear-gradient(180deg,#3a3a4a,#14141f 70%)"],["Sunset","linear-gradient(160deg,rgba(255,94,98,.9),rgba(255,195,113,.9))"],["Ocean","linear-gradient(160deg,#0077b6,#00b4d8)"],["Gold","linear-gradient(160deg,#d4af37,#7a5c00)"],["Jungle","linear-gradient(160deg,#1b5e20,#9ccc65)"]];
function buildFilterTray() {
  const tray = $("#filterTray"); tray.innerHTML = "";
  BACKGROUNDS.forEach(([name, bg]) => {
    const b = document.createElement("button"); b.textContent = "🌆 " + name;
    b.addEventListener("click", () => { document.querySelectorAll(".bg-overlay").forEach((o) => { o.style.background = bg; o.style.backgroundSize = "cover"; o.style.backgroundPosition = "center"; o.style.mixBlendMode = bg ? "soft-light" : ""; o.style.opacity = bg ? "0.85" : "0"; }); });
    tray.appendChild(b);
  });
  const up = document.createElement("button"); up.textContent = "🖼 Upload my background";
  up.addEventListener("click", () => $("#bgUpload")?.click()); tray.appendChild(up);
  FILTERS.forEach(([name, css]) => {
    const b = document.createElement("button"); b.textContent = name;
    b.classList.toggle("on", currentFilter === css);
    b.addEventListener("click", () => { currentFilter = css; applyCameraLook(); buildFilterTray(); });
    tray.appendChild(b);
  });
}
$("#filterBtn").addEventListener("click", () => { buildFilterTray(); $("#filterTray").hidden = !$("#filterTray").hidden; $("#beautyTray").hidden = true; });
$("#effectsBtn").addEventListener("click", () => { const tray=$("#filterTray"); tray.innerHTML=""; ["✨","🔥","❤️","⭐","🌺","👑"].forEach((e)=>{const b=document.createElement("button");b.className="chip";b.textContent=e;b.addEventListener("click",()=>{let s=$("#effectSticker");if(!s){s=document.createElement("div");s.id="effectSticker";s.className="effect-sticker";$("#createView").appendChild(s);}s.textContent=e;s.hidden=false;});tray.appendChild(b);}); const off=document.createElement("button");off.className="chip";off.textContent="Off";off.addEventListener("click",()=>{const s=$("#effectSticker");if(s)s.hidden=true;});tray.appendChild(off); tray.hidden=false; $("#beautyTray").hidden=true; });
document.querySelectorAll("[data-smooth]").forEach((b) => b.addEventListener("click", () => { smoothLevel = (smoothLevel + 1) % 4; b.textContent = smoothLevel ? "🧴 Smooth " + smoothLevel : "🧴 Smooth"; applyCameraLook(); }));
$("#bgUpload")?.addEventListener("change", (e) => { const f = e.target.files[0]; if (!f) return; const url = URL.createObjectURL(f); document.querySelectorAll(".bg-overlay").forEach((o) => { o.style.background = `url(${url}) center/cover no-repeat`; o.style.mixBlendMode = "soft-light"; o.style.opacity = "0.9"; }); });
$("#smoothBtn")?.addEventListener("click", (e) => { smoothLevel = (smoothLevel + 1) % 4; e.currentTarget.querySelector("span").textContent = smoothLevel ? "Smooth " + smoothLevel : "Smooth"; e.currentTarget.classList.toggle("on", !!smoothLevel); applyCameraLook(); });
$("#beautyBtn").addEventListener("click", () => { $("#beautyTray").hidden = !$("#beautyTray").hidden; $("#filterTray").hidden = true; });
$("#beautyRange").addEventListener("input", (e) => { beauty = Number(e.target.value); applyCameraLook(); });
$("#uploadBtn").addEventListener("click", () => $("#uploadInput").click());
$("#uploadInput").addEventListener("change", (e) => {
  const file = e.target.files[0]; if (!file) return;
  recordedBlob = file;
  $("#recordedPreview").src = URL.createObjectURL(file);
  $("#postPanel").hidden = false;
});
function fmtTime(ms) { const s = Math.floor(ms / 1000); return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); }
$("#recordBtn").addEventListener("click", () => {
  if (recorder && recorder.state === "recording") { recorder.stop(); return; }
  const begin = () => {
    if (!camStream) { $("#cameraFallback").hidden = false; return; }
    recordedChunks = [];
    const mime = ["video/webm;codecs=vp9,opus", "video/webm", "video/mp4"]
      .find((m) => window.MediaRecorder && MediaRecorder.isTypeSupported(m));
    recorder = new MediaRecorder(camStream, mime ? { mimeType: mime } : undefined);
    recorder.ondataavailable = (e) => { if (e.data.size) recordedChunks.push(e.data); };
    recorder.onstop = () => {
      clearInterval(recordTick);
      $("#recordBtn").classList.remove("recording");
      $("#recordTimer").hidden = true;
      recordedBlob = new Blob(recordedChunks, { type: recorder.mimeType || "video/webm" });
      const preview = $("#recordedPreview");
      preview.src = URL.createObjectURL(recordedBlob);
      preview.playbackRate = speed;
      $("#postPanel").hidden = false;
    };
    recorder.start();
    recordStart = Date.now();
    $("#recordBtn").classList.add("recording");
    $("#recordTimer").hidden = false;
    recordTick = setInterval(() => { $("#recordTimer").textContent = "● " + fmtTime(Date.now() - recordStart); }, 250);
  };
  if (timerSecs) { $("#recordTimer").hidden = false; $("#recordTimer").textContent = timerSecs;
    let n = timerSecs;
    const cd = setInterval(() => { n -= 1; $("#recordTimer").textContent = n || "● 0:00"; if (!n) { clearInterval(cd); begin(); } }, 1000);
  } else begin();
});
$("#discardBtn").addEventListener("click", () => { recordedBlob = null; $("#postPanel").hidden = true; });
$("#postBtn").addEventListener("click", () => requireSignIn(async () => {
  if (!recordedBlob) return;
  const caption = $("#postCaption").value.trim() || "New KwikTok video 🔥";
  const btn = $("#postBtn"); btn.disabled = true;
  const finishLocal = (msg) => {
    const v = { id: "local-" + Date.now(), author: "itsdavincci", name: user.name,
      verified: false, mine: true, caption, src: URL.createObjectURL(recordedBlob), likes: 0 };
    localVideos = [v, ...localVideos];
    store.set("localVideos", localVideos.filter((x) => !x.src.startsWith("blob:")));
    $("#postPanel").hidden = true; $("#postStatus").textContent = "";
    showView("feed"); renderFeed(); if (msg) toast(msg);
  };
  try {
    if (!authUser || !kwiktokSupabase) { finishLocal("Posted on this phone only — sign in with email to publish online."); return; }
    $("#postStatus").textContent = "Uploading to KwikTok…";
    const ext = (recordedBlob.name?.split(".").pop() || recordedBlob.type.split("/")[1] || "mp4").replace(/[^a-z0-9]/gi, "").slice(0, 5) || "mp4";
    const path = authUser.id + "/" + Date.now() + "." + ext;
    const up = await kwiktokSupabase.storage.from("videos")
      .upload(path, recordedBlob, { contentType: recordedBlob.type || "video/mp4", upsert: false });
    if (up.error) throw up.error;
    const videoUrl = kwiktokSupabase.storage.from("videos").getPublicUrl(path).data.publicUrl;
    const ins = await kwiktokSupabase.from("videos")
      .insert({ author_id: authUser.id, title: caption, video_url: videoUrl }).select().single();
    if (ins.error) throw ins.error;
    remoteVideos = [{ id: ins.data.id, authorId: authUser.id, author: user.name.toLowerCase().replace(/[^a-z0-9]+/g, "") || "kwiktok",
      name: user.name, verified: false, mine: true, caption, src: videoUrl, likes: 0 }, ...remoteVideos];
    $("#postPanel").hidden = true; $("#postStatus").textContent = "";
    showView("feed"); renderFeed(); toast("Published online 🎉 Everybody can see it now.");
  } catch (e) {
    $("#postStatus").textContent = "";
    finishLocal("Online upload failed: " + (e.message || e) + " Posted on this phone only.");
  } finally { btn.disabled = false; }
}));

/* ===== LIVE (real local camera + full room UI; broadcast needs backend) ===== */
let liveTimer = null, viewers = 0;
const GIFTS = [["🌹","Rose",1],["❤️","Heart",5],["🎵","Music note",10],["💎","Diamond",30],["👑","Crown",50],["🦁","Lion",299],["🚀","Rocket",500],["🏰","Castle",1000]];
$("#goLiveBtn").addEventListener("click", () => { showView("liveSetup"); startCamera($("#liveSetupPreview")); });
$("#liveCover").addEventListener("change", (e) => {
  const f = e.target.files[0]; if (!f) return;
  const img = $("#liveCoverPreview"); img.src = URL.createObjectURL(f); img.hidden = false;
});
function floatHeart() {
  const h = document.createElement("span");
  h.className = "float-heart";
  h.textContent = ["❤️", "💙", "💜", "🔥"][Math.floor(Math.random() * 4)];
  h.style.right = Math.random() * 34 + "px";
  $("#liveHearts").appendChild(h);
  setTimeout(() => h.remove(), 3100);
}
function addLiveComment(who, text) {
  const li = document.createElement("li");
  const w = document.createElement("span"); w.className = "who"; w.textContent = who;
  li.append(w, document.createTextNode(text));
  const list = $("#liveComments");
  list.appendChild(li);
  while (list.children.length > 7) list.firstChild.remove();
}
$("#startLiveBtn").addEventListener("click", () => requireSignIn(async () => {
  showView("liveRoom");
  await startCamera($("#liveHostVideo"));
  $("#liveHostName").textContent = user.name;
  $("#liveRoomTitle").textContent = $("#liveTitle").value.trim() || "KwikTok LIVE";
  viewers = 0;
  $("#viewerCount").textContent = viewers;
  $("#liveComments").innerHTML = "";
  addLiveComment("KwikTok", "You are LIVE on this device. Share your invite link.");
  startGuestDemo();
  clearInterval(liveTimer);
}));
function endLive() {
  clearInterval(liveTimer); liveTimer = null;
  stopGuestDemo();
  stopCamera();
  showView("feed");
  toast("LIVE ended.");
}
$("#endLiveBtn").addEventListener("click", endLive);
$("#liveHeartBtn").addEventListener("click", floatHeart);
$("#liveCommentForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const text = $("#liveCommentInput").value.trim(); if (!text) return;
  addLiveComment(user ? user.name : "Guest", text);
  $("#liveCommentInput").value = "";
});
$("#giftBtn").addEventListener("click", () => {
  const tray = $("#giftTray"); tray.innerHTML = "";
  GIFTS.forEach(([emoji, name, coins]) => {
    const b = document.createElement("button"); b.className = "gift-item";
    b.innerHTML = `<span class="gift-emoji">${emoji}</span><span>${name}</span><small>🪙 ${coins}</small>`;
    b.addEventListener("click", () => requireSignIn(() => sendGift(emoji, name, coins)));
    tray.appendChild(b);
  });
  tray.hidden = !tray.hidden;
});
$("#liveShareBtn").addEventListener("click", async () => {
  shareCount++; const sc = $("#shareCount"); if (sc) sc.textContent = shareCount;
  const url = location.href.split("#")[0] + "#live";
  if (navigator.share) { try { await navigator.share({ title: "KwikTok LIVE", text: "Join my KwikTok LIVE 🔴", url }); } catch {} }
  else openShare({ id: "live", author: "itsdavincci" });
  addLiveComment("KwikTok", "LIVE shared ↗ " + shareCount + " shares");
});

renderInbox();

/* ===== Calls + voice comments (local UI; real peer needs backend/WebRTC signaling) ===== */
let callStream = null;
document.querySelectorAll("[data-call]").forEach((b) => b.addEventListener("click", async () => {
  const video = b.dataset.call === "video";
  $("#callView").hidden = false;
  $("#callTitle").textContent = video ? "📹 Video preview" : "🎤 Mic check";
  playSound("outgoing"); $("#callStatus").textContent = "Local preview — real person-to-person calls connect with the streaming backend.";
  try {
    callStream = await navigator.mediaDevices.getUserMedia({ video: video ? { facingMode: "user" } : false, audio: true });
    const v = $("#callVideo"); v.srcObject = callStream; v.style.display = video ? "" : "none";
    await v.play().catch(() => {});
  } catch { $("#callStatus").textContent = "Allow camera/microphone to call."; }
}));
$("#callEnd")?.addEventListener("click", () => { stopRing(); callStream?.getTracks().forEach((tr) => tr.stop()); callStream = null; $("#callView").hidden = true; });
$("#callMute")?.addEventListener("click", (e) => { const tr = callStream?.getAudioTracks()[0]; if (tr) { tr.enabled = !tr.enabled; e.currentTarget.classList.toggle("on", !tr.enabled); } });
$("#callFlip")?.addEventListener("click", async () => { facing = facing === "user" ? "environment" : "user"; callStream?.getTracks().forEach((tr)=>tr.stop()); try{callStream=await navigator.mediaDevices.getUserMedia({video:{facingMode:facing},audio:true});const v=$("#callVideo");v.srcObject=callStream;v.style.display="";await v.play().catch(()=>{});}catch{$("#callStatus").textContent="Could not flip camera.";} });
let voiceRec = null, voiceChunks = [];
$("#voiceCommentBtn")?.addEventListener("click", async (e) => {
  if (voiceRec && voiceRec.state === "recording") { voiceRec.stop(); e.currentTarget.textContent = "🎤 Voice"; return; }
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    voiceChunks = []; voiceRec = new MediaRecorder(stream);
    voiceRec.ondataavailable = (ev) => voiceChunks.push(ev.data);
    voiceRec.onstop = () => {
      stream.getTracks().forEach((tr) => tr.stop());
      const url = URL.createObjectURL(new Blob(voiceChunks, { type: voiceRec.mimeType }));
      const li = document.createElement("li");
      li.innerHTML = "<strong>🎤 Voice comment</strong> ";
      const audio = document.createElement("audio"); audio.controls = true; audio.src = url; li.appendChild(audio);
      $("#commentList")?.appendChild(li);
    };
    voiceRec.start(); e.currentTarget.textContent = "⏹ Stop";
  } catch { toast("Allow microphone for voice comment."); }
});

/* ===== Wallet, animated gifts, PK battle, people (UI preview; real payments need provider) ===== */
let wallet = store.get("wallet", { coins: 500, diamonds: 0, history: [] });
let peopleTab = "following";
let PEOPLE = [];
let followersSet = new Set(store.get("followers", []));
async function loadPeople(){ if(!kwiktokSupabase) return; try{const {data}=await kwiktokSupabase.from("profiles").select("id,username,display_name,is_verified").limit(50); PEOPLE=(data||[]).filter(x=>x.id!==authUser?.id).map(x=>({id:x.id,name:x.display_name||x.username,handle:"@"+x.username,verified:!!x.is_verified})); renderPeople(peopleTab);}catch{} }
function saveWallet() { store.set("wallet", wallet); }
function walletEarn() { return wallet.diamonds / 100; }
function renderWallet() {
  const c = $("#walletCoins"); if (!c) return;
  c.textContent = wallet.coins.toLocaleString();
  $("#walletDiamonds").textContent = wallet.diamonds.toLocaleString();
  $("#walletEarnings").textContent = "$" + walletEarn().toFixed(2);
  const mini = $("#walletCoinsMini"); if (mini) mini.textContent = wallet.coins.toLocaleString();
  const packs = $("#coinPacks"); packs.innerHTML = "";
  [[70, "$0.99"], [350, "$4.99"], [700, "$9.99"], [3500, "$49.99"]].forEach(([coins, price]) => {
    const b = document.createElement("button"); b.className = "chip"; b.disabled = true; b.title = "Payments open with provider";
    b.textContent = `🪙 ${coins} · ${price} · soon`;
    packs.appendChild(b);
  });
  const hist = $("#walletHistory"); hist.innerHTML = "";
  (wallet.history.length ? wallet.history : ["No transactions yet."]).forEach((line) => {
    const li = document.createElement("li"); li.textContent = line; hist.appendChild(li);
  });
}
$("#walletBtn")?.addEventListener("click", () => requireSignIn(() => showView("wallet")));
$("#peopleBtn")?.addEventListener("click", () => showView("people"));
function sendGift(emoji, name, coins) {
  if (wallet.coins < coins) {
    addLiveComment("KwikTok", "Not enough coins. Coin purchases open with the payment provider.");
    showView("wallet"); return;
  }
  wallet.coins -= coins; playSound("gift");
  wallet.history.unshift(`Gift ${emoji} ${name} −${coins} coins`);
  saveWallet(); renderWallet();
  addLiveComment(user.name, `sent ${emoji} ${name} · ${coins} coins 🎁`);
  const fx = $("#giftFx");
  for (let i = 0; i < 5; i++) {
    const el = document.createElement("span"); el.className = "gift-fly"; el.textContent = emoji;
    el.style.left = (12 + Math.random() * 70) + "%";
    el.style.animationDelay = (i * 0.18) + "s";
    fx.appendChild(el); setTimeout(() => el.remove(), 3800);
  }
  const banner = document.createElement("div"); banner.className = "gift-banner";
  banner.textContent = `${user.name} sent ${emoji} ${name}!`;
  fx.appendChild(banner); setTimeout(() => banner.remove(), 2800);
  floatHeart(); floatHeart();
  $("#giftTray").hidden = true;
}
/* People lists */
function renderPeople(tab) {
  peopleTab = tab;
  document.querySelectorAll("[data-people]").forEach((b) => b.classList.toggle("active", b.dataset.people === tab));
  const list = $("#peopleList"); list.innerHTML = "";
  const rows = PEOPLE.filter((person) => {
    if (tab === "following") return follows.has(person.id||person.name);
    if (tab === "followers") return followersSet.has(person.name);
    return follows.has(person.id||person.name) && followersSet.has(person.id||person.name);
  });
  if (!rows.length) {
    const li = document.createElement("li");
    li.textContent = PEOPLE.length ? (tab === "friends" ? "No friends yet — follow back a follower to become friends." : "Nobody here yet.") : "No other KwikTok accounts yet. Invite people to join.";
    list.appendChild(li); return;
  }
  rows.forEach((person) => {
    const li = document.createElement("li"); li.className = "people-row";
    const left = document.createElement("span");
    left.innerHTML = `<span class="avatar" style="display:inline-flex;width:40px;height:40px;vertical-align:middle;margin-right:10px">${person.name[0]}</span><span class="who-name">${person.name}</span>${person.verified ? ' <span class="k-badge small">K</span>' : ""}<br><span class="muted small">${person.handle}</span>`;
    const btn = document.createElement("button"); btn.className = "follow-back";
    const isFollowing = follows.has(person.id||person.name);
    btn.textContent = isFollowing ? "Following" : (followersSet.has(person.name) ? "Follow back" : "Follow");
    btn.classList.toggle("following", isFollowing);
    btn.addEventListener("click", () => requireSignIn(() => {
      const key=person.id||person.name; if (follows.has(key)) follows.delete(key); else follows.add(key); if(authUser&&kwiktokSupabase&&person.id) sbWrite("Follow",follows.has(key)?kwiktokSupabase.from("follows").insert({follower_id:authUser.id,following_id:person.id}):kwiktokSupabase.from("follows").delete().eq("follower_id",authUser.id).eq("following_id",person.id));
      store.set("follows", [...follows]);
      renderPeople(peopleTab);
    }));
    li.append(left, btn); list.appendChild(li);
  });
}
document.querySelectorAll("[data-people]").forEach((b) =>
  b.addEventListener("click", () => renderPeople(b.dataset.people)));
renderWallet(); loadPeople();

/* ===== LIVE guests (real requests only) ===== */
/* (local simulation; real multi-user needs LiveKit) ===== */
let shareCount = 0, joinTimer = null, requestTimer = null;
let liveGuests = [], joinRequests = [];
function guestBox(g) {
  const box = document.createElement("div");
  box.className = "guest-box" + (g.muted ? " muted" : "") + (g.main ? " guest-main" : "");
  box.innerHTML = `<div class="avatar">${g.name[0]}</div><div class="gname">${g.name}${g.muted ? " 🔇" : ""}</div>`;
  const ctl = document.createElement("div"); ctl.className = "gcontrols";
  const mk = (label, title, fn) => { const b = document.createElement("button"); b.textContent = label; b.title = title; b.addEventListener("click", fn); ctl.appendChild(b); };
  mk(g.muted ? "🔊" : "🔇", g.muted ? "Unmute guest" : "Mute guest", () => { g.muted = !g.muted; renderGuests(); addLiveComment("Host", (g.muted ? "muted " : "unmuted ") + g.name); });
  mk(g.main ? "🗔" : "⛶", g.main ? "Move guest to small screen" : "Move guest to main screen", () => { liveGuests.forEach((x) => x.main = false); g.main = !g.main; renderGuests(); });
  mk("✕", "Remove guest", () => { liveGuests = liveGuests.filter((x) => x !== g); renderGuests(); addLiveComment("Host", "removed " + g.name + " from guests"); });
  box.appendChild(ctl);
  return box;
}
function renderGuests() {
  const grid = $("#guestGrid"); if (!grid) return;
  grid.innerHTML = "";
  liveGuests.slice(0, 4).forEach((g) => grid.appendChild(guestBox(g)));
  $("#liveHostVideo")?.classList.toggle("pip", liveGuests.some((g) => g.main));
}
function addGuest(name) {
  if (liveGuests.length >= 4) { addLiveComment("KwikTok", "Guest boxes full (4 max)"); return false; }
  if (liveGuests.some((g) => g.name === name)) return false;
  liveGuests.push({ name, muted: false, main: false });
  renderGuests();
  addLiveComment("KwikTok", name + " joined as guest 🎙️");
  return true;
}
function renderRequests() {
  const ul = $("#joinRequests"); if (!ul) return;
  ul.innerHTML = joinRequests.length ? "" : '<li class="muted">No requests yet</li>';
  joinRequests.forEach((name) => {
    const li = document.createElement("li");
    li.innerHTML = `<div class="avatar">${name[0]}</div><span class="grow">${name}</span>`;
    const ok = document.createElement("button"); ok.className = "mini"; ok.textContent = "Accept";
    ok.addEventListener("click", () => { joinRequests = joinRequests.filter((n) => n !== name); if (addGuest(name)) renderRequests(); });
    const no = document.createElement("button"); no.className = "mini ghost"; no.textContent = "Decline";
    no.addEventListener("click", () => { joinRequests = joinRequests.filter((n) => n !== name); renderRequests(); });
    li.append(ok, no); ul.appendChild(li);
  });
  const inv = $("#inviteList"); inv.innerHTML = '<li class="muted">Share your invite link — viewers who join can request a guest box.</li>';
}
function joinTicker(name) {
  const t = $("#joinTicker"); if (!t) return;
  const chip = document.createElement("div"); chip.className = "join-chip";
  chip.textContent = "👋 " + name + " joined the LIVE";
  t.appendChild(chip);
  while (t.children.length > 3) t.firstChild.remove();
  setTimeout(() => chip.remove(), 4200);
}
function startGuestDemo() {
  liveGuests = []; joinRequests = []; shareCount = 0;
  const sc = $("#shareCount"); if (sc) sc.textContent = "0";
  renderGuests(); renderRequests();
}
function stopGuestDemo() {
  clearInterval(joinTimer); clearInterval(requestTimer); joinTimer = requestTimer = null;
  liveGuests = []; joinRequests = []; renderGuests();
  const t = $("#joinTicker"); if (t) t.innerHTML = "";
  const panel = $("#guestPanel"); if (panel) panel.hidden = true;
}
$("#guestsBtn")?.addEventListener("click", () => { renderRequests(); const p = $("#guestPanel"); p.hidden = !p.hidden; });
$("#guestPanelClose")?.addEventListener("click", () => { $("#guestPanel").hidden = true; });
$("#requestJoinBtn")?.addEventListener("click", () => requireSignIn(() => {
  if (!joinRequests.includes(user.name)) joinRequests.push(user.name);
  renderRequests(); $("#guestPanel").hidden = false;
  addLiveComment(user.name, "requested to join 🙋 — host can accept in Guests");
}));
$("#inviteLinkBtn")?.addEventListener("click", async () => {
  const url = location.href.split("#")[0] + "#live";
  try { await navigator.clipboard.writeText(url); toast("LIVE invite link copied ✓"); }
  catch { toast(url); }
});

/* ===== App sounds (WebAudio, no external files) + Inbox/chat/notifications/calls v17 ===== */
let soundOn = store.get("soundOn", true);
let audioCtx = null, ringTimer = null, ringNodes = [];
function ensureAudio() {
  if (!soundOn) return null;
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === "suspended") audioCtx.resume();
    return audioCtx;
  } catch { return null; }
}
document.addEventListener("pointerdown", () => { if (soundOn) ensureAudio(); }, { once: true });
function tone(freq, start, dur, type = "sine", vol = 0.16) {
  const ctx = ensureAudio(); if (!ctx) return;
  const o = ctx.createOscillator(), g = ctx.createGain();
  o.type = type; o.frequency.value = freq;
  const t0 = ctx.currentTime + start;
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(vol, t0 + 0.02);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  o.connect(g).connect(ctx.destination); o.start(t0); o.stop(t0 + dur + 0.05);
  ringNodes.push(o);
}
function playSound(kind) {
  if (!soundOn) return;
  if (kind === "notification") { tone(880, 0, .18); tone(1318, .13, .28); }
  else if (kind === "message") { tone(660, 0, .1, "triangle", .14); tone(990, .08, .14, "triangle", .12); }
  else if (kind === "like") { tone(1046, 0, .12, "triangle", .1); tone(1568, .07, .16, "triangle", .08); }
  else if (kind === "gift") { [784, 988, 1175, 1568].forEach((f, i) => tone(f, i * .09, .24, "triangle", .13)); }
  else if (kind === "outgoing") { stopRing(); const ring = () => { tone(440, 0, .9, "sine", .07); tone(480, 0, .9, "sine", .07); }; ring(); ringTimer = setInterval(ring, 3000); }
  else if (kind === "ringVoice" || kind === "ringVideo") {
    stopRing();
    const base = kind === "ringVideo" ? [659, 880, 1046, 880] : [523, 659, 784, 659];
    const ring = () => base.forEach((f, i) => tone(f, i * .22, .3, "triangle", .15));
    ring(); ringTimer = setInterval(ring, 1800);
    if (navigator.vibrate) navigator.vibrate([300, 150, 300, 150, 300]);
  }
}
function stopRing() {
  if (ringTimer) { clearInterval(ringTimer); ringTimer = null; }
  ringNodes.forEach((o) => { try { o.stop(); } catch {} }); ringNodes = [];
  if (navigator.vibrate) navigator.vibrate(0);
}
function refreshSoundButtons() {
  [["#inboxSoundBtn", soundOn ? "🔊 Sounds on" : "🔇 Sounds off"],
   ["#settingsSoundBtn", soundOn ? "🔊 On" : "🔇 Off"]].forEach(([sel, label]) => {
    const b = $(sel); if (b) { b.textContent = label; b.setAttribute("aria-pressed", String(soundOn)); }
  });
}
function toggleSound() {
  soundOn = !soundOn; store.set("soundOn", soundOn);
  if (!soundOn) stopRing(); else playSound("notification");
  refreshSoundButtons(); toast(soundOn ? "App sounds on 🔊" : "App sounds off 🔇");
}
$("#inboxSoundBtn")?.addEventListener("click", toggleSound);
$("#settingsSoundBtn")?.addEventListener("click", toggleSound);
refreshSoundButtons();

/* Notifications: local + backend notifications table when present */
let localNotifs = store.get("notifications", []);
let remoteNotifs = [];
function allNotifs() {
  const seen = new Set(); const out = [];
  [...remoteNotifs, ...localNotifs].forEach((n) => { const k = n.id || (n.text + n.when); if (!seen.has(k)) { seen.add(k); out.push(n); } });
  return out.sort((a, b) => String(b.when || "").localeCompare(String(a.when || "")));
}
function pushNotification(icon, text, kind = "system") {
  localNotifs.unshift({ id: "local-" + Date.now(), icon, text, kind, when: new Date().toISOString(), read: false });
  localNotifs = localNotifs.slice(0, 100); store.set("notifications", localNotifs);
  playSound("notification"); updateInboxBadge();
  if (!$("#inboxView").hidden) renderInbox();
}
async function loadNotifications() {
  if (!kwiktokSupabase || !authUser) return;
  try {
    const { data, error } = await kwiktokSupabase.from("notifications")
      .select("id,kind,body,created_at,is_read").eq("user_id", authUser.id)
      .order("created_at", { ascending: false }).limit(50);
    if (error) throw error;
    remoteNotifs = (data || []).map((n) => ({ id: n.id, icon: "🔔", text: n.body || n.kind || "Notification", when: n.created_at, read: !!n.is_read, remote: true }));
  } catch { /* table may not exist yet: local notifications still work */ }
  updateInboxBadge();
}
function unreadCount() {
  const msgUnread = Object.values(store.get("chatUnread", {})).reduce((a, b) => a + b, 0);
  return msgUnread + allNotifs().filter((n) => !n.read).length;
}
function updateInboxBadge() {
  const n = unreadCount();
  const badge = $("#inboxBadge"); if (badge) { badge.textContent = n > 99 ? "99+" : n; badge.hidden = n === 0; }
  const nb = $("#notifBadge"); const nn = allNotifs().filter((x) => !x.read).length;
  if (nb) { nb.textContent = nn; nb.hidden = nn === 0; }
}
$("#notifMarkRead")?.addEventListener("click", async () => {
  localNotifs.forEach((n) => n.read = true); store.set("notifications", localNotifs);
  remoteNotifs.forEach((n) => n.read = true);
  if (kwiktokSupabase && authUser) {
    try { await kwiktokSupabase.from("notifications").update({ is_read: true }).eq("user_id", authUser.id).eq("is_read", false); } catch {}
  }
  updateInboxBadge(); renderInbox(); toast("All notifications marked read ✓");
});

/* Conversations from real profiles; messages table with local fallback */
let inboxTab = "chats", chatPeer = null, chatMessagesCache = {};
document.querySelectorAll("[data-inbox-tab]").forEach((b) => b.addEventListener("click", () => {
  inboxTab = b.dataset.inboxTab;
  document.querySelectorAll("[data-inbox-tab]").forEach((x) => x.classList.toggle("active", x === b));
  $("#inboxChats").hidden = inboxTab !== "chats";
  $("#inboxNotifications").hidden = inboxTab !== "notifications";
  renderInbox();
}));
function localChats() { return store.get("chats", {}); }
function saveLocalChat(peerId, msg) {
  const chats = localChats(); (chats[peerId] = chats[peerId] || []).push(msg); store.set("chats", chats);
}
function lastMessage(peerId) {
  const arr = chatMessagesCache[peerId] || localChats()[peerId] || [];
  return arr[arr.length - 1] || null;
}
async function renderInbox() {
  updateInboxBadge();
  const list = $("#inboxList");
  if (list) {
    const items = allNotifs();
    list.innerHTML = items.length ? "" : '<li class="muted">No notifications yet. Likes, comments, followers and system messages will appear here.</li>';
    items.forEach((n) => {
      const li = document.createElement("li"); li.className = "notif-row" + (n.read ? "" : " unread");
      const icon = document.createElement("span"); icon.className = "notif-icon"; icon.textContent = n.icon || "🔔";
      const body = document.createElement("span"); body.className = "grow";
      const txt = document.createElement("span"); txt.textContent = n.text;
      const time = document.createElement("span"); time.className = "notif-time";
      time.textContent = n.when ? " · " + new Date(n.when).toLocaleString() : "";
      body.append(txt, time); li.append(icon, body); list.appendChild(li);
    });
  }
  const conv = $("#conversationList"); if (!conv) return;
  if (!user) {
    conv.innerHTML = "";
    const li = document.createElement("li");
    li.innerHTML = '<span class="muted">Sign in to text people on KwikTok.</span> ';
    const b = document.createElement("button"); b.className = "primary"; b.textContent = "Sign in";
    b.addEventListener("click", () => requireSignIn(() => renderInbox()));
    li.appendChild(b); conv.appendChild(li); return;
  }
  await loadPeople();
  conv.innerHTML = PEOPLE.length ? "" : '<li class="muted">No other KwikTok accounts yet. Invite people to join, then text them here.</li>';
  const unread = store.get("chatUnread", {});
  PEOPLE.forEach((person) => {
    const li = document.createElement("li");
    const row = document.createElement("button"); row.className = "convo-row"; row.type = "button";
    const last = lastMessage(person.id);
    row.innerHTML = `<span class="avatar">${(person.name || "?")[0]}</span>
      <span class="convo-main"><strong></strong><span class="convo-last"></span></span>`;
    row.querySelector("strong").textContent = person.name + (person.verified ? " ✓" : "");
    row.querySelector(".convo-last").textContent = last ? (last.voice ? "🎤 Voice message" : last.body) : person.handle + " · Tap to text";
    if (unread[person.id]) { const d = document.createElement("span"); d.className = "unread-dot"; d.textContent = unread[person.id]; row.appendChild(d); }
    row.addEventListener("click", () => openChat(person));
    li.appendChild(row); conv.appendChild(li);
  });
  loadNotifications();
}
async function loadChatMessages(peer) {
  let msgs = [...(localChats()[peer.id] || [])];
  if (kwiktokSupabase && authUser && isUuid(peer.id)) {
    try {
      const { data, error } = await kwiktokSupabase.from("messages")
        .select("id,sender_id,receiver_id,body,voice_url,created_at")
        .or(`and(sender_id.eq.${authUser.id},receiver_id.eq.${peer.id}),and(sender_id.eq.${peer.id},receiver_id.eq.${authUser.id})`)
        .order("created_at", { ascending: true }).limit(200);
      if (error) throw error;
      const remote = (data || []).map((m) => ({ id: m.id, mine: m.sender_id === authUser.id, body: m.body || "", voice: m.voice_url || null, when: m.created_at }));
      const ids = new Set(remote.map((m) => m.id));
      msgs = [...remote, ...msgs.filter((m) => !ids.has(m.id))].sort((a, b) => String(a.when).localeCompare(String(b.when)));
    } catch (e) {
      if (!loadChatMessages.warned) { loadChatMessages.warned = true; toast("Online messages not ready (" + (e.message || e) + ") — chat saved on this phone."); }
    }
  }
  chatMessagesCache[peer.id] = msgs;
  return msgs;
}
function renderChatMessages() {
  const ul = $("#chatMessages"); ul.innerHTML = "";
  const msgs = chatMessagesCache[chatPeer.id] || [];
  if (!msgs.length) ul.innerHTML = '<li class="muted" style="align-self:center">No messages yet. Say hello 👋</li>';
  msgs.forEach((m) => {
    const li = document.createElement("li"); li.className = "bubble" + (m.mine ? " mine" : "");
    if (m.voice) { const a = document.createElement("audio"); a.controls = true; a.src = m.voice; li.appendChild(a); }
    if (m.body) { const s = document.createElement("span"); s.textContent = m.body; li.appendChild(s); }
    const small = document.createElement("small");
    small.textContent = m.when ? new Date(m.when).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }) : "";
    li.appendChild(small); ul.appendChild(li);
  });
  ul.scrollTop = ul.scrollHeight;
}
async function openChat(peer) {
  chatPeer = peer;
  $("#chatName").textContent = peer.name;
  $("#chatHandle").textContent = peer.handle || "";
  $("#chatAvatar").textContent = (peer.name || "?")[0];
  const unread = store.get("chatUnread", {}); delete unread[peer.id]; store.set("chatUnread", unread);
  updateInboxBadge();
  showView("chat");
  await loadChatMessages(peer); renderChatMessages();
}
$("#chatBack")?.addEventListener("click", () => showView("inbox"));
async function sendChatMessage(body, voiceUrl = null) {
  if (!chatPeer) return;
  const msg = { id: "local-" + Date.now(), mine: true, body: body || "", voice: voiceUrl, when: new Date().toISOString() };
  (chatMessagesCache[chatPeer.id] = chatMessagesCache[chatPeer.id] || []).push(msg);
  saveLocalChat(chatPeer.id, msg); renderChatMessages(); playSound("message");
  if (kwiktokSupabase && authUser && isUuid(chatPeer.id)) {
    try {
      const { error } = await kwiktokSupabase.from("messages")
        .insert({ sender_id: authUser.id, receiver_id: chatPeer.id, body: body || null, voice_url: voiceUrl });
      if (error) throw error;
    } catch (e) { toast("Saved on this phone only — online send failed: " + (e.message || e)); }
  }
}
$("#chatForm")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const input = $("#chatInput"); const text = input.value.trim(); if (!text) return;
  input.value = ""; requireSignIn(() => sendChatMessage(text));
});
let chatRec = null, chatChunks = [];
$("#chatVoiceBtn")?.addEventListener("click", async (e) => {
  if (chatRec && chatRec.state === "recording") { chatRec.stop(); e.currentTarget.textContent = "🎤"; return; }
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    chatChunks = []; chatRec = new MediaRecorder(stream);
    chatRec.ondataavailable = (ev) => chatChunks.push(ev.data);
    chatRec.onstop = async () => {
      stream.getTracks().forEach((tr) => tr.stop());
      const blob = new Blob(chatChunks, { type: chatRec.mimeType || "audio/webm" });
      let url = URL.createObjectURL(blob);
      if (kwiktokSupabase && authUser) {
        try {
          const path = authUser.id + "/voice-" + Date.now() + ".webm";
          const up = await kwiktokSupabase.storage.from("videos").upload(path, blob, { contentType: blob.type });
          if (up.error) throw up.error;
          url = kwiktokSupabase.storage.from("videos").getPublicUrl(path).data.publicUrl;
        } catch (err) { toast("Voice saved on this phone only: " + (err.message || err)); }
      }
      sendChatMessage("", url);
    };
    chatRec.start(); e.currentTarget.textContent = "⏹"; toast("Recording voice message… tap ⏹ to send");
  } catch { toast("Allow microphone for voice message."); }
});

/* Incoming / outgoing calls. Real trigger hook: call window.kwiktokIncomingCall({name,kind}) from signaling. */
let incomingPeer = null, incomingKind = "voice";
window.kwiktokIncomingCall = function ({ name = "KwikTok", kind = "voice", peer = null } = {}) {
  incomingPeer = peer; incomingKind = kind;
  $("#incomingName").textContent = name;
  $("#incomingAvatar").textContent = (name || "?")[0];
  $("#incomingKind").textContent = kind === "video" ? "📹 Incoming video call…" : "📞 Incoming voice call…";
  $("#incomingCall").hidden = false;
  playSound(kind === "video" ? "ringVideo" : "ringVoice");
  pushNotification(kind === "video" ? "📹" : "📞", "Incoming " + kind + " call from " + name, "call");
};
function endIncoming() { stopRing(); $("#incomingCall").hidden = true; }
$("#incomingDecline")?.addEventListener("click", () => { endIncoming(); toast("Call declined."); });
$("#incomingAccept")?.addEventListener("click", async () => {
  endIncoming();
  const video = incomingKind === "video";
  $("#callView").hidden = false;
  $("#callTitle").textContent = (video ? "📹 Video call" : "📞 Voice call") + (incomingPeer ? " · " + incomingPeer.name : "");
  $("#callStatus").textContent = "Connected on this device — person-to-person streaming connects with the call backend.";
  try {
    callStream = await navigator.mediaDevices.getUserMedia({ video: video ? { facingMode: "user" } : false, audio: true });
    const v = $("#callVideo"); v.srcObject = callStream; v.style.display = video ? "" : "none";
    await v.play().catch(() => {});
  } catch { $("#callStatus").textContent = "Allow camera/microphone to call."; }
});
function startOutgoingCall(kind) {
  requireSignIn(async () => {
    $("#callView").hidden = false;
    $("#callTitle").textContent = (kind === "video" ? "📹 Video call" : "📞 Voice call") + (chatPeer ? " · " + chatPeer.name : "");
    $("#callStatus").textContent = "Calling…";
    playSound("outgoing");
    try {
      callStream = await navigator.mediaDevices.getUserMedia({ video: kind === "video" ? { facingMode: "user" } : false, audio: true });
      const v = $("#callVideo"); v.srcObject = callStream; v.style.display = kind === "video" ? "" : "none";
      await v.play().catch(() => {});
      setTimeout(() => { stopRing(); $("#callStatus").textContent = "Ringing on this device — person-to-person streaming connects with the call backend."; }, 6000);
    } catch { stopRing(); $("#callStatus").textContent = "Allow camera/microphone to call."; }
  });
}
$("#chatVoiceCall")?.addEventListener("click", () => startOutgoingCall("voice"));
$("#chatVideoCall")?.addEventListener("click", () => startOutgoingCall("video"));
$("#testVoiceCallBtn")?.addEventListener("click", () => window.kwiktokIncomingCall({ name: "KwikTok test", kind: "voice" }));
$("#testVideoCallBtn")?.addEventListener("click", () => window.kwiktokIncomingCall({ name: "KwikTok test", kind: "video" }));

/* Realtime hooks when tables exist: new message / notification sounds */
function subscribeInboxRealtime() {
  if (!kwiktokSupabase || !authUser || subscribeInboxRealtime.done) return;
  subscribeInboxRealtime.done = true;
  try {
    kwiktokSupabase.channel("kwiktok-inbox")
      .on("postgres_changes", { event: "INSERT", schema: "public", table: "messages", filter: "receiver_id=eq." + authUser.id }, (payload) => {
        const m = payload.new; playSound("message");
        const unread = store.get("chatUnread", {}); unread[m.sender_id] = (unread[m.sender_id] || 0) + 1; store.set("chatUnread", unread);
        updateInboxBadge(); toast("💬 New message");
        if (chatPeer && chatPeer.id === m.sender_id) loadChatMessages(chatPeer).then(renderChatMessages);
        if (!$("#inboxView").hidden) renderInbox();
      })
      .on("postgres_changes", { event: "INSERT", schema: "public", table: "notifications", filter: "user_id=eq." + authUser.id }, () => {
        loadNotifications().then(() => { playSound("notification"); if (!$("#inboxView").hidden) renderInbox(); });
      })
      .subscribe();
  } catch { /* realtime optional until tables exist */ }
}
setInterval(() => { if (authUser) { subscribeInboxRealtime(); } }, 4000);
updateInboxBadge(); loadNotifications();
