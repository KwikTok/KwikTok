const kwiktokSupabase = window.supabase && window.KWIKTOK_SUPABASE ? window.supabase.createClient(window.KWIKTOK_SUPABASE.url, window.KWIKTOK_SUPABASE.publishableKey) : null;
"use strict";
/* KwikTok — free-stack PWA. No build step, no dependencies.
   Seed videos are CC0 sample media for demo only; replace with real
   user uploads from the free backend (see README / supabase/schema.sql). */

const SEED_VIDEOS = [
  { id: "seed-flower", author: "itsdavincci", name: "it's Davincci", verified: false,
    caption: "Welcome to KwikTok 🌺 seed video — real uploads coming soon",
    src: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4", likes: 0 },
  { id: "seed-friday", author: "dahmaster", name: "Dah-Master Studios", verified: false,
    caption: "Seed video 2 — one audio at a time, always",
    src: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/friday.mp4", likes: 0 },
  { id: "seed-flower2", author: "kwiktok", name: "KwikTok Official", verified: false,
    caption: "Seed video 3 — tap twice to like ❤️",
    src: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4", likes: 0 }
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
  set(k, v) { try { localStorage.setItem("kwiktok:" + k, JSON.stringify(v)); } catch { /* storage full/unavailable: keep app running */ } }
};

let lang = store.get("lang", "en");
let user = store.get("user", null);               // {name} local demo session
let liked = new Set(store.get("liked", []));      // one like per user per video
let follows = new Set(store.get("follows", []));
let comments = store.get("comments", {});         // videoId -> [{who,text}]
let reports = store.get("reports", []);
let soundUnlocked = (() => { try { return sessionStorage.getItem("kwiktokSoundUnlocked") === "1"; } catch { return false; } })();
let muted = !soundUnlocked;
let suppressVideoTapUntil = 0;
let currentVideoId = null;
let feedTab = "forYou";
let pendingAction = null;
let blockedAuthors = new Set(store.get("blocked", []));
let savedVideos = new Set(store.get("savedVideos", []));
let pinnedVideo = store.get("pinnedVideo", null);
let followerCounts = {};            // profileId -> real follower count
let myStats = { followers: 0, following: 0, likesReceived: 0 };
const FOUNDER_EMAIL = "kwiktokapp@gmail.com", FOUNDER_USERNAME = "kwiktokfounder";
const isFounder = (u) => !!u && (u.username || u.author || "").toLowerCase().replace(/^@/, "") === FOUNDER_USERNAME;
const VERIFIED_MIN_FOLLOWERS = 5000;
function badgeHtml(u, followerCount) {
  if (isFounder(u)) return '<span class="founder-badge" title="KwikTok Founder">👑 Founder</span>';
  const n = followerCount ?? (u?.authorId ? followerCounts[u.authorId] : u?.id ? followerCounts[u.id] : 0) ?? 0;
  return n >= VERIFIED_MIN_FOLLOWERS ? '<span class="k-badge small" title="Verified — 5,000+ followers">K</span>' : "";
}
async function fetchFollowerCounts(ids) {
  if (!kwiktokSupabase || !ids?.length) return;
  try {
    const { data } = await kwiktokSupabase.from("follows").select("following_id").in("following_id", ids);
    ids.forEach((id) => { followerCounts[id] = 0; });
    (data || []).forEach((r) => { followerCounts[r.following_id] = (followerCounts[r.following_id] || 0) + 1; });
  } catch {}
}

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

function likeCount(v) { return Math.max(0, (v.likes||0) + (v.remote && liked.has(v.id) && !v.likedByMe ? 1 : (!v.remote && liked.has(v.id) ? 1 : 0))); }
function formatCount(n){ n=Number(n)||0; return n>=1e6?(n/1e6).toFixed(1).replace(/\.0$/,"")+"M":n>=1e3?(n/1e3).toFixed(1).replace(/\.0$/,"")+"K":String(n); }
function escapeHtml(x){ const d=document.createElement("div"); d.textContent=String(x||""); return d.innerHTML; }
/* v145: never invent a video title. Existing rows saved with the old
   default ("New KwikTok video") display with no caption at all. */
function cleanVideoCaption(x){ const s=String(x||"").trim();
  return /^(new\s+)?kwiktok\s+video\s*[🔥✨⭐]*$/i.test(s)?"":s; }
window.cleanVideoCaption=cleanVideoCaption;
function clientUuid(){ return crypto.randomUUID ? crypto.randomUUID() : "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g,c=>{const r=Math.random()*16|0;return (c==="x"?r:(r&3|8)).toString(16);}); }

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
function allVideos() { const real=[...remoteVideos, ...localVideos]; return real.length ? real : SEED_VIDEOS; }
function renderFeed() {
  const feed = $("#feed");
  pauseAllFeedVideos(); // v112: detached videos must never keep talking
  feed.innerHTML = "";
  const feedVideos = allVideos().filter((v) => !v.private && !blockedAuthors.has(v.author) && (feedTab === "forYou" || follows.has(v.author)));
  if (!feedVideos.length) feed.innerHTML = '<div class="empty-feed"><h2>Following</h2><p>Follow creators and their videos will appear here.</p></div>';
  feedVideos.forEach((v) => {
    const card = document.createElement("article");
    card.className = "card"; card.dataset.id = v.id;
    card.innerHTML = `
      <video loop playsinline muted preload="metadata"></video>
      ${!soundUnlocked ? `<div class="sound-hint">🔊 ${t("tapSound")}</div>` : ""}
      <div class="meta">
        <div class="author"><span class="author-name"></span> <span class="author-badge"></span></div>
        <p></p><div class="video-meta-line"><span class="view-count">👁 ${formatCount(v.views||0)}</span><span class="sound-line">🎵 ${escapeHtml(v.soundName||"Original sound · @"+v.author)}</span></div>
        <button class="follow-btn ${follows.has(v.author) ? "following" : ""}">${follows.has(v.author) ? t("following") : t("follow")}</button>
      </div>
      <div class="actions">
        <button class="action like-btn ${liked.has(v.id) ? "liked" : ""}" aria-label="Like">
          <span class="icon">❤️</span><span class="count">${likeCount(v)}</span></button>
        <button class="action comment-btn" aria-label="Comments">
          <span class="icon">💬</span><span class="count">${(comments[v.id] || []).length}</span></button>
        <button class="action save-btn ${savedVideos.has(v.id) ? "liked" : ""}" aria-label="Save">
          <span class="icon">🔖</span><span>${savedVideos.has(v.id) ? "Saved" : "Save"}</span></button>
        <button class="action share-btn" aria-label="Share">
          <span class="icon">↗</span><span>Share</span></button>
        <button class="action report-btn" aria-label="Report">
          <span class="icon">⚑</span><span>Report</span></button>
      </div>`;
    card.querySelector(".meta p").textContent = cleanVideoCaption(v.caption);
    card.querySelector("video").src = v.src;
    card.querySelector(".author-name").textContent = "@" + v.author;
    card.querySelector(".author-badge").innerHTML = badgeHtml(v);
    const video = card.querySelector("video");
    let lastTap = 0;
    video.addEventListener("click", () => {
      const now = Date.now();
      if (now - lastTap < 320) { heartPop(card); if (!liked.has(v.id)) toggleLike(v, card); }
      else if (Date.now() < suppressVideoTapUntil) { playOnly(video); }
      else if (video.paused) playOnly(video); else pauseAllFeedVideos();
      lastTap = now;
    });
    card.querySelector(".like-btn").addEventListener("click", () => { heartPop(card); toggleLike(v, card); });
    card.querySelector(".share-btn").addEventListener("click", () => openShare(v));
    card.querySelector(".save-btn").addEventListener("click", (e) => requireSignIn(() => {
      const on = !savedVideos.has(v.id);
      if (on) savedVideos.add(v.id); else savedVideos.delete(v.id);
      store.set("savedVideos", [...savedVideos]);
      e.currentTarget.classList.toggle("liked", on);
      e.currentTarget.querySelector("span:last-child").textContent = on ? "Saved" : "Save";
      toast(on ? "Saved 🔖 Find it in Profile → Saved." : "Removed from Saved.");
      if (authUser && kwiktokSupabase && isUuid(v.id)) {
        const q = on ? kwiktokSupabase.from("saved_videos").insert({ user_id: authUser.id, video_id: v.id })
          : kwiktokSupabase.from("saved_videos").delete().eq("user_id", authUser.id).eq("video_id", v.id);
        q.then(() => {}, () => {});
      }
    }));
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

/* Feed sound: try unmuted autoplay; one tap anywhere unlocks sound for the
   whole session. Only the active video is ever audible. */
function markSoundUnlocked() {
  soundUnlocked = true; muted = false;
  try { sessionStorage.setItem("kwiktokSoundUnlocked", "1"); } catch {}
  document.querySelectorAll(".sound-hint").forEach((e) => e.remove());
}
function unlockFeedSound(e) {
  if (soundUnlocked) return;
  suppressVideoTapUntil = Date.now() + 500;
  markSoundUnlocked();
  // v112: a tap on a tab/nav/modal must not restart the feed behind it
  if (!e || !e.target || e.target.closest?.("#feed")) playVisible();
}
document.addEventListener("pointerdown", unlockFeedSound, { capture: true });
document.addEventListener("keydown", unlockFeedSound, { capture: true });
/* v112 single-active-video guard: only the visible feed card may play or
   make sound. Every scroll/tab/route/modal/re-render pauses AND mutes the
   rest, and a play() promise that settles late can never restart a video
   the user has already left (the Local background-audio glitch). */
let activeFeedVideo = null;
let feedPlayGen = 0;
function pauseFeedVideo(v) { try { v.pause(); } catch {} v.muted = true; }
function pauseAllFeedVideos(except = null) {
  feedPlayGen++;
  document.querySelectorAll("#feed video").forEach((v) => { if (v !== except) pauseFeedVideo(v); });
  if (!except) activeFeedVideo = null;
}
function feedOverlayOpen() {
  return ["#commentDrawer", "#shareSheet", "#signInPrompt", "#shareProfileSheet", "#reportDialog", "#incomingCall"]
    .some((sel) => { const el = $(sel); return el && !el.hidden; });
}
function feedCanPlay(video) {
  const feed = $("#feed");
  return !!(video && video.isConnected && feed && !feed.hidden && !document.hidden && !feedOverlayOpen());
}
function playOnly(video) {
  if (!feedCanPlay(video)) { if (video) pauseFeedVideo(video); return; }
  pauseAllFeedVideos(video);
  activeFeedVideo = video;
  const gen = feedPlayGen;
  const stillActive = () => gen === feedPlayGen && activeFeedVideo === video && feedCanPlay(video);
  video.volume = 1;
  video.muted = false; // attempt unmuted autoplay first
  const attempt = video.play();
  if (attempt && attempt.catch) attempt.catch(() => {
    if (!stillActive()) { pauseFeedVideo(video); return; } // left already: stay silent
    if (soundUnlocked) { video.muted = false; video.play().catch(() => {}); return; }
    // Browser blocked unmuted autoplay: play muted, one tap unlocks (hint shows)
    video.muted = true; muted = true;
    video.play().catch(() => {});
  }).then(() => { if (stillActive() && !video.muted) markSoundUnlocked(); });
}
function playVisible() {
  if ($("#feed")?.hidden || feedOverlayOpen()) { pauseAllFeedVideos(); return; }
  const card = document.querySelector(`.card[data-id="${currentVideoId}"] video`);
  if (card) playOnly(card);
}
let observer;
function observeCards() {
  if (observer) observer.disconnect();
  observer = new IntersectionObserver((entries) => {
    // Most-visible card wins; everything under 60% pauses and mutes at once.
    let best = null;
    entries.forEach((e) => {
      const video = e.target.querySelector("video");
      if (!video) return;
      if (e.intersectionRatio >= 0.6) { if (!best || e.intersectionRatio > best.ratio) best = { e, video, ratio: e.intersectionRatio }; }
      else { pauseFeedVideo(video); if (activeFeedVideo === video) { activeFeedVideo = null; feedPlayGen++; } }
    });
    if (best) { currentVideoId = best.e.target.dataset.id; playOnly(best.video); }
  }, { root: $("#feed"), threshold: [0, 0.25, 0.5, 0.6, 0.75, 1] });
  document.querySelectorAll("#feed .card").forEach((c) => observer.observe(c));
}
/* Any stray restart (late play() retry, detached node, other code path)
   is stopped the moment it fires unless it is the one active video. */
document.addEventListener("play", (e) => {
  const v = e.target;
  if (!(v instanceof HTMLVideoElement) || !v.closest("#feed")) return;
  if (v !== activeFeedVideo || !feedCanPlay(v)) pauseFeedVideo(v);
  else document.querySelectorAll("#feed video").forEach((x) => { if (x !== v) pauseFeedVideo(x); });
}, true);
document.addEventListener("visibilitychange", () => {
  if (document.hidden) pauseAllFeedVideos();
  else playVisible();
});
addEventListener("pagehide", () => pauseAllFeedVideos());
/* Drawers/sheets/modals over the feed silence it; closing resumes the
   current card only. */
let feedWasOverlay = false;
new MutationObserver(() => {
  const open = feedOverlayOpen();
  if (open === feedWasOverlay) return;
  feedWasOverlay = open;
  if (open) pauseAllFeedVideos(); else playVisible();
}).observe(document.body, { attributes: true, attributeFilter: ["hidden"], subtree: true });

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

/* Sign-in (real KwikTok account, free tier) */
function setAvatar(el, u) {
  if (!el) return;
  /* v110: accept https AND on-phone data: photos, and always cover/center.
     The v101 .avatar{background:...} shorthand reset background-size to
     auto, so a big photo showed only its top-left corner (often black)
     and looked like it never updated. */
  if (u?.avatarUrl && /^(https:\/\/|data:image\/|blob:)/.test(u.avatarUrl)) {
    el.style.backgroundImage = `url("${u.avatarUrl.replace(/"/g, "%22")}")`;
    el.style.backgroundSize = "cover"; el.style.backgroundPosition = "center";
    el.style.backgroundRepeat = "no-repeat"; el.textContent = "";
  }
  else { el.style.backgroundImage = ""; el.textContent = u ? (u.name || "K").trim()[0].toUpperCase() : "K"; }
}
/* v96: version follows the running build, never a stale hard-coded ?v= */
function kwiktokVersion() {
  try {
    const script = document.querySelector('script[src*="app.js"]');
    const m = script && script.getAttribute("src").match(/[?&]v=(\d+)/);
    if (m) return m[1];
  } catch {}
  return "99";
}
function kwiktokBaseUrl() {
  return "https://kwiktok.github.io/KwikTok/?v=" + kwiktokVersion();
}
function profileUrl() {
  const handle = (user?.username || "kwiktok").toLowerCase();
  return kwiktokBaseUrl() + "#@" + handle;
}
function refreshUser() {
  $("#signInBtn").hidden = !!user;
  $("#profileName").textContent = user ? user.name : "Guest";
  $("#profileBadge").innerHTML = user ? badgeHtml(user, myStats.followers) : "";
  $("#profileHandle").textContent = "@" + (user?.username || "kwiktok");
  setAvatar($("#profileAvatar"), user); setAvatar($("#editAvatar"), user);
  const st = $("#profileStatus"); st.hidden = !user?.status; st.textContent = user?.status || "";
  const bio = $("#profileBio"); bio.hidden = !user?.bio; bio.textContent = user?.bio || "";
  const link = $("#profileLink");
  link.hidden = !user?.link; link.href = user?.link || "#"; link.textContent = user?.link || "";
  $("#profilePrivateNote").hidden = !user?.isPrivate;
  const phone = user?.phone || "";
  /* v116 privacy: phone/email never render on the profile card — own
     Account information in Settings only. */
  $("#settingsPhoneRow").hidden = !phone;
  $("#settingsPhone").textContent = phone;
  const dob = store.get("dob", "");
  const dobRow = $("#settingsDobRow");
  if (dobRow) { dobRow.hidden = !dob; $("#settingsDob").textContent = dob; }
  syncPrivateToggles(); updateStats();
}
function updateStats() {
  const sf = $("#statFollowing"); if (sf) sf.textContent = myStats.following || follows.size;
  $("#statFollowers").textContent = myStats.followers || 0;
  $("#statLikes").textContent = myStats.likesReceived || 0;
}
async function loadMyStats() {
  if (!authUser || !kwiktokSupabase) { updateStats(); return; }
  try {
    const [f1, f2, mine] = await Promise.all([
      kwiktokSupabase.from("follows").select("follower_id", { count: "exact", head: true }).eq("following_id", authUser.id),
      kwiktokSupabase.from("follows").select("following_id", { count: "exact", head: true }).eq("follower_id", authUser.id),
      kwiktokSupabase.from("videos").select("id").eq("author_id", authUser.id)
    ]);
    myStats.followers = f1.count || 0; myStats.following = f2.count || 0;
    followerCounts[authUser.id] = myStats.followers;
    const ids = (mine.data || []).map((v) => v.id);
    if (ids.length) {
      const { count } = await kwiktokSupabase.from("likes")
        .select("video_id", { count: "exact", head: true }).in("video_id", ids);
      myStats.likesReceived = count || 0;
    } else myStats.likesReceived = 0;
  } catch {}
  refreshUser();
}
$("#signInBtn").addEventListener("click", () => requireSignIn(() => {}));
$("#signOutBtn")?.addEventListener("click", async () => {
  try { if (kwiktokSupabase) await kwiktokSupabase.auth.signOut(); } catch {}
  authUser = null; user = null;
  ["user","liked","follows","followers","comments","wallet","chats","notifications","localVideos","savedVideos","blocked","reports","cart","products"].forEach((k)=>{ try{localStorage.removeItem("kwiktok:"+k);}catch{} });
  liked.clear(); follows.clear(); savedVideos.clear(); blockedAuthors.clear(); comments={}; reports=[]; localVideos=[];
  refreshUser(); renderFeed(); toast("Signed out.");
});
$("#signInCancel").addEventListener("click", () => { $("#signInPrompt").hidden = true; pendingAction = null; hideOtp(); });
function setAuthMode(mode) {
  authMode = mode;
  hideOtp();
  $("#emailCodeBtn").hidden = mode !== "in";
  const up = mode === "up";
  ["#signInFirstName", "#signInLastName", "#signInUsername", "#signInPhone", "#signInPasswordConfirm", "#ageAffirmRow"]
    .forEach((id) => { $(id).hidden = !up; });
  $("#signInConfirm").textContent = up ? "Create account" : "Sign in";
  const authTitle = $("#authTitle"); if (authTitle) authTitle.textContent = up ? "Create account" : "Sign in";
  const authHint = $("#authHint"); if (authHint) authHint.textContent = up ? "Create your free KwikTok account to like, comment, follow and upload." : "Sign in to like, comment, follow and upload. Browsing stays free as a guest.";
  const authScroll = document.querySelector("#signInPrompt .auth-scroll"); if (authScroll) authScroll.scrollTop = 0;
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
  /* v116 privacy: never write phone/first/last name to public-read profiles;
     they go to own-row profile_private below. Email remains only until
     username login moves to a server Edge Function. */
  const attempts = [
    { ...base, email: auth.email || details.email || null },
    base
  ];
  let error = null;
  for (const row of attempts) {
    ({ error } = await kwiktokSupabase.from("profiles").upsert(row, { onConflict: "id" }));
    if (!error) break;
  }
  if (error) toast("Signed in, but profile save failed: " + error.message);
  try { // private copy: own-row RLS, never public-read
    const priv = { id: auth.id, email: auth.email || details.email || null,
      phone: phone || null, first_name: details.firstName || meta.first_name || null,
      last_name: details.lastName || meta.last_name || null };
    const dob = details.dob || meta.dob || store.get("dob", "");
    let r = await kwiktokSupabase.from("profile_private")
      .upsert(dob ? { ...priv, dob } : priv, { onConflict: "id" });
    if (r.error && dob) await kwiktokSupabase.from("profile_private").upsert(priv, { onConflict: "id" });
  } catch {}
  return name;
}
async function applySession(session, details = {}) {
  authUser = session?.user || null;
  if (!authUser) { if (user && !user.id) { user = null; store.set("user", null); } refreshUser(); return; }
  const meta = authUser.user_metadata || {};
  if (meta.dob && !store.get("dob", "")) store.set("dob", meta.dob);
  let name = details.displayName || meta.display_name || "";
  let phone = (details.phone || "").trim() || meta.phone || "";
  let username = details.username || meta.username || "";
  var extraProfile = {};
  try {
    let { data, error } = await kwiktokSupabase.from("profiles")
      .select("display_name,username,avatar_url,bio,status,link,is_private").eq("id", authUser.id).maybeSingle();
    if (error) ({ data, error } = await kwiktokSupabase.from("profiles")
      .select("display_name,username,avatar_url").eq("id", authUser.id).maybeSingle());
    if (error) ({ data } = await kwiktokSupabase.from("profiles").select("display_name,username").eq("id", authUser.id).maybeSingle());
    if (data?.display_name) name = data.display_name;
    if (!phone) { try { const { data: priv } = await kwiktokSupabase.from("profile_private")
      .select("phone").eq("id", authUser.id).maybeSingle(); if (priv?.phone) phone = priv.phone; } catch {} }
    if (!username && data?.username) username = data.username;
    extraProfile = data || {};
    if (!data?.display_name || details.username || details.phone) {
      name = await saveProfile(authUser, { ...details, displayName: name, phone, username }) || name;
    }
  } catch {}
  const prev = (user && user.id === authUser.id) ? user : {};
  user = { id: authUser.id, email: authUser.email, name: name || "KwikTok user", phone, username,
    avatarUrl: extraProfile.avatar_url || prev.avatarUrl || "",
    bio: extraProfile.bio ?? prev.bio ?? "", status: extraProfile.status ?? prev.status ?? "",
    link: extraProfile.link ?? prev.link ?? "",
    isPrivate: extraProfile.is_private ?? prev.isPrivate ?? false };
  store.set("user", user); refreshUser(); refreshSecurity(); loadMyStats(); loadPeople();
}

/* Email code verification (KwikTok code, no link needed) */
const KWIKTOK_URL = "https://kwiktok.github.io/KwikTok/";
let pendingOtp = null;
let otpResendUntil = 0, otpResendTimer = null;
function otpCooldownLeft() { return Math.max(0, Math.ceil((otpResendUntil - Date.now()) / 1000)); }
function paintOtpResend() {
  const btn = $("#otpResend"); if (!btn) return;
  const left = otpCooldownLeft();
  btn.disabled = left > 0;
  btn.textContent = left > 0 ? "Resend code (" + left + "s)" : "Resend code";
  clearTimeout(otpResendTimer);
  if (left > 0) otpResendTimer = setTimeout(paintOtpResend, 1000);
}
function friendlyAuthError(e) {
  const m = (e && e.message) || String(e || "");
  if (/rate limit|only request this after/i.test(m)) return "A code was just sent. Wait about a minute, check Primary and Spam, then tap Resend code.";
  if (/invalid|expired|token/i.test(m)) return "That code is wrong or expired. Check the newest KwikTok Team email, or tap Resend code.";
  return m;
}
function hideOtp() {
  pendingOtp = null;
  try { sessionStorage.removeItem("kwiktok:pendingOtp"); } catch {}
  const prompt = $("#signInPrompt"); if (prompt) prompt.classList.remove("otp-mode");
  const sec = $("#otpSection"); if (sec) sec.hidden = true;
  const code = $("#otpCode"); if (code) code.value = "";
  const up = authMode === "up";
  const t = $("#authTitle"); if (t) t.textContent = up ? "Create account" : "Sign in";
  const h = $("#authHint"); if (h) h.textContent = up ? "Create your free KwikTok account to like, comment, follow and upload." : "Sign in to like, comment, follow and upload. Browsing stays free as a guest.";
}
function showOtp(email, type, details = {}, sentAt = Date.now()) {
  pendingOtp = { email, type, details };
  try { sessionStorage.setItem("kwiktok:pendingOtp", JSON.stringify({ email, type, details, sentAt })); } catch {}
  $("#signInPrompt").hidden = false;
  $("#signInPrompt").classList.add("otp-mode");
  $("#otpEmailLabel").textContent = email;
  $("#otpSection").hidden = false;
  $("#authTitle").textContent = "Enter your code";
  $("#authHint").textContent = "KwikTok Team sent a code to " + email + ". Check Primary first. If it is in Spam, tap Not spam / move it to Primary and add kwiktokapp@gmail.com to contacts.";
  $("#signInStatus").textContent = "Enter the code from your KwikTok Team email.";
  const sc = document.querySelector("#signInPrompt .auth-scroll"); if (sc) sc.scrollTop = 0;
  $("#otpSection").scrollIntoView({ block: "start" });
  otpResendUntil = Math.max(otpResendUntil, sentAt + 60000); paintOtpResend();
  setTimeout(() => $("#otpCode").focus(), 80);
}
/* v114: switching to Gmail can reload the app and used to lose the code box.
   Restore the pending code step on reopen (30 min window). */
try {
  const saved = JSON.parse(sessionStorage.getItem("kwiktok:pendingOtp") || "null");
  if (saved && saved.email && Date.now() - (saved.sentAt || 0) < 30 * 60000) {
    setTimeout(() => { if (!authUser) showOtp(saved.email, saved.type || "signup", saved.details || {}, saved.sentAt); }, 400);
  } else sessionStorage.removeItem("kwiktok:pendingOtp");
} catch {}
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
    status.textContent = "Code did not work: " + friendlyAuthError(e);
  } finally { btn.disabled = false; }
});
$("#otpResend").addEventListener("click", async () => {
  const status = $("#signInStatus"), btn = $("#otpResend");
  if (!pendingOtp || !kwiktokSupabase) { status.textContent = "Request a new KwikTok code first."; return; }
  if (otpCooldownLeft() > 0) { status.textContent = "Wait " + otpCooldownLeft() + "s, then tap Resend code. Check Primary and Spam first."; return; }
  btn.disabled = true; status.textContent = "Sending a new code…";
  try {
    const res = pendingOtp.type === "signup"
      ? await kwiktokSupabase.auth.resend({ type: "signup", email: pendingOtp.email, options: { emailRedirectTo: KWIKTOK_URL } })
      : await kwiktokSupabase.auth.signInWithOtp({ email: pendingOtp.email, options: { shouldCreateUser: false, emailRedirectTo: KWIKTOK_URL } });
    if (res.error) {
      if (authMode === "in" && /confirm/i.test(res.error.message || "")) {
        showOtp(pendingOtp.email, "signup", {});
        toast("Confirm your KwikTok account with the email code 📧");
        return;
      }
      throw res.error;
    }
    otpResendUntil = Date.now() + 60000;
    try { const sv = JSON.parse(sessionStorage.getItem("kwiktok:pendingOtp") || "null"); if (sv) { sv.sentAt = Date.now(); sessionStorage.setItem("kwiktok:pendingOtp", JSON.stringify(sv)); } } catch {}
    status.textContent = "New KwikTok Team code sent to " + pendingOtp.email + ". Check Primary first, then Spam.";
    toast("New code sent 📧");
  } catch (e) {
    status.textContent = "Could not resend: " + friendlyAuthError(e);
  } finally { paintOtpResend(); }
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
  if (!kwiktokSupabase) { status.textContent = "KwikTok is unreachable right now. Check your connection and try again."; return; }
  if (authMode === "up") {
    if (!firstName || !lastName) { status.textContent = "Enter your first name and last name."; return; }
    if (!/^[a-z0-9._]{3,30}$/.test(username)) { status.textContent = "Username: 3-30 letters, numbers, dot or underscore."; return; }
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(identifier)) { status.textContent = "Enter a valid email."; return; }
    if (phone && phone.replace(/\D/g, "").length < 7) { status.textContent = "Check the phone number, or leave it empty."; return; }
    if (password.length < 6) { status.textContent = "Password needs at least 6 characters."; return; }
    if (password !== confirm) { status.textContent = "Passwords do not match. Try again."; return; }
    if (!$("#ageAffirm").checked) { status.textContent = "Confirm you meet the minimum age and agree to the Terms."; return; }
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
          ...(phone ? { phone } : {}), ...(store.get("dob","") ? { dob: store.get("dob","") } : {}) } } })
      : await kwiktokSupabase.auth.signInWithPassword({ email, password });
    if (res.error) {
      if (authMode === "in" && /confirm/i.test(res.error.message || "")) {
        const rr = await kwiktokSupabase.auth.resend({ type: "signup", email, options: { emailRedirectTo: KWIKTOK_URL } });
        showOtp(email, "signup", {});
        if (rr.error) $("#signInStatus").textContent = friendlyAuthError(rr.error);
        toast("Confirm your KwikTok account with the email code 📧");
        return;
      }
      throw res.error;
    }
    if (!res.data.session) {
      /* v114: existing confirmed email returns no identities and NO email is
         sent — never tell that person a code is coming. */
      if (authMode === "up" && res.data.user && !(res.data.user.identities || []).length) {
        setAuthMode("in"); $("#signInEmail").value = email;
        $("#signInStatus").textContent = "That email already has a KwikTok account. Sign in with your password, or tap Email me a code instead.";
        toast("Account already exists — sign in");
        return;
      }
      showOtp(email, "signup", details); toast("KwikTok Team code sent to your email 📧"); return;
    }
    await finishSignIn(res.data.session, authMode === "up" ? details : {});
  } catch (e) {
    status.textContent = friendlyAuthError(e) || "Sign-in failed. Try again.";
    toast("Sign-in failed");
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
    let { data, error } = await kwiktokSupabase.from("videos")
      .select("id,author_id,title,video_url,created_at,allow_download,sound_name,sound_id,filter_name,filter_css,visibility").order("created_at", { ascending: false }).limit(50);
    if (error) ({ data, error } = await kwiktokSupabase.from("videos")
      .select("id,author_id,title,video_url,created_at").order("created_at", { ascending: false }).limit(50));
    if (error) throw error;
    if (!data?.length) return; // keep seed videos
    const authorIds = [...new Set(data.map((v) => v.author_id).filter(Boolean))];
    let { data: profs, error: profErr } = await kwiktokSupabase.from("profiles")
      .select("id,username,display_name,avatar_url").in("id", authorIds);
    if (profErr) ({ data: profs } = await kwiktokSupabase.from("profiles")
      .select("id,username,display_name").in("id", authorIds));
    await fetchFollowerCounts(authorIds);
    const byId = Object.fromEntries((profs || []).map((x) => [x.id, x]));
    const { data: likeRows } = await kwiktokSupabase.from("likes").select("video_id").in("video_id", data.map((v) => v.id));
    const likeCounts = {}; (likeRows || []).forEach((r) => { likeCounts[r.video_id] = (likeCounts[r.video_id] || 0) + 1; });
    remoteVideos = data.filter((v) => v.video_url && (v.visibility !== "private" || (authUser && v.author_id === authUser.id))).map((v) => ({
      id: v.id, authorId: v.author_id,
      author: byId[v.author_id]?.username || "kwiktok",
      name: byId[v.author_id]?.display_name || "KwikTok user",
      avatarUrl: byId[v.author_id]?.avatar_url || "",
      caption: cleanVideoCaption(v.title), src: v.video_url, createdAt: v.created_at || "", likes: likeCounts[v.id] || 0, allowDownload: v.allow_download !== false, soundName: v.sound_name||"", soundId: v.sound_id||"", filterName: v.filter_name||"", filterCss: v.filter_css||"", private: v.visibility === "private"
    }));
    if (remoteVideos.length) renderFeed();
  } catch (e) { toast("Could not load online videos — showing seed videos."); }
}
if (kwiktokSupabase) {
  kwiktokSupabase.auth.getSession().then(({ data }) => applySession(data.session)).catch(() => {});
  kwiktokSupabase.auth.onAuthStateChange((_e, session) => { if (!session) applySession(null); });
  loadRemoteVideos();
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
  $("#editProfileView").hidden = name !== "editProfile";
  $("#studioView").hidden = name !== "studio";
  $("#liveCenterView").hidden = name !== "liveCenter";
  $("#shopView").hidden = name !== "shop";
  $("#topbar").hidden = ["create","liveRoom","liveSetup"].includes(name);
  $("#bottomNav").hidden = ["create","liveRoom","liveSetup"].includes(name);
  if (name !== "create" && name !== "liveSetup" && name !== "liveRoom") stopCamera();
  if (name === "discover") renderDiscover();
  if (name === "sounds") renderSounds();
  if (name === "inbox") renderInbox();
  if (name === "profile") { renderProfileGrid(); renderWallet(); }
  if (name === "wallet") renderWallet();
  if (name === "people") renderPeople(peopleTab);
  if (name === "settings") { $("#settingsLang").textContent = $("#langSelect").selectedOptions[0].textContent; renderSettingsExtras(); }
  if (name === "profile") loadMyStats();
  if (name === "studio") renderStudio();
  if (name === "editProfile") fillEditProfile();
  if (name === "shop") { renderShop(); loadRemoteProducts(); }
  document.querySelectorAll("#bottomNav button").forEach((b) => b.classList.toggle("active", b.dataset.view === name));
  if (name !== "feed") pauseAllFeedVideos();
  else playVisible();
  if (name === "admin") renderAdmin();
}
document.querySelectorAll("#bottomNav button").forEach((b) =>
  b.addEventListener("click", () => {
    if (b.dataset.view === "create") requireSignIn(() => { showView("create"); startCamera(); });
    else showView(b.dataset.view);
  }));

/* Announcements: Inbox only — never a banner on the For You feed (v30).
   Published announcements are loaded into Inbox notifications by
   loadAnnouncementsToInbox() below; legacy banner text is cleared. */
try { localStorage.removeItem("kwiktok:announcement"); } catch {}
$("#adminPublishAnnouncement").addEventListener("click", async () => {
  const text = $("#adminAnnouncement").value.trim(); if (!text) { toast("Write an announcement first."); return; }
  if (!kwiktokSupabase || !authUser) { toast("Sign in as the app owner to publish to everyone's Inbox."); return; }
  const { data, error } = await kwiktokSupabase.from("announcements").insert({body:text,active:true}).select("id,body,created_at").single();
  if (error) { toast("Announcement not published: " + error.message); return; }
  $("#adminAnnouncement").value = "";
  if (typeof addAnnouncementToInbox === "function" && data) addAnnouncementToInbox(data);
  toast("Announcement published to everyone's Inbox ✓");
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

/* v122 auto-update: every account/user gets the newest build on open,
   no re-download. SW network-first + version check + one safe reload. */
if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  navigator.serviceWorker.addEventListener("controllerchange", () => {
    const key = "kwiktok-sw-reloaded-" + kwiktokVersion();
    if (sessionStorage.getItem(key)) return;
    sessionStorage.setItem(key, "1"); location.reload();
  });
  navigator.serviceWorker.register("sw.js", { updateViaCache: "none" })
    .then((reg) => { reg.update().catch(() => {});
      document.addEventListener("visibilitychange", () => {
        if (!document.hidden) reg.update().catch(() => {}); });
      setInterval(() => reg.update().catch(() => {}), 3600000);
    }).catch(() => {});
}
(function kwiktokAutoUpdate(){
  if (!location.protocol.startsWith("http")) return;
  const check = async () => {
    try {
      const res = await fetch("version.json?t=" + Date.now(), { cache: "no-store" });
      if (!res.ok) return;
      const { version } = await res.json();
      const current = Number(kwiktokVersion()) || 0;
      if (version > current && !sessionStorage.getItem("kwiktok-updated-" + version)) {
        sessionStorage.setItem("kwiktok-updated-" + version, "1");
        if ("caches" in window) {
          const keys = await caches.keys();
          await Promise.all(keys.map((k) => caches.delete(k)));
        }
        const url = new URL(location.href);
        url.searchParams.set("v", String(version));
        location.replace(url.toString());
      }
    } catch {}
  };
  check();
  document.addEventListener("visibilitychange", () => { if (!document.hidden) check(); });
})();

/* ===== Discover / Sounds / Inbox / Profile grid ===== */
const TRENDS = ["#kwiktok", "#dancehall", "#dahmaster", "#live", "#comedy", "#music"];
const SOUNDS = [
  { id: "riddim", name: "Dancehall Riddim — KwikTok Original", uses: "Free in KwikTok" },
  { id: "island", name: "Island Glow Beat — KwikTok Original", uses: "Free in KwikTok" },
  { id: "energy", name: "Dah-Master Energy Beat — KwikTok Original", uses: "Free in KwikTok" },
  { id: "konpa", name: "Konpa Bounce — KwikTok Original", uses: "Free in KwikTok" }
];
let blocked = blockedAuthors;
let profileTab = "videos";

function tile(v, opts = {}) {
  const b = document.createElement("button");
  b.className = "tile";
  b.innerHTML = `<video src="${v.src}" muted playsinline preload="metadata"></video><span>❤️ ${likeCount(v)}</span>` +
    (pinnedVideo === v.id ? '<span class="tile-badge">📌 Pinned</span>' : "") +
    (v.private ? '<span class="tile-badge">🔒</span>' : "");
  b.addEventListener("click", () => { feedTab="forYou"; showView("feed"); renderFeed(); document.querySelector(`.card[data-id="${v.id}"]`)?.scrollIntoView(); });
  if (opts.del && window.isOwnVideo && window.isOwnVideo(v)) {
    const del = document.createElement("span"); del.className = "del-btn"; del.setAttribute("role", "button");
    del.setAttribute("aria-label", "Delete video"); del.title = "Delete video";
    del.innerHTML = window.kwiktokTrashIcon || "";
    del.addEventListener("click", (e) => { e.stopPropagation(); e.preventDefault(); window.deleteOwnVideo(v); });
    b.appendChild(del);
  }
  if (opts.pin) {
    const pin = document.createElement("span"); pin.className = "pin-btn"; pin.setAttribute("role", "button");
    pin.textContent = pinnedVideo === v.id ? "📌 Unpin" : "📌 Pin";
    pin.addEventListener("click", (e) => { e.stopPropagation();
      pinnedVideo = pinnedVideo === v.id ? null : v.id; store.set("pinnedVideo", pinnedVideo);
      toast(pinnedVideo ? "Pinned to your profile 📌" : "Unpinned."); renderProfileGrid(); });
    b.appendChild(pin);
  }
  return b;
}
function myVideos() {
  const handle = (user?.username || "").toLowerCase();
  return allVideos().filter((v) => v.mine || (authUser && v.authorId === authUser.id) ||
    (handle && v.author === handle));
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
  const hits = allVideos().filter((v) => !v.private && !blocked.has(v.author) &&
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
    use.addEventListener("click", () => requireSignIn(async () => { showView("create"); startCamera(); const beat = BEATS.find((b) => b.id === s.id); if (beat) await selectBeat(beat); }));
    li.appendChild(use); list.appendChild(li);
  });
}
function renderInbox() {
  const items = store.get("inbox", []);
  const list = $("#inboxList"); list.innerHTML = items.length ? "" : '<li class="muted">No notifications yet. Likes, comments and followers will appear here.</li>';
  items.forEach((n) => { const li=document.createElement("li"); li.textContent=(n.icon||"🔔")+" "+n.text+" · "+(n.when||""); list.appendChild(li); });
  const badge=$("#inboxBadge"); badge.textContent=items.length; badge.hidden=items.length===0;
}
async function renderProfileGrid() {
  const grid = $("#profileGrid"); grid.innerHTML = ""; grid.style.gridTemplateColumns = "";
  const note = $("#profileGridNote"); note.textContent = "";
  $("#playlistTools").hidden = profileTab !== "playlists";
  if (profileTab === "drafts") return renderDrafts(grid, note);
  if (profileTab === "playlists") { renderPlaylists(); grid.innerHTML = ""; return; }
  let mine;
  if (profileTab === "liked") mine = allVideos().filter((v) => liked.has(v.id));
  else if (profileTab === "saved") { mine = allVideos().filter((v) => savedVideos.has(v.id));
    note.textContent = "Saved with 🔖 on any video. Saved on this phone" + (authUser ? " and your account when the saved table is ready." : "."); }
  else if (profileTab === "private") { mine = myVideos().filter((v) => v.private);
    note.textContent = "Private videos are only for you — they are not published to the feed."; }
  else { mine = myVideos().filter((v) => !v.private); }
  { const dir = window.__profileSortOldest ? 1 : -1;
    const when = (v) => Date.parse(v.createdAt || v.created_at || "") || 0;
    mine.sort((a, b) => ((pinnedVideo === b.id) - (pinnedVideo === a.id)) || dir * (when(a) - when(b))); }
  if (!mine.length) grid.innerHTML = '<p class="muted">Nothing here yet.</p>';
  mine.forEach((v) => grid.appendChild(tile(v, { pin: profileTab === "videos", del: profileTab === "videos" || profileTab === "private" })));
}
document.querySelectorAll("[data-ptab]").forEach((b) => b.addEventListener("click", () => {
  profileTab = b.dataset.ptab;
  document.querySelectorAll("[data-ptab]").forEach((x) => x.classList.toggle("active", x === b));
  renderProfileGrid();
}));
$("#settingsBtn").addEventListener("click", () => showView("settings"));
$("#settingsAdmin").addEventListener("click", () => { if (!isFounder(user)) { toast("Admin is for the app owner account only."); return; } showView("admin"); });
document.querySelectorAll("[data-back]").forEach((b) =>
  b.addEventListener("click", () => showView(b.dataset.back)));
function setFeedTab(tab){feedTab=tab;$("#tabForYou").classList.toggle("active",tab==="forYou");$("#tabFollowing").classList.toggle("active",tab==="following");showView("feed");renderFeed();}
$("#tabForYou").addEventListener("click",()=>setFeedTab("forYou"));
$("#tabFollowing").addEventListener("click",()=>setFeedTab("following"));
$("#tabLive").addEventListener("click", () => requireSignIn(() => { showView("liveSetup"); startCamera($("#liveSetupPreview")); }));

/* ===== v112 Share sheet: WhatsApp/Messenger/Facebook/X/Copy/More/Repost/Download only ===== */
let shareVideo = null;
function canDownloadVideo(v) {
  if (!v) return false;
  const mine = v.mine || (authUser && v.authorId === authUser.id) ||
    (user?.username && v.author === user.username.toLowerCase());
  return mine || v.allowDownload !== false;
}
async function downloadVideoFile(v) {
  const ext = (v.src.split("?")[0].split(".").pop() || "mp4").replace(/[^a-z0-9]/gi, "").slice(0, 5) || "mp4";
  const name = "kwiktok-" + (v.author || "video") + "-" + String(v.id).slice(0, 8) + "." + ext;
  try {
    $("#shareStatus").textContent = "Downloading…";
    const res = await fetch(v.src);
    if (!res.ok) throw new Error("HTTP " + res.status);
    const blob = await res.blob();
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob); a.download = name;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    $("#shareStatus").textContent = "Downloaded ⬇ " + name;
  } catch {
    window.open(v.src, "_blank");
    $("#shareStatus").textContent = "Opened the video file — use your browser Save/Download.";
  }
}
function openShare(v) {
  shareVideo = v; $("#shareStatus").textContent = "";
  $("#shareDownloadBtn").hidden = !canDownloadVideo(v);
  const delBtn = $("#shareDeleteBtn"); if (delBtn) delBtn.hidden = !(window.isOwnVideo && window.isOwnVideo(v));
  $("#shareSheet").hidden = false;
}
$("#shareClose").addEventListener("click", () => { $("#shareSheet").hidden = true; });
document.querySelectorAll("[data-share]").forEach((b) => b.addEventListener("click", async () => {
  const url = location.href.split("#")[0] + "#video=" + (shareVideo ? shareVideo.id : "");
  const kind = b.dataset.share;
  if (kind === "download") { if (canDownloadVideo(shareVideo)) await downloadVideoFile(shareVideo); }
  else if (kind === "copy") {
    try { await navigator.clipboard.writeText(url); $("#shareStatus").textContent = "Link copied."; }
    catch { $("#shareStatus").textContent = url; }
  } else if (kind === "whatsapp") window.open("https://wa.me/?text=" +
    encodeURIComponent("Watch @" + (shareVideo?.author || "kwiktok") + " on KwikTok " + url), "_blank");
  else if (kind === "messenger") {
    const fbId = window.KWIKTOK_OAUTH?.facebookAppId;
    if (fbId) window.open("https://www.facebook.com/dialog/send?app_id=" + encodeURIComponent(fbId) +
      "&link=" + encodeURIComponent(url) + "&redirect_uri=" + encodeURIComponent(url), "_blank");
    else {
      try { await navigator.clipboard.writeText(url); } catch {}
      $("#shareStatus").textContent = "Opening Messenger — link copied, paste it in your chat.";
      const t = Date.now();
      location.href = "fb-messenger://share/?link=" + encodeURIComponent(url);
      setTimeout(() => { if (!document.hidden && Date.now() - t < 2500)
        window.open("https://www.messenger.com/", "_blank"); }, 1400);
    }
  }
  else if (kind === "x") window.open("https://twitter.com/intent/tweet?url=" + encodeURIComponent(url), "_blank");
  else if (kind === "facebook") window.open("https://www.facebook.com/sharer/sharer.php?u=" + encodeURIComponent(url), "_blank");
  else if (kind === "more") {
    if (navigator.share) { try { await navigator.share({ title: "KwikTok",
      text: "Watch @" + (shareVideo?.author || "kwiktok") + " on KwikTok", url }); } catch {} }
    else { try { await navigator.clipboard.writeText(url);
      $("#shareStatus").textContent = "Link copied."; } catch { $("#shareStatus").textContent = url; } }
  }
  else if (kind === "repost") { $("#shareSheet").hidden = true;
    if (shareVideo) requireSignIn(() => toggleRepost(shareVideo, null)); }

}));

/* ===== Create camera v21: canvas Smooth baked in + sound mix + live tools =====
   Smooth is real on-device canvas skin smoothing (face-aware when detection is
   available, strong full-frame fallback otherwise). It softens dark spots,
   pimples and oil shine in preview AND in the recorded file. It does not
   perfectly erase skin marks. */
let camStream = null, facing = "user", flashOn = false, timerSecs = 0;
let speed = 1, currentFilter = "none";
/* v84: Smooth/Beauty are USER controls only. Effects must NEVER change them.
   One-time reset: v83 and earlier auto-set Smooth when an effect was tapped,
   so clear that stored value once; after that only the user's own choice
   persists (default off). */
let beauty = Math.min(100, Math.max(0, Number(store.get("beautyLevel", 0)) || 0));
let smoothLevel = (() => {
  if (!store.get("smoothUserV84", false)) { store.set("smoothUserV84", true); store.set("smoothLevel", 0); return 0; }
  return Math.min(3, Math.max(0, Number(store.get("smoothLevel", 0)) || 0));
})();
let recorder = null, recordedChunks = [], recordedBlob = null, recordTick = null;
let activeVideo = null, activeCanvas = null, processedStream = null, rafId = null, lastFrameAt = 0;
let bgState = { name: "No bg", css: "", stops: null, image: null };
let effectSticker = "";
let duetMode = null, duetSource = null;
let camLayout = "full", camMode = "video", camDurationLimit = 600, camCaption = ""; // {kind:'duet'|'stitch', src, author}
const FILTERS = [
  ["None", "none"], ["Vivid", "saturate(1.6) contrast(1.1)"], ["Warm", "sepia(.45) saturate(1.3)"],
  ["Cool", "hue-rotate(18deg) saturate(1.2)"], ["Mono", "grayscale(1) contrast(1.15)"],
  ["Glow", "brightness(1.15) saturate(1.25)"], ["Vintage", "sepia(.7) contrast(.95) brightness(1.05)"]
];
const BACKGROUNDS = [
  ["No bg", "", null], ["Living room", "linear-gradient(180deg,#f6d365,#b5651d 55%,#5b3413)", ["#f6d365", "#b5651d", "#5b3413"]],
  ["Balcony", "linear-gradient(180deg,#87ceeb,#f7c873 55%,#8b5a2b)", ["#87ceeb", "#f7c873", "#8b5a2b"]],
  ["Forest", "linear-gradient(180deg,#a8e063,#2e7d32 55%,#1b4332)", ["#a8e063", "#2e7d32", "#1b4332"]],
  ["Disco neon", "linear-gradient(160deg,#12002f,#7209b7 40%,#f72585 75%,#4cc9f0)", ["#12002f", "#7209b7", "#f72585", "#4cc9f0"]],
  ["Beach", "linear-gradient(180deg,#4cc9f0,#ffe8a3 55%,#f4a261)", ["#4cc9f0", "#ffe8a3", "#f4a261"]],
  ["City night", "linear-gradient(180deg,#0b0b2a,#23235f 60%,#f72585)", ["#0b0b2a", "#23235f", "#f72585"]],
  ["Studio", "linear-gradient(180deg,#3a3a4a,#14141f)", ["#3a3a4a", "#14141f"]],
  ["Sunset", "linear-gradient(160deg,#ff5e62,#ffc371)", ["#ff5e62", "#ffc371"]],
  ["Ocean", "linear-gradient(160deg,#0077b6,#00b4d8)", ["#0077b6", "#00b4d8"]],
  ["Gold", "linear-gradient(160deg,#d4af37,#7a5c00)", ["#d4af37", "#7a5c00"]],
  ["Jungle", "linear-gradient(160deg,#1b5e20,#9ccc65)", ["#1b5e20", "#9ccc65"]]
];
const canvasFor = (video) => video && document.getElementById(
  video.id === "liveSetupPreview" ? "liveSetupCanvas" :
  video.id === "liveHostVideo" ? "liveHostCanvas" : "cameraCanvas");
const mkCanvas = () => document.createElement("canvas");
const blurCanvas = mkCanvas(), smoothCanvas = mkCanvas(), maskCanvas = mkCanvas(), detailCanvas = mkCanvas(), detectCanvas = mkCanvas();

function coverRect(sw, sh, dw, dh) {
  const scale = Math.max(dw / sw, dh / sh), w = dw / scale, h = dh / scale;
  return { x: (sw - w) / 2, y: (sh - h) / 2, w, h };
}
function drawCover(ctx, img, dx, dy, dw, dh, filter) {
  const sw = img.videoWidth || img.naturalWidth || img.width, sh = img.videoHeight || img.naturalHeight || img.height;
  if (!sw || !sh) return;
  const r = coverRect(sw, sh, dw, dh);
  ctx.save(); if (filter) ctx.filter = filter;
  ctx.drawImage(img, r.x, r.y, r.w, r.h, dx, dy, dw, dh); ctx.restore();
}
/* v83 beauty realism: the 10 beauty effects are professional color grades +
   feathered face smoothing + soft glow. NO drawn lips/brows/blush/shapes. */
const BEAUTY_GRADES = {
  "Beauty \u2661":  { b:1.06, c:1.03, s:1.18, hue:-3, tint:"#ffd9e8", tintA:.34, glow:.34 },
  "Blue Gloss":   { b:1.05, c:1.04, s:1.12, hue: 6, tint:"#cfe4ff", tintA:.38, glow:.30 },
  "Pretty":       { b:1.07, c:0.99, s:1.16, hue:-4, tint:"#ffd3e2", tintA:.40, glow:.38 },
  "Dramatic":     { b:1.02, c:1.12, s:1.22, hue:-2, tint:"#e8d5ff", tintA:.26, glow:.20 },
  "Cutest":       { b:1.08, c:0.97, s:1.20, hue:-6, tint:"#ffe0ec", tintA:.44, glow:.42 },
  "Soft Aura":    { b:1.10, c:0.94, s:1.02, hue: 0, tint:"#fff1f6", tintA:.50, glow:.55 },
  "Beauty Boost": { b:1.09, c:1.02, s:1.24, hue:-3, tint:"#ffe9d6", tintA:.42, glow:.50, smooth:1.0 },
  "Soft Drop":    { b:1.07, c:0.98, s:1.08, hue: 3, tint:"#dff3ff", tintA:.42, glow:.48 },
  "Soft Lyrics":  { b:1.05, c:1.00, s:1.15, hue:-5, tint:"#f3dcff", tintA:.38, glow:.34 },
  "Star Gloss":   { b:1.08, c:1.04, s:1.20, hue:-2, tint:"#fff0c9", tintA:.45, glow:.52 }
};
function beautyGrade() { return (typeof arEffect !== "undefined" && arEffect && BEAUTY_GRADES[arEffect.name]) || null; }
function lookFilter() {
  // v76: clean professional base lighting/glow always (not an effect, no label)
  const g = beautyGrade();
  if (g) return `brightness(${g.b}) contrast(${g.c}) saturate(${g.s}) hue-rotate(${g.hue}deg)`;
  const base = "brightness(1.07) contrast(1.04) saturate(1.10)";
  const beautyCss = beauty ? ` brightness(${1 + beauty / 500}) contrast(${1 - beauty / 900}) saturate(${1 + beauty / 600})` : "";
  return (base + " " + (currentFilter === "none" ? "" : currentFilter) + beautyCss).trim();
}
function drawBackground(ctx, w, h) {
  if (!bgState.css && !bgState.image) return;
  ctx.save(); ctx.globalCompositeOperation = "soft-light"; ctx.globalAlpha = 0.9;
  if (bgState.image) drawCover(ctx, bgState.image, 0, 0, w, h);
  else if (bgState.stops) {
    const g = ctx.createLinearGradient(0, 0, w * 0.3, h);
    bgState.stops.forEach((c, i) => g.addColorStop(i / Math.max(1, bgState.stops.length - 1), c));
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
  }
  ctx.restore();
}
/* ---- Face detection: native first, MediaPipe CDN lazy, graceful fallback ---- */
let faceBox = null, faceBoxAt = 0, detecting = false, lastDetectAt = 0;
let nativeDetector = null, mpDetector = null, mpLoading = null, mpFailed = false;
function setFaceBox(box) {
  if (!box) return;
  if (faceBox && Date.now() - faceBoxAt < 1200) {
    const k = 0.45;
    box = { x: faceBox.x + (box.x - faceBox.x) * k, y: faceBox.y + (box.y - faceBox.y) * k,
            w: faceBox.w + (box.w - faceBox.w) * k, h: faceBox.h + (box.h - faceBox.h) * k };
  }
  faceBox = box; faceBoxAt = Date.now();
}
function mapBoxToCanvas(bx, by, bw, bh, video, canvas) {
  const r = coverRect(video.videoWidth, video.videoHeight, canvas.width, canvas.height);
  return { x: (bx - r.x) / r.w * canvas.width, y: (by - r.y) / r.h * canvas.height,
           w: bw / r.w * canvas.width, h: bh / r.h * canvas.height };
}
function loadMediaPipe() {
  if (mpDetector || mpFailed) return Promise.resolve(mpDetector);
  if (mpLoading) return mpLoading;
  mpLoading = new Promise((resolve) => {
    const done = (v) => { if (!v) mpFailed = true; resolve(v); };
    try {
      const s = document.createElement("script");
      s.src = "https://cdn.jsdelivr.net/npm/@mediapipe/face_detection@0.4/face_detection.js";
      s.onload = () => {
        try {
          mpDetector = new window.FaceDetection({
            locateFile: (f) => "https://cdn.jsdelivr.net/npm/@mediapipe/face_detection@0.4/" + f });
          mpDetector.setOptions({ model: "short", minDetectionConfidence: 0.45 });
          mpDetector.onResults((res) => {
            detecting = false;
            const d = res && res.detections && res.detections[0];
            if (d && activeVideo && activeCanvas && activeVideo.videoWidth) {
              const b = d.boundingBox, vw = activeVideo.videoWidth, vh = activeVideo.videoHeight;
              setFaceBox(mapBoxToCanvas((b.xCenter - b.width / 2) * vw, (b.yCenter - b.height / 2) * vh,
                b.width * vw, b.height * vh, activeVideo, activeCanvas));
            }
          });
          done(mpDetector);
        } catch { done(null); }
      };
      s.onerror = () => done(null);
      document.head.appendChild(s);
      setTimeout(() => { if (!mpDetector) done(null); }, 12000);
    } catch { done(null); }
  });
  return mpLoading;
}
async function detectFace(video, canvas) {
  const now = Date.now();
  if (!smoothLevel || detecting || now - lastDetectAt < 240 || !video.videoWidth) return;
  lastDetectAt = now; detecting = true;
  try {
    if ("FaceDetector" in window) {
      if (!nativeDetector) nativeDetector = new window.FaceDetector({ fastMode: true, maxDetectedFaces: 1 });
      const faces = await nativeDetector.detect(video);
      detecting = false;
      const b = faces && faces[0] && faces[0].boundingBox;
      if (b) setFaceBox(mapBoxToCanvas(b.x, b.y, b.width, b.height, video, canvas));
      return;
    }
    const mp = await loadMediaPipe();
    if (!mp) { detecting = false; return; }
    detectCanvas.width = 256; detectCanvas.height = Math.max(144, Math.round(256 * video.videoHeight / video.videoWidth));
    detectCanvas.getContext("2d").drawImage(video, 0, 0, detectCanvas.width, detectCanvas.height);
    await mp.send({ image: detectCanvas }); // onResults clears detecting
    setTimeout(() => { detecting = false; }, 900);
  } catch { detecting = false; }
}
/* ---- Smooth skin pass ---- */
function beautyGlowPass(ctx, w, h, region) {
  const g = beautyGrade(); if (!g) return;
  // Subtle color-grade tint over the whole frame (soft-light, no hard edges)
  ctx.save(); ctx.globalCompositeOperation = "soft-light";
  ctx.globalAlpha = g.tintA * 0.55; ctx.fillStyle = g.tint; ctx.fillRect(0, 0, w, h); ctx.restore();
  // Feathered glow centered on the tracked face (screen blend, no drawn shape)
  const fresh = faceBox && Date.now() - faceBoxAt < 1600;
  let cx = w / 2, cy = h * 0.42, rad = Math.min(w, h) * 0.62;
  if (fresh) { let fx = faceBox.x, fw = faceBox.w;
    if (region) { fx = region.x + fx * region.w / w; fw = fw * region.w / w; }
    cx = fx + fw / 2; cy = faceBox.y + faceBox.h * 0.5; rad = Math.max(fw, faceBox.h) * 0.95; }
  ctx.save(); ctx.globalCompositeOperation = "screen"; ctx.globalAlpha = g.glow * 0.30;
  const gr = ctx.createRadialGradient(cx, cy, rad * 0.08, cx, cy, rad);
  gr.addColorStop(0, g.tint); gr.addColorStop(0.65, g.tint); gr.addColorStop(1, "rgba(0,0,0,0)");
  // screen with a colored gradient: fade via a second transparent stop using globalAlpha only
  ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(cx, cy, rad, 0, Math.PI * 2); ctx.fill(); ctx.restore();
}
function smoothPass(ctx, video, w, h, region) {
  const level = smoothLevel, grade = beautyGrade();
  if (!level) { beautyGlowPass(ctx, w, h, region); return; }
  const alpha = [0, 0.28, 0.42, 0.55][level]; // v84: user level only, effects never scale it; gentle, no blur look
  const bright = [1, 1.02, 1.04, 1.06][level], sat = [1, 1.03, 1.06, 1.09][level];
  // v84: mild downscale/upscale only when the USER turned Smooth on — no blur filter
  const div = [1, 2, 3, 4][level];
  blurCanvas.width = Math.max(48, Math.round(w / div)); blurCanvas.height = Math.max(48, Math.round(h / div));
  const bctx = blurCanvas.getContext("2d");
  drawCover(bctx, video, 0, 0, blurCanvas.width, blurCanvas.height, lookFilter());
  smoothCanvas.width = w; smoothCanvas.height = h;
  const sctx = smoothCanvas.getContext("2d");
  sctx.save(); sctx.imageSmoothingEnabled = true; sctx.imageSmoothingQuality = "high";
  sctx.filter = `brightness(${bright}) contrast(${1 - level * 0.015}) saturate(${sat})`; // v84: no blur()
  sctx.drawImage(blurCanvas, 0, 0, w, h); sctx.restore();
  // Soft glow lift (oil-shine / dark-spot softening)
  sctx.save(); sctx.globalCompositeOperation = "soft-light"; sctx.globalAlpha = 0.18 + level * 0.06;
  sctx.drawImage(blurCanvas, 0, 0, w, h); sctx.restore();
  if (grade) { // even tone: grade tint only inside the feathered face mask
    sctx.save(); sctx.globalCompositeOperation = "soft-light";
    sctx.globalAlpha = grade.tintA; sctx.fillStyle = grade.tint; sctx.fillRect(0, 0, w, h); sctx.restore(); }

  maskCanvas.width = w; maskCanvas.height = h;
  const mctx = maskCanvas.getContext("2d");
  mctx.drawImage(smoothCanvas, 0, 0);
  mctx.globalCompositeOperation = "destination-in";
  const fresh = faceBox && Date.now() - faceBoxAt < 1600;
  if (fresh) {
    let fx = faceBox.x, fy = faceBox.y, fw = faceBox.w, fh = faceBox.h;
    if (region) { fx = region.x + fx * region.w / w; fw = fw * region.w / w; }
    const cx = fx + fw / 2, cy = fy + fh * 0.52, rx = fw * 0.62, ry = fh * 0.66;
    mctx.save(); mctx.translate(cx, cy); mctx.scale(1, ry / rx);
    const g = mctx.createRadialGradient(0, 0, rx * 0.25, 0, 0, rx);
    g.addColorStop(0, "rgba(0,0,0,1)"); g.addColorStop(0.72, "rgba(0,0,0,0.96)"); g.addColorStop(1, "rgba(0,0,0,0)");
    mctx.fillStyle = g; mctx.beginPath(); mctx.arc(0, 0, rx, 0, Math.PI * 2); mctx.fill(); mctx.restore();
  } else {
    // No face found: gentle full-frame smoothing, feathered at edges
    const g = mctx.createRadialGradient(w / 2, h * 0.42, Math.min(w, h) * 0.18, w / 2, h * 0.5, Math.max(w, h) * 0.72);
    g.addColorStop(0, "rgba(0,0,0,1)"); g.addColorStop(0.75, "rgba(0,0,0,0.9)"); g.addColorStop(1, "rgba(0,0,0,0.35)");
    mctx.fillStyle = g; mctx.fillRect(0, 0, w, h);
  }
  ctx.save(); ctx.globalAlpha = fresh ? alpha : alpha * 0.5; ctx.drawImage(maskCanvas, 0, 0); ctx.restore();
  // Restore eyes/brows/lips detail so the face stays natural, not plastic.
  // v83: landmark-precise feathered ellipses when FaceMesh is tracking.
  const restoreRegion = (cx, cy, rx, ry, a) => {
    detailCanvas.width = w; detailCanvas.height = h;
    const dctx = detailCanvas.getContext("2d");
    if (region) drawCover(dctx, video, region.x, 0, region.w, h, lookFilter());
    else drawCover(dctx, video, 0, 0, w, h, lookFilter());
    dctx.globalCompositeOperation = "destination-in";
    dctx.save(); dctx.translate(cx, cy); dctx.scale(1, ry / rx);
    const g = dctx.createRadialGradient(0, 0, rx * 0.35, 0, 0, rx);
    g.addColorStop(0, "rgba(0,0,0,1)"); g.addColorStop(0.75, "rgba(0,0,0,0.9)"); g.addColorStop(1, "rgba(0,0,0,0)");
    dctx.fillStyle = g; dctx.beginPath(); dctx.arc(0, 0, rx, 0, Math.PI * 2); dctx.fill(); dctx.restore();
    ctx.save(); ctx.globalAlpha = a; ctx.drawImage(detailCanvas, 0, 0); ctx.restore();
  };
  if (typeof faceLM !== "undefined" && faceLM && Date.now() - faceLMAt < 900 && video.videoWidth) {
    const r = coverRect(video.videoWidth, video.videoHeight, w, h);
    const P = (i) => { const p = faceLM[Math.min(i, faceLM.length - 1)];
      let x = (p.x * video.videoWidth - r.x) / r.w * w;
      const y = (p.y * video.videoHeight - r.y) / r.h * h;
      if (region) x = region.x + x * region.w / w;
      return { x, y }; };
    const fw = Math.max(40, Math.abs(P(454).x - P(234).x));
    const mid = (a, b) => ({ x: (P(a).x + P(b).x) / 2, y: (P(a).y + P(b).y) / 2 });
    const eL = mid(33, 133), eR = mid(263, 362), lip = mid(61, 291);
    // eyes + brows (ellipse reaches up to the brow line), lips
    restoreRegion(eL.x, eL.y - fw * 0.05, fw * 0.20, fw * 0.15, 0.92);
    restoreRegion(eR.x, eR.y - fw * 0.05, fw * 0.20, fw * 0.15, 0.92);
    restoreRegion(lip.x, lip.y, fw * 0.24, fw * 0.13, 0.9);
  } else if (fresh) {
    let fx = faceBox.x, fy = faceBox.y, fw = faceBox.w, fh = faceBox.h;
    if (region) { fx = region.x + fx * region.w / w; fw = fw * region.w / w; }
    restoreRegion(fx + fw / 2, fy + fh * 0.35, fw * 0.58, fh * 0.16, 0.85);
    restoreRegion(fx + fw / 2, fy + fh * 0.76, fw * 0.42, fh * 0.13, 0.85);
  }
  beautyGlowPass(ctx, w, h, region);
}
/* ===== v71 REAL face-tracking AR (MediaPipe FaceMesh, free on-device) =====
   Landmarks (468) drive every mask/blush/lips/eyes/glasses/crown/hat so the
   effect moves, tilts and scales with the real face. No face = nothing drawn
   (never a fake sticker in the middle). Baked into preview + recording. */
let arEffect = null, faceLM = null, faceLMAt = 0, meshObj = null, meshLoading = null,
    meshFailed = false, meshBusy = false, lastMeshAt = 0, meshWarned = false;
window.setKwikAR = (fx) => { arEffect = fx || null; if (arEffect) loadFaceMesh(); };
function loadFaceMesh() {
  if (meshObj || meshFailed) return Promise.resolve(meshObj);
  if (meshLoading) return meshLoading;
  meshLoading = new Promise((resolve) => {
    const done = (v) => { if (!v) { meshFailed = true;
      if (!meshWarned) { meshWarned = true;
        toast("Face tracking could not load on this connection — beauty filter still on, AR mask needs internet once."); } }
      resolve(v); };
    try {
      const s = document.createElement("script");
      s.src = "https://cdn.jsdelivr.net/npm/@mediapipe/face_mesh/face_mesh.js";
      s.onload = () => { try {
        meshObj = new window.FaceMesh({ locateFile: (f) =>
          "https://cdn.jsdelivr.net/npm/@mediapipe/face_mesh/" + f });
        meshObj.setOptions({ maxNumFaces: 1, refineLandmarks: true,
          minDetectionConfidence: 0.5, minTrackingConfidence: 0.5 });
        meshObj.onResults((res) => { meshBusy = false;
          const lm = res && res.multiFaceLandmarks && res.multiFaceLandmarks[0];
          if (!lm) return;
          if (faceLM && faceLM.length === lm.length && Date.now() - faceLMAt < 900) {
            const k = 0.6; // smooth jitter, still follows real movement
            faceLM = lm.map((p, i) => ({ x: faceLM[i].x + (p.x - faceLM[i].x) * k,
              y: faceLM[i].y + (p.y - faceLM[i].y) * k, z: p.z }));
          } else faceLM = lm;
          faceLMAt = Date.now();
          if (activeVideo && activeCanvas && activeVideo.videoWidth) {
            let x0 = 1, y0 = 1, x1 = 0, y1 = 0;
            lm.forEach((p) => { x0 = Math.min(x0, p.x); y0 = Math.min(y0, p.y);
              x1 = Math.max(x1, p.x); y1 = Math.max(y1, p.y); });
            const vw = activeVideo.videoWidth, vh = activeVideo.videoHeight;
            setFaceBox(mapBoxToCanvas(x0 * vw, y0 * vh, (x1 - x0) * vw, (y1 - y0) * vh,
              activeVideo, activeCanvas));
          } });
        done(meshObj);
      } catch { done(null); } };
      s.onerror = () => done(null);
      document.head.appendChild(s);
      setTimeout(() => { if (!meshObj) done(null); }, 15000);
    } catch { done(null); }
  });
  return meshLoading;
}
async function trackFaceMesh(video) {
  const now = Date.now();
  if ((!arEffect && !smoothLevel) || meshBusy || now - lastMeshAt < 66 || !video.videoWidth) return;
  lastMeshAt = now;
  const mesh = await loadFaceMesh(); if (!mesh || meshBusy) return;
  meshBusy = true;
  try {
    detectCanvas.width = 320;
    detectCanvas.height = Math.max(180, Math.round(320 * video.videoHeight / video.videoWidth));
    detectCanvas.getContext("2d").drawImage(video, 0, 0, detectCanvas.width, detectCanvas.height);
    await mesh.send({ image: detectCanvas });
    setTimeout(() => { meshBusy = false; }, 700);
  } catch { meshBusy = false; }
}
const LM = { forehead: 10, chin: 152, nose: 1, noseBridge: 168, cheekL: 50, cheekR: 280,
  cheekL2: 205, cheekR2: 425, earL: 234, earR: 454, templeL: 127, templeR: 356,
  eyeL: 33, eyeLIn: 133, eyeR: 263, eyeRIn: 362, irisL: 468, irisR: 473,
  lipL: 61, lipR: 291, lipTop: 0, lipBot: 17 };
const LIPS_OUT = [61,146,91,181,84,17,314,405,321,375,291,409,270,269,267,0,37,39,40,185];
const EYE_L = [33,160,158,133,153,144], EYE_R = [362,385,387,263,373,380];
const BROW_L = [70,63,105,66,107], BROW_R = [336,296,334,293,300];
const OVAL = [10,338,297,332,284,251,389,356,454,323,361,288,397,365,379,378,400,377,152,
  148,176,149,150,136,172,58,132,93,234,127,162,21,54,103,67,109];
function arType(fx) {
  const nm = (fx && fx.name) || "";
  // v81 audit: every effect applies a clean effect matching its name, no cartoon overlays on beauty/glow looks
  const CLEAN = { "Island Vibe":"island", "Golden Hour":"golden", "Clean Glow":"clean",
    "Ocean Vibe":"ocean", "Neon Night":"sparkle",
    // v86: each fixed effect gets its OWN clean look matching its name
    "Soft Blush":"softblush", "Big Laugh":"laugh", "Clown Pop":"clown",
    "Konpa Love":"hearts", "Stage Lights":"stage", "Retro Arcade":"retro",
    "Christmas Tree":"xtree", "Snow Glow":"snow", "Santa Hat":"santa",
    "Gift Sparkle":"gift", "AI Neon":"aineon" };
  if (CLEAN[nm]) return CLEAN[nm];
  const n = nm + " " + ((fx && fx.icon) || "");
  // v83: 10 beauty effects = color grade + smoothing + glow only, nothing drawn
  if (BEAUTY_GRADES[nm]) return "beautygrade";
  if (/santa/i.test(n)) return "santa";
  if (/christmas tree/i.test(n)) return "xtree";
  if (/snow/i.test(n)) return "snow";
  if (/gift/i.test(n)) return "sparkle";
  if (/crown|winner/i.test(n)) return "crown";
  if (/cat/i.test(n)) return "cat";
  if (/clown/i.test(n)) return "clown";
  if (/fire|dancehall/i.test(n)) return "fire";
  if (/konpa|love|❤️/i.test(n)) return "hearts";
  
  if (/beat|stage|music|🎧|🎤/i.test(n)) return "headphones";
  if (/cap|🧢/i.test(n)) return "cap";
  if (/pixel|retro|arcade|quest|level/i.test(n)) return "pixel";
  if (/ai|neon|chrome|dream/i.test(n)) return "mesh";
  if (/laugh|meme|🤪|😂/i.test(n)) return "laugh";
  if (/good vibe|😎/i.test(n)) return "glasses";
  if (/blush|🌸|🌷/i.test(n)) return "blush";
  if (/sparkle|gift/i.test(n)) return "sparkle";
  return "beauty";
}
function drawAREffect(ctx, video, w, h) {
  if (!arEffect || !faceLM || Date.now() - faceLMAt > 700 || !video.videoWidth) return;
  const r = coverRect(video.videoWidth, video.videoHeight, w, h);
  const P = (i) => { const p = faceLM[Math.min(i, faceLM.length - 1)];
    return { x: (p.x * video.videoWidth - r.x) / r.w * w,
             y: (p.y * video.videoHeight - r.y) / r.h * h }; };
  const path = (idx, close = true) => { ctx.beginPath();
    idx.forEach((i, k) => { const p = P(i); k ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y); });
    if (close) ctx.closePath(); };
  const fore = P(LM.forehead), chin = P(LM.chin), nose = P(LM.nose);
  const eL = P(LM.eyeL), eR = P(LM.eyeR), eLi = P(LM.eyeLIn), eRi = P(LM.eyeRIn);
  const eyeCL = { x: (eL.x + eLi.x) / 2, y: (eL.y + eLi.y) / 2 };
  const eyeCR = { x: (eR.x + eRi.x) / 2, y: (eR.y + eRi.y) / 2 };
  const faceW = Math.max(40, Math.hypot(P(LM.earR).x - P(LM.earL).x, P(LM.earR).y - P(LM.earL).y));
  const faceH = Math.max(50, Math.hypot(chin.x - fore.x, chin.y - fore.y));
  const ang = Math.atan2(eyeCR.y - eyeCL.y, eyeCR.x - eyeCL.x);
  const t = performance.now() / 1000;
  const type = arType(arEffect);
  ctx.save(); ctx.lineJoin = "round"; ctx.lineCap = "round";
  const radial = (c, rad, color, a) => { const g = ctx.createRadialGradient(c.x, c.y, 0, c.x, c.y, rad);
    g.addColorStop(0, color.replace("A", a)); g.addColorStop(1, color.replace("A", 0));
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(c.x, c.y, rad, 0, 7); ctx.fill(); };
  const blush = (a = 0.5, col = "rgba(255,90,130,A)") => {
    radial(P(LM.cheekL2), faceW * 0.24, col, a); radial(P(LM.cheekR2), faceW * 0.24, col, a); };
  const lips = (col, a) => { ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = col;
    ctx.shadowColor = col; ctx.shadowBlur = faceW * 0.03; path(LIPS_OUT); ctx.fill(); ctx.restore(); };
  const shadow = (col, a) => { ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = col;
    [EYE_L, EYE_R].forEach((e) => { path(e); ctx.fill(); }); ctx.restore(); };
  const brows = () => { ctx.save(); ctx.strokeStyle = "rgba(40,22,14,.75)";
    ctx.lineWidth = Math.max(2, faceW * 0.018);
    [BROW_L, BROW_R].forEach((b) => { path(b, false); ctx.stroke(); }); ctx.restore(); };
  const highlight = () => { radial({ x: nose.x, y: (fore.y + nose.y) / 2 }, faceW * 0.3,
      "rgba(255,246,220,A)", 0.28); };
  const star = (c, s, col, rot) => { ctx.save(); ctx.translate(c.x, c.y); ctx.rotate(rot);
    ctx.fillStyle = col; ctx.beginPath();
    for (let i = 0; i < 10; i++) { const rad = i % 2 ? s * 0.45 : s, a = i * Math.PI / 5 - Math.PI / 2;
      const x = Math.cos(a) * rad, y = Math.sin(a) * rad; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
    ctx.closePath(); ctx.fill(); ctx.restore(); };
  const heart = (c, s, col) => { ctx.save(); ctx.translate(c.x, c.y); ctx.fillStyle = col;
    ctx.beginPath(); ctx.moveTo(0, s * 0.9);
    ctx.bezierCurveTo(-s * 1.4, -s * 0.1, -s * 0.7, -s * 1.2, 0, -s * 0.45);
    ctx.bezierCurveTo(s * 0.7, -s * 1.2, s * 1.4, -s * 0.1, 0, s * 0.9); ctx.fill(); ctx.restore(); };
  const flower = (c, s, col) => { for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2;
      radial({ x: c.x + Math.cos(a) * s * 0.7, y: c.y + Math.sin(a) * s * 0.7 }, s * 0.75, col, 0.95); }
    radial(c, s * 0.45, "rgba(255,210,60,A)", 1); };
  const glasses = (lens, frame) => { ctx.save();
    ctx.translate((eyeCL.x + eyeCR.x) / 2, (eyeCL.y + eyeCR.y) / 2); ctx.rotate(ang);
    const d = Math.hypot(eyeCR.x - eyeCL.x, eyeCR.y - eyeCL.y), lw = d * 0.62, lh = lw * 0.72;
    [-d / 2, d / 2].forEach((x) => { ctx.fillStyle = lens; ctx.strokeStyle = frame;
      ctx.lineWidth = Math.max(3, faceW * 0.02); ctx.beginPath();
      if (ctx.roundRect) ctx.roundRect(x - lw / 2, -lh / 2, lw, lh, lh * 0.35);
      else ctx.rect(x - lw / 2, -lh / 2, lw, lh);
      ctx.fill(); ctx.stroke();
      ctx.save(); ctx.globalAlpha = 0.35; ctx.strokeStyle = "#fff"; ctx.lineWidth = lw * 0.1;
      ctx.beginPath(); ctx.moveTo(x - lw * 0.3, lh * 0.3); ctx.lineTo(x + lw * 0.05, -lh * 0.32);
      ctx.stroke(); ctx.restore(); });
    ctx.strokeStyle = frame; ctx.lineWidth = Math.max(3, faceW * 0.02);
    ctx.beginPath(); ctx.moveTo(-d / 2 + lw / 2, -lh * 0.1); ctx.lineTo(d / 2 - lw / 2, -lh * 0.1); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-d / 2 - lw / 2, -lh * 0.15); ctx.lineTo(-faceW * 0.52, -lh * 0.3);
    ctx.moveTo(d / 2 + lw / 2, -lh * 0.15); ctx.lineTo(faceW * 0.52, -lh * 0.3); ctx.stroke();
    ctx.restore(); };
  const crown = () => { ctx.save(); ctx.translate(fore.x, fore.y - faceH * 0.04); ctx.rotate(ang);
    const cw = faceW * 0.78, ch = faceH * 0.3;
    const g = ctx.createLinearGradient(0, -ch, 0, 0);
    g.addColorStop(0, "#ffe873"); g.addColorStop(1, "#d99a00"); ctx.fillStyle = g;
    ctx.strokeStyle = "#8a5c00"; ctx.lineWidth = Math.max(2, faceW * 0.012);
    ctx.beginPath(); ctx.moveTo(-cw / 2, 0);
    [[-cw / 2, -ch * 0.75], [-cw * 0.25, -ch * 0.35], [0, -ch], [cw * 0.25, -ch * 0.35],
     [cw / 2, -ch * 0.75], [cw / 2, 0]].forEach(([x, y]) => ctx.lineTo(x, y));
    ctx.closePath(); ctx.fill(); ctx.stroke();
    [[-cw * 0.28, "#fe2c55"], [0, "#25f4ee"], [cw * 0.28, "#b26bff"]].forEach(([x, c]) => {
      ctx.fillStyle = c; ctx.beginPath(); ctx.arc(x, -ch * 0.22, faceW * 0.035, 0, 7); ctx.fill(); });
    ctx.restore(); };
  const santaHat = () => { ctx.save(); ctx.translate(fore.x, fore.y - faceH * 0.02); ctx.rotate(ang - 0.18);
    const hw = faceW * 0.95, hh = faceH * 0.55;
    ctx.fillStyle = "#d90429"; ctx.beginPath();
    ctx.moveTo(-hw / 2, 0); ctx.quadraticCurveTo(-hw * 0.1, -hh, hw * 0.42, -hh * 0.82);
    ctx.quadraticCurveTo(hw * 0.2, -hh * 0.35, hw / 2, 0); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#fff"; ctx.beginPath();
    ctx.ellipse(0, 0, hw / 2, faceH * 0.07, 0, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.arc(hw * 0.45, -hh * 0.8, faceW * 0.09, 0, 7); ctx.fill(); ctx.restore(); };
  const snow = () => { ctx.save(); ctx.fillStyle = "rgba(255,255,255,.95)";
    for (let i = 0; i < 42; i++) { const seed = i * 137.5;
      const x = fore.x + ((seed % 100) / 100 - 0.5) * faceW * 2.4 + Math.sin(t * 1.4 + i) * 8;
      const y = ((seed * 7 + t * (26 + (i % 5) * 9)) % (faceH * 2.2)) + fore.y - faceH * 0.9;
      ctx.beginPath(); ctx.arc(x, y, 1.6 + (i % 4), 0, 7); ctx.fill(); } ctx.restore(); };
  const sparkles = (col = "#ffd60a") => { [P(LM.cheekL), P(LM.cheekR), P(LM.templeL), P(LM.templeR),
      { x: fore.x, y: fore.y - faceH * 0.12 }, { x: chin.x, y: chin.y + faceH * 0.05 }]
      .forEach((c, i) => star(c, faceW * (0.05 + 0.02 * Math.sin(t * 5 + i * 1.7)), col, t + i)); };

  if (type === "beautygrade") {
    // v83 realism: grade/smoothing/glow already applied in the render pass.
    // Nothing is drawn on the face — except the user's own optional glasses.
    if (arEffect.name === "Beauty \u2661" && window.kwiktokBeautyGlasses)
      glasses("rgba(255,255,255,.06)", "#0a0a0c");
  }
  else if (type === "clean") { radial({x:fore.x,y:(fore.y+chin.y)/2},faceW*1.0,"rgba(255,246,230,A)",0.22); }
  else if (type === "golden") { radial({x:fore.x,y:(fore.y+chin.y)/2},faceW*1.05,"rgba(255,190,90,A)",0.30); }
  else if (type === "island") { radial({x:fore.x,y:(fore.y+chin.y)/2},faceW*1.05,"rgba(255,170,110,A)",0.26);
    radial(P(LM.cheekL),faceW*0.3,"rgba(80,220,200,A)",0.12); radial(P(LM.cheekR),faceW*0.3,"rgba(80,220,200,A)",0.12); }
  else if (type === "ocean") { radial({x:fore.x,y:(fore.y+chin.y)/2},faceW*1.05,"rgba(60,200,230,A)",0.26);
    radial(P(LM.cheekL),faceW*0.3,"rgba(37,244,238,A)",0.16); radial(P(LM.cheekR),faceW*0.3,"rgba(37,244,238,A)",0.16); }
  else if (type === "beauty") { blush(0.3); lips("#e75480", 0.28); shadow("#c98bb9", 0.22); brows(); highlight(); }
  else if (type === "softblush" || type === "blush") { blush(0.5); highlight(); } // v86 clean cheek glow only, nothing painted on
  else if (type === "glasses") { blush(0.3); lips("#d90429", 0.4); glasses("rgba(10,10,18,.88)", "#111"); }
  else if (type === "crown") { crown(); blush(0.4); lips("#c9184a", 0.5); shadow("#e0aa3e", 0.4); sparkles(); }
  else if (type === "santa") { santaHat(); snow(); }
  else if (type === "xtree") { snow(); sparkles("#7bf1a8"); // v86 tree lights, no Santa hat
    OVAL.filter((_, i) => i % 3 === 0).forEach((idx, i) => {
      radial(P(idx), faceW * 0.045,
        ["rgba(255,51,85,A)", "rgba(255,214,10,A)", "rgba(37,244,238,A)", "rgba(123,241,168,A)"][i % 4], 0.95); }); }
  else if (type === "snow") { radial({x:fore.x,y:(fore.y+chin.y)/2},faceW*1.05,"rgba(170,215,255,A)",0.28);
    snow(); sparkles("#dff4ff"); } // v86 cool glow + falling snow only
  else if (type === "cat") { ctx.save(); ctx.translate(fore.x, fore.y); ctx.rotate(ang);
    [-1, 1].forEach((s) => { const x = s * faceW * 0.34;
      ctx.fillStyle = "#2b2b33"; ctx.beginPath();
      ctx.moveTo(x - faceW * 0.16, -faceH * 0.02); ctx.lineTo(x, -faceH * 0.34);
      ctx.lineTo(x + faceW * 0.16, -faceH * 0.02); ctx.closePath(); ctx.fill();
      ctx.fillStyle = "#ff9ec4"; ctx.beginPath();
      ctx.moveTo(x - faceW * 0.08, -faceH * 0.05); ctx.lineTo(x, -faceH * 0.24);
      ctx.lineTo(x + faceW * 0.08, -faceH * 0.05); ctx.closePath(); ctx.fill(); }); ctx.restore();
    radial(nose, faceW * 0.07, "rgba(255,90,140,A)", 0.95); blush(0.45); lips("#ff4d7e", 0.45);
    ctx.save(); ctx.strokeStyle = "rgba(255,255,255,.9)"; ctx.lineWidth = Math.max(2, faceW * 0.012);
    [-1, 1].forEach((s) => { for (let i = -1; i <= 1; i++) { ctx.beginPath();
      ctx.moveTo(nose.x + s * faceW * 0.1, nose.y + i * faceH * 0.03);
      ctx.lineTo(nose.x + s * faceW * 0.52, nose.y + i * faceH * 0.09); ctx.stroke(); } }); ctx.restore(); }
  else if (type === "clown") { radial(nose, faceW * 0.13, "rgba(230,0,40,A)", 1);
    radial(P(LM.cheekL2), faceW * 0.18, "rgba(255,60,90,A)", 0.75);
    radial(P(LM.cheekR2), faceW * 0.18, "rgba(255,60,90,A)", 0.75); } // v86 nose+cheeks only
  else if (type === "fire") { for (let i = 0; i < 16; i++) { const a = Math.PI + i / 15 * Math.PI;
      const bx = fore.x + Math.cos(a) * faceW * 0.48, by = fore.y + faceH * 0.1 + Math.sin(a) * faceH * 0.16;
      const fl = faceH * (0.2 + 0.09 * Math.sin(t * 11 + i * 1.9));
      const g = ctx.createLinearGradient(bx, by, bx, by - fl);
      g.addColorStop(0, "rgba(255,80,0,.95)"); g.addColorStop(0.6, "rgba(255,170,0,.85)");
      g.addColorStop(1, "rgba(255,230,120,0)"); ctx.fillStyle = g; ctx.beginPath();
      ctx.moveTo(bx - faceW * 0.05, by); ctx.quadraticCurveTo(bx, by - fl, bx + faceW * 0.05, by);
      ctx.closePath(); ctx.fill(); }
    blush(0.4, "rgba(255,110,40,A)"); lips("#e63b00", 0.55); }
  else if (type === "hearts") { radial({x:fore.x,y:(fore.y+chin.y)/2},faceW*1.0,"rgba(255,90,140,A)",0.22); blush(0.4);
    for (let i = 0; i < 7; i++) { const ph = (t * 0.45 + i / 7) % 1;
      const base = i % 2 ? P(LM.cheekR) : P(LM.cheekL);
      heart({ x: base.x + Math.sin(t * 2 + i * 2.4) * faceW * 0.12,
              y: base.y - ph * faceH * 0.85 }, faceW * 0.055 * (1 - ph * 0.4),
            "rgba(255,46,99," + (0.95 - ph * 0.7) + ")"); } }
  else if (type === "headphones") { ctx.save(); ctx.strokeStyle = "#161616";
    ctx.lineWidth = faceW * 0.07; ctx.beginPath();
    ctx.ellipse(fore.x, fore.y + faceH * 0.16, faceW * 0.56, faceH * 0.52, ang, Math.PI, Math.PI * 2);
    ctx.stroke(); ctx.restore();
    [P(LM.earL), P(LM.earR)].forEach((e) => { ctx.save(); ctx.fillStyle = "#fe2c55";
      ctx.beginPath(); ctx.ellipse(e.x, e.y, faceW * 0.11, faceH * 0.15, ang, 0, 7); ctx.fill();
      ctx.fillStyle = "#25f4ee"; ctx.beginPath();
      ctx.ellipse(e.x, e.y, faceW * 0.055, faceH * 0.085, ang, 0, 7); ctx.fill(); ctx.restore(); });
    blush(0.35); lips("#c9184a", 0.45);
    ctx.save(); ctx.fillStyle = "#25f4ee"; ctx.font = "900 " + Math.round(faceW * 0.22) + "px system-ui";
    ctx.fillText("♪", P(LM.earR).x + faceW * 0.18, P(LM.earR).y - faceH * (0.2 + 0.05 * Math.sin(t * 4)));
    ctx.fillText("♫", P(LM.earL).x - faceW * 0.42, P(LM.earL).y - faceH * (0.3 + 0.05 * Math.cos(t * 4)));
    ctx.restore(); }
  else if (type === "cap") { ctx.save(); ctx.translate(fore.x, fore.y - faceH * 0.02); ctx.rotate(ang);
    ctx.fillStyle = "#161616"; ctx.beginPath();
    ctx.ellipse(0, 0, faceW * 0.52, faceH * 0.3, 0, Math.PI, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#fe2c55"; ctx.beginPath();
    ctx.ellipse(faceW * 0.28, faceH * 0.02, faceW * 0.42, faceH * 0.07, 0.06, 0, 7); ctx.fill();
    ctx.fillStyle = "#fff"; ctx.font = "900 " + Math.round(faceW * 0.13) + "px system-ui";
    ctx.textAlign = "center"; ctx.fillText("KwikTok", 0, -faceH * 0.13); ctx.restore();
    blush(0.3); glasses("rgba(20,20,30,.55)", "#222"); }
  else if (type === "pixel" || type === "retro") { ctx.save(); ctx.translate((eyeCL.x + eyeCR.x) / 2, (eyeCL.y + eyeCR.y) / 2);
    ctx.rotate(ang); const d = Math.hypot(eyeCR.x - eyeCL.x, eyeCR.y - eyeCL.y);
    const px = faceW * 0.055;
    [-d / 2, d / 2].forEach((x) => { for (let i = -3; i <= 3; i++) for (let j = -1; j <= 1; j++) {
      ctx.fillStyle = (i + j) % 2 ? "#111" : "#2b2b33";
      ctx.fillRect(x + i * px - px / 2, j * px - px / 2, px, px); } });
    ctx.fillStyle = "#111"; ctx.fillRect(-d / 2, -px / 2, d, px); ctx.restore();
    sparkles("#25f4ee"); } // v86 retro pixel glasses + arcade sparkle
  else if (type === "mesh" || type === "aineon") { ctx.save(); ctx.strokeStyle = "rgba(37,244,238,.9)";
    ctx.lineWidth = Math.max(1.5, faceW * 0.008); ctx.shadowColor = "#25f4ee";
    ctx.shadowBlur = faceW * 0.03; path(OVAL); ctx.stroke();
    [EYE_L, EYE_R, BROW_L, BROW_R, LIPS_OUT].forEach((s) => { path(s); ctx.stroke(); });
    ctx.strokeStyle = "rgba(254,44,85,.8)"; path([LM.forehead, LM.noseBridge, LM.nose, LM.lipTop, LM.chin], false);
    ctx.stroke(); ctx.restore(); sparkles("#25f4ee"); } // v86 neon outlines only
  else if (type === "laugh") { radial({x:fore.x,y:(fore.y+chin.y)/2},faceW*1.0,"rgba(255,200,90,A)",0.24); blush(0.45);
    [eyeCL, eyeCR].forEach((e, k) => { for (let i = 0; i < 3; i++) {
      const ph = (t * 1.6 + i / 3 + k * 0.5) % 1;
      radial({ x: e.x + (k ? 1 : -1) * faceW * 0.16, y: e.y + ph * faceH * 0.4 },
        faceW * 0.045, "rgba(90,200,255,A)", 0.9 - ph * 0.6); } }); }
  else if (type === "stage") { // v86 concert beams + sparkles, clean face
    [[P(LM.templeL),"rgba(37,244,238,A)"],[P(LM.templeR),"rgba(254,44,85,A)"],
     [{x:fore.x,y:fore.y-faceH*0.15},"rgba(255,214,10,A)"]].forEach(([c,col])=>radial(c,faceW*0.55,col,0.32));
    sparkles("#25f4ee"); sparkles("#fe2c55"); }
  else if (type === "gift") { radial({x:fore.x,y:(fore.y+chin.y)/2},faceW*1.0,"rgba(255,205,80,A)",0.26);
    highlight(); sparkles("#ffd60a"); } // v86 gold gift sparkle only
  else if (type === "sparkle") { highlight(); sparkles("#c77dff"); }
  ctx.restore();
}

function renderFrame() {
  const video = activeVideo, canvas = activeCanvas;
  if (!video || !canvas || !video.videoWidth) return;
  const ctx = canvas.getContext("2d"), w = canvas.width, h = canvas.height;
  ctx.fillStyle = "#000"; ctx.fillRect(0, 0, w, h);
  const duet = duetMode === "duet" && canvas.id === "cameraCanvas" && $("#duetVideo")?.videoWidth;
  if (duet) {
    drawCover(ctx, $("#duetVideo"), 0, 0, w / 2, h);
    drawCover(ctx, video, w / 2, 0, w / 2, h, lookFilter());
    drawBackground(ctx, w, h);
    smoothPass(ctx, video, w, h, { x: w / 2, w: w / 2 });
    ctx.fillStyle = "rgba(255,255,255,.85)"; ctx.fillRect(w / 2 - 1, 0, 2, h);
  } else if (camLayout === "split" && canvas.id === "cameraCanvas") {
    drawCover(ctx, video, 0, 0, w / 2, h, lookFilter());
    ctx.save(); ctx.translate(w, 0); ctx.scale(-1, 1);
    drawCover(ctx, video, 0, 0, w / 2, h, lookFilter()); ctx.restore();
    drawBackground(ctx, w, h); smoothPass(ctx, video, w, h, null);
    ctx.fillStyle = "rgba(255,255,255,.85)"; ctx.fillRect(w / 2 - 1, 0, 2, h);
  } else if (camLayout === "square" && canvas.id === "cameraCanvas") {
    const sy = Math.max(0, (h - w) / 2);
    drawCover(ctx, video, 0, sy, w, w, lookFilter());
    drawBackground(ctx, w, h); smoothPass(ctx, video, w, h, null);
  } else {
    drawCover(ctx, video, 0, 0, w, h, lookFilter());
    drawBackground(ctx, w, h);
    smoothPass(ctx, video, w, h, null);
  }
  drawAREffect(ctx, video, w, h); // v71: real face-tracked, never center sticker
  trackFaceMesh(video);
  detectFace(video, canvas);
}
function frameLoop(ts) {
  rafId = requestAnimationFrame(frameLoop);
  if (ts - lastFrameAt < 15) return; // v76: ~60fps smooth preview
  lastFrameAt = ts;
  if (!document.hidden) renderFrame();
}
function sizeCanvas(video, canvas) {
  const vw = video.videoWidth || 720, vh = video.videoHeight || 1280;
  const maxW = 900, maxH = 1600, scale = Math.min(1, maxW / vw, maxH / vh);
  canvas.width = Math.max(360, Math.round(vw * scale / 2) * 2);
  canvas.height = Math.max(640, Math.round(vh * scale / 2) * 2);
  if (canvas.height > canvas.width * 1.9) canvas.height = Math.round(canvas.width * 16 / 9 / 2) * 2;
}
function applyCameraLook() { if (smoothLevel || arEffect) loadFaceMesh(); renderFrame(); }
function syncSmoothLabels() {
  document.querySelectorAll("[data-smooth]").forEach((b) => {
    const span = b.querySelector("span");
    if (span) span.textContent = smoothLevel ? "Smooth " + smoothLevel : "Smooth";
    else b.textContent = smoothLevel ? "🧴 Smooth " + smoothLevel + " clean glow" : "🧴 Smooth clean glow";
    b.classList.toggle("on", !!smoothLevel);
  });
  const sb = $("#smoothBtn");
  if (sb) { const sp = sb.querySelector("span"); if (sp) { sp.textContent = smoothLevel || ""; sp.hidden = !smoothLevel; } sb.classList.toggle("on", !!smoothLevel); }
  const bc = $("#beautyCheck"); if (bc) bc.hidden = !(smoothLevel || beauty > 0);
  const br0 = $("#beautyRange"); if (br0 && document.activeElement !== br0) br0.value = beauty;
  document.querySelectorAll("[data-smooth-level]").forEach((b) =>
    b.classList.toggle("on", Number(b.dataset.smoothLevel) === smoothLevel));
}
function setSmooth(level, announce = true) {
  smoothLevel = Math.min(3, Math.max(0, level));
  store.set("smoothLevel", smoothLevel);
  syncSmoothLabels(); applyCameraLook();
  if (announce) toast(smoothLevel
    ? "🧴 Smooth " + smoothLevel + " on — softens dark spots in preview and recording."
    : "Smooth off.");
}
function cycleSmooth() { setSmooth(smoothLevel === 0 ? 2 : smoothLevel === 2 ? 3 : smoothLevel === 3 ? 1 : 0); }

async function startCamera(target) {
  const preview = target || $("#cameraPreview");
  stopCamera(true);
  activeVideo = preview; activeCanvas = canvasFor(preview);
  try {
    try {
      camStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: facing, width: { ideal: 1080 }, height: { ideal: 1920 }, aspectRatio: { ideal: 9 / 16 }, frameRate: { ideal: 60 } },
        audio: true
      });
    } catch {
      camStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: facing }, audio: false });
    }
    preview.srcObject = camStream;
    preview.muted = true; preview.playsInline = true;
    await preview.play().catch(() => {});
    if (!preview.videoWidth) await new Promise((r) => {
      preview.addEventListener("loadedmetadata", r, { once: true }); setTimeout(r, 1200); });
    if (activeCanvas) {
      sizeCanvas(preview, activeCanvas);
      try {
        processedStream = activeCanvas.captureStream(60); // v76 60fps
        camStream.getAudioTracks().forEach((tr) => processedStream.addTrack(tr));
        window.kwiktokProcessedStream = processedStream; // future LIVE backend sends this
      } catch { processedStream = null; }
    }
    cancelAnimationFrame(rafId); rafId = requestAnimationFrame(frameLoop);
    const q = $("#camQuality");
    if (q && activeCanvas) q.textContent = activeCanvas.width + "×" + activeCanvas.height +
      (activeCanvas.height >= 1440 ? " 2K" : " HD") + " · " + Math.round(camStream?.getVideoTracks()[0]?.getSettings?.().frameRate || 60) + "fps" + (smoothLevel ? " · Smooth " + smoothLevel : " · Clean glow");
    if (preview === $("#cameraPreview")) $("#cameraFallback").hidden = true;
    if (duetMode === "duet") $("#duetVideo")?.play().catch(() => {});
    syncSmoothLabels(); applyCameraLook();
  } catch (err) {
    if (preview === $("#cameraPreview")) $("#cameraFallback").hidden = false;
  }
}
function stopCamera(keepRecording = false) {
  if (recorder && recorder.state !== "inactive" && !keepRecording) { try { recorder.stop(); } catch {} }
  cancelAnimationFrame(rafId); rafId = null;
  if (processedStream) { processedStream.getVideoTracks().forEach((tr) => tr.stop()); processedStream = null; }
  if (camStream) { camStream.getTracks().forEach((tr) => tr.stop()); camStream = null; }
  if (activeVideo) activeVideo.srcObject = null;
  faceBox = null; faceLM = null;
}
$("#camRetry")?.addEventListener("click", () => startCamera());
$("#camClose").addEventListener("click", () => showView("feed"));
$("#flipBtn").addEventListener("click", () => { if (recorder && recorder.state !== "inactive") { toast("Finish this recording first, then flip."); return; } facing = facing === "user" ? "environment" : "user"; startCamera(); });
$("#flashBtn").addEventListener("click", async (e) => {
  flashOn = !flashOn; e.currentTarget.classList.toggle("on", flashOn);
  const track = camStream && camStream.getVideoTracks()[0];
  if (!(track && track.getCapabilities && track.getCapabilities().torch)) { toast("Flash is not supported on this camera."); flashOn = false; e.currentTarget.classList.remove("on"); return; }
  try { await track.applyConstraints({ advanced: [{ torch: flashOn }] }); }
  catch { /* storage full/unavailable: keep app running */ }
});
$("#timerBtn").addEventListener("click", () => {
  timerSecs = timerSecs === 0 ? 3 : timerSecs === 3 ? 10 : 0;
  $("#timerLabel").textContent = timerSecs ? timerSecs + "s" : "Timer"; $("#timerLabel").hidden = !timerSecs;
  toast(timerSecs ? "⏱ " + timerSecs + "s countdown — song and recording start together." : "Timer off.");
});
$("#speedBtn").addEventListener("click", () => {
  const speeds = [0.5, 1, 2, 3];
  speed = speeds[(speeds.indexOf(speed) + 1) % speeds.length];
  $("#speedLabel").textContent = speed + "x";
  if (speed !== 1) toast("⏩ Speed " + speed + "x applies to the finished video.");
});
/* ---- Shared tool tray: filters / smooth / beauty / effects / backgrounds / voice ---- */
let voiceEffect = "normal";
function toolRow(title, buttons) {
  const wrap = document.createElement("div");
  const h = document.createElement("h4"); h.textContent = title; wrap.appendChild(h);
  const row = document.createElement("div"); row.className = "tool-row";
  buttons.forEach((b) => row.appendChild(b)); wrap.appendChild(row);
  return wrap;
}
function toolBtn(label, on, fn) {
  const b = document.createElement("button"); b.type = "button"; b.textContent = label;
  b.classList.toggle("on", !!on); b.addEventListener("click", fn); return b;
}
function buildToolTray(tray, section) {
  if (!tray) return;
  tray.innerHTML = "";
  const head = document.createElement("div"); head.className = "drawer-head";
  head.innerHTML = "<strong>🎨 Camera tools</strong>";
  const close = document.createElement("button"); close.textContent = "×"; close.setAttribute("aria-label", "Close");
  close.addEventListener("click", () => { tray.hidden = true; }); head.appendChild(close); tray.appendChild(head);
  tray.appendChild(toolRow("🧴 Smooth — softens dark spots, pimples, oil",
    [0, 1, 2, 3].map((n) => {
      const b = toolBtn(n === 0 ? "Off" : "Smooth " + n, smoothLevel === n,
        () => { setSmooth(n); buildToolTray(tray, section); });
      b.dataset.smoothLevel = n; return b;
    })));
  const beautyWrap = document.createElement("label");
  beautyWrap.innerHTML = "✨ Beauty <span>" + beauty + "%</span>";
  const range = document.createElement("input");
  range.type = "range"; range.min = 0; range.max = 100; range.value = beauty;
  range.addEventListener("input", () => {
    beauty = Number(range.value); store.set("beautyLevel", beauty); beautyWrap.querySelector("span").textContent = beauty + "%";
    const br = $("#beautyRange"); if (br) br.value = beauty; applyCameraLook();
  });
  beautyWrap.appendChild(range); tray.appendChild(beautyWrap);
  tray.appendChild(toolRow("🎨 Filters", FILTERS.map(([name, css]) =>
    toolBtn(name, currentFilter === css, () => { currentFilter = css; applyCameraLook(); buildToolTray(tray, section); }))));
  tray.appendChild(toolRow("😀 Effects", ["✨", "🔥", "❤️", "⭐", "🌺", "👑", ""].map((e) =>
    toolBtn(e || "Off", effectSticker === e, () => { effectSticker = e; window.setKwikAR(e ? { name: e, icon: e } : null); applyCameraLook(); buildToolTray(tray, section); }))));
  tray.appendChild(toolRow("🌆 Backgrounds", BACKGROUNDS.map(([name, css, stops]) =>
    toolBtn(name, bgState.name === name, () => {
      bgState = { name, css, stops, image: null }; applyCameraLook(); buildToolTray(tray, section);
    })).concat([toolBtn("🖼 Upload mine", false, () => $("#bgUpload")?.click())])));
  tray.appendChild(toolRow("🎙 Voice effect (recorded mic)",
    [["normal", "Normal"], ["deep", "Deep tone"], ["bright", "Bright"], ["robot", "Robot"], ["echo", "Echo"]]
      .map(([id, label]) => toolBtn(label, voiceEffect === id,
        () => { voiceEffect = id; toast("🎙 Voice: " + label); buildToolTray(tray, section); }))));
  tray.hidden = false;
  if (section) tray.querySelectorAll("h4").forEach((h) => {
    if (h.textContent.toLowerCase().includes(section)) h.scrollIntoView({ block: "nearest" }); });
}
function buildFilterTray() { buildToolTray($("#filterTray")); }
$("#filterBtn").addEventListener("click", () => { const t = $("#filterTray"); t.hidden ? buildToolTray(t, "filter") : t.hidden = true; $("#beautyTray").hidden = true; $("#soundTray").hidden = true; });
$("#effectsBtn").addEventListener("click", () => { buildToolTray($("#filterTray"), "effect"); $("#beautyTray").hidden = true; $("#soundTray").hidden = true; });
$("#voiceBtn")?.addEventListener("click", () => { buildToolTray($("#filterTray"), "voice"); $("#soundTray").hidden = true; });
$("#beautyBtn").addEventListener("click", () => { buildToolTray($("#filterTray"), "beauty"); $("#soundTray").hidden = true; });
$("#beautyRange").addEventListener("input", (e) => { beauty = Number(e.target.value); store.set("beautyLevel", beauty); applyCameraLook(); });
document.querySelectorAll("[data-smooth]").forEach((b) => b.addEventListener("click", cycleSmooth));
$("#smoothBtn")?.addEventListener("click", cycleSmooth);
document.querySelectorAll("[data-live-tool]").forEach((b) => b.addEventListener("click", () => {
  const map = { filters: "filter", smooth: "smooth", effects: "effect", backgrounds: "background" };
  buildToolTray($("#liveTray"), map[b.dataset.liveTool]);
}));
$("#liveToolsBtn")?.addEventListener("click", () => {
  const t = $("#liveRoomTray"); t.hidden ? buildToolTray(t) : t.hidden = true;
});
$("#bgUpload")?.addEventListener("change", (e) => {
  const f = e.target.files[0]; if (!f) return;
  const img = new Image();
  img.onload = () => { bgState = { name: "My background", css: "image", stops: null, image: img }; applyCameraLook(); toast("🌆 Your background is on."); };
  img.src = URL.createObjectURL(f);
});
syncSmoothLabels();
let allowDownloadDefault = store.get("allowDownloadDefault", true) !== false;
function syncDownloadDefault() {
  const b = $("#downloadDefaultBtn");
  if (b) { b.textContent = allowDownloadDefault ? "On" : "Off"; b.setAttribute("aria-pressed", String(allowDownloadDefault)); }
  const cb = $("#postAllowDownload"); if (cb && $("#postPanel").hidden) cb.checked = allowDownloadDefault;
}
$("#downloadDefaultBtn")?.addEventListener("click", () => {
  allowDownloadDefault = !allowDownloadDefault;
  store.set("allowDownloadDefault", allowDownloadDefault); syncDownloadDefault();
  toast(allowDownloadDefault ? "⬇ Downloads allowed by default on your new videos." : "⬇ Downloads off by default on your new videos.");
});
syncDownloadDefault();

/* ---- Sound library: free KwikTok original beats + upload your own ---- */
const BEATS = [
  { id: "riddim", name: "Dancehall Riddim — KwikTok Original", bpm: 96, root: 55, mood: "dancehall" },
  { id: "island", name: "Island Glow Beat — KwikTok Original", bpm: 104, root: 65.41, mood: "island" },
  { id: "energy", name: "Dah-Master Energy Beat — KwikTok Original", bpm: 128, root: 49, mood: "energy" },
  { id: "konpa", name: "Konpa Bounce — KwikTok Original", bpm: 112, root: 58.27, mood: "konpa" }
];
let mixCtx = null, selectedSound = null, soundPreviewSrc = null, soundPreviewGain = null;
let songVolume = 0.9, micVolume = 0.8, soundTrim = 0;
let recordNodes = [], recordSongSrc = null, recordMicGain = null, recordSongGain = null, recordDest = null;
function getMixCtx() {
  if (!mixCtx) mixCtx = new (window.AudioContext || window.webkitAudioContext)();
  if (mixCtx.state === "suspended" && !(recorder && recorder.state === "paused")) mixCtx.resume();
  return mixCtx;
}
function makeBeatBuffer(ctx, beat) {
  const dur = 16, sr = ctx.sampleRate, buf = ctx.createBuffer(2, sr * dur, sr);
  const L = buf.getChannelData(0), R = buf.getChannelData(1);
  const spb = 60 / beat.bpm, steps = Math.floor(dur / (spb / 2));
  const bassNotes = [1, 1, 1.189, 1, 1.335, 1, 1.498, 1.335];
  const add = (t0, len, fn, pan = 0) => {
    const a = Math.floor(t0 * sr), b = Math.min(L.length, a + Math.floor(len * sr));
    for (let i = a; i < b; i++) { const v = fn((i - a) / sr); L[i] += v * (1 - Math.max(0, pan)); R[i] += v * (1 + Math.min(0, pan)); }
  };
  let seed = 7; const noise = () => { seed = (seed * 16807) % 2147483647; return seed / 1073741824 - 1; };
  for (let s = 0; s < steps; s++) {
    const t = s * spb / 2, bar = Math.floor(s / 8), beatInBar = s % 8;
    if (beatInBar === 0 || beatInBar === 3 || (beat.mood === "energy" && beatInBar === 4))
      add(t, 0.24, (x) => Math.sin(2 * Math.PI * (120 - 70 * Math.min(1, x * 6)) * x) * Math.exp(-x * 14) * 0.9);
    if (beatInBar === 2 || beatInBar === 6)
      add(t, 0.16, (x) => (noise() * 0.5 + Math.sin(2 * Math.PI * 190 * x) * 0.3) * Math.exp(-x * 22));
    if (s % 2 === 1) add(t, 0.05, (x) => noise() * Math.exp(-x * 90) * 0.22, s % 4 === 1 ? -0.3 : 0.3);
    if (beatInBar % 2 === 0) {
      const f = beat.root * bassNotes[(bar + beatInBar / 2) % bassNotes.length];
      add(t, spb * 0.9, (x) => (Math.sin(2 * Math.PI * f * x) + 0.35 * Math.sin(4 * Math.PI * f * x)) * Math.exp(-x * 3.2) * 0.42);
    }
    if (beatInBar === 0 || beatInBar === 5) {
      const f = beat.root * 8 * bassNotes[bar % bassNotes.length];
      add(t, 0.32, (x) => (Math.sin(2 * Math.PI * f * x) + 0.4 * Math.sin(4 * Math.PI * f * x)) * Math.exp(-x * 9) * 0.16,
        beatInBar === 0 ? -0.25 : 0.25);
    }
  }
  for (let i = 0; i < L.length; i++) { L[i] = Math.tanh(L[i] * 1.15); R[i] = Math.tanh(R[i] * 1.15); }
  return buf;
}
function stopSoundPreview() {
  if (soundPreviewSrc) { try { soundPreviewSrc.stop(); } catch {} soundPreviewSrc = null; }
  const b = $("#soundPreviewBtn"); if (b) b.textContent = "▶ Preview";
}
function updateSoundUI() {
  const el = $("#selectedSound");
  if (el) el.textContent = selectedSound
    ? "🎵 " + selectedSound.name + " · starts at " + soundTrim.toFixed(1) + "s"
    : "No sound selected — original mic only.";
  const add = $("#addSoundLabel");
  if (add) add.textContent = selectedSound ? selectedSound.name.split(" — ")[0] : "Add sound";
  const trim = $("#soundTrim");
  if (trim && selectedSound) { trim.max = Math.max(0, selectedSound.buffer.duration - 1); trim.value = soundTrim; }
  $("#soundTrimLabel").textContent = soundTrim.toFixed(1) + "s";
  document.querySelectorAll(".sound-choice").forEach((b) =>
    b.classList.toggle("on", !!selectedSound && b.dataset.soundId === selectedSound.id));
}
function swapRecordSong() {
  if (!recorder || recorder.state === "inactive" || !recordDest) return;
  const ctx = getMixCtx();
  if (recordSongSrc) { try { recordSongSrc.stop(); } catch {} recordSongSrc = null; }
  if (!selectedSound) return;
  if (!recordSongGain) { recordSongGain = ctx.createGain(); recordSongGain.gain.value = songVolume;
    const monitor = ctx.createGain(); monitor.gain.value = 0.75;
    recordSongGain.connect(recordDest); recordSongGain.connect(monitor); monitor.connect(ctx.destination);
    recordNodes.push(recordSongGain, monitor); }
  recordSongSrc = ctx.createBufferSource();
  recordSongSrc.buffer = selectedSound.buffer; recordSongSrc.loop = true;
  recordSongSrc.connect(recordSongGain);
  recordSongSrc.start(0, soundTrim % selectedSound.buffer.duration);
  recordNodes.push(recordSongSrc);
}
async function selectBeat(beat) {
  const ctx = getMixCtx();
  selectedSound = { id: beat.id, name: beat.name, buffer: makeBeatBuffer(ctx, beat) };
  soundTrim = 0; stopSoundPreview(); updateSoundUI(); swapRecordSong();
  $("#postCaption").value = "🎵 " + beat.name + " ";
  toast("🎵 Sound added: " + beat.name);
}
function buildSoundTray() {
  const list = $("#cameraSoundList"); if (!list) return;
  list.innerHTML = "";
  BEATS.forEach((beat) => {
    const b = document.createElement("button");
    b.className = "sound-choice"; b.dataset.soundId = beat.id; b.type = "button";
    b.innerHTML = "<span>🎵 <strong></strong><br><span class='muted small'>Free KwikTok original · " + beat.bpm + " BPM</span></span><span>Use</span>";
    b.querySelector("strong").textContent = beat.name;
    b.addEventListener("click", () => selectBeat(beat));
    list.appendChild(b);
  });
  updateSoundUI();
}
$("#addSoundBtn")?.addEventListener("click", () => {
  buildSoundTray(); $("#soundTray").hidden = false; $("#filterTray").hidden = true; $("#beautyTray").hidden = true;
});
$("#soundTrayClose")?.addEventListener("click", () => { stopSoundPreview(); $("#soundTray").hidden = true; });
$("#soundUpload")?.addEventListener("change", async (e) => {
  const f = e.target.files[0]; if (!f) return;
  try {
    const ctx = getMixCtx();
    const buffer = await ctx.decodeAudioData(await f.arrayBuffer());
    selectedSound = { id: "upload-" + Date.now(), name: f.name.replace(/\.[^.]+$/, ""), buffer };
    soundTrim = 0; stopSoundPreview(); updateSoundUI(); swapRecordSong();
    $("#postCaption").value = "🎵 " + selectedSound.name + " ";
    toast("🎵 Your audio added: " + selectedSound.name);
  } catch { toast("That audio file could not be read. Try MP3, M4A or WAV."); }
});
$("#soundPreviewBtn")?.addEventListener("click", () => {
  if (!selectedSound) { toast("Pick a sound first 🎵"); return; }
  if (soundPreviewSrc) { stopSoundPreview(); return; }
  const ctx = getMixCtx();
  soundPreviewSrc = ctx.createBufferSource();
  soundPreviewSrc.buffer = selectedSound.buffer; soundPreviewSrc.loop = true;
  soundPreviewGain = ctx.createGain(); soundPreviewGain.gain.value = songVolume;
  soundPreviewSrc.connect(soundPreviewGain).connect(ctx.destination);
  soundPreviewSrc.start(0, soundTrim % selectedSound.buffer.duration);
  $("#soundPreviewBtn").textContent = "⏸ Stop preview";
});
$("#soundRemoveBtn")?.addEventListener("click", () => {
  selectedSound = null; soundTrim = 0; stopSoundPreview(); updateSoundUI(); swapRecordSong(); toast("Sound removed — mic only.");
});
$("#soundTrim")?.addEventListener("input", (e) => {
  soundTrim = Number(e.target.value); updateSoundUI();
  if (soundPreviewSrc) { stopSoundPreview(); $("#soundPreviewBtn").click(); }
});
$("#songVolume")?.addEventListener("input", (e) => {
  songVolume = Number(e.target.value) / 100; $("#songVolLabel").textContent = e.target.value + "%";
  if (soundPreviewGain) soundPreviewGain.gain.value = songVolume;
  if (recordSongGain) recordSongGain.gain.value = songVolume;
});
$("#micVolume")?.addEventListener("input", (e) => {
  micVolume = Number(e.target.value) / 100; $("#micVolLabel").textContent = e.target.value + "%";
  if (recordMicGain) recordMicGain.gain.value = micVolume;
});
buildSoundTray();

/* ---- Recording: canvas video + WebAudio mix (song + mic + voice effect) ---- */
function voiceChain(ctx, input, destination) {
  const out = ctx.createGain(); out.connect(destination); recordNodes.push(out);
  if (voiceEffect === "deep") {
    const f = ctx.createBiquadFilter(); f.type = "lowpass"; f.frequency.value = 520;
    const shelf = ctx.createBiquadFilter(); shelf.type = "lowshelf"; shelf.frequency.value = 220; shelf.gain.value = 9;
    input.connect(f); f.connect(shelf); shelf.connect(out); recordNodes.push(f, shelf);
  } else if (voiceEffect === "bright") {
    const f = ctx.createBiquadFilter(); f.type = "highpass"; f.frequency.value = 170;
    const shelf = ctx.createBiquadFilter(); shelf.type = "highshelf"; shelf.frequency.value = 3800; shelf.gain.value = 8;
    input.connect(f); f.connect(shelf); shelf.connect(out); recordNodes.push(f, shelf);
  } else if (voiceEffect === "robot") {
    const ring = ctx.createGain(); ring.gain.value = 0;
    const osc = ctx.createOscillator(); osc.frequency.value = 45;
    const oscGain = ctx.createGain(); oscGain.gain.value = 0.9;
    osc.connect(oscGain); oscGain.connect(ring.gain); osc.start();
    const dry = ctx.createGain(); dry.gain.value = 0.18;
    input.connect(ring); ring.connect(out); input.connect(dry); dry.connect(out);
    recordNodes.push(ring, osc, oscGain, dry);
  } else if (voiceEffect === "echo") {
    const delay = ctx.createDelay(1); delay.delayTime.value = 0.28;
    const fb = ctx.createGain(); fb.gain.value = 0.36;
    const wet = ctx.createGain(); wet.gain.value = 0.38;
    input.connect(out); input.connect(delay); delay.connect(fb); fb.connect(delay);
    delay.connect(wet); wet.connect(out); recordNodes.push(delay, fb, wet);
  } else input.connect(out);
}
function buildRecordStream() {
  const ctx = getMixCtx();
  const dest = ctx.createMediaStreamDestination(); recordDest = dest;
  const tracks = [];
  const vTrack = processedStream && processedStream.getVideoTracks()[0];
  if (vTrack) tracks.push(vTrack);
  else if (camStream) tracks.push(...camStream.getVideoTracks());
  recordNodes = []; recordSongSrc = null;
  const micTrack = camStream && camStream.getAudioTracks()[0];
  if (micTrack) {
    const micSrc = ctx.createMediaStreamSource(new MediaStream([micTrack]));
    recordMicGain = ctx.createGain(); recordMicGain.gain.value = micVolume;
    micSrc.connect(recordMicGain);
    voiceChain(ctx, recordMicGain, dest);
    recordNodes.push(micSrc, recordMicGain);
  }
  if (selectedSound) {
    recordSongSrc = ctx.createBufferSource();
    recordSongSrc.buffer = selectedSound.buffer; recordSongSrc.loop = true;
    recordSongGain = ctx.createGain(); recordSongGain.gain.value = songVolume;
    const monitor = ctx.createGain(); monitor.gain.value = 0.75;
    recordSongSrc.connect(recordSongGain); recordSongGain.connect(dest);
    recordSongGain.connect(monitor); monitor.connect(ctx.destination);
    recordNodes.push(recordSongSrc, recordSongGain, monitor);
  }
  return { stream: new MediaStream([...tracks, ...dest.stream.getAudioTracks()]), ctx };
}
function cleanupRecordAudio() {
  if (recordSongSrc) { try { recordSongSrc.stop(); } catch {} recordSongSrc = null; }
  recordNodes.forEach((n) => { try { n.disconnect(); } catch {} if (n.stop) try { n.stop(); } catch {} });
  recordNodes = []; recordMicGain = null; recordSongGain = null; recordDest = null;
}
let recordElapsed = 0, segmentStart = 0;
function setRecordUI(state) {
  $("#recordBtn").classList.toggle("recording", state !== "idle");
  $("#recordControls").hidden = state === "idle";
  $("#pauseRecordBtn").textContent = state === "paused" ? "▶ Resume" : "⏸ Pause";
  $("#recordTimer").hidden = state === "idle";
}
function tickRecordTimer() {
  const live = recorder && recorder.state === "recording" ? Date.now() - segmentStart : 0;
  $("#recordTimer").textContent = "● " + fmtTime(recordElapsed + live);
  if (camDurationLimit && recorder && recorder.state === "recording" &&
      recordElapsed + live >= camDurationLimit * 1000) { toast("⏱ " + camDurationLimit + "s done."); recorder.stop(); }
}
async function finishRecording(blob) {
  let out = blob;
  try {
    if (duetMode === "stitch" && duetSource) {
      toast("✂️ Stitching the original clip after yours…");
      out = await renderEditedVideo(blob, { stitchSrc: duetSource.src });
    } else if (speed !== 1) {
      toast("⏩ Applying " + speed + "x speed…");
      out = await renderEditedVideo(blob, { speed });
    }
  } catch { toast("Speed/stitch render failed — keeping your original recording."); out = blob; }
  recordedBlob = out;
  if (camCaption) $("#overlayText").value = camCaption;
  const preview = $("#recordedPreview");
  preview.src = URL.createObjectURL(out); preview.playbackRate = 1;
  $("#postAllowDownload").checked = allowDownloadDefault;
  $("#postPanel").hidden = false;
  updateOverlayPreview();
}
function takeCamPhoto() {
  const canvas = $("#cameraCanvas");
  if (!canvas?.width || !camStream) { $("#cameraFallback").hidden = false; toast("Open the camera first 📷"); return; }
  renderFrame();
  canvas.toBlob((blob) => {
    if (!blob) return;
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a"); a.href = url;
    a.download = "kwiktok-photo-" + Date.now() + ".jpg";
    document.body.appendChild(a); a.click(); a.remove();
    const g = $("#uploadBtn"); if (g) g.innerHTML = "<img alt='' src='" + url + "'>";
    toast("Photo saved 📸");
  }, "image/jpeg", .92);
}
function beginRecording() {
  if (camMode === "photo") { takeCamPhoto(); return; }
  if (!camStream) { $("#cameraFallback").hidden = false; return; }
  if (smoothLevel && !(processedStream && processedStream.getVideoTracks()[0]))
    toast("Smooth shows in preview, but this browser cannot bake it into the file.");
  stopSoundPreview();
  recordedChunks = []; recordElapsed = 0;
  const { stream, ctx } = buildRecordStream();
  const mime = ["video/mp4", "video/webm;codecs=vp9,opus", "video/webm"]
    .find((m) => window.MediaRecorder && MediaRecorder.isTypeSupported(m));
  try { recorder = new MediaRecorder(stream, mime ? { mimeType: mime, videoBitsPerSecond: 6000000 } : undefined); }
  catch { recorder = new MediaRecorder(stream); }
  recorder.ondataavailable = (e) => { if (e.data.size) recordedChunks.push(e.data); };
  recorder.onstop = () => {
    clearInterval(recordTick); setRecordUI("idle"); cleanupRecordAudio();
    if (mixCtx && mixCtx.state === "suspended") mixCtx.resume();
    const blob = new Blob(recordedChunks, { type: recorder.mimeType || "video/webm" });
    finishRecording(blob);
  };
  // Song + recorder start together (same scheduled moment)
  const startAt = ctx.currentTime + 0.06;
  if (recordSongSrc) recordSongSrc.start(startAt, soundTrim % selectedSound.buffer.duration);
  if (duetMode === "duet") { const dv = $("#duetVideo"); if (dv) { dv.currentTime = 0; dv.play().catch(() => {}); } }
  setTimeout(() => {
    try { recorder.start(250); } catch { return; }
    segmentStart = Date.now(); setRecordUI("recording"); tickRecordTimer();
    clearInterval(recordTick); recordTick = setInterval(tickRecordTimer, 250);
  }, 60);
}
async function pauseRecording() {
  if (!recorder) return;
  if (recorder.state === "recording") {
    recorder.pause(); recordElapsed += Date.now() - segmentStart;
    if (mixCtx) await mixCtx.suspend(); // song + mic freeze together, stay in sync
    $("#duetVideo")?.pause();
    setRecordUI("paused"); tickRecordTimer();
  } else if (recorder.state === "paused") {
    if (mixCtx) await mixCtx.resume();
    recorder.resume(); segmentStart = Date.now();
    if (duetMode === "duet") $("#duetVideo")?.play().catch(() => {});
    setRecordUI("recording");
  }
}
$("#pauseRecordBtn")?.addEventListener("click", pauseRecording);
$("#doneRecordBtn")?.addEventListener("click", () => { if (recorder && recorder.state !== "inactive") recorder.stop(); });
$("#recordBtn").addEventListener("click", () => {
  if (recorder && recorder.state !== "inactive") { pauseRecording(); return; }
  if (!timerSecs) { beginRecording(); return; }
  const overlay = $("#countdownOverlay");
  let n = timerSecs;
  overlay.hidden = false; overlay.textContent = n;
  $("#recordTimer").hidden = false; $("#recordTimer").textContent = n;
  const cd = setInterval(() => {
    n -= 1;
    if (n > 0) { overlay.textContent = n; $("#recordTimer").textContent = n; }
    else { clearInterval(cd); overlay.hidden = true; beginRecording(); }
  }, 1000);
});
function fmtTime(ms) { const s = Math.floor(ms / 1000); return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); }
$("#uploadBtn").addEventListener("click", () => $("#uploadInput").click());
$("#uploadInput").addEventListener("change", (e) => {
  const file = e.target.files[0]; if (!file) return;
  recordedBlob = file;
  $("#recordedPreview").src = URL.createObjectURL(file);
  $("#postAllowDownload").checked = allowDownloadDefault;
  $("#postPanel").hidden = false; updateOverlayPreview();
});
/* ---- Post render: speed, text/stickers, stitch (baked into file) ---- */
function drawOverlay(ctx, w, h, overlay) {
  if (!overlay || (!overlay.text && !overlay.sticker)) return;
  const y = overlay.pos === "top" ? h * 0.12 : overlay.pos === "center" ? h * 0.5 : h * 0.86;
  ctx.save(); ctx.textAlign = "center"; ctx.shadowColor = "rgba(0,0,0,.65)"; ctx.shadowBlur = 16;
  if (overlay.sticker) { ctx.font = `${Math.round(w * 0.18)}px system-ui`; ctx.fillText(overlay.sticker, w / 2, y - h * 0.05); }
  if (overlay.text) {
    ctx.font = `900 ${Math.round(w * 0.062)}px system-ui`; ctx.fillStyle = "#fff";
    const words = overlay.text.split(/\s+/); let line = "", lines = [];
    words.forEach((word) => { if ((line + " " + word).trim().length > 22) { lines.push(line.trim()); line = word; } else line += " " + word; });
    if (line.trim()) lines.push(line.trim());
    lines.slice(0, 3).forEach((l, i) => ctx.fillText(l, w / 2, y + i * w * 0.075));
  }
  ctx.restore();
}
function renderEditedVideo(blob, opts = {}) {
  return new Promise((resolve, reject) => {
    const ctx = getMixCtx();
    const canvas = mkCanvas(); canvas.width = 720; canvas.height = 1280;
    const cctx = canvas.getContext("2d");
    const dest = ctx.createMediaStreamDestination();
    let stream;
    try { stream = new MediaStream([...canvas.captureStream(30).getVideoTracks(), ...dest.stream.getAudioTracks()]); }
    catch (e) { reject(e); return; }
    const mime = ["video/mp4", "video/webm;codecs=vp9,opus", "video/webm"]
      .find((m) => window.MediaRecorder && MediaRecorder.isTypeSupported(m));
    const rec = new MediaRecorder(stream, mime ? { mimeType: mime, videoBitsPerSecond: 6000000 } : undefined);
    const chunks = []; rec.ondataavailable = (e) => { if (e.data.size) chunks.push(e.data); };
    rec.onstop = () => resolve(new Blob(chunks, { type: rec.mimeType || "video/webm" }));
    const video = document.createElement("video");
    video.playsInline = true; video.crossOrigin = "anonymous";
    let audioSrc = null, raf = null, phase = 0;
    const draw = () => {
      raf = requestAnimationFrame(draw);
      cctx.fillStyle = "#000"; cctx.fillRect(0, 0, 720, 1280);
      if (video.videoWidth) drawCover(cctx, video, 0, 0, 720, 1280);
      drawOverlay(cctx, 720, 1280, opts.overlay);
    };
    const playPhase = (src, rate, maxSecs) => new Promise((res, rej) => {
      video.src = src; video.playbackRate = rate || 1;
      const to = setTimeout(() => res(), ((maxSecs || 65) / (rate || 1)) * 1000 + 3000);
      video.onended = () => { clearTimeout(to); res(); };
      video.onerror = () => { clearTimeout(to); rej(new Error("video load failed")); };
      video.play().then(() => {
        if (maxSecs && phase === 1) setTimeout(() => { clearTimeout(to); video.pause(); res(); }, maxSecs * 1000);
      }).catch(rej);
    });
    (async () => {
      try {
        const url = URL.createObjectURL(blob);
        video.src = url;
        await new Promise((r) => { video.addEventListener("loadedmetadata", r, { once: true }); setTimeout(r, 2500); });
        try {
          audioSrc = ctx.createMediaElementSource(video);
          const g = ctx.createGain(); g.gain.value = 1;
          audioSrc.connect(g); g.connect(dest);
        } catch {}
        rec.start(250); draw();
        phase = 0; await playPhase(url, opts.speed || 1, Math.min(120, video.duration || 60));
        if (opts.stitchSrc) { phase = 1; await playPhase(opts.stitchSrc, 1, 5); }
        cancelAnimationFrame(raf); rec.stop();
      } catch (e) { cancelAnimationFrame(raf); try { rec.stop(); } catch {} reject(e); }
    })();
  });
}
function currentOverlay() {
  return { text: $("#overlayText").value.trim(), sticker: $("#overlaySticker").value, pos: $("#overlayPos").value };
}
function updateOverlayPreview() {
  const o = currentOverlay(), el = $("#overlayPreview");
  el.hidden = !o.text && !o.sticker;
  el.className = "pos-" + o.pos;
  el.textContent = (o.sticker ? o.sticker + " " : "") + o.text;
}
["overlayText", "overlaySticker", "overlayPos"].forEach((id) =>
  $("#" + id)?.addEventListener("input", updateOverlayPreview));
$("#applyOverlayBtn")?.addEventListener("click", async () => {
  if (!recordedBlob) { toast("Record or upload a video first."); return; }
  const o = currentOverlay();
  if (!o.text && !o.sticker) { toast("Add text or pick a sticker first."); return; }
  const btn = $("#applyOverlayBtn"); btn.disabled = true; btn.textContent = "Applying…";
  try {
    recordedBlob = await renderEditedVideo(recordedBlob, { overlay: o });
    $("#recordedPreview").src = URL.createObjectURL(recordedBlob);
    toast("✔ Text/sticker baked into your video.");
  } catch { toast("Could not apply text on this phone — your video is unchanged."); }
  btn.disabled = false; btn.textContent = "Apply text/sticker";
});
function setDuetStitch(kind, video) {
  duetMode = kind; duetSource = video;
  const dv = $("#duetVideo");
  if (dv && kind === "duet") { dv.src = video.src; dv.load(); }
  toast(kind === "duet"
    ? "👥 Duet with @" + video.author + " — original left, you right. Record your side."
    : "✂️ Stitch with @" + video.author + " — record yours, original clip joins after.");
}
$("#discardBtn").addEventListener("click", () => {
  recordedBlob = null; duetMode = null; duetSource = null; $("#postPanel").hidden = true;
});

$("#postBtn").addEventListener("click", () => requireSignIn(async () => {
  if (!recordedBlob) return;
  const caption = cleanVideoCaption($("#postCaption").value);
  const btn = $("#postBtn"); btn.disabled = true;
  const finishLocal = (msg) => {
    const v = { id: "local-" + Date.now(), createdAt: new Date().toISOString(), author: (user.username || "kwiktok").toLowerCase(),
      name: user.name, email: user.email || "", mine: true, caption,
      private: $("#postVisibility").value === "private", allowDownload: $("#postAllowDownload").checked,
      src: URL.createObjectURL(recordedBlob), likes: 0, soundName: selectedSound?.name||'', soundId: selectedSound?.id||'', filterName: (FILTERS.find(f=>f[1]===currentFilter)||[])[0]||'', filterCss: currentFilter };
    localVideos = [v, ...localVideos];
    store.set("localVideos", localVideos.filter((x) => !x.src.startsWith("blob:")));
    $("#postPanel").hidden = true; $("#postStatus").textContent = "";
    showView("feed"); renderFeed(); if (msg) toast(msg);
  };
  try {
    if ($("#postVisibility").value === "private") { finishLocal("Saved private 🔒 Only you can see it in Profile → Private."); return; }
    if (!authUser || !kwiktokSupabase) { finishLocal("Posted on this phone only — sign in with email to publish online."); return; }
    $("#postStatus").textContent = "Uploading to KwikTok…";
    const ext = (recordedBlob.name?.split(".").pop() || recordedBlob.type.split("/")[1] || "mp4").replace(/[^a-z0-9]/gi, "").slice(0, 5) || "mp4";
    const path = authUser.id + "/" + Date.now() + "." + ext;
    const up = await kwiktokSupabase.storage.from("videos")
      .upload(path, recordedBlob, { contentType: recordedBlob.type || "video/mp4", upsert: false });
    if (up.error) throw up.error;
    const videoUrl = kwiktokSupabase.storage.from("videos").getPublicUrl(path).data.publicUrl;
    let ins = await kwiktokSupabase.from("videos")
      .insert({ author_id: authUser.id, title: caption, video_url: videoUrl,
        allow_download: $("#postAllowDownload").checked,
        sound_name: selectedSound?.name || null, sound_id: selectedSound?.id || null,
        filter_name: (FILTERS.find(f=>f[1]===currentFilter)||[])[0] || null, filter_css: currentFilter }).select().single();
    let downloadSettingSaved = !ins.error;
    if (ins.error) ins = await kwiktokSupabase.from("videos")
      .insert({ author_id: authUser.id, title: caption, video_url: videoUrl }).select().single();
    if (ins.error) throw ins.error;
    remoteVideos = [{ id: ins.data.id, authorId: authUser.id,
      author: (user.username || "kwiktok").toLowerCase(), email: user.email || "",
      name: user.name, mine: true, caption, src: videoUrl, likes: 0, allowDownload: $("#postAllowDownload").checked, soundName: selectedSound?.name||'', soundId: selectedSound?.id||'', filterName: (FILTERS.find(f=>f[1]===currentFilter)||[])[0]||'', filterCss: currentFilter }, ...remoteVideos];
    $("#postPanel").hidden = true; $("#postStatus").textContent = "";
    showView("feed"); renderFeed();
    toast(downloadSettingSaved ? "Published online 🎉 Everybody can see it now."
      : "Published online 🎉 Download choice applies after the database update.");
  } catch (e) {
    $("#postStatus").textContent = "";
    finishLocal("Online upload failed: " + (e.message || e) + " Posted on this phone only.");
  } finally { btn.disabled = false; }
}));

/* ===== LIVE (real local camera + full room UI; broadcast needs backend) ===== */
let liveTimer = null, viewers = 0;
/* v89 gift box catalog: every gift has a coin price, biggest = highest.
   Categories: Exclusive / Interactive / Song. Receiver 70% / system 30%. */
const GIFTS = [
  /* Exclusive — premium, biggest prices */
  ["💎","Diamond",30,"Exclusive"],["👑","Crown",99,"Exclusive"],
  ["🚀","Rocket",500,"Exclusive"],
  ["🦅","Eagle",888,"Exclusive"],["🌌","Galaxy",5000,"Exclusive"],
  ["🏰","Castle",7500,"Exclusive"],["🚗","Mercedes-Benz",10000,"Exclusive"],
  ["🛥️","Yacht",12000,"Exclusive"],["🏝️","Private Island",15000,"Exclusive"],
  ["🦁","Lion",20000,"Exclusive",500],["🐯","Tiger",21000,"Exclusive",525],
  ["🐊","Crocodile",22000,"Exclusive",550],["🏎️","Lamborghini",24000,"Exclusive",575],
  ["🛩️","Private Jet",25000,"Exclusive",600],["🪐","Universe",30000,"Exclusive",750],
  /* Interactive — animated on screen */
  ["🌹","Rose",1,"Interactive"],["❤️","Heart",5,"Interactive"],
  ["🎈","Balloon",9,"Interactive"],["💐","Flowers",20,"Interactive"],
  ["⭐","Star",29,"Interactive"],["🐱","Cat",49,"Interactive"],
  ["🧸","Teddy Bear",99,"Interactive"],["🎂","Birthday Cake",149,"Interactive"],
  ["🎆","Fireworks",199,"Interactive"],["🎉","Party",299,"Interactive"],
  ["🔮","Mystic",499,"Interactive"],["🐉","Dragon",999,"Interactive"],
  /* Song — musical gifts */
  ["🎵","Music Note",10,"Song"],["🎤","Microphone",49,"Song"],
  ["🎧","Headphones",99,"Song"],["🥁","Drum",149,"Song"],
  ["🎸","Guitar",199,"Song"],["🎹","Piano",299,"Song"],
  ["🎷","Saxophone",399,"Song"],["🎺","Trumpet",499,"Song"],
  ["💿","Platinum Record",999,"Song"],["🏆","Golden Trophy",1999,"Song"],
  ["🎼","Symphony",2999,"Song"],
  /* KwikTok GIF — animated GIF-style gifts */
  ["🌀","Spin K GIF",10,"KwikTok GIF"],["💃","Dance GIF",29,"KwikTok GIF"],
  ["😂","Laugh GIF",49,"KwikTok GIF"],["🔥","Fire GIF",99,"KwikTok GIF"],
  ["👑","Crown GIF",199,"KwikTok GIF"],["🦁","Lion GIF",499,"KwikTok GIF"],
  ["🚀","Rocket GIF",999,"KwikTok GIF"],["🌌","Galaxy GIF",2999,"KwikTok GIF"]
];
/* v91 photoreal gift photos (real photos, emoji fallback if a photo fails) */
const GIFT_IMAGES = {
 "Diamond": "https://mdabulhassan.com/wp-content/uploads/2023/09/gems00042-Edit.jpg",
 "Crown": "https://d3e4s07haqhh9y.cloudfront.net/optimized/3X/a/b/abf968f72f3904c69d45352d3ad1072ec7a3ea62_2_462x375.jpeg",
 "Rocket": "https://ar.reportedby.org/reportedby-images/ar/ars-technica/the-worlds-busiest-spaceport-is-about-to-get-a.jpg",
 "Eagle": "https://cff2.earth.com/uploads/2024/06/13064042/Soaring-birds.jpg",
 "Galaxy": "https://www.exampleslab.com/wp-content/uploads/2021/12/galaxia-via-lactea-min-e1475534957600.jpg",
 "Castle": "https://cdn.travelconline.com/images/fit-in/2000x0/filters:quality(75):strip_metadata():format(webp)/https%3A%2F%2Fvpttours.com%2Fthemes%2Fvpt%2Fuploads%2Fciudades%2F823.05.jpg",
 "Mercedes-Benz": "https://img.goodfon.com/wallpaper/nbig/e/11/mercedes-amg-e-63-s-4matic-mercedes-amg-e-63-s-4matic-merced.jpg",
 "Yacht": "https://www.zavadskis.lv/images/exterior/exterior-zavadskis-029.webp",
 "Private Island": "https://venturesailholidays.com/wp-content/uploads/Necker-Island-aerial-British-Virgin-Islands-Caribbean-BVI.jpg",
 "Lion": "https://www.mahoneysart.com.au/wp-content/uploads/2024/05/portrait-of-a-young-male-lion-linda-d-lester.jpg",
 "Tiger": "https://www.nfi.edu/wp-content/uploads/2022/07/MicrosoftTeams-image-24.png",
 "Crocodile": "https://www.airpano.ru/photogallery/images_1550/344_704894.jpg",
 "Lamborghini": "https://syncauto-02.s3.ca-central-1.amazonaws.com/prod/97/vehicle_images/150180/62ed95d3c240bb373f8ba132f360e7fd4daf0266/lamborghini-huracan-2015.jpg",
 "Private Jet": "https://uploads-ssl.webflow.com/6309d115c3027329d7910e8e/6309d90bf962e2a6b4a6ee1f_G4%20N50LK%2027.JPG",
 "Universe": "https://wallpapers.com/images/hd/cosmic-2500-x-2500-z50hnce6iupa0t68.jpg",
 "Rose": "https://www.mystore.in/s/62ea2c599d1398fa16dbae0a/6548d44a09d116797a5187fe/rose-gbb80b9f81_1920-800x800.jpg",
 "Heart": "https://synchchaos.com/wp-content/uploads/2024/05/heart-14641748271ns-768x512.jpg",
 "Balloon": "https://static.vecteezy.com/system/resources/previews/069/359/951/non_2x/colorful-balloons-floating-in-a-blue-sky-celebration-free-photo.jpg",
 "Flowers": "https://cdn-thumbs.ohmyprints.net/1/19b2ac744034887bf3eb83feec486a74/817x600/dynamic-size/fit/9fb3d9099c43b6d45a601b2d24619127adb9219fc693b6f5f430e7fbc2f25175.jpg",
 "Star": "https://myspacemuseum.com/wp-content/uploads/2024/01/Types-of-Astrophotography.jpg",
 "Cat": "https://academy-cdn.wedio.com/2021/11/black-and-white-portrait-photography-of-cat.jpg",
 "Teddy Bear": "https://images.squarespace-cdn.com/content/v1/641c1ac184585e2849a5ec81/27bb4127-e4ec-443b-8c47-d1f28c63d52c/IMG_9932.JPG",
 "Birthday Cake": "https://katherynmoranphotography.com/wp-content/uploads/2023/12/seattle-food-photographer-katy-moran-happy-food-angel-food-cake-birthday-18-1345x2017.jpg",
 "Fireworks": "https://theimageflow.com/wp-content/gallery/tif-blog-1/blog-fireworks-2526105.jpg",
 "Party": "https://i.pinimg.com/originals/fa/30/6e/fa306e1c83f032d40d330fe15ea3b565.jpg",
 "Mystic": "https://expertphotography.com/cdn-cgi/image/format=auto,quality=85,width=700,fit=scale-down/https://r2cdn.expertphotography.com/2022/04/Types-of-Photography-Crystal-Ball-Brad-West.jpg",
 "Dragon": "https://cdn.bsky.app/img/feed_thumbnail/plain/did:plc:zguqupovvwdthjpiu6rehe72/bafkreiaqybhl4ljzxkxsxip6jtpifh2ujyfxmsxmhccr3l5uvnijmlah7q",
 "Music Note": "https://i.pinimg.com/originals/cf/fb/c1/cffbc1f2241efbc718b5a4eff39cf1b0.jpg",
 "Microphone": "https://cdn.wallpapersafari.com/48/84/WjeADo.jpg",
 "Headphones": "https://espadas.ar/wp-content/uploads/2025/08/5bdc60da9d116dde13dfb178f581c38f6cec69f0-scaled-1.jpg",
 "Drum": "https://hibikix.com/images/drum-kit.webp",
 "Guitar": "https://images.fineartamerica.com/images/artworkimages/medium/1/1-telecaster-in-black-and-white-matt-hammerstein.jpg",
 "Piano": "https://beat.com.au/wp-content/uploads/2019/05/pianopictures.jpg",
 "Saxophone": "https://crackediceevents.com/wp-content/uploads/2023/03/Photo-of-saxophone-Street-Filter-Featured-Image-1200-x-900.jpg",
 "Trumpet": "https://www.rslawards.com/wp-content/uploads/2023/09/RS-Instruments-Trumpet-686x1024.jpg",
 "Platinum Record": "https://static.showit.co/800/zdUIFWg9qkJcCxigujA4Pg/shared/black-vinyl-record-cut-out-meg-pearson-photography.png",
 "Golden Trophy": "https://storage.googleapis.com/mmstudio-images/gallery/tes7zEeU3kSXM6bx7Ahf7H2vkdg1/1756724279356.png",
 "Symphony": "https://keeprunning.pl/wp-content/uploads/2025/05/image.jpg",
 "Spin K GIF": "https://gropicture-1323946364.cos.na-siliconvalley.myqcloud.com/wp-content/uploads/2024/06/gropicture-K-letter-orange-LED-neon-light-text-word.webp",
 "Dance GIF": "https://images-pw.pixieset.com/elementfield/7068206/dancer-7e35c3a6.jpg",
 "Laugh GIF": "https://assets.lummi.ai/assets/QmWdpp93eSf9FXYPa1ofGoWHf5wwTHLvYUvb5PAKJmjP2u",
 "Fire GIF": "https://images.fineartamerica.com/images/artworkimages/mediumlarge/2/flames-of-fire-paul-taylor.jpg",
 "Crown GIF": "https://d3e4s07haqhh9y.cloudfront.net/optimized/3X/a/b/abf968f72f3904c69d45352d3ad1072ec7a3ea62_2_462x375.jpeg",
 "Lion GIF": "https://www.mahoneysart.com.au/wp-content/uploads/2024/05/portrait-of-a-young-male-lion-linda-d-lester.jpg",
 "Rocket GIF": "https://ar.reportedby.org/reportedby-images/ar/ars-technica/the-worlds-busiest-spaceport-is-about-to-get-a.jpg",
 "Galaxy GIF": "https://www.exampleslab.com/wp-content/uploads/2021/12/galaxia-via-lactea-min-e1475534957600.jpg"
};
window.kwiktokGiftImage = (name) => GIFT_IMAGES[name] || "";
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
  $("#liveHostBadge").innerHTML = badgeHtml(user, myStats.followers);
  setAvatar($("#liveHostAvatar"), user);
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
  const splitNote = document.createElement("div"); splitNote.className = "gift-split-note";
  splitNote.textContent = "🎁 Tap a gift to send it";
  tray.appendChild(splitNote);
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
  if (navigator.share) { try { await navigator.share({ title: "KwikTok LIVE", text: "Join my KwikTok LIVE 🔴 Snap it, Kwik it, Chat it.", url }); } catch {} }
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
let wallet = store.get("wallet", { coins: 0, diamonds: 0, history: [] }); wallet.previewOnly = true;
let peopleTab = "following";
let PEOPLE = [];
let followersSet = new Set(store.get("followers", []));
async function loadPeople(){ if(!kwiktokSupabase) return; try{let {data,error}=await kwiktokSupabase.from("profiles").select("id,username,display_name,avatar_url").limit(50); if(error)({data}=await kwiktokSupabase.from("profiles").select("id,username,display_name").limit(50)); const rows=(data||[]).filter(x=>x.id!==authUser?.id); await fetchFollowerCounts(rows.map(x=>x.id)); PEOPLE=rows.map(x=>({id:x.id,name:x.display_name||x.username,username:x.username,avatarUrl:x.avatar_url||"",handle:"@"+x.username})); renderPeople(peopleTab);}catch{} }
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
    left.innerHTML = `<span class="avatar" style="display:inline-flex;width:40px;height:40px;vertical-align:middle;margin-right:10px;${person.avatarUrl ? `background-image:url(${person.avatarUrl});background-size:cover` : ""}">${person.avatarUrl ? "" : person.name[0]}</span><span class="who-name"></span> ${badgeHtml(person)}<br><span class="muted small">${person.handle}</span>`;
    left.querySelector(".who-name").textContent = person.name;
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
  $("#liveHostVideo")?.classList.toggle("pip", liveGuests.some((g) => g.main)); $("#liveHostCanvas")?.classList.toggle("pip", liveGuests.some((g) => g.main));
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
  [["#inboxSoundBtn", soundOn ? "🔊" : "🔇"],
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
let announcementNotifs = store.get("announcementInbox", []);
function addAnnouncementToInbox(a) {
  if (!a?.body) return false;
  const id = "announcement-" + (a.id || a.body);
  if (announcementNotifs.some((n) => n.id === id)) return false;
  announcementNotifs.unshift({ id, icon: "📣", text: "Announcement: " + a.body, kind: "announcement", when: a.created_at || new Date().toISOString(), read: false });
  announcementNotifs = announcementNotifs.slice(0, 50); store.set("announcementInbox", announcementNotifs);
  updateInboxBadge(); if (!$("#inboxView").hidden) renderInbox();
  return true;
}
async function loadAnnouncementsToInbox() {
  if (!kwiktokSupabase) return;
  try {
    const { data, error } = await kwiktokSupabase.from("announcements")
      .select("id,body,created_at").eq("active", true)
      .order("created_at", { ascending: false }).limit(20);
    if (error) throw error;
    let added = false;
    [...(data || [])].reverse().forEach((a) => { if (addAnnouncementToInbox(a)) added = true; });
    if (added) updateInboxBadge();
  } catch { /* announcements table unavailable: Inbox still works */ }
}
function allNotifs() {
  const seen = new Set(); const out = [];
  [...remoteNotifs, ...announcementNotifs, ...localNotifs].forEach((n) => { const k = n.id || (n.text + n.when); if (!seen.has(k)) { seen.add(k); out.push(n); } });
  return out.sort((a, b) => String(b.when || "").localeCompare(String(a.when || "")));
}
function pushNotification(icon, text, kind = "system") {
  localNotifs.unshift({ id: "local-" + Date.now(), icon, text, kind, when: new Date().toISOString(), read: false });
  localNotifs = localNotifs.slice(0, 100); store.set("notifications", localNotifs);
  playSound("notification"); updateInboxBadge();
  if (!$("#inboxView").hidden) renderInbox();
}
async function loadNotifications() {
  loadAnnouncementsToInbox();
  if (!kwiktokSupabase || !authUser) return;
  try {
    let { data, error } = await kwiktokSupabase.from("notifications")
      .select("id,kind,body,created_at,is_read,actor_id,entity_type,entity_id").eq("user_id", authUser.id)
      .order("created_at", { ascending: false }).limit(200);
    if (error) ({ data, error } = await kwiktokSupabase.from("notifications")
      .select("id,kind,body,created_at,is_read").eq("user_id", authUser.id)
      .order("created_at", { ascending: false }).limit(200));
    if (error) throw error;
    remoteNotifs = (data || []).map((n) => ({ id: n.id, icon: "🔔", kind: n.kind || "system",
      text: n.body || n.kind || "Notification", when: n.created_at, read: !!n.is_read, remote: true,
      actorId: n.actor_id || null, entityType: n.entity_type || "", entityId: n.entity_id || null }));
  } catch { /* table may not exist yet: local notifications still work */ }
  updateInboxBadge();
}
loadAnnouncementsToInbox();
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
  announcementNotifs.forEach((n) => n.read = true); store.set("announcementInbox", announcementNotifs);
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
    li.innerHTML = '<span class="muted">Sign in to text people on KwikTok.</span>';
    conv.appendChild(li); return;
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
    row.querySelector("strong").textContent = person.name + (isFounder(person) ? " 👑" : (followerCounts[person.id]||0) >= VERIFIED_MIN_FOLLOWERS ? " ✓" : "");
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
  if (chatRec && chatRec.state === "recording") { chatRec.stop(); e.currentTarget.classList.remove("recording"); e.currentTarget.setAttribute("aria-label","Record voice message"); return; }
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
    chatRec.start(); e.currentTarget.classList.add("recording"); e.currentTarget.setAttribute("aria-label","Stop and send voice message"); toast("Recording voice message… tap the mic again to send");
  } catch { toast("Allow microphone for voice message."); }
});

/* Incoming / outgoing calls. Real trigger hook: call window.kwiktokIncomingCall({name,kind}) from signaling. */
let incomingPeer = null, incomingKind = "voice";
window.kwiktokIncomingCall = function ({ name = "KwikTok", kind = "voice", peer = null } = {}) {
  incomingPeer = peer; incomingKind = kind;
  $("#incomingName").textContent = name;
  $("#incomingAvatar").textContent = (name || "?")[0];
  $("#incomingKind").textContent = kind === "video" ? "Incoming video call…" : "Incoming voice call…";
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
  $("#callTitle").textContent = (video ? "Video call" : "Voice call") + (incomingPeer ? " · " + incomingPeer.name : "");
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
    $("#callTitle").textContent = (kind === "video" ? "Video call" : "Voice call") + (chatPeer ? " · " + chatPeer.name : "");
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

/* ===== v20: profile edit/share/QR, settings, studio, drafts, playlists ===== */
function syncPrivateToggles() {
  [["#privateToggleBtn"], ["#editPrivateBtn"]].forEach(([sel]) => {
    const b = $(sel); if (!b) return;
    const on = !!user?.isPrivate;
    b.textContent = on ? "On 🔒" : "Off";
    b.setAttribute("aria-pressed", String(on));
    b.classList.toggle("toggle-on", on);
  });
}
async function persistProfile(patch) {
  if (!user) return false;
  user = { ...user, ...patch }; store.set("user", user); refreshUser();
  if (!authUser || !kwiktokSupabase) return false;
  const row = { id: authUser.id, username: user.username, display_name: user.name };
  const full = { ...row, avatar_url: user.avatarUrl || null, bio: user.bio || null,
    status: user.status || null, link: user.link || null, is_private: !!user.isPrivate };
  let { error } = await kwiktokSupabase.from("profiles").upsert(full, { onConflict: "id" });
  if (error) ({ error } = await kwiktokSupabase.from("profiles")
    .upsert({ ...row, avatar_url: user.avatarUrl || null }, { onConflict: "id" }));
  if (error) ({ error } = await kwiktokSupabase.from("profiles").upsert(row, { onConflict: "id" }));
  return !error;
}
function fillEditProfile() {
  if (!user) return;
  $("#editName").value = user.name || "";
  $("#editUsername").value = user.username || "";
  $("#editBio").value = user.bio || "";
  $("#editLink").value = user.link || "";
  setAvatar($("#editAvatar"), user); syncPrivateToggles();
  $("#editProfileStatus").textContent = "";
}
$("#editProfileBtn")?.addEventListener("click", () => requireSignIn(() => showView("editProfile")));
$("#settingsEditProfile")?.addEventListener("click", () => requireSignIn(() => showView("editProfile")));
$("#saveProfileBtn")?.addEventListener("click", async () => {
  const status = $("#editProfileStatus");
  const username = $("#editUsername").value.trim().toLowerCase().replace(/^@/, "");
  const link = $("#editLink").value.trim();
  if (!$("#editName").value.trim()) { status.textContent = "Enter your name."; return; }
  if (!/^[a-z0-9._]{3,30}$/.test(username)) { status.textContent = "Username: 3-30 letters, numbers, dot or underscore."; return; }
  if (link && !/^https?:\/\/\S+$/.test(link)) { status.textContent = "Link must start with https://"; return; }
  status.textContent = "Saving…";
  if (avatarUploadPromise) { try { await avatarUploadPromise; } catch {} }
  const online = await persistProfile({ name: $("#editName").value.trim(), username,
    status: user?.status || "", bio: $("#editBio").value.trim(), link });
  status.textContent = online ? "Profile saved online ✓" :
    "Saved on this phone ✓ Online profile columns connect with the backend step.";
  toast("Profile saved ✓");
  renderFeed();
});
let avatarUploadPromise = null;
async function handleAvatarFile(file) {
  if (!file) return;
  requireSignIn(async () => {
    toast("Uploading picture…");
    /* v110: show the chosen photo right away on profile + edit screens */
    try {
      const preview = URL.createObjectURL(file);
      setAvatar($("#profileAvatar"), { name: user?.name, avatarUrl: preview });
      setAvatar($("#editAvatar"), { name: user?.name, avatarUrl: preview });
    } catch {}
    avatarUploadPromise = (async () => {
    if (authUser && kwiktokSupabase) {
      try {
        const ext = (file.name.split(".").pop() || "jpg").replace(/[^a-z0-9]/gi, "").slice(0, 5) || "jpg";
        const path = authUser.id + "/avatar-" + Date.now() + "." + ext;
        const up = await kwiktokSupabase.storage.from("videos")
          .upload(path, file, { contentType: file.type || "image/jpeg", upsert: true });
        if (up.error) throw up.error;
        const url = kwiktokSupabase.storage.from("videos").getPublicUrl(path).data.publicUrl;
        const online = await persistProfile({ avatarUrl: url });
        setAvatar($("#profileAvatar"), user); setAvatar($("#editAvatar"), user);
        toast(online ? "Profile picture saved online ✓" : "Picture uploaded ✓ Saved on this phone.");
        return;
      } catch (e) { /* fall through to local resized copy */ }
    }
    const img = new Image();
    img.onload = async () => {
      const c = document.createElement("canvas"); c.width = c.height = 512;
      const side = Math.min(img.width, img.height);
      c.getContext("2d").drawImage(img, (img.width - side) / 2, (img.height - side) / 2, side, side, 0, 0, 512, 512);
      await persistProfile({ avatarUrl: c.toDataURL("image/jpeg", 0.85) });
      toast("Profile picture saved on this phone ✓");
      URL.revokeObjectURL(img.src);
    };
    img.src = URL.createObjectURL(file);
    })();
    try { await avatarUploadPromise; } finally { avatarUploadPromise = null; }
  });
}
$("#profileAvatar")?.addEventListener("click", () => requireSignIn(() => $("#avatarInput").click()));
$("#editAvatar")?.addEventListener("click", () => $("#avatarInput").click());
$("#editAvatarBtn")?.addEventListener("click", () => $("#avatarInput").click());
$("#avatarInput")?.addEventListener("change", (e) => { handleAvatarFile(e.target.files[0]); e.target.value = ""; });
async function togglePrivate() {
  if (!user) { requireSignIn(() => {}); return; }
  const online = await persistProfile({ isPrivate: !user.isPrivate });
  toast(user.isPrivate ? "Private account ON 🔒" + (online ? "" : " (this phone; backend column pending)")
                       : "Private account OFF 🌍");
}
$("#privateToggleBtn")?.addEventListener("click", togglePrivate);
$("#editPrivateBtn")?.addEventListener("click", togglePrivate);

/* Share profile + QR */
async function copyText(text, okMsg) {
  try { await navigator.clipboard.writeText(text); toast(okMsg); return true; }
  catch { toast(text); return false; }
}
$("#shareProfileBtn")?.addEventListener("click", async () => {
  const url = profileUrl();
  if (navigator.share) { try { await navigator.share({ title: "KwikTok", text: "Follow @" + (user?.username || "kwiktok") + " on KwikTok 🔥 Snap it, Kwik it, Chat it.", url }); return; } catch {} }
  copyText(url, "Profile link copied 🔗");
});
$("#copyProfileLinkBtn")?.addEventListener("click", () => copyText(profileUrl(), "Profile link copied 🔗"));
$("#qrProfileBtn")?.addEventListener("click", () => {
  const box = $("#profileQr"), url = profileUrl();
  box.hidden = !box.hidden;
  if (!box.hidden) {
    $("#profileQrUrl").textContent = url;
    $("#profileQrImg").src = "https://api.qrserver.com/v1/create-qr-code/?size=360x360&data=" + encodeURIComponent(url);
  }
});

/* Profile / studio shortcuts */
const goRecord = () => requireSignIn(() => { showView("create"); startCamera(); });
const goUpload = () => requireSignIn(() => { showView("create"); startCamera(); setTimeout(() => $("#uploadBtn").click(), 350); });
const goLiveSetup = () => requireSignIn(() => { showView("liveSetup"); startCamera($("#liveSetupPreview")); });
$("#profileRecordBtn")?.addEventListener("click", goRecord);
$("#studioRecordBtn")?.addEventListener("click", goRecord);
$("#profileUploadBtn")?.addEventListener("click", () => requireSignIn(() => $("#profileUploadInput").click()));
$("#profileUploadInput")?.addEventListener("change", (e) => {
  const file = e.target.files[0]; e.target.value = ""; if (!file) return;
  showView("create"); recordedBlob = file;
  $("#recordedPreview").src = URL.createObjectURL(file);
  $("#postPanel").hidden = false;
});
$("#studioUploadBtn")?.addEventListener("click", goUpload);
$("#studioLiveBtn")?.addEventListener("click", goLiveSetup);
$("#liveCenterGoBtn")?.addEventListener("click", goLiveSetup);
$("#studioBtn")?.addEventListener("click", () => requireSignIn(() => showView("studio")));
$("#settingsStudio")?.addEventListener("click", () => requireSignIn(() => showView("studio")));
$("#liveCenterBtn")?.addEventListener("click", () => showView("liveCenter"));
$("#settingsLiveCenter")?.addEventListener("click", () => showView("liveCenter"));
$("#shopBtn")?.addEventListener("click", () => showView("shop"));
$("#settingsShop")?.addEventListener("click", () => showView("shop"));
$("#settingsWallet")?.addEventListener("click", () => requireSignIn(() => showView("wallet")));
$("#studioWalletBtn")?.addEventListener("click", () => requireSignIn(() => showView("wallet")));
$("#liveCenterWalletBtn")?.addEventListener("click", () => requireSignIn(() => showView("wallet")));

async function renderStudio() {
  await loadMyStats();
  const mine = myVideos().filter((v) => !v.private);
  $("#studioVideos").textContent = mine.length;
  $("#studioFollowers").textContent = myStats.followers;
  $("#studioFollowing").textContent = myStats.following || follows.size;
  $("#studioLikes").textContent = myStats.likesReceived;
  $("#studioDiamonds").textContent = (typeof wallet !== "undefined" ? wallet.diamonds : 0).toLocaleString();
  const chart = $("#studioChart"); chart.innerHTML = "";
  const top = [...mine].sort((a, b) => likeCount(b) - likeCount(a)).slice(0, 6);
  if (!top.length) chart.innerHTML = '<p class="muted">Publish your first video and its real likes show here.</p>';
  const max = Math.max(1, ...top.map(likeCount));
  top.forEach((v) => {
    const row = document.createElement("div"); row.className = "chart-row";
    row.innerHTML = `<span class="cap"></span><span class="bar" style="width:${Math.max(4, likeCount(v) / max * 45)}%"></span><strong>❤️ ${likeCount(v)}</strong>`;
    row.querySelector(".cap").textContent = cleanVideoCaption(v.caption)||"Video";
    chart.appendChild(row);
  });
  $("#studioNote").textContent = isFounder(user)
    ? "👑 Founder account — your gold Founder badge shows on your profile and videos. Blue-K verified opens at 5,000 followers for everybody."
    : "Blue-K verified opens at 5,000 followers. You have " + myStats.followers + " now.";
}

/* Settings extras */
const NOTIF_PREFS = [["likes", "❤️ Likes"], ["comments", "💬 Comments"], ["follows", "👥 New followers"],
  ["live", "🔴 LIVE alerts"], ["messages", "✉️ Messages"], ["system", "📣 KwikTok announcements"]];
const LIVE_PREFS = [["liveComments", "💬 Allow LIVE comments"], ["liveGifts", "🎁 Allow LIVE gifts"],
  ["liveRequests", "🙋 Allow guest requests"]];
function renderToggleList(el, defs, key) {
  if (!el) return;
  const prefs = store.get(key, {});
  el.innerHTML = "";
  defs.forEach(([id, label]) => {
    const li = document.createElement("li");
    const on = prefs[id] !== false;
    li.innerHTML = `<span>${label}</span>`;
    const b = document.createElement("button"); b.type = "button";
    b.textContent = on ? "On" : "Off"; b.setAttribute("aria-pressed", String(on));
    b.classList.toggle("toggle-on", on);
    b.addEventListener("click", () => {
      const p = store.get(key, {}); p[id] = !(p[id] !== false); store.set(key, p);
      renderToggleList(el, defs, key);
      toast(label + " " + (p[id] ? "on" : "off") + " (this phone)");
    });
    li.appendChild(b); el.appendChild(li);
  });
}
function renderSettingsExtras() {
  renderToggleList($("#notifSettings"), NOTIF_PREFS, "notifPrefs");
  renderToggleList($("#liveSettings"), LIVE_PREFS, "livePrefs");
  const sel = $("#settingsLangSelect");
  if (sel && !sel.options.length) sel.innerHTML = $("#langSelect").innerHTML;
  if (sel) sel.value = lang;
  const rm = store.get("reduceMotion", false);
  document.body.classList.toggle("reduce-motion", rm);
  const rmb = $("#reduceMotionBtn");
  if (rmb) { rmb.textContent = rm ? "On" : "Off"; rmb.setAttribute("aria-pressed", String(rm)); rmb.classList.toggle("toggle-on", rm); }
  const chips = $("#interestChips"); if(!chips) return; chips.innerHTML = "";
  const interests = new Set(store.get("interests", []));
  ["Dancehall", "Konpa", "Afrobeats", "Comedy", "Music", "LIVE", "Movies", "Kids"].forEach((name) => {
    const c = document.createElement("button"); c.className = "chip"; c.type = "button";
    c.textContent = (interests.has(name) ? "✓ " : "") + name;
    c.addEventListener("click", () => {
      const set = new Set(store.get("interests", []));
      set.has(name) ? set.delete(name) : set.add(name);
      store.set("interests", [...set]); renderSettingsExtras();
    });
    chips.appendChild(c);
  });
  $("#blockedCount").textContent = blockedAuthors.size;
  const bl = $("#blockedList"); bl.innerHTML = blockedAuthors.size ? "" :
    '<li><span class="muted">No blocked accounts.</span></li>';
  [...blockedAuthors].forEach((author) => {
    const li = document.createElement("li");
    li.innerHTML = `<span>@${author}</span>`;
    const b = document.createElement("button"); b.type = "button"; b.textContent = "Unblock";
    b.addEventListener("click", () => {
      blockedAuthors.delete(author); store.set("blocked", [...blockedAuthors]);
      renderSettingsExtras(); renderFeed(); toast("Unblocked @" + author);
    });
    li.appendChild(b); bl.appendChild(li);
  });
  syncPrivateToggles();
}
$("#settingsLangSelect")?.addEventListener("change", (e) => {
  lang = e.target.value; store.set("lang", lang); applyLang(); renderSettingsExtras();
  toast("Language saved ✓");
});
$("#reduceMotionBtn")?.addEventListener("click", () => {
  store.set("reduceMotion", !store.get("reduceMotion", false)); renderSettingsExtras();
});
$("#clearCacheBtn")?.addEventListener("click", async () => {
  try {
    if ("caches" in window) await Promise.all((await caches.keys()).map((k) => caches.delete(k)));
    toast("Cache cleared ✓ Your account and videos stay.");
  } catch { toast("Cache could not clear in this browser."); }
});
async function signOutNow(openSignIn) {
  try { if (kwiktokSupabase) await kwiktokSupabase.auth.signOut(); } catch {}
  authUser = null; user = null; myStats = { followers: 0, following: 0, likesReceived: 0 };
  store.set("user", null); refreshUser(); showView("profile");
  if (openSignIn) { setAuthMode("in"); $("#signInPrompt").hidden = false; }
  else toast("Signed out.");
}
$("#settingsSignOutBtn")?.addEventListener("click", () => signOutNow(false));
$("#switchAccountBtn")?.addEventListener("click", () => signOutNow(true));

/* Drafts (IndexedDB on this phone) */
function draftsDb() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open("kwiktok-drafts", 1);
    req.onupgradeneeded = () => req.result.createObjectStore("drafts", { keyPath: "id" });
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}
async function draftOp(mode, fn) {
  const db = await draftsDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction("drafts", mode);
    const req = fn(tx.objectStore("drafts"));
    tx.oncomplete = () => resolve(req?.result);
    tx.onerror = () => reject(tx.error);
  });
}
$("#saveDraftBtn")?.addEventListener("click", () => requireSignIn(async () => {
  if (!recordedBlob) { toast("Record or upload a video first."); return; }
  try {
    await draftOp("readwrite", (s) => s.put({ id: "draft-" + Date.now(),
      caption: $("#postCaption").value.trim(), blob: recordedBlob,
      visibility: $("#postVisibility").value, at: Date.now() }));
    $("#postPanel").hidden = true; recordedBlob = null;
    toast("Draft saved 💾 Profile → Drafts.");
    showView("profile");
  } catch { toast("Drafts are not available in this browser."); }
}));
async function renderDrafts(grid, note) {
  note.textContent = "Drafts live on this phone only until you publish.";
  let drafts = [];
  try { drafts = (await draftOp("readonly", (s) => s.getAll())) || []; } catch {}
  drafts.sort((a, b) => b.at - a.at);
  if (!drafts.length) { grid.innerHTML = '<p class="muted">No drafts yet. Record a video and tap Save draft.</p>'; return; }
  drafts.forEach((d) => {
    const wrap = document.createElement("div"); wrap.className = "playlist-card";
    const v = document.createElement("video");
    v.src = URL.createObjectURL(d.blob); v.controls = true; v.playsInline = true;
    v.style.width = "100%"; v.style.borderRadius = "10px";
    const cap = document.createElement("p"); cap.textContent = d.caption || "Untitled draft";
    const row = document.createElement("div"); row.className = "row wrap-row";
    const resume = document.createElement("button"); resume.className = "primary"; resume.textContent = "▶️ Continue";
    resume.addEventListener("click", () => {
      recordedBlob = d.blob; showView("create");
      $("#recordedPreview").src = URL.createObjectURL(d.blob);
      $("#postCaption").value = d.caption || "";
      $("#postVisibility").value = d.visibility || "public";
      $("#postPanel").hidden = false;
    });
    const del = document.createElement("button"); del.textContent = "🗑 Delete";
    del.addEventListener("click", async () => {
      await draftOp("readwrite", (s) => s.delete(d.id)); renderProfileGrid(); toast("Draft deleted.");
    });
    row.append(resume, del); wrap.append(v, cap, row); grid.appendChild(wrap);
  });
  grid.style.gridTemplateColumns = "1fr";
}

/* Playlists (this phone) */
function getPlaylists() { return store.get("playlists", []); }
$("#createPlaylistBtn")?.addEventListener("click", () => requireSignIn(() => {
  const name = $("#playlistName").value.trim();
  if (!name) { toast("Name your playlist first."); return; }
  const lists = getPlaylists();
  lists.unshift({ id: "pl-" + Date.now(), name, videoIds: [] });
  store.set("playlists", lists); $("#playlistName").value = "";
  renderPlaylists(); toast("Playlist created 🎞️");
}));
function renderPlaylists() {
  const box = $("#playlistList"); box.innerHTML = "";
  const lists = getPlaylists();
  if (!lists.length) { box.innerHTML = '<p class="muted">No playlists yet — create your first one above. Playlists save on this phone.</p>'; return; }
  lists.forEach((pl) => {
    const card = document.createElement("div"); card.className = "playlist-card";
    const head = document.createElement("div"); head.className = "row wrap-row";
    const title = document.createElement("strong");
    title.textContent = "🎞️ " + pl.name + " · " + pl.videoIds.length + " videos";
    const del = document.createElement("button"); del.textContent = "🗑 Delete";
    del.addEventListener("click", () => {
      store.set("playlists", getPlaylists().filter((x) => x.id !== pl.id)); renderPlaylists();
    });
    head.append(title, del); card.appendChild(head);
    const sel = document.createElement("select");
    sel.innerHTML = '<option value="">＋ Add a video…</option>' + allVideos()
      .filter((v) => !pl.videoIds.includes(v.id))
      .map((v) => `<option value="${v.id}"></option>`).join("");
    [...sel.options].slice(1).forEach((o, i) => {
      o.textContent = allVideos().filter((v) => !pl.videoIds.includes(v.id))[i]?.caption || "Video";
    });
    sel.addEventListener("change", () => {
      if (!sel.value) return;
      const all = getPlaylists();
      const target = all.find((x) => x.id === pl.id);
      if (target && !target.videoIds.includes(sel.value)) target.videoIds.push(sel.value);
      store.set("playlists", all); renderPlaylists(); toast("Added to " + pl.name + " 🎞️");
    });
    card.appendChild(sel);
    const grid = document.createElement("div"); grid.className = "grid";
    pl.videoIds.map((id) => allVideos().find((v) => v.id === id)).filter(Boolean)
      .forEach((v) => grid.appendChild(tile(v)));
    card.appendChild(grid);
    box.appendChild(card);
  });
}

/* ===== KwikTok Shop / Marketplace v21 (real listings, checkout disabled) ===== */
const SHOP_CATEGORIES = ["All", "Beauty", "Fashion", "Electronics", "Home", "Music", "Food", "Other"];
let shopTab = "shop", shopCategory = "All", shopQuery = "";
let localProducts = store.get("products", []);
let remoteProducts = [];
let cart = store.get("cart", []); // [{productId, qty}]
const money = (n) => "$" + Number(n || 0).toFixed(2);
function allProducts() {
  const seen = new Set(), out = [];
  [...remoteProducts, ...localProducts].forEach((p) => {
    if (!p || seen.has(p.id)) return; seen.add(p.id); out.push(p);
  });
  return out;
}
async function loadRemoteProducts() {
  if (!kwiktokSupabase) return;
  try {
    const { data, error } = await kwiktokSupabase.from("products")
      .select("id,seller_id,title,price,category,photo_url,description,stock,shipping_cost,shipping_method,created_at")
      .order("created_at", { ascending: false }).limit(100);
    if (error) return; // table not created yet — local listings still work
    remoteProducts = (data || []).map((p) => ({
      id: p.id, sellerId: p.seller_id, title: p.title, price: Number(p.price),
      category: p.category || "Other", photo: p.photo_url || "", description: p.description || "",
      stock: p.stock ?? 0, shippingCost: Number(p.shipping_cost || 0),
      shippingMethod: p.shipping_method || "Standard", remote: true }));
    if (!$("#shopView").hidden) renderShop();
  } catch {}
}
function productCard(p, mine = false) {
  const card = document.createElement("article"); card.className = "product-card";
  const img = document.createElement("div"); img.className = "product-photo";
  if (p.photo) img.style.backgroundImage = `url(${p.photo})`; else img.textContent = "🛍️";
  const title = document.createElement("strong"); title.textContent = p.title;
  const meta = document.createElement("div"); meta.className = "muted small";
  meta.textContent = p.category + " · " + (p.stock > 0 ? p.stock + " in stock" : "Out of stock") +
    " · Ship " + money(p.shippingCost);
  const price = document.createElement("div"); price.className = "product-price"; price.textContent = money(p.price);
  const desc = document.createElement("p"); desc.className = "muted small"; desc.textContent = p.description || "";
  const row = document.createElement("div"); row.className = "row wrap-row"; row.style.justifyContent = "flex-start";
  const add = document.createElement("button"); add.className = "primary"; add.textContent = "🛒 Add to cart";
  add.disabled = !(p.stock > 0);
  add.addEventListener("click", () => {
    const line = cart.find((c) => c.productId === p.id);
    if (line) line.qty = Math.min(p.stock, line.qty + 1); else cart.push({ productId: p.id, qty: 1 });
    store.set("cart", cart); renderShop(); toast("🛒 Added to cart: " + p.title);
  });
  const promote = document.createElement("button"); promote.textContent = "🎥 Promote";
  promote.addEventListener("click", () => requireSignIn(() => {
    showView("create"); startCamera();
    $("#postCaption").value = "🛍️ " + p.title + " · " + money(p.price) + " on KwikTok Shop #kwiktokshop ";
    toast("🎥 Record your promo — product attached in the caption.");
  }));
  const share = document.createElement("button"); share.textContent = "↗ Share";
  share.addEventListener("click", async () => {
    const url = location.href.split("#")[0] + "#product=" + p.id;
    const text = "🛍️ " + p.title + " · " + money(p.price) + " on KwikTok Shop";
    if (navigator.share) { try { await navigator.share({ title: p.title, text, url }); return; } catch {} }
    try { await navigator.clipboard.writeText(text + " " + url); toast("Product link copied ↗"); }
    catch { toast(url); }
  });
  row.append(add, promote, share);
  if (mine) {
    const del = document.createElement("button"); del.textContent = "🗑 Delete listing";
    del.addEventListener("click", async () => {
      localProducts = localProducts.filter((x) => x.id !== p.id);
      store.set("products", localProducts);
      if (p.remote && kwiktokSupabase && authUser)
        await kwiktokSupabase.from("products").delete().eq("id", p.id).eq("seller_id", authUser.id);
      remoteProducts = remoteProducts.filter((x) => x.id !== p.id);
      renderShop(); toast("Listing deleted.");
    });
    row.appendChild(del);
  }
  card.append(img, title, price, meta, desc, row);
  return card;
}
function renderShop() {
  document.querySelectorAll("[data-shop-tab]").forEach((b) =>
    b.classList.toggle("active", b.dataset.shopTab === shopTab));
  ["shop", "seller", "cart", "orders"].forEach((t) =>
    $("#shopPanel-" + t).hidden = shopTab !== t);
  const cartCount = cart.reduce((n, c) => n + c.qty, 0);
  $("#cartTabLabel").textContent = "🛒 Cart" + (cartCount ? " (" + cartCount + ")" : "");
  // categories
  const chips = $("#shopCategories"); chips.innerHTML = "";
  SHOP_CATEGORIES.forEach((c) => {
    const b = document.createElement("button"); b.className = "chip" + (shopCategory === c ? " on" : "");
    b.textContent = c;
    b.addEventListener("click", () => { shopCategory = c; renderShop(); });
    chips.appendChild(b);
  });
  // grid
  const grid = $("#productGrid"); grid.innerHTML = "";
  const hits = allProducts().filter((p) =>
    (shopCategory === "All" || p.category === shopCategory) &&
    (!shopQuery || (p.title + " " + p.description + " " + p.category).toLowerCase().includes(shopQuery)));
  hits.forEach((p) => grid.appendChild(productCard(p)));
  $("#shopEmpty").hidden = hits.length > 0;
  // my listings
  const mine = allProducts().filter((p) => p.mine || (authUser && p.sellerId === authUser.id));
  const myBox = $("#myListings"); myBox.innerHTML = mine.length ? "" :
    '<p class="muted">No listings yet. Create your first product above.</p>';
  mine.forEach((p) => myBox.appendChild(productCard(p, true)));
  // cart
  const cartBox = $("#cartList"); cartBox.innerHTML = "";
  let subtotal = 0, shipping = 0;
  cart = cart.filter((c) => allProducts().some((p) => p.id === c.productId));
  cart.forEach((line) => {
    const p = allProducts().find((x) => x.id === line.productId);
    subtotal += p.price * line.qty; shipping += (p.shippingCost || 0);
    const row = document.createElement("div"); row.className = "cart-row";
    const label = document.createElement("span");
    label.textContent = p.title + " · " + money(p.price);
    const minus = document.createElement("button"); minus.textContent = "−";
    minus.addEventListener("click", () => { line.qty--; if (line.qty < 1) cart = cart.filter((c) => c !== line); store.set("cart", cart); renderShop(); });
    const qty = document.createElement("strong"); qty.textContent = line.qty;
    const plus = document.createElement("button"); plus.textContent = "+";
    plus.addEventListener("click", () => { line.qty = Math.min(p.stock || 99, line.qty + 1); store.set("cart", cart); renderShop(); });
    const remove = document.createElement("button"); remove.textContent = "🗑";
    remove.addEventListener("click", () => { cart = cart.filter((c) => c !== line); store.set("cart", cart); renderShop(); });
    row.append(label, minus, qty, plus, remove); cartBox.appendChild(row);
  });
  if (!cart.length) cartBox.innerHTML = '<p class="muted">Your cart is empty.</p>';
  $("#cartTotals").textContent = cart.length
    ? "Subtotal " + money(subtotal) + " · Shipping " + money(shipping) + " · Total " + money(subtotal + shipping)
    : "";
  store.set("cart", cart);
}
document.querySelectorAll("[data-shop-tab]").forEach((b) =>
  b.addEventListener("click", () => { shopTab = b.dataset.shopTab; renderShop(); }));
$("#shopSearch")?.addEventListener("input", (e) => { shopQuery = e.target.value.trim().toLowerCase(); renderShop(); });
$("#sellerCountry")?.addEventListener("change", (e) => {
  $("#sellerEligibilityNote").textContent = e.target.value === "US"
    ? "🇺🇸 Welcome, US sellers! Set up your shop, add your products and start building your showcase."
    : "🌍 Welcome, sellers! Set up your shop, add your products and start building your showcase.";
});
let sellerPhotoData = "";
$("#sellerPhoto")?.addEventListener("change", (e) => {
  const f = e.target.files[0]; if (!f) return;
  const img = new Image();
  img.onload = () => {
    const c = document.createElement("canvas");
    const scale = Math.min(1, 900 / Math.max(img.naturalWidth, img.naturalHeight));
    c.width = Math.round(img.naturalWidth * scale); c.height = Math.round(img.naturalHeight * scale);
    c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
    sellerPhotoData = c.toDataURL("image/jpeg", 0.82);
    const prev = $("#sellerPhotoPreview"); prev.src = sellerPhotoData; prev.hidden = false;
  };
  img.src = URL.createObjectURL(f);
});
$("#createListingBtn")?.addEventListener("click", () => requireSignIn(async () => {
  const title = $("#sellerTitle").value.trim();
  const price = Number($("#sellerPrice").value);
  const stock = Math.max(0, Math.floor(Number($("#sellerStock").value) || 0));
  if (!title) { toast("Give your product a title first."); return; }
  if (!(price > 0)) { toast("Set a price above $0."); return; }
  if (!$("#sellerAttest").checked) { toast("Confirm the seller statement first."); return; }
  const product = {
    id: "local-" + Date.now(), mine: true, sellerId: authUser?.id || null,
    title, price, category: $("#sellerCategory").value,
    photo: sellerPhotoData, description: $("#sellerDescription").value.trim(),
    stock, shippingCost: Math.max(0, Number($("#sellerShippingCost").value) || 0),
    shippingMethod: $("#sellerShippingMethod").value, country: $("#sellerCountry").value
  };
  const btn = $("#createListingBtn"); btn.disabled = true;
  let online = false;
  if (kwiktokSupabase && authUser) {
    try {
      let photoUrl = "";
      if (sellerPhotoData) {
        const blob = await (await fetch(sellerPhotoData)).blob();
        const path = authUser.id + "/products/" + Date.now() + ".jpg";
        const up = await kwiktokSupabase.storage.from("videos")
          .upload(path, blob, { contentType: "image/jpeg", upsert: false });
        if (!up.error) photoUrl = kwiktokSupabase.storage.from("videos").getPublicUrl(path).data.publicUrl;
      }
      const { data, error } = await kwiktokSupabase.from("products").insert({
        seller_id: authUser.id, title, price, category: product.category,
        photo_url: photoUrl || null, description: product.description, stock,
        shipping_cost: product.shippingCost, shipping_method: product.shippingMethod
      }).select().single();
      if (!error && data) { product.id = data.id; product.photo = photoUrl || product.photo; product.remote = true; online = true; }
    } catch {}
  }
  localProducts = [product, ...localProducts.filter((p) => p.id !== product.id)];
  store.set("products", localProducts);
  btn.disabled = false;
  $("#sellerTitle").value = ""; $("#sellerPrice").value = ""; $("#sellerDescription").value = "";
  sellerPhotoData = ""; $("#sellerPhotoPreview").hidden = true;
  shopTab = "shop"; renderShop();
  toast(online ? "🛍️ Listing published to KwikTok Shop."
    : "🛍️ Listing saved to your shop.");
}));
loadRemoteProducts();

renderSettingsExtras(); refreshUser(); renderShop();

/* ===== v26 complete audit upgrade =====
   Honest limits: multi-user LIVE/calls need WebRTC/LiveKit signaling; coin
   purchases/withdrawals/checkout need a payment provider; server push needs
   a push service. No fake success is shown for those. */
const APP_VERSION = "v32";
let replyToComment = null, searchTab = "videos", liveCommentsMuted = false;
let viewedVideos = new Set(store.get("viewedVideos", []));
let savedSounds = new Set(store.get("savedSounds", []));
let commentLikes = new Set(store.get("commentLikes", []));

/* Feed status, offline, retry, skeleton */
function setFeedStatus(text, showRetry = false) {
  const box = $("#feedStatus"); if (!box) return;
  $("#feedStatusText").textContent = text;
  $("#feedRetryBtn").hidden = !showRetry;
  box.hidden = !text;
}
$("#feedRetryBtn")?.addEventListener("click", async () => {
  setFeedStatus("Loading KwikTok…");
  await loadRemoteVideos(); setFeedStatus(navigator.onLine ? "" : "You are offline — showing saved videos.", !navigator.onLine);
});
addEventListener("offline", () => setFeedStatus("You are offline — showing saved videos.", true));
addEventListener("online", () => { setFeedStatus("Back online ✓"); setTimeout(() => setFeedStatus(""), 1800); loadRemoteVideos(); });
if (!navigator.onLine) setFeedStatus("You are offline — showing saved videos.", true);

/* Hash navigation state (share/deep links + back button) */
const VIEW_NAMES = ["feed","discover","sounds","soundProfile","create","liveSetup","liveRoom","inbox","chat","profile","wallet","people","settings","editProfile","studio","liveCenter","shop","support","admin"];
const showViewBase = showView;
showView = function(name) {
  showViewBase(name);
  const hash = name === "feed" ? "" : "#" + name;
  if (location.hash !== hash && !location.hash.startsWith("#video=") && !location.hash.startsWith("#@"))
    history.replaceState(null, "", location.pathname + location.search + hash);
};
addEventListener("hashchange", () => {
  const h = location.hash.replace(/^#/, "");
  if (VIEW_NAMES.includes(h)) showView(h);
  else if (h.startsWith("video=")) {
    showView("feed"); renderFeed();
    document.querySelector(`.card[data-id="${CSS.escape(h.slice(6))}"]`)?.scrollIntoView();
  }
});

/* View counting: once per video per day on this device + backend when ready */
async function recordView(videoId) {
  if (!videoId) return;
  const day = new Date().toISOString().slice(0, 10), key = videoId + ":" + day;
  if (viewedVideos.has(key)) return;
  viewedVideos.add(key); store.set("viewedVideos", [...viewedVideos].slice(-500));
  const v = allVideos().find((x) => x.id === videoId);
  if (v) { v.views = (v.views || 0) + 1;
    const el = document.querySelector(`.card[data-id="${CSS.escape(videoId)}"] .view-count`);
    if (el) el.textContent = "👁 " + formatCount(v.views); }
  if (kwiktokSupabase && isUuid(videoId)) {
    try { await kwiktokSupabase.from("video_views").insert({
      video_id: videoId, viewer_id: authUser?.id || null,
      session_hash: authUser ? null : (store.get("anonSession", null) || (() => { const s = clientUuid(); store.set("anonSession", s); return s; })())
    }); } catch {}
  }
}
const observeCardsBase = observeCards;
observeCards = function() {
  observeCardsBase();
  const cards = [...document.querySelectorAll(".card")];
  cards.forEach((card, i) => {
    const video = card.querySelector("video");
    video.preload = i < 2 ? "auto" : "metadata";
    video.addEventListener("error", () => {
      if (!card.querySelector(".video-error")) {
        const d = document.createElement("div"); d.className = "sound-hint video-error";
        d.textContent = "Video could not load — check connection and scroll back.";
        card.appendChild(d);
      }
    }, { once: true });
  });
};
setInterval(() => { if (currentVideoId && !$("#feed").hidden) recordView(currentVideoId); }, 2500);

/* Hashtags in captions -> Discover */
document.addEventListener("click", (e) => {
  const tag = e.target.closest?.(".hashtag");
  if (tag) { $("#searchInput").value = tag.textContent.replace("#", ""); searchTab = "hashtags"; showView("discover"); renderDiscover(); }
});
const renderFeedBase = renderFeed;
renderFeed = function() {
  renderFeedBase();
  document.querySelectorAll(".card .meta p").forEach((p) => {
    const text = p.textContent; p.innerHTML = "";
    text.split(/(#[A-Za-z0-9_]+)/g).forEach((part) => {
      if (/^#/.test(part)) { const b = document.createElement("button"); b.className = "hashtag"; b.textContent = part; p.appendChild(b); }
      else p.appendChild(document.createTextNode(part));
    });
  });
};

/* Remote comments + replies + comment likes (graceful before migration) */
async function loadRemoteComments(videoId) {
  if (!kwiktokSupabase || !isUuid(videoId)) return;
  try {
    let { data, error } = await kwiktokSupabase.from("comments")
      .select("id,user_id,body,voice_url,parent_id,created_at").eq("video_id", videoId)
      .order("created_at", { ascending: true }).limit(300);
    if (error) ({ data, error } = await kwiktokSupabase.from("comments")
      .select("id,user_id,body,created_at").eq("video_id", videoId)
      .order("created_at", { ascending: true }).limit(300));
    if (error || !data) return;
    const ids = [...new Set(data.map((c) => c.user_id).filter(Boolean))];
    let names = {};
    if (ids.length) {
      const { data: profs } = await kwiktokSupabase.from("profiles")
        .select("id,username,display_name").in("id", ids);
      names = Object.fromEntries((profs || []).map((p) => [p.id, "@" + p.username]));
    }
    const remote = data.map((c) => ({ id: c.id, who: names[c.user_id] || "@kwiktok",
      text: c.body || "", voice: c.voice_url || null, parentId: c.parent_id || null, when: c.created_at }));
    const local = (comments[videoId] || []).filter((c) => !c.id || String(c.id).startsWith("local-"));
    comments[videoId] = [...remote, ...local];
    store.set("comments", comments);
    if (commentVideoId === videoId) renderComments();
    const btn = document.querySelector(`.card[data-id="${CSS.escape(videoId)}"] .comment-btn .count`);
    if (btn) btn.textContent = comments[videoId].length;
  } catch {}
}
openComments = function(id) {
  commentVideoId = id; replyToComment = null; updateReplyBanner();
  renderComments(); $("#commentDrawer").hidden = false;
  loadRemoteComments(id);
};
function updateReplyBanner() {
  const b = $("#replyBanner"); if (!b) return;
  b.hidden = !replyToComment;
  if (replyToComment) $("#replyBannerText").textContent = "Replying to " + replyToComment.who;
}
$("#replyCancel")?.addEventListener("click", () => { replyToComment = null; updateReplyBanner(); });
renderComments = function() {
  const list = $("#commentList"); list.innerHTML = "";
  const all = comments[commentVideoId] || [];
  if (!all.length) list.innerHTML = '<li class="muted">No comments yet. Be first 💬</li>';
  const byParent = {};
  all.forEach((c) => { const k = c.parentId || "root"; (byParent[k] = byParent[k] || []).push(c); });
  const draw = (c, parentEl) => {
    const li = document.createElement("li");
    const who = document.createElement("span"); who.className = "who"; who.textContent = c.who;
    li.append(who, document.createTextNode(c.text || ""));
    if (c.voice) { const a = document.createElement("audio"); a.controls = true; a.src = c.voice; li.appendChild(a); }
    const actions = document.createElement("div"); actions.className = "comment-actions";
    const like = document.createElement("button"); like.type = "button";
    like.textContent = (commentLikes.has(c.id) ? "❤️" : "🤍") + " Like";
    like.addEventListener("click", () => requireSignIn(async () => {
      const on = !commentLikes.has(c.id);
      if (on) commentLikes.add(c.id); else commentLikes.delete(c.id);
      store.set("commentLikes", [...commentLikes]); renderComments();
      if (kwiktokSupabase && authUser && isUuid(c.id)) {
        try { on ? await kwiktokSupabase.from("comment_likes").insert({ user_id: authUser.id, comment_id: c.id })
          : await kwiktokSupabase.from("comment_likes").delete().eq("user_id", authUser.id).eq("comment_id", c.id); } catch {}
      }
    }));
    const reply = document.createElement("button"); reply.type = "button"; reply.textContent = "↩ Reply";
    reply.addEventListener("click", () => { replyToComment = c; updateReplyBanner(); $("#commentInput").focus(); });
    actions.append(like, reply); li.appendChild(actions);
    parentEl.appendChild(li);
    const kids = byParent[c.id] || [];
    if (kids.length) { const ul = document.createElement("ul"); ul.className = "comment-replies list";
      kids.forEach((k) => draw(k, ul)); parentEl.appendChild(ul); }
  };
  (byParent.root || []).forEach((c) => draw(c, list));
};
/* Replace comment submit with reply/client-id aware version (capture first) */
$("#commentForm").addEventListener("submit", (e) => {
  e.preventDefault(); e.stopImmediatePropagation();
  const text = $("#commentInput").value.trim(); if (!text) return;
  if (store.get("commentPermission", "everyone") === "none" && allVideos().find((v) => v.id === commentVideoId)?.mine) {
    toast("Comments are off for your videos in Settings."); return;
  }
  requireSignIn(async () => {
    const cid = clientUuid();
    const c = { id: "local-" + cid, who: "@" + (user.username || "kwiktok"), text,
      parentId: replyToComment?.id && isUuid(replyToComment.id) ? replyToComment.id : null,
      when: new Date().toISOString() };
    (comments[commentVideoId] = comments[commentVideoId] || []).push(c);
    store.set("comments", comments); $("#commentInput").value = "";
    replyToComment = null; updateReplyBanner(); renderComments();
    if (authUser && kwiktokSupabase && isUuid(commentVideoId)) {
      let row = { user_id: authUser.id, video_id: commentVideoId, body: text, client_id: cid, parent_id: c.parentId };
      let { error } = await kwiktokSupabase.from("comments").insert(row);
      if (error) ({ error } = await kwiktokSupabase.from("comments")
        .insert({ user_id: authUser.id, video_id: commentVideoId, body: text }));
      if (error) toast("Comment saved on this phone only: " + error.message);
      else loadRemoteComments(commentVideoId);
    }
  });
}, true);

/* Search: people / hashtags / sounds / recent */
document.querySelectorAll("[data-search-tab]").forEach((b) => b.addEventListener("click", () => {
  searchTab = b.dataset.searchTab;
  document.querySelectorAll("[data-search-tab]").forEach((x) => x.classList.toggle("active", x === b));
  renderDiscover();
}));
const renderDiscoverBase = renderDiscover;
renderDiscover = function() {
  const q = ($("#searchInput").value || "").trim().toLowerCase();
  if (q.length > 1) {
    const recent = [q, ...store.get("recentSearches", []).filter((x) => x !== q)].slice(0, 8);
    store.set("recentSearches", recent);
  }
  const recentBox = $("#recentSearches");
  if (recentBox) { recentBox.innerHTML = "";
    store.get("recentSearches", []).forEach((r) => { const c = document.createElement("button");
      c.className = "chip"; c.textContent = "🕘 " + r;
      c.addEventListener("click", () => { $("#searchInput").value = r; renderDiscover(); }); recentBox.appendChild(c); }); }
  const peopleBox = $("#searchPeople");
  if (searchTab === "people") {
    $("#discoverGrid").innerHTML = ""; $("#discoverEmpty").hidden = true;
    peopleBox.innerHTML = '<li class="muted">Searching people…</li>';
    loadPeople().then(() => {
      const hits = PEOPLE.filter((p) => !q || (p.name + p.username).toLowerCase().includes(q));
      peopleBox.innerHTML = hits.length ? "" : '<li class="muted">No people found.</li>';
      hits.forEach((p) => { const li = document.createElement("li");
        li.innerHTML = `<span><strong></strong><br><span class="muted"></span></span>`;
        li.querySelector("strong").textContent = p.name; li.querySelector(".muted").textContent = p.handle;
        const b = document.createElement("button"); b.className = "primary"; b.textContent = "Message";
        b.addEventListener("click", () => requireSignIn(() => openChat(p)));
        li.appendChild(b); peopleBox.appendChild(li); });
    });
    return;
  }
  peopleBox.innerHTML = "";
  if (searchTab === "sounds") { showViewBase("sounds"); renderSounds(); return; }
  renderDiscoverBase();
  if (searchTab === "hashtags" && q) {
    const grid = $("#discoverGrid");
    [...grid.children].forEach((tileEl, i) => {
      const v = allVideos().filter((x) => !blocked.has(x.author) &&
        (x.caption + x.author + x.name).toLowerCase().includes(q))[i];
      if (v && !v.caption.toLowerCase().includes("#" + q.replace(/^#/, ""))) tileEl.remove();
    });
    $("#discoverEmpty").hidden = grid.children.length > 0;
  }
};

/* Sounds: search + saved */
$("#soundSearch")?.addEventListener("input", () => renderSounds());
const renderSoundsBase = renderSounds;
renderSounds = function() {
  renderSoundsBase();
  const q = ($("#soundSearch")?.value || "").toLowerCase();
  [...$("#soundList").children].forEach((li, i) => {
    const s = SOUNDS[i]; if (!s) return;
    li.hidden = !!q && !s.name.toLowerCase().includes(q);
    const save = document.createElement("button"); save.type = "button"; save.className = "chip";
    save.textContent = savedSounds.has(s.id) ? "🔖 Saved" : "🔖 Save";
    save.addEventListener("click", () => {
      if (savedSounds.has(s.id)) savedSounds.delete(s.id); else savedSounds.add(s.id);
      store.set("savedSounds", [...savedSounds]); renderSounds();
    });
    li.appendChild(save);
  });
};

/* Camera photo + cover frame + upload progress */
let coverBlob = null;
$("#photoBtn")?.addEventListener("click", () => {
  const canvas = $("#cameraCanvas");
  if (!canvas?.width) { toast("Open the camera first 📷"); return; }
  canvas.toBlob((blob) => {
    if (!blob) return;
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob); a.download = "kwiktok-photo-" + Date.now() + ".jpg";
    document.body.appendChild(a); a.click(); a.remove();
    toast("Photo saved 📸");
  }, "image/jpeg", .92);
});
$("#coverFrame")?.addEventListener("input", (e) => {
  const v = $("#recordedPreview");
  if (v?.duration) v.currentTime = v.duration * Number(e.target.value) / 100;
});
$("#coverBtn")?.addEventListener("click", () => {
  const v = $("#recordedPreview"); if (!v?.videoWidth) { toast("Record or upload a video first."); return; }
  const c = document.createElement("canvas"); c.width = v.videoWidth; c.height = v.videoHeight;
  c.getContext("2d").drawImage(v, 0, 0);
  c.toBlob((blob) => { coverBlob = blob;
    const img = $("#coverPreview"); img.src = URL.createObjectURL(blob); img.hidden = false;
    toast("Cover frame selected 🖼"); }, "image/jpeg", .9);
});
$("#postBtn")?.addEventListener("click", () => {
  const bar = $("#uploadProgress"); if (!bar) return;
  bar.hidden = false; bar.removeAttribute("value"); /* indeterminate: real upload, no fake % */
  const done = setInterval(() => {
    if (!$("#postBtn").disabled) { bar.value = 100; clearInterval(done);
      setTimeout(() => { bar.hidden = true; bar.value = 0; }, 900); }
  }, 400);
});

/* Inbox: conversation search, image + video-share messages, read receipts */
$("#conversationSearch")?.addEventListener("input", (e) => {
  const q = e.target.value.toLowerCase();
  [...$("#conversationList").children].forEach((li) =>
    li.hidden = !!q && !li.textContent.toLowerCase().includes(q));
});
$("#chatImageInput")?.addEventListener("change", async (e) => {
  const f = e.target.files[0]; if (!f || !chatPeer) return;
  let url = URL.createObjectURL(f);
  if (kwiktokSupabase && authUser) {
    try {
      const path = authUser.id + "/chat-image-" + Date.now() + "-" + f.name.replace(/[^\w.]+/g, "_");
      const up = await kwiktokSupabase.storage.from("videos").upload(path, f, { contentType: f.type });
      if (up.error) throw up.error;
      url = kwiktokSupabase.storage.from("videos").getPublicUrl(path).data.publicUrl;
    } catch (err) { toast("Image saved on this phone only: " + (err.message || err)); }
  }
  sendChatMessage("", null, url);
});
$("#chatShareVideoBtn")?.addEventListener("click", () => {
  const v = allVideos().find((x) => x.id === currentVideoId) || allVideos()[0];
  if (!v) { toast("No video to share yet."); return; }
  sendChatMessage("🎥 " + v.caption + " " + location.href.split("#")[0] + "#video=" + v.id);
});
const sendChatMessageBase = sendChatMessage;
sendChatMessage = async function(body, voiceUrl = null, imageUrl = null) {
  if (!chatPeer) return;
  if (store.get("messagePermission", "everyone") === "none") { toast("Messages are off in your Settings."); return; }
  const cid = clientUuid();
  const msg = { id: "local-" + cid, mine: true, body: body || "", voice: voiceUrl, image: imageUrl,
    when: new Date().toISOString(), delivered: false };
  (chatMessagesCache[chatPeer.id] = chatMessagesCache[chatPeer.id] || []).push(msg);
  saveLocalChat(chatPeer.id, msg); renderChatMessages(); playSound("message");
  if (kwiktokSupabase && authUser && isUuid(chatPeer.id)) {
    let row = { sender_id: authUser.id, receiver_id: chatPeer.id, body: body || null,
      voice_url: voiceUrl, image_url: imageUrl, client_id: cid };
    let { error } = await kwiktokSupabase.from("messages").insert(row);
    if (error) ({ error } = await kwiktokSupabase.from("messages").insert(
      { sender_id: authUser.id, receiver_id: chatPeer.id, body: body || (imageUrl ? "🖼 Image: " + imageUrl : null), voice_url: voiceUrl }));
    msg.delivered = !error; renderChatMessages();
    if (error) toast("Saved on this phone only — online send failed: " + error.message);
  }
};
const renderChatMessagesBase = renderChatMessages;
renderChatMessages = function() {
  renderChatMessagesBase();
  const msgs = chatMessagesCache[chatPeer?.id] || [];
  [...$("#chatMessages").children].forEach((li, i) => {
    const m = msgs[i]; if (!m) return;
    if (m.image && !li.querySelector(".chat-image")) {
      const img = document.createElement("img"); img.className = "chat-image"; img.src = m.image; img.alt = "Shared image"; img.loading = "lazy";
      li.prepend(img);
    }
    if (m.mine) { const s = li.querySelector("small");
      if (s) s.textContent += m.readAt ? " · Seen ✓✓" : (m.delivered ? " · Delivered ✓" : " · On this phone"); }
  });
};
const openChatBase = openChat;
openChat = async function(peer) {
  await openChatBase(peer);
  if (kwiktokSupabase && authUser && isUuid(peer.id)) {
    try { await kwiktokSupabase.from("messages").update({ read_at: new Date().toISOString() })
      .eq("sender_id", peer.id).eq("receiver_id", authUser.id).is("read_at", null); } catch {}
  }
};

/* Notifications deep-link + dedupe + device notification */
document.addEventListener("click", (e) => {
  const row = e.target.closest?.(".notif-row"); if (!row) return;
  const text = row.textContent.toLowerCase();
  if (text.includes("message")) { inboxTab = "chats"; showView("inbox"); }
  else if (text.includes("live")) showView("liveCenter");
  else if (text.includes("wallet") || text.includes("coin") || text.includes("gift")) showView("wallet");
  else if (text.includes("follower") || text.includes("follow")) showView("people");
  else showView("feed");
});
const pushNotificationBase = pushNotification;
pushNotification = function(icon, text, kind = "system") {
  const prefs = store.get("notifPrefs", {});
  if (prefs[kind] === false) return;
  if (allNotifs().some((n) => n.text === text && Date.now() - Date.parse(n.when || 0) < 60000)) return;
  pushNotificationBase(icon, text, kind);
  if ("Notification" in window && Notification.permission === "granted" && document.hidden) {
    try { new Notification("KwikTok", { body: text, icon: "icons/icon.svg?v=" + kwiktokVersion() }); } catch {}
  }
};

/* Wallet freeze: preview balance is never spendable; gifts need backend ledger */
sendGift = function(emoji, name, coins) {
  toast("🎁 Gifts open with the payment + LIVE backend. No fake coins are spent.");
  addLiveComment("KwikTok", "Gift " + emoji + " " + name + " needs real coins — purchases open with the payment provider.");
};
const renderWalletBase = renderWallet;
renderWallet = function() {
  renderWalletBase();
  const note = $("#walletPreviewNote");
  if (note) note.textContent = "Preview only — this balance is not real money and cannot be spent or withdrawn. Real coins, gifts and payouts open with the payment provider and backend ledger. No fake charges.";
};

/* Settings: account, theme, permissions, push */
function refreshV26Settings() {
  const em = $("#settingsEmail"); if (em) em.textContent = authUser?.email || user?.email || "Sign in first";
  const theme = store.get("theme", "dark");
  document.body.classList.toggle("light", theme === "light");
  const tb = $("#themeBtn"); if (tb) tb.textContent = theme === "light" ? "☀️ Light" : "🌙 Dark";
  const cp = $("#commentPermission"); if (cp) cp.value = store.get("commentPermission", "everyone");
  const mp = $("#messagePermission"); if (mp) mp.value = store.get("messagePermission", "everyone");
  const pb = $("#pushBtn");
  if (pb) pb.textContent = !("Notification" in window) ? "Not supported"
    : Notification.permission === "granted" ? "On ✓" : Notification.permission === "denied" ? "Blocked in browser" : "Enable";
}
$("#themeBtn")?.addEventListener("click", () => {
  store.set("theme", store.get("theme", "dark") === "dark" ? "light" : "dark"); refreshV26Settings();
});
$("#commentPermission")?.addEventListener("change", (e) => { store.set("commentPermission", e.target.value); toast("Comment permission saved ✓"); });
$("#messagePermission")?.addEventListener("change", (e) => { store.set("messagePermission", e.target.value); toast("Message permission saved ✓"); });
$("#pushBtn")?.addEventListener("click", async () => {
  if (!("Notification" in window)) { toast("Device notifications are not supported in this browser."); return; }
  const r = await Notification.requestPermission(); refreshV26Settings();
  toast(r === "granted" ? "Device notifications on ✓ (server push connects with the push service)"
    : "Notifications not enabled.");
});
$("#passwordResetBtn")?.addEventListener("click", async () => {
  const email = authUser?.email || user?.email;
  if (!email || !kwiktokSupabase) { toast("Sign in first, then reset your password."); return; }
  const { error } = await kwiktokSupabase.auth.resetPasswordForEmail(email,
    { redirectTo: kwiktokBaseUrl() });
  toast(error ? "Reset failed: " + error.message : "Password reset email sent to " + email + " ✓");
});
$("#changeEmailBtn")?.addEventListener("click", async () => {
  const email = $("#newEmailInput").value.trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { toast("Enter a valid new email."); return; }
  if (!kwiktokSupabase || !authUser) { toast("Sign in first."); return; }
  const { error } = await kwiktokSupabase.auth.updateUser({ email });
  toast(error ? "Email change failed: " + error.message
    : "Confirmation sent — check both inboxes to finish the email change ✓");
});
setInterval(refreshV26Settings, 3000); refreshV26Settings();

/* LIVE moderation (local host controls; server moderation with streaming backend) */
$("#liveMuteCommentsBtn")?.addEventListener("click", (e) => {
  liveCommentsMuted = !liveCommentsMuted;
  e.currentTarget.textContent = liveCommentsMuted ? "Unmute comments" : "Mute comments";
  $("#liveComments").style.opacity = liveCommentsMuted ? ".25" : "";
  toast(liveCommentsMuted ? "LIVE comments muted on this device." : "LIVE comments on.");
});
$("#liveReportBtn")?.addEventListener("click", () => requireSignIn(() => {
  reports.push({ videoId: "live", at: new Date().toISOString(), reason: "live report" });
  store.set("reports", reports); toast("LIVE reported. Thank you — our team will review.");
}));
$("#liveBlockHostBtn")?.addEventListener("click", () => toast("You are the host of this LIVE — block viewers from Guests when streaming connects."));

/* Studio real views */
const renderStudioBase = renderStudio;
renderStudio = async function() {
  await renderStudioBase();
  const el = $("#studioViews"); if (!el) return;
  const mine = myVideos().filter((v) => isUuid(v.id));
  if (!kwiktokSupabase || !mine.length) { el.textContent = formatCount(mine.reduce((a, v) => a + (v.views || 0), 0)); return; }
  try {
    const { count, error } = await kwiktokSupabase.from("video_views")
      .select("video_id", { count: "exact", head: true }).in("video_id", mine.map((v) => v.id));
    el.textContent = error ? formatCount(mine.reduce((a, v) => a + (v.views || 0), 0)) : formatCount(count || 0);
  } catch { el.textContent = "—"; }
};

/* Own likes sync so counts never double */
async function syncOwnLikes() {
  if (!kwiktokSupabase || !authUser) return;
  try {
    const { data } = await kwiktokSupabase.from("likes").select("video_id").eq("user_id", authUser.id).limit(1000);
    (data || []).forEach((r) => { liked.add(r.video_id);
      const v = remoteVideos.find((x) => x.id === r.video_id); if (v) v.likedByMe = true; });
    store.set("liked", [...liked]);
  } catch {}
}
setInterval(syncOwnLikes, 15000); setTimeout(syncOwnLikes, 2500);

console.info("KwikTok " + APP_VERSION + " — Snap it, Kwik it, Chat it.");

/* ===== v27 P0 fixes from full audit ===== */
/* Followers/Friends hydrate from backend; follow keys unified by also storing id */
async function hydrateFollows() {
  if (!kwiktokSupabase || !authUser) return;
  try {
    const [{ data: mine }, { data: theirs }] = await Promise.all([
      kwiktokSupabase.from("follows").select("following_id").eq("follower_id", authUser.id),
      kwiktokSupabase.from("follows").select("follower_id").eq("following_id", authUser.id)]);
    (mine || []).forEach((r) => follows.add(r.following_id));
    followersSet = new Set((theirs || []).map((r) => r.follower_id));
    store.set("follows", [...follows]); store.set("followers", [...followersSet]);
    renderPeople(peopleTab); renderFeed();
  } catch {}
}
setTimeout(hydrateFollows, 3000); setInterval(hydrateFollows, 30000);
/* People rows: followers keyed by id too */
const renderPeopleBase = renderPeople;
renderPeople = function(tab) {
  if (tab === "following") return renderPeopleBase(tab);
  peopleTab = tab;
  document.querySelectorAll("[data-people]").forEach((b) => b.classList.toggle("active", b.dataset.people === tab));
  const rows = PEOPLE.filter((p) => tab === "followers" ? followersSet.has(p.id)
    : follows.has(p.id) && followersSet.has(p.id));
  const list = $("#peopleList"); list.innerHTML = "";
  if (!rows.length) { const li = document.createElement("li");
    li.textContent = tab === "friends" ? "No friends yet — follow back a follower to become friends." : "Nobody here yet.";
    list.appendChild(li); return; }
  rows.forEach((p) => { const li = document.createElement("li"); li.className = "people-row";
    const span = document.createElement("span"); span.textContent = p.name + " " + p.handle;
    const b = document.createElement("button"); b.className = "follow-back";
    b.textContent = follows.has(p.id) ? "Following" : "Follow back";
    b.addEventListener("click", () => requireSignIn(async () => {
      if (follows.has(p.id)) follows.delete(p.id); else follows.add(p.id);
      store.set("follows", [...follows]);
      if (kwiktokSupabase && authUser) { try { follows.has(p.id)
        ? await kwiktokSupabase.from("follows").insert({ follower_id: authUser.id, following_id: p.id })
        : await kwiktokSupabase.from("follows").delete().eq("follower_id", authUser.id).eq("following_id", p.id); } catch {} }
      renderPeople(tab);
    }));
    li.append(span, b); list.appendChild(li); });
};
/* Delete account: honest two-step (backend auth deletion needs service role) */
$("#deleteAccountBtn")?.addEventListener("click", async () => {
  if (!authUser) { toast("Sign in first."); return; }
  if (!confirm("Delete your KwikTok account? Your profile, videos and messages will be removed. This cannot be undone.")) return;
  try {
    await kwiktokSupabase.from("profiles").delete().eq("id", authUser.id);
    await kwiktokSupabase.auth.signOut();
    ["user","liked","follows","followers","comments","wallet","chats","notifications","localVideos","savedVideos"].forEach((k)=>{try{localStorage.removeItem("kwiktok:"+k);}catch{}});
    authUser = null; user = null; refreshUser(); showView("feed");
    toast("Account deleted. To fully erase the login email, email kwiktokapp@gmail.com — we finish it within 30 days.");
  } catch (e) { toast("Delete failed: " + (e.message || e) + " Email kwiktokapp@gmail.com and we will delete it."); }
});
/* Nav: hide feed tabs off-feed, map subviews to bottom-nav parent, safe areas via CSS */
const NAV_PARENT = { sounds:"discover", chat:"inbox", settings:"profile", wallet:"profile",
  people:"profile", editProfile:"profile", studio:"profile", liveCenter:"profile", admin:"profile", liveSetup:"create" };
const showViewV26 = showView;
showView = function(name) {
  showViewV26(name);
  const tabs = document.querySelector(".tabs"); if (tabs) tabs.style.display = name === "feed" ? "" : "none";
  const parent = NAV_PARENT[name] || name;
  document.querySelectorAll("#bottomNav button").forEach((b) => {
    const on = b.dataset.view === parent;
    b.classList.toggle("active", on);
    if (on) b.setAttribute("aria-current", "page"); else b.removeAttribute("aria-current");
  });
  const cv = $("#callView"); if (cv && name !== "call") cv.hidden = true;
};
/* Escape closes drawers/modals */
addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return;
  ["#commentDrawer","#shareSheet","#guestPanel","#giftTray","#filterTray","#soundTray"].forEach((id)=>{ const el=$(id); if(el) el.hidden=true; });
});

/* ===== v28: save/reuse other people's sounds + filters, sound profile,
   profile Sounds/Filters tabs, synced countdown timer ===== */
let savedSoundItems = store.get("savedSoundItems", []);
let savedFilterItems = store.get("savedFilterItems", []);
// migrate v27 library saved sounds
[...savedSounds].forEach((id) => {
  const s = SOUNDS.find((x) => x.id === id);
  if (s && !savedSoundItems.some((x) => x.key === id))
    savedSoundItems.push({ key: id, beatId: id, name: s.name, author: "kwiktok" });
});
function persistSavedSounds() {
  store.set("savedSoundItems", savedSoundItems);
  savedSounds = new Set(savedSoundItems.map((x) => x.key));
  store.set("savedSounds", [...savedSounds]);
}
function persistSavedFilters() { store.set("savedFilterItems", savedFilterItems); }
function soundKeyOf(v) {
  if (v.soundId && BEATS.some((b) => b.id === v.soundId)) return v.soundId;
  return "video:" + v.id;
}
function soundNameOf(v) { return v.soundName || ("Original sound · @" + v.author); }
async function syncSavedSound(item, on) {
  if (!authUser || !kwiktokSupabase) return;
  try {
    if (on) await kwiktokSupabase.from("saved_sounds").upsert({
      user_id: authUser.id, sound_key: item.key, name: item.name, author: item.author || null,
      source_video_id: isUuid(item.sourceVideoId) ? item.sourceVideoId : null });
    else await kwiktokSupabase.from("saved_sounds").delete()
      .eq("user_id", authUser.id).eq("sound_key", item.key);
  } catch {}
}
async function syncSavedFilter(item, on) {
  if (!authUser || !kwiktokSupabase) return;
  try {
    if (on) await kwiktokSupabase.from("saved_filters").upsert({
      user_id: authUser.id, filter_key: item.key, name: item.name, css: item.css, author: item.author || null });
    else await kwiktokSupabase.from("saved_filters").delete()
      .eq("user_id", authUser.id).eq("filter_key", item.key);
  } catch {}
}
function toggleSaveSound(item) {
  const i = savedSoundItems.findIndex((x) => x.key === item.key);
  if (i >= 0) { savedSoundItems.splice(i, 1); syncSavedSound(item, false); toast("Removed from Profile → Sounds."); }
  else { savedSoundItems.unshift(item); syncSavedSound(item, true); toast("🔖 Sound saved to your profile."); }
  persistSavedSounds();
}
function toggleSaveFilter(item) {
  const i = savedFilterItems.findIndex((x) => x.key === item.key);
  if (i >= 0) { savedFilterItems.splice(i, 1); syncSavedFilter(item, false); toast("Removed from Profile → Filters."); }
  else { savedFilterItems.unshift(item); syncSavedFilter(item, true); toast("🔖 Filter saved to your profile."); }
  persistSavedFilters();
}
async function useSoundItem(item) {
  requireSignIn(async () => {
    showView("create"); startCamera();
    const beat = BEATS.find((b) => b.id === (item.beatId || item.key));
    if (beat) { await selectBeat(beat); toast("🎵 Sound ready — set Timer, sing and move on GO."); return; }
    const srcVideo = allVideos().find((v) => String(v.id) === String(item.sourceVideoId)) ||
      (item.src ? { src: item.src } : null);
    if (!srcVideo?.src) { toast("That sound is saved, but its video is not available to reuse."); return; }
    toast("🎵 Loading sound from @" + (item.author || "creator") + "…");
    try {
      const res = await fetch(srcVideo.src);
      if (!res.ok) throw new Error("HTTP " + res.status);
      const buf = await getMixCtx().decodeAudioData(await res.arrayBuffer());
      selectedSound = { id: item.key, name: item.name, buffer: buf };
      soundTrim = 0; stopSoundPreview(); updateSoundUI(); swapRecordSong();
      $("#postCaption").value = "🎵 " + item.name + " ";
      toast("🎵 Sound ready — set Timer, sing and move on GO.");
    } catch {
      toast("Could not reuse that sound on this phone (file access blocked). It stays saved in your profile.");
    }
  });
}
function useFilterItem(item) {
  requireSignIn(() => {
    currentFilter = item.css; applyCameraLook();
    showView("create"); startCamera();
    toast("🎨 Filter on: " + item.name);
  });
}
/* Sound profile page */
let currentSoundProfile = null;
function openSoundProfile(v) {
  const item = { key: soundKeyOf(v), beatId: BEATS.some((b) => b.id === v.soundId) ? v.soundId : "",
    name: soundNameOf(v), author: v.author, sourceVideoId: v.id, src: v.src };
  currentSoundProfile = item;
  $("#soundProfileName").textContent = item.name;
  const using = allVideos().filter((x) =>
    (item.beatId && x.soundId === item.beatId) ||
    String(x.id) === String(item.sourceVideoId) ||
    (x.soundName && x.soundName === item.name));
  $("#soundProfileMeta").textContent = "by @" + item.author + " · " + using.length +
    (using.length === 1 ? " video" : " videos") + " using this sound";
  const saveBtn = $("#soundProfileSave");
  const sync = () => saveBtn.textContent = savedSoundItems.some((x) => x.key === item.key)
    ? "🔖 Saved — tap to remove" : "🔖 Save sound";
  sync();
  saveBtn.onclick = () => { toggleSaveSound(item); sync(); };
  $("#soundProfileUse").onclick = () => useSoundItem(item);
  const grid = $("#soundProfileGrid"); grid.innerHTML = "";
  using.forEach((x) => grid.appendChild(tile(x)));
  $("#soundProfileEmpty").hidden = using.length > 0;
  showView("soundProfile");
}
$("#soundProfileBack")?.addEventListener("click", () => showView("feed"));
const showViewV27 = showView;
showView = function(name) {
  showViewV27(name === "soundProfile" ? "sounds" : name);
  const sp = $("#soundProfileView");
  if (sp) sp.hidden = name !== "soundProfile";
  if (name === "soundProfile") $("#soundsView").hidden = true;
};
/* Feed: clickable sound line + reuse/save sound & filter row */
const renderFeedV27 = renderFeed;
renderFeed = function() {
  renderFeedV27();
  document.querySelectorAll("#feed .card").forEach((card) => {
    const v = allVideos().find((x) => String(x.id) === String(card.dataset.id));
    if (!v) return;
    const line = card.querySelector(".sound-line");
    if (line) {
      line.style.cursor = "pointer"; line.title = "Open sound";
      line.addEventListener("click", (e) => { e.stopPropagation(); openSoundProfile(v); });
    }
    const meta = card.querySelector(".meta");
    if (!meta || meta.querySelector(".reuse-row")) return;
    const row = document.createElement("div"); row.className = "reuse-row";
    const mk = (label, fn) => { const b = document.createElement("button"); b.type = "button";
      b.textContent = label; b.addEventListener("click", (e) => { e.stopPropagation(); fn(b); }); return b; };
    const sItem = { key: soundKeyOf(v), beatId: BEATS.some((b) => b.id === v.soundId) ? v.soundId : "",
      name: soundNameOf(v), author: v.author, sourceVideoId: v.id, src: v.src };
    row.appendChild(mk("🎵 Use sound", () => useSoundItem(sItem)));
    row.appendChild(mk(savedSoundItems.some((x) => x.key === sItem.key) ? "🔖 Sound saved" : "🔖 Save sound",
      (b) => { toggleSaveSound(sItem);
        b.textContent = savedSoundItems.some((x) => x.key === sItem.key) ? "🔖 Sound saved" : "🔖 Save sound"; }));
    if (v.filterName && v.filterCss && v.filterCss !== "none") {
      const fItem = { key: "filter:" + v.filterName, name: v.filterName, css: v.filterCss, author: v.author };
      const fl = document.createElement("span"); fl.textContent = "🎨 " + v.filterName;
      fl.style.cssText = "color:#fff;font-size:12px;align-self:center";
      row.appendChild(fl);
      row.appendChild(mk("Use filter", () => useFilterItem(fItem)));
      row.appendChild(mk(savedFilterItems.some((x) => x.key === fItem.key) ? "🔖 Filter saved" : "🔖 Save filter",
        (b) => { toggleSaveFilter(fItem);
          b.textContent = savedFilterItems.some((x) => x.key === fItem.key) ? "🔖 Filter saved" : "🔖 Save filter"; }));
    }
    meta.appendChild(row);
  });
};
/* Sounds page: saved sounds from other people on top */
const renderSoundsV27 = renderSounds;
renderSounds = function() {
  renderSoundsV27();
  const list = $("#soundList");
  [...savedSoundItems].reverse().forEach((item) => {
    if (SOUNDS.some((s) => s.id === item.key)) return;
    const li = document.createElement("li"); li.className = "sound-row";
    const span = document.createElement("span");
    span.innerHTML = "🔖 <strong></strong><br><span class='muted'>Saved · by @" +
      escapeHtml(item.author || "creator") + "</span>";
    span.querySelector("strong").textContent = item.name;
    span.style.cursor = "pointer";
    span.addEventListener("click", () => openSoundProfile(
      allVideos().find((v) => String(v.id) === String(item.sourceVideoId)) ||
      { id: item.sourceVideoId, author: item.author, soundName: item.name, soundId: item.beatId, src: item.src }));
    const use = document.createElement("button"); use.className = "primary"; use.textContent = "Use sound";
    use.addEventListener("click", () => useSoundItem(item));
    const rm = document.createElement("button"); rm.className = "chip"; rm.textContent = "Remove";
    rm.addEventListener("click", () => { toggleSaveSound(item); renderSounds(); });
    li.append(span, use, rm); list.prepend(li);
  });
};
/* Camera filter tray: save current filter + saved filters row */
const buildToolTrayV27 = buildToolTray;
buildToolTray = function(tray, section) {
  buildToolTrayV27(tray, section);
  if (!tray) return;
  const name = (FILTERS.find((f) => f[1] === currentFilter) || ["None"])[0];
  const extra = [];
  if (currentFilter !== "none") {
    const item = { key: "filter:" + name, name, css: currentFilter, author: user?.username || "me" };
    extra.push(toolBtn(savedFilterItems.some((x) => x.key === item.key)
      ? "🔖 " + name + " saved" : "🔖 Save " + name + " filter",
      false, () => { toggleSaveFilter(item); buildToolTray(tray, section); }));
  }
  savedFilterItems.forEach((item) => {
    extra.push(toolBtn("🔖 " + item.name, currentFilter === item.css,
      () => { currentFilter = item.css; applyCameraLook(); buildToolTray(tray, section); }));
  });
  if (extra.length) tray.appendChild(toolRow("🔖 Saved filters (Profile → Filters)", extra));
};
/* Profile Sounds / Filters tabs */
const renderProfileGridV27 = renderProfileGrid;
renderProfileGrid = async function() {
  if (profileTab !== "sounds" && profileTab !== "filters") return renderProfileGridV27();
  const grid = $("#profileGrid"); grid.innerHTML = ""; grid.style.gridTemplateColumns = "1fr";
  const note = $("#profileGridNote"); $("#playlistTools").hidden = true;
  if (profileTab === "sounds") {
    note.textContent = "Sounds you saved from other people. Tap Use sound to create with the same sound.";
    if (!savedSoundItems.length) grid.innerHTML =
      '<p class="muted">No saved sounds yet. On any video tap 🔖 Save sound, or tap the sound name.</p>';
    savedSoundItems.forEach((item) => {
      const d = document.createElement("div"); d.className = "saved-item";
      const s = document.createElement("span");
      s.innerHTML = "🎵 <strong></strong><br><span class='muted small'>by @" +
        escapeHtml(item.author || "creator") + "</span>";
      s.querySelector("strong").textContent = item.name;
      s.style.cursor = "pointer";
      s.addEventListener("click", () => openSoundProfile(
        allVideos().find((v) => String(v.id) === String(item.sourceVideoId)) ||
        { id: item.sourceVideoId, author: item.author, soundName: item.name, soundId: item.beatId, src: item.src }));
      const use = document.createElement("button"); use.className = "primary"; use.textContent = "Use sound";
      use.addEventListener("click", () => useSoundItem(item));
      const rm = document.createElement("button"); rm.className = "chip"; rm.textContent = "Remove";
      rm.addEventListener("click", () => { toggleSaveSound(item); renderProfileGrid(); });
      d.append(s, use, rm); grid.appendChild(d);
    });
  } else {
    note.textContent = "Filters you saved. Tap Use filter to create with the same filter.";
    if (!savedFilterItems.length) grid.innerHTML =
      '<p class="muted">No saved filters yet. In camera Filters tap 🔖 Save, or save one from a video.</p>';
    savedFilterItems.forEach((item) => {
      const d = document.createElement("div"); d.className = "saved-item";
      const s = document.createElement("span");
      s.innerHTML = "🎨 <strong></strong><br><span class='muted small'>by @" +
        escapeHtml(item.author || "creator") + "</span>";
      s.querySelector("strong").textContent = item.name;
      const use = document.createElement("button"); use.className = "primary"; use.textContent = "Use filter";
      use.addEventListener("click", () => useFilterItem(item));
      const rm = document.createElement("button"); rm.className = "chip"; rm.textContent = "Remove";
      rm.addEventListener("click", () => { toggleSaveFilter(item); renderProfileGrid(); });
      d.append(s, use, rm); grid.appendChild(d);
    });
  }
};
/* Timer: 3s / 5s / 10s, beeps, tap to cancel, song+recording+singing on GO */
let countdownActive = false, countdownCancel = null;
$("#timerBtn")?.addEventListener("click", (e) => {
  e.stopImmediatePropagation(); e.preventDefault();
  timerSecs = timerSecs === 0 ? 3 : timerSecs === 3 ? 5 : timerSecs === 5 ? 10 : 0;
  $("#timerLabel").textContent = timerSecs ? timerSecs + "s" : "Timer"; $("#timerLabel").hidden = !timerSecs;
  toast(timerSecs
    ? "⏱ " + timerSecs + "s timer — get ready, song and recording start together on GO. Sing and move then."
    : "Timer off.");
}, true);
function countdownBeep(freq) {
  try {
    const ctx = getMixCtx(), o = ctx.createOscillator(), g = ctx.createGain();
    o.frequency.value = freq; g.gain.setValueAtTime(.12, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(.001, ctx.currentTime + .18);
    o.connect(g); g.connect(ctx.destination); o.start(); o.stop(ctx.currentTime + .2);
  } catch {}
}
$("#recordBtn")?.addEventListener("click", (e) => {
  if (countdownActive) {
    e.stopImmediatePropagation(); e.preventDefault();
    if (countdownCancel) countdownCancel();
    return;
  }
  if (!timerSecs || (recorder && recorder.state !== "inactive")) return;
  e.stopImmediatePropagation(); e.preventDefault();
  countdownActive = true;
  const overlay = $("#countdownOverlay");
  overlay.hidden = false;
  $("#recordTimer").hidden = false;
  let n = timerSecs;
  const show = () => {
    overlay.textContent = n > 0 ? n : "GO!";
    $("#recordTimer").textContent = n > 0 ? "⏱ " + n + " — get ready…" : "GO!";
    countdownBeep(n > 0 ? 660 : 990);
  };
  show();
  const iv = setInterval(() => {
    n -= 1;
    if (n > 0) { show(); return; }
    clearInterval(iv); show();
    setTimeout(() => { overlay.hidden = true; }, 450);
    countdownActive = false; countdownCancel = null;
    beginRecording(); // song + recorder start same moment; sing/move now
  }, 1000);
  countdownCancel = () => {
    clearInterval(iv); overlay.hidden = true; $("#recordTimer").hidden = true;
    countdownActive = false; countdownCancel = null;
    toast("Timer cancelled.");
  };
}, true);
console.info("KwikTok v28 — saved sounds/filters, sound profile, synced timer.");

/* ===== v29 Support + Staff =====
   Founder (kwiktokapp@gmail.com / @kwiktokfounder) controls staff access.
   Seeded Staff Manager: davincci2022@gmail.com (backend seed in schema).
   Staff: support chat + identity verify only. No app/data/settings changes —
   enforced by backend RLS/RPC guards, not just this UI. */
let myStaff = null; // {email, role, permissions} when staff/manager/founder
let currentTicket = null;
const isStaffUser = () => !!myStaff;
async function loadMyStaff() {
  myStaff = null;
  if (isFounder(user) || (authUser?.email || "").toLowerCase() === FOUNDER_EMAIL)
    myStaff = { email: FOUNDER_EMAIL, role: "founder", permissions: { support: true, verify: true } };
  else if (authUser && kwiktokSupabase) {
    try {
      const { data } = await kwiktokSupabase.from("staff_members")
        .select("email,role,permissions,active").eq("email", (authUser.email || "").toLowerCase()).maybeSingle();
      if (data?.active) myStaff = data;
    } catch {}
  }
  if (myStaff && user) { user.role = myStaff.role; refreshUser(); }
  const inbox = $("#staffInbox"); if (inbox) inbox.hidden = !(myStaff?.permissions?.support);
  const mgr = $("#staffManager"); if (mgr) mgr.hidden = myStaff?.role !== "founder";
  if (myStaff?.permissions?.support) { heartbeatPresence(); loadStaffTickets(); }
  if (myStaff?.role === "founder") loadStaffList();
  updateAgentStatus();
}
async function heartbeatPresence() {
  if (!authUser || !kwiktokSupabase || !myStaff) return;
  try { await kwiktokSupabase.from("staff_presence")
    .upsert({ email: (authUser.email || myStaff.email).toLowerCase(), last_seen: new Date().toISOString() }); } catch {}
}
setInterval(() => { if (myStaff) heartbeatPresence(); }, 60000);
async function updateAgentStatus() {
  const el = $("#supportAgentStatus"); if (!el) return;
  let online = false;
  if (kwiktokSupabase) {
    try {
      const since = new Date(Date.now() - 3 * 60000).toISOString();
      const { data } = await kwiktokSupabase.from("staff_presence")
        .select("email,last_seen").gte("last_seen", since).limit(5);
      online = !!(data && data.length);
    } catch {}
  }
  el.textContent = online
    ? "🟢 A support agent is online now. Request a live agent or send a ticket."
    : "⚪ No agent online right now. Send a ticket and we reply here + by email. Urgent: kwiktokapp@gmail.com";
  return online;
}
function openSupport() {
  $("#signInPrompt").hidden = true;
  showView("support");
  const em = $("#supportEmail");
  if (em && !em.value) em.value = authUser?.email || user?.email || "";
  updateAgentStatus(); loadMyTickets();
  if (myStaff?.permissions?.support) { heartbeatPresence(); loadStaffTickets(); }
}
const showViewV28 = showView;
showView = function(name) {
  showViewV28(name === "support" ? "profile" : name);
  const sv = $("#supportView");
  if (sv) sv.hidden = name !== "support";
  if (name === "support") $("#profileView").hidden = true;
};
$("#settingsSupport")?.addEventListener("click", openSupport);
$("#profileSupportBtn")?.addEventListener("click", openSupport);
$("#loginSupportBtn")?.addEventListener("click", openSupport);
$("#supportBack")?.addEventListener("click", () => showView("profile"));
async function createTicket(category, subject, body) {
  const email = ($("#supportEmail")?.value || authUser?.email || user?.email || "").trim().toLowerCase();
  if (!email.includes("@")) { toast("Enter your email so support can reply."); return null; }
  if (!subject.trim() || !body.trim()) { toast("Add a subject and describe the problem."); return null; }
  const row = { user_id: authUser?.id || null, email, category, subject: subject.trim(), body: body.trim() };
  if (kwiktokSupabase) {
    try {
      const { data, error } = await kwiktokSupabase.from("support_tickets")
        .insert(row).select().single();
      if (error) throw error;
      return data;
    } catch (e) {
      $("#supportStatus").textContent =
        "Ticket could not reach the support inbox yet (" + (e.message || e) +
        "). Use email fallback: kwiktokapp@gmail.com — tap the email button above.";
      return null;
    }
  }
  $("#supportStatus").textContent = "Offline — email kwiktokapp@gmail.com for help.";
  return null;
}
$("#supportSubmit")?.addEventListener("click", async () => {
  const btn = $("#supportSubmit"); btn.disabled = true;
  const t = await createTicket($("#supportCategory").value, $("#supportSubject").value, $("#supportBody").value);
  btn.disabled = false;
  if (t) {
    $("#supportStatus").textContent = "🎫 Ticket sent ✓ Status: open. Replies appear in My tickets below.";
    $("#supportSubject").value = ""; $("#supportBody").value = "";
    toast("Support ticket sent 🎫"); loadMyTickets(); openTicket(t);
  }
});
$("#liveAgentBtn")?.addEventListener("click", async () => {
  const online = await updateAgentStatus();
  const t = await createTicket("live-agent", "Live agent request",
    "I would like to talk to a live support agent please.");
  if (t) {
    $("#supportStatus").textContent = online
      ? "🟢 Live agent requested — stay on this screen, replies appear in the chat below."
      : "⚪ No agent online right now — your live-agent request is queued as a ticket. We reply here + by email.";
    loadMyTickets(); openTicket(t);
  }
});
function ticketRow(t, staffMode) {
  const d = document.createElement("div"); d.className = "saved-item";
  const s = document.createElement("span");
  s.innerHTML = "🎫 <strong></strong><br><span class='muted small'></span>";
  s.querySelector("strong").textContent = t.subject;
  s.querySelector(".muted").textContent = t.status + " · " + t.category +
    (staffMode ? " · " + t.email : "") + (t.identity_verified ? " · identity verified ✓" : "") +
    " · " + new Date(t.created_at).toLocaleString();
  const open = document.createElement("button"); open.className = "primary"; open.textContent = "Open chat";
  open.addEventListener("click", () => openTicket(t));
  d.append(s, open);
  if (staffMode) {
    const toggle = document.createElement("button"); toggle.className = "chip";
    toggle.textContent = t.status === "closed" ? "Reopen" : "Close";
    toggle.addEventListener("click", async () => {
      try { await kwiktokSupabase.from("support_tickets")
        .update({ status: t.status === "closed" ? "open" : "closed",
          assigned_to: (authUser?.email || "").toLowerCase() }).eq("id", t.id);
        toast("Ticket updated."); loadStaffTickets(); loadMyTickets();
      } catch (e) { toast("Could not update: " + (e.message || e)); }
    });
    d.appendChild(toggle);
    if (myStaff?.permissions?.verify && !t.identity_verified) {
      const v = document.createElement("button"); v.className = "chip"; v.textContent = "✓ Verify identity";
      v.addEventListener("click", async () => {
        try { await kwiktokSupabase.from("support_tickets")
          .update({ identity_verified: true, status: "pending" }).eq("id", t.id);
          await sendSupportMessage(t, "🛡️ Staff verified your identity for support. (Blue K badge still opens at 5,000 followers.)");
          toast("Identity verified for support ✓"); loadStaffTickets();
        } catch (e) { toast("Verify failed: " + (e.message || e)); }
      });
      d.appendChild(v);
    }
  }
  return d;
}
async function loadMyTickets() {
  const box = $("#myTickets"); if (!box) return;
  if (!authUser || !kwiktokSupabase) {
    box.innerHTML = '<p class="muted">Sign in to see your tickets here. Guest tickets get replies by email.</p>'; return;
  }
  try {
    const { data } = await kwiktokSupabase.from("support_tickets").select("*")
      .or("user_id.eq." + authUser.id + ",email.eq." + (authUser.email || "").toLowerCase())
      .order("created_at", { ascending: false }).limit(20);
    box.innerHTML = data?.length ? "" : '<p class="muted">No tickets yet.</p>';
    (data || []).forEach((t) => box.appendChild(ticketRow(t, false)));
  } catch { box.innerHTML = '<p class="muted">Tickets load after the support database update.</p>'; }
}
async function loadStaffTickets() {
  const box = $("#staffTickets"); if (!box || !myStaff?.permissions?.support) return;
  try {
    const { data } = await kwiktokSupabase.from("support_tickets").select("*")
      .order("created_at", { ascending: false }).limit(50);
    box.innerHTML = data?.length ? "" : '<p class="muted">No support tickets yet.</p>';
    (data || []).forEach((t) => box.appendChild(ticketRow(t, true)));
  } catch { box.innerHTML = '<p class="muted">Support inbox loads after the support database update.</p>'; }
}
$("#staffRefreshBtn")?.addEventListener("click", () => { heartbeatPresence(); loadStaffTickets(); });
async function openTicket(t) {
  currentTicket = t;
  $("#supportThread").hidden = false;
  $("#supportThreadTitle").textContent = "🎫 " + t.subject + " (" + t.status + ")";
  const box = $("#supportMessages"); box.innerHTML = "";
  const first = document.createElement("p");
  first.innerHTML = "<strong></strong> ";
  first.querySelector("strong").textContent = t.email + ":";
  first.append(document.createTextNode(t.body));
  box.appendChild(first);
  if (kwiktokSupabase && authUser) {
    try {
      const { data } = await kwiktokSupabase.from("support_messages").select("*")
        .eq("ticket_id", t.id).order("created_at");
      (data || []).forEach((m) => {
        const p = document.createElement("p");
        const who = m.sender_role === "founder" ? "👑 Founder" :
          m.sender_role === "manager" ? "⭐ Staff Manager" :
          m.sender_role === "staff" ? "🛡️ Staff" : (m.sender_email || "You");
        p.innerHTML = "<strong></strong> ";
        p.querySelector("strong").textContent = who + ":";
        p.append(document.createTextNode(m.body));
        box.appendChild(p);
      });
    } catch {}
  }
  $("#supportThread").scrollIntoView({ behavior: "smooth" });
}
async function sendSupportMessage(t, body) {
  const role = myStaff?.role || "user";
  const { error } = await kwiktokSupabase.from("support_messages").insert({
    ticket_id: t.id, sender_id: authUser?.id || null,
    sender_email: (authUser?.email || "").toLowerCase(), sender_role: role, body });
  if (error) throw error;
  if (myStaff) { try { await kwiktokSupabase.from("support_tickets")
    .update({ status: "pending", assigned_to: (authUser?.email || "").toLowerCase() }).eq("id", t.id); } catch {} }
}
$("#supportReplyBtn")?.addEventListener("click", async () => {
  if (!currentTicket) return;
  if (!authUser) { toast("Sign in to reply in chat, or reply by email."); return; }
  const body = $("#supportReply").value.trim(); if (!body) return;
  try { await sendSupportMessage(currentTicket, body);
    $("#supportReply").value = ""; openTicket(currentTicket);
    if (myStaff) loadStaffTickets();
  } catch (e) { toast("Reply failed: " + (e.message || e)); }
});
/* Founder staff manager */
async function loadStaffList() {
  const box = $("#staffList"); if (!box || myStaff?.role !== "founder") return;
  try {
    const { data } = await kwiktokSupabase.from("staff_members").select("*").order("created_at");
    box.innerHTML = data?.length ? "" : '<p class="muted">No staff yet.</p>';
    (data || []).forEach((s) => {
      const d = document.createElement("div"); d.className = "saved-item";
      const span = document.createElement("span");
      span.innerHTML = (s.role === "manager" ? "⭐ " : "🛡️ ") + "<strong></strong><br><span class='muted small'></span>";
      span.querySelector("strong").textContent = s.email;
      span.querySelector(".muted").textContent = s.role + (s.active ? "" : " · removed") +
        " · support:" + (s.permissions?.support ? "yes" : "no") +
        " · verify:" + (s.permissions?.verify ? "yes" : "no") + " · people:" + (s.permissions?.people ? "yes" : "no") + " · badge: " + (s.role === "manager" ? "⭐ Staff Manager" : "🛡️ Staff");
      d.appendChild(span);
      if (s.active) {
        const rm = document.createElement("button"); rm.className = "chip"; rm.textContent = "Remove access";
        rm.addEventListener("click", async () => {
          try { const { error } = await kwiktokSupabase.rpc("remove_staff", { p_email: s.email });
            if (error) throw error; toast("Staff access removed."); loadStaffList();
          } catch (e) { toast("Remove failed: " + (e.message || e)); }
        });
        d.appendChild(rm);
      }
      box.appendChild(d);
    });
  } catch { box.innerHTML = '<p class="muted">Staff list loads after the staff database update.</p>'; }
}
$("#staffAddBtn")?.addEventListener("click", async () => {
  if (myStaff?.role !== "founder") { toast("Founder only."); return; }
  const email = $("#staffEmail").value.trim().toLowerCase();
  if (!email.includes("@")) { toast("Enter staff email."); return; }
  try {
    const { error } = await kwiktokSupabase.rpc("add_staff", {
      p_email: email, p_role: $("#staffRole").value,
      p_permissions: { support: $("#staffPermSupport").checked, verify: $("#staffPermVerify").checked } });
    if (error) throw error;
    $("#staffStatus").textContent = "🛡️ Staff added: " + email + " — badge + support access active when they sign in with that email.";
    $("#staffEmail").value = ""; loadStaffList();
  } catch (e) {
    $("#staffStatus").textContent = "Could not add staff yet: " + (e.message || e) +
      " (staff database update may still be needed).";
  }
});
/* Staff badge (distinct from Founder + verified K) */
const badgeHtmlV28 = badgeHtml;
badgeHtml = function(u, followerCount) {
  if (isFounder(u)) return badgeHtmlV28(u, followerCount);
  if (u?.role === "manager") return '<span class="staff-badge" title="KwikTok Staff Manager">⭐ Staff Manager</span>';
  if (u?.role === "staff") return '<span class="staff-badge" title="KwikTok Staff">🛡️ Staff</span>';
  return badgeHtmlV28(u, followerCount);
};
/* Admin panel: founder full; staff support-inbox only */
$("#settingsAdmin")?.addEventListener("click", (e) => {
  if (myStaff?.role === "founder") return; // original handler opens admin
  e.stopImmediatePropagation();
  if (myStaff?.permissions?.support) { openSupport(); toast("🛡️ Staff: Support Inbox only."); }
  else toast("Admin is for the app owner account only. Need help? Tap Support.");
}, true);
setTimeout(loadMyStaff, 2500);
setInterval(loadMyStaff, 60000);
console.info("KwikTok v32 — old-app alignment, teen safety, QR share, settings/inbox menus.");


/* ===== v31: Repost/Reshare + creator avatar rail + clean profile =====
   Reposts: local set + backend reposts table (schema v31) when signed in.
   Count = backend rows for the video + this phone's repost if not counted. */
let repostedVideos = new Set(store.get("repostedVideos", []));
let repostCounts = {};
async function loadRepostCounts() {
  if (!kwiktokSupabase) return;
  try {
    const { data, error } = await kwiktokSupabase.from("reposts").select("video_id,user_id").limit(1000);
    if (error) throw error;
    repostCounts = {};
    (data || []).forEach((r) => { repostCounts[r.video_id] = (repostCounts[r.video_id] || 0) + 1; });
    if (authUser) (data || []).filter((r) => r.user_id === authUser.id)
      .forEach((r) => repostedVideos.add(r.video_id));
    store.set("repostedVideos", [...repostedVideos]);
  } catch { /* reposts table not run yet: local reposts still work */ }
}
function repostCount(v) {
  const base = repostCounts[v.id] || 0;
  return base + (repostedVideos.has(v.id) && !base ? 1 : 0);
}
async function toggleRepost(v, btn) {
  const on = !repostedVideos.has(v.id);
  if (on) repostedVideos.add(v.id); else repostedVideos.delete(v.id);
  store.set("repostedVideos", [...repostedVideos]);
  if (btn) { btn.classList.toggle("reposted", on);
    const c = btn.querySelector(".count"); if (c) c.textContent = repostCount(v); }
  toast(on ? "Reposted 🔁 Find it in Profile → Reposts." : "Repost removed.");
  if (authUser && kwiktokSupabase && isUuid(v.id)) {
    try {
      const q = on ? kwiktokSupabase.from("reposts").insert({ user_id: authUser.id, video_id: v.id })
        : kwiktokSupabase.from("reposts").delete().eq("user_id", authUser.id).eq("video_id", v.id);
      const { error } = await q;
      if (error) throw error;
      repostCounts[v.id] = Math.max(0, (repostCounts[v.id] || 0) + (on ? 1 : -1));
      if (btn) btn.querySelector(".count").textContent = repostCount(v);
    } catch { /* backend table pending: kept on this phone, honest in toast above */ }
  }
}
/* Creator profile: tap avatar/name -> their profile (videos, follow, stats) */
let viewingCreator = null;
function openCreatorProfile(v) {
  viewingCreator = v;
  let view = $("#creatorProfileView");
  if (!view) {
    view = document.createElement("section"); view.id = "creatorProfileView"; view.className = "view";
    document.body.appendChild(view);
  }
  pauseAllFeedVideos();
  ["#feed","#discoverView","#soundsView","#inboxView","#profileView","#settingsView"].forEach((sel) => { const el = $(sel); if (el) el.hidden = true; });
  const mine = allVideos().filter((x) => x.author === v.author && !x.private);
  const followers = v.authorId ? (followerCounts[v.authorId] || 0) : 0;
  const likes = mine.reduce((n, x) => n + likeCount(x), 0);
  view.hidden = false;
  view.innerHTML = "";
  const back = document.createElement("button"); back.className = "back-btn"; back.textContent = "←";
  back.addEventListener("click", () => { view.hidden = true; showView("feed"); });
  const head = document.createElement("div"); head.className = "creator-profile-head";
  const av = document.createElement("div"); av.className = "avatar big"; av.style.margin = "0 auto";
  setAvatar(av, { name: v.name || v.author, avatarUrl: v.avatarUrl });
  const h = document.createElement("h2"); h.textContent = (v.name || v.author) + " ";
  const badge = document.createElement("span"); badge.innerHTML = badgeHtml(v); h.appendChild(badge);
  const handle = document.createElement("p"); handle.className = "muted"; handle.textContent = "@" + v.author;
  const stats = document.createElement("div"); stats.className = "stats";
  stats.innerHTML = `<div><strong>${mine.length}</strong><span>Videos</span></div><div><strong>${followers}</strong><span>Followers</span></div><div><strong>${likes}</strong><span>Likes</span></div>`;
  const followBtn = document.createElement("button"); followBtn.className = "primary";
  const syncFollow = () => followBtn.textContent = follows.has(v.author) ? "Following" : "Follow";
  syncFollow();
  followBtn.addEventListener("click", () => requireSignIn(() => {
    if (follows.has(v.author)) follows.delete(v.author); else follows.add(v.author);
    store.set("follows", [...follows]); syncFollow();
    if (authUser && kwiktokSupabase && isUuid(v.authorId)) sbWrite("Follow", follows.has(v.author)
      ? kwiktokSupabase.from("follows").insert({ follower_id: authUser.id, following_id: v.authorId })
      : kwiktokSupabase.from("follows").delete().eq("follower_id", authUser.id).eq("following_id", v.authorId));
  }));
  head.append(av, h, handle, stats, followBtn);
  const grid = document.createElement("div"); grid.className = "grid";
  if (!mine.length) grid.innerHTML = '<p class="muted">No videos yet.</p>';
  mine.forEach((x) => grid.appendChild(tile(x)));
  view.append(back, head, grid);
  window.scrollTo(0, 0);
}
/* Feed rail: creator avatar on top + Repost button with count */
const renderFeedV30 = renderFeed;
renderFeed = function() {
  renderFeedV30();
  document.querySelectorAll("#feed .card").forEach((card) => {
    const v = allVideos().find((x) => String(x.id) === String(card.dataset.id));
    const actions = card.querySelector(".actions");
    if (!v || !actions || actions.querySelector(".creator-avatar")) return;
    const av = document.createElement("button");
    av.type = "button"; av.className = "creator-avatar";
    av.setAttribute("aria-label", "Open @" + v.author + " profile");
    av.title = "@" + v.author;
    if (v.avatarUrl && /^https:\/\//.test(v.avatarUrl)) av.style.backgroundImage = `url("${v.avatarUrl.replace(/"/g, "%22")}")`;
    else av.textContent = (v.name || v.author || "K").trim()[0].toUpperCase();
    if (!follows.has(v.author)) { const plus = document.createElement("span"); plus.className = "follow-plus"; plus.textContent = "+"; av.appendChild(plus); }
    av.addEventListener("click", (e) => { e.stopPropagation(); openCreatorProfile(v); });
    actions.prepend(av);
    const authorName = card.querySelector(".author-name");
    if (authorName) { authorName.style.cursor = "pointer";
      authorName.addEventListener("click", (e) => { e.stopPropagation(); openCreatorProfile(v); }); }
    const repost = document.createElement("button");
    repost.type = "button";
    repost.className = "action repost-btn" + (repostedVideos.has(v.id) ? " reposted" : "");
    repost.setAttribute("aria-label", "Repost");
    repost.innerHTML = `<span class="icon">🔁</span><span class="count">${repostCount(v)}</span>`;
    repost.addEventListener("click", (e) => { e.stopPropagation(); requireSignIn(() => toggleRepost(v, repost)); });
    const share = actions.querySelector(".share-btn");
    if (share) actions.insertBefore(repost, share); else actions.appendChild(repost);
  });
};
loadRepostCounts().then(() => { if (!$("#feed").hidden) renderFeed(); });
/* Profile Reposts tab */
const renderProfileGridV30 = renderProfileGrid;
renderProfileGrid = async function() {
  if (profileTab !== "reposts") return renderProfileGridV30();
  const grid = $("#profileGrid"); grid.innerHTML = ""; grid.style.gridTemplateColumns = "";
  const note = $("#profileGridNote"); $("#playlistTools").hidden = true;
  note.textContent = "Videos you reposted 🔁 — tap 🔁 on any video to repost it here.";
  const mine = allVideos().filter((v) => repostedVideos.has(v.id));
  if (!mine.length) grid.innerHTML = '<p class="muted">No reposts yet. Tap 🔁 Repost on a video.</p>';
  mine.forEach((v) => grid.appendChild(tile(v)));
};
/* Clean profile: Record/Upload/People live in Settings menu now */
$("#settingsRecord")?.addEventListener("click", () => requireSignIn(() => { showView("create"); startCamera(); }));
$("#settingsUpload")?.addEventListener("click", () => requireSignIn(() => { showView("create"); startCamera(); setTimeout(() => $("#uploadBtn")?.click(), 350); }));
$("#settingsPeople")?.addEventListener("click", () => showView("people"));

/* ===== v32 old-app alignment + teen safety + QR/share + menus =====
   Old app (guest review): top Following/For You/Discover/LIVE/Go LIVE/Search,
   language+search+bell right; bottom Home/Inbox/Create/LIVE/Profile;
   right rail avatar/heart/comment/bookmark/share/repost/report, caption left.
   New premium placement: LIVE 📺 Community Local Following Shop For You
   Trending Discover (scroll tabs), language/search/bell right. */
(function v32() {
  const topbar = $("#topbar"), tabs = topbar?.querySelector(".tabs");
  if (tabs) {
    const setActive = (id) => tabs.querySelectorAll(".tab").forEach((x) => x.classList.toggle("active", x.id === id));
    window.__v32SetActiveTab = setActive;
    const feedTabGo = (tab, id) => { feedTab = tab; setActive(id); showView("feed"); renderFeed();
      document.querySelector(".tab.active")?.scrollIntoView({inline:"center",block:"nearest",behavior:"smooth"}); };
    $("#tabCommunity")?.addEventListener("click", () => feedTabGo("community", "tabCommunity"));
    $("#tabLocal")?.addEventListener("click", () => feedTabGo("local", "tabLocal"));
    $("#tabTrending")?.addEventListener("click", () => feedTabGo("trending", "tabTrending"));
    $("#tabShopTop")?.addEventListener("click", () => { setActive("tabShopTop"); showView("shop"); });
    $("#tabDiscoverTop")?.addEventListener("click", () => { setActive("tabDiscoverTop"); showView("discover"); });
    $("#topSearchBtn")?.addEventListener("click", () => { setActive("tabDiscoverTop"); showView("discover");
      setTimeout(() => $("#searchInput")?.focus(), 100); });
    $("#topBellBtn")?.addEventListener("click", () => { showView("inbox");
      document.querySelector('[data-inbox-main="system"]')?.click(); });
    $("#tabForYou")?.addEventListener("click", () => setActive("tabForYou"));
    $("#tabFollowing")?.addEventListener("click", () => setActive("tabFollowing"));
    $("#tabLive")?.addEventListener("click", () => setActive("tabLive"));
    // center For You on load like TikTok/old app
    setTimeout(() => $("#tabForYou")?.scrollIntoView({inline:"center",block:"nearest"}), 60);
  }
  /* Trending/Community/Local feed ordering (real videos, real counts) */
  const renderFeedV31 = renderFeed;
  renderFeed = function() {
    const tab = feedTab;
    if (["trending", "community", "local"].includes(tab)) feedTab = "forYou";
    renderFeedV31();
    feedTab = tab;
    // right rail only: avatar, like, comment, save, repost, share, report
    document.querySelectorAll("#feed .card .reuse-row").forEach((r) => r.remove());
    if (!["trending", "community", "local"].includes(tab)) return;
    const feed = $("#feed");
    const cards = [...feed.querySelectorAll(".card")];
    const score = (card) => { const v = allVideos().find((x) => String(x.id) === String(card.dataset.id));
      return v ? likeCount(v) * 3 + (v.views || 0) + (comments[v.id] || []).length * 5 + repostCount(v) * 4 : 0; };
    if (tab === "trending") cards.sort((a, b) => score(b) - score(a)).forEach((c) => feed.appendChild(c));
    const chip = document.createElement("div"); chip.className = "feed-chip-row";
    chip.textContent = tab === "trending" ? "🔥 Trending — most liked, viewed, commented & reposted"
      : tab === "community" ? "👥 Community — creators on KwikTok"
      : "📍 Local — near you when location is on; showing KwikTok videos for now";
    feed.prepend(chip); observeCards();
  };
  /* Splash goes straight to For You */
  setTimeout(() => { const sp = $("#splash"); if (sp) sp.remove(); }, 1900);

  /* ---- Minor protection: DOB age gate + teen restrictions ---- */
  const ageFromDob = (dob) => { const d = new Date(dob), n = new Date();
    let a = n.getFullYear() - d.getFullYear();
    if (n < new Date(n.getFullYear(), d.getMonth(), d.getDate())) a--; return a; };
  window.kwiktokAge = () => { const dob = store.get("dob", ""); return dob ? ageFromDob(dob) : null; };
  window.kwiktokIsTeen = () => { const a = window.kwiktokAge(); return a !== null && a < 18; };
  const dobRow = $("#dobRow");
  const syncDobRow = () => { if (dobRow) dobRow.hidden = $("#ageAffirmRow")?.hidden; };
  new MutationObserver(syncDobRow).observe($("#ageAffirmRow"), { attributes: true }); syncDobRow();
  $("#signInConfirm")?.addEventListener("click", (e) => {
    if ($("#ageAffirmRow")?.hidden) return; // sign-in mode
    const dob = $("#signInDob")?.value;
    if (!dob) { e.stopImmediatePropagation(); e.preventDefault();
      $("#signInStatus").textContent = "Enter your date of birth so we can keep KwikTok safe for your age."; return; }
    const age = ageFromDob(dob);
    if (age < 13) { e.stopImmediatePropagation(); e.preventDefault();
      $("#signInStatus").textContent = "KwikTok accounts are for ages 13+. See Child Safety Standards in Settings."; return; }
    store.set("dob", dob);
    if (age < 18) toast("Teen safety on 🛡️ Private by default, safer DMs, no LIVE hosting or Shop selling.");
  }, true);
  // Teen restrictions at the action points (honest, enforced in-app)
  document.addEventListener("click", (e) => {
    if (!window.kwiktokIsTeen()) return;
    const id = e.target.closest("button")?.id || "";
    if (["tabLive", "liveCenterGoBtn", "studioLiveBtn"].includes(id) ||
        e.target.closest('[data-view="liveSetup"]')) {
      e.stopImmediatePropagation(); e.preventDefault();
      toast("🛡️ Teen safety: LIVE hosting opens at 18. You can still watch and create videos.");
    }
  }, true);

  /* ---- Share profile: icon opens share + QR card inside ---- */
  function openShareProfile() {
    let sheet = $("#shareProfileSheet");
    if (!sheet) { sheet = document.createElement("div"); sheet.id = "shareProfileSheet";
      sheet.className = "drawer share-profile-sheet"; sheet.setAttribute("role", "dialog"); sheet.setAttribute("aria-label", "Share profile"); document.body.appendChild(sheet); }
    const url = profileUrl(), handle = "@" + (user?.username || "kwiktok");
    sheet.hidden = false; sheet.scrollTop = 0;
    const ico = {
      send: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M21.9 2.1 10.6 13.4a1 1 0 0 1-1.4-1.4l11.3-11.3a1 1 0 0 1 1.4 1.4Z"/><path fill="currentColor" d="M22.6 1.4 11 12.9l-3.9-1.5L2.6 9.7a1 1 0 0 1 .2-1.9L21.3.2a1 1 0 0 1 1.3 1.2Z" opacity=".0"/><path fill="currentColor" d="M23 2.3 14.7 21a1.2 1.2 0 0 1-2.2-.3l-2-6.2-6.2-2A1.2 1.2 0 0 1 4 10.3L22.7 2a1.2 1.2 0 0 1 1.5 1.5l-1.2-1.2Z" transform="scale(.92) translate(1,1)"/></svg>',
      link: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M10 14a5 5 0 0 0 7.1 0l2.4-2.4a5 5 0 0 0-7.1-7.1L11 5.9"/><path d="M14 10a5 5 0 0 0-7.1 0L4.5 12.4a5 5 0 0 0 7.1 7.1L13 18.1"/></svg>',
      share: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 15V4m0 0L8 8m4-4 4 4"/><path d="M5 12v7a1.5 1.5 0 0 0 1.5 1.5h11A1.5 1.5 0 0 0 19 19v-7"/></svg>',
      wa: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.2 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.4-.7-2.9-1.2-4.7-4.1-4.9-4.3-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1.1 2.2 1.4 2.5 1.6.3.1.5.1.7-.1l1-1.2c.2-.3.4-.2.7-.1l2.1 1c.3.2.5.3.6.4 0 .1 0 .7-.2 1.3Z"/></svg>',
      fb: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M13.5 22v-8h2.7l.4-3.1h-3.1V8.9c0-.9.3-1.5 1.6-1.5h1.6V4.6c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.4H7.8V14h2.7v8h3Z"/></svg>',
      x: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M17.8 3h3l-6.7 7.7L22 21h-6.2l-4.8-6.3L5.4 21h-3l7.2-8.2L2 3h6.4l4.4 5.8L17.8 3Zm-1.1 16.1h1.7L7.4 4.8H5.6l11.1 14.3Z"/></svg>'
    };
    sheet.innerHTML = `<button type="button" class="sp-close" aria-label="Close">×</button>
      <img class="share-logo" src="icons/logo-wordmark.svg?v=${kwiktokVersion()}" alt="KwikTok">
      <h3 class="sp-name"></h3>
      <img class="qr" alt="QR code for ${handle}">
      <p class="sp-link"></p>
      <div class="share-grid sp-icons">
        <button type="button" data-sp="inside" class="sp-ic sp-send" aria-label="Send in KwikTok" title="Send in KwikTok">${ico.send}</button>
        <button type="button" data-sp="copy" class="sp-ic sp-copy" aria-label="Copy link" title="Copy link">${ico.link}</button>
        <button type="button" data-sp="whatsapp" class="sp-ic sp-wa" aria-label="WhatsApp" title="WhatsApp">${ico.wa}</button>
        <button type="button" data-sp="facebook" class="sp-ic sp-fb" aria-label="Facebook" title="Facebook">${ico.fb}</button>
        <button type="button" data-sp="x" class="sp-ic sp-x" aria-label="X" title="X">${ico.x}</button>
        <button type="button" data-sp="outside" class="sp-ic sp-out" aria-label="Share outside" title="Share outside">${ico.share}</button>
      </div><p role="status"></p>`;
    sheet.querySelector(".sp-name").textContent = (user?.name || "KwikTok") + "  " + handle;
    sheet.querySelector("img.qr").src =
      "https://api.qrserver.com/v1/create-qr-code/?size=440x440&data=" + encodeURIComponent(url);
    sheet.querySelector(".sp-link").textContent = url;
    sheet.querySelector(".sp-close").addEventListener("click", () => sheet.hidden = true);
    sheet.querySelectorAll("[data-sp]").forEach((b) => b.addEventListener("click", async () => {
      const kind = b.dataset.sp, status = sheet.querySelector('[role="status"]');
      if (kind === "copy") { await copyText(url, "Profile link copied 🔗"); status.textContent = url; }
      else if (kind === "whatsapp") window.open("https://wa.me/?text=" +
        encodeURIComponent("Follow " + handle + " on KwikTok " + url), "_blank");
      else if (kind === "facebook") window.open("https://www.facebook.com/sharer/sharer.php?u=" + encodeURIComponent(url), "_blank");
      else if (kind === "x") window.open("https://twitter.com/intent/tweet?text=" + encodeURIComponent("Follow " + handle + " on KwikTok") + "&url=" + encodeURIComponent(url), "_blank");
      else if (kind === "inside") { sheet.hidden = true; showView("inbox");
        toast("Pick a person in Inbox to send your profile " + handle); }
      else if (navigator.share) { try { await navigator.share({ title: "KwikTok",
        text: "Follow " + handle + " on KwikTok 🔥 Snap it, Kwik it, Chat it.", url }); } catch {} }
      else { await copyText(url, "Profile link copied 🔗"); }
    }));
  }
  window.openShareProfile = openShareProfile;
  const shareBtn = $("#shareProfileBtn");
  if (shareBtn) { shareBtn.textContent = "↗"; shareBtn.setAttribute("aria-label", "Share profile"); shareBtn.title = "Share profile";
    shareBtn.addEventListener("click", (e) => { e.stopImmediatePropagation(); e.preventDefault(); openShareProfile(); }, true); }
  $("#qrProfileBtn")?.addEventListener("click", (e) => { e.stopImmediatePropagation(); e.preventDefault(); openShareProfile(); }, true);
  // Share LIVE inside/outside/copy
  $("#liveShareBtn")?.addEventListener("click", async (e) => {
    e.stopImmediatePropagation();
    const url = location.href.split("#")[0] + "#live=@" + (user?.username || "kwiktok");
    if (navigator.share) { try { await navigator.share({ title: "KwikTok LIVE",
      text: "Watch me LIVE on KwikTok 🔴", url }); return; } catch {} }
    copyText(url, "LIVE link copied 🔗 Share it inside or outside KwikTok.");
  }, true);

  /* ---- Sounds: preview play + star favorite ---- */
  let favSounds = new Set(store.get("favSounds", []));
  window.toggleFavSound = (key) => { favSounds.has(key) ? favSounds.delete(key) : favSounds.add(key);
    store.set("favSounds", [...favSounds]); return favSounds.has(key); };
  let previewAudio = null, previewBeatStop = null;
  async function previewSound(item) {
    if (previewAudio) { previewAudio.pause(); previewAudio = null; }
    if (previewBeatStop) { previewBeatStop(); previewBeatStop = null; }
    const beat = BEATS.find((b) => b.id === (item.beatId || item.key || item.id));
    if (beat) { await selectBeat(beat); toast("▶ Previewing " + beat.name + " — tap Use sound to create with it."); return; }
    if (item.src) { previewAudio = new Audio(item.src); previewAudio.play().catch(() =>
      toast("Preview blocked by the phone — tap Use sound to hear it in camera.")); }
  }
  window.previewSound = previewSound;
  const renderSoundsV31 = renderSounds;
  renderSounds = function() {
    renderSoundsV31();
    document.querySelectorAll("#soundList .sound-row").forEach((li) => {
      if (li.querySelector(".sound-preview")) return;
      const name = li.querySelector("strong")?.textContent || "";
      const item = savedSoundItems.find((x) => x.name === name) ||
        SOUNDS.find((x) => x.name === name) || { name };
      const key = item.key || item.id || name;
      const play = document.createElement("button"); play.className = "chip sound-preview";
      play.type = "button"; play.textContent = "▶ Preview";
      play.addEventListener("click", () => previewSound(
        { ...item, beatId: BEATS.some((b) => b.id === (item.beatId || item.id)) ? (item.beatId || item.id) : "" }));
      const star = document.createElement("button"); star.className = "chip"; star.type = "button";
      star.textContent = favSounds.has(key) ? "⭐" : "☆";
      star.setAttribute("aria-label", "Favorite sound");
      star.addEventListener("click", () => { star.textContent = window.toggleFavSound(key) ? "⭐" : "☆";
        toast(favSounds.has(key) ? "⭐ Saved to favorite sounds" : "Removed from favorites"); });
      li.append(play, star);
    });
  };
  /* Sound profile page: Preview / ⭐ / Use sound / Add story / Share */
  const openSoundProfileV31 = openSoundProfile;
  openSoundProfile = function(v) {
    openSoundProfileV31(v);
    const view = $("#soundProfileView"); if (!view || view.querySelector(".sound-extra-row")) return;
    const row = document.createElement("div"); row.className = "row wrap-row sound-extra-row";
    row.style.justifyContent = "center";
    const item = { key: soundKeyOf(v), beatId: BEATS.some((b) => b.id === v.soundId) ? v.soundId : "",
      name: soundNameOf(v), author: v.author, sourceVideoId: v.id, src: v.src };
    const mk = (label, fn) => { const b = document.createElement("button"); b.className = "chip";
      b.type = "button"; b.textContent = label; b.addEventListener("click", fn); return b; };
    row.append(
      mk("▶ Preview", () => previewSound(item)),
      mk(favSounds.has(item.key) ? "⭐ Favorited" : "☆ Favorite", (e) => {
        e.currentTarget.textContent = window.toggleFavSound(item.key) ? "⭐ Favorited" : "☆ Favorite"; }),
      mk("➕ Add story", () => requireSignIn(() => { showView("create"); startCamera();
        toast("Record your story with " + item.name); useSoundItem(item); })),
      mk("↗ Share sound", async () => { const url = location.href.split("#")[0] + "#sound=" + encodeURIComponent(item.name);
        if (navigator.share) { try { await navigator.share({ title: item.name, url }); return; } catch {} }
        copyText(url, "Sound link copied 🔗"); }));
    view.querySelector(".row")?.after(row);
  };

  /* ---- Profile tabs: Videos / Music-Artist / Reposts / Saved / Private / Liked ---- */
  /* v61: profile tabs stay icon-only; never overwrite with word labels */

  /* ---- Settings menu + submenus (all wired, honest) ---- */
  const settingsView = $("#settingsView");
  if (settingsView && !$("#settingsMenuGrid")) {
    const grid = document.createElement("div"); grid.id = "settingsMenuGrid"; grid.className = "settings-top";
    const go = (view) => () => requireSignIn(() => showView(view));
    const items = [
      ["Balance", go("wallet")], ["📊 Activity Center", go("studio")],
      ["⬇ Offline videos", () => { showView("profile"); document.querySelector('[data-ptab="saved"]')?.click(); }],
      ["▦ Your QR code", () => openShareProfile()],
      ["💼 Business Suite", go("shop")], ["🎬 KwikTok Studio", go("studio")],
      ["🔍 Creator Search Insights", go("studio")],
      ["🚀 Promote", () => toast("Promote opens when the payment provider connects — no fake spend.")],
      ["⚙ Settings and privacy", () => $("#settingsAccountHead")?.scrollIntoView({ behavior: "smooth" })],
    ];
    items.forEach(([label, fn]) => { const b = document.createElement("button");
      b.type = "button"; b.className = "set-row settings-top-row"; b.innerHTML = label + ' <span class="chev">›</span>';
      b.addEventListener("click", fn); grid.appendChild(b); });
    ($("#settingsSearchWrap") || settingsView.querySelector("h2"))?.after(grid);
    // Account type + verification + teen/child safety + preference toggles
    const extra = document.createElement("div");
    const acctType = store.get("accountType", "Personal");
    const prefs = store.get("settingsPrefs", {});
    const toggleRow = (key, label, def = false) => {
      const on = prefs[key] ?? def;
      return `<li><span>${label}</span><button type="button" data-pref="${key}" aria-pressed="${on}">${on ? "On" : "Off"}</button></li>`; };
    extra.innerHTML = `<h3>👤 Account type & verification</h3>
      <ul class="list settings-list">
        <li><span>Account type</span><select id="accountTypeSel">
          ${["Personal", "Creator", "Artist", "Business"].map((t) =>
            `<option ${t === acctType ? "selected" : ""}>${t}</option>`).join("")}</select></li>
        <li><span>Verification</span><span class="muted">${isFounder(user) ? "👑 Founder" :
          (myStats.followers >= 5000 ? "✓ Verified (5,000+ followers)" :
          "Blue-K at 5,000 followers · now " + (myStats.followers || 0))}</span></li>
        <li><span>Age safety</span><span class="muted">${window.kwiktokIsTeen()
          ? "🛡️ Teen account — private default, safer DMs, no LIVE hosting/Shop selling"
          : "Adult / not set — DOB asked at sign-up, under-13 blocked"}</span></li>
        <li><a href="child-safety-standards.html">🛡️ Child Safety Standards</a></li>
      </ul>
      <h3>🔒 Privacy & interactions</h3><ul class="list settings-list">
        ${toggleRow("privateDefault", "Private account", !!user?.isPrivate)}
        ${toggleRow("dmFollowersOnly", "DMs from followers only", window.kwiktokIsTeen())}
        ${toggleRow("allowReuse", "Allow reuse (duet/stitch) of my videos", true)}
        ${toggleRow("allowDownload", "Allow downloads of my videos", true)}
        ${toggleRow("showFollowing", "Show following list", true)}
        ${toggleRow("showLiked", "Show liked videos", false)}
        ${toggleRow("mentionsFollowers", "Mentions from followers only", false)}
      </ul>
      <h3>📱 Playback, data & accessibility</h3><ul class="list settings-list">
        ${toggleRow("dataSaver", "Data saver", false)}
        ${toggleRow("cellularDownloads", "Downloads on cellular", false)}
        ${toggleRow("offlineMode", "Offline mode (saved videos)", false)}
        ${toggleRow("captions", "Captions on videos", true)}
        ${toggleRow("reduceMotion", "Reduce motion", false)}
        ${toggleRow("adsPersonalized", "Personalized ads", false)}
        ${toggleRow("locationLocal", "Location for Local tab", false)}
        ${toggleRow("syncContacts", "Sync contacts", false)}
        <li><span>Free space / cache</span><button type="button" id="freeSpaceBtn">Clear cache</button></li>
        <li><button type="button" id="deactivateBtn">⏸ Deactivate account</button></li>
        <li><button type="button" id="sellerBtn">🛍 Seller center</button></li>
      </ul>
      <h3>❓ Help</h3><ul class="list settings-list">
        <li><button type="button" data-help="recovery">🔑 Account recovery</button></li>
        <li><button type="button" data-help="safety">🛡️ Safety center</button></li>
        <li><button type="button" data-help="tickets">🎫 My support tickets</button></li>
        <li><button type="button" data-help="security">🔐 Security checkup</button></li>
        <li><button type="button" data-help="faq">❔ FAQ</button></li>
        <li><button type="button" data-help="status">🟢 Technical status</button></li>
        <li><button type="button" data-help="views">👁 Profile views</button></li>
      </ul>`;
    settingsView.appendChild(extra);
    extra.querySelector("#accountTypeSel").addEventListener("change", (e) => {
      store.set("accountType", e.target.value);
      toast("Account type: " + e.target.value + (e.target.value === "Artist" ? " 🎵 Music tab on your profile" : "")); });
    extra.querySelectorAll("[data-pref]").forEach((b) => b.addEventListener("click", () => {
      const p = store.get("settingsPrefs", {}); const on = !(p[b.dataset.pref] ?? b.textContent === "On");
      p[b.dataset.pref] = on; store.set("settingsPrefs", p);
      b.textContent = on ? "On" : "Off"; b.setAttribute("aria-pressed", on); }));
    extra.querySelector("#freeSpaceBtn").addEventListener("click", () => $("#clearCacheBtn")?.click());
    extra.querySelector("#sellerBtn").addEventListener("click", () => {
      if (window.kwiktokIsTeen()) return toast("🛡️ Teen safety: Shop selling opens at 18.");
      showView("shop"); });
    extra.querySelector("#deactivateBtn").addEventListener("click", () =>
      toast("Deactivate: sign out and your profile hides until you sign back in. Delete is in Account & security."));
    extra.querySelectorAll("[data-help]").forEach((b) => b.addEventListener("click", () => {
      const k = b.dataset.help;
      if (k === "faq" || k === "tickets" || k === "safety") return openSupport();
      if (k === "recovery") return $("#passwordResetBtn")?.click();
      if (k === "security") return toast("Security: 2-step " + ($("#twoStepStatus")?.textContent || "") + " Passkey in Settings.");
      if (k === "status") return toast("🟢 KwikTok systems normal — feed, inbox, support online.");
      if (k === "views") return showView("studio");
    }));
  }

  /* ---- Every back button clickable ---- */
  document.addEventListener("click", (e) => {
    const back = e.target.closest(".back-btn, [data-back]");
    if (!back) return;
    if (["chatBack","soundProfileBack","supportBack"].includes(back.id)) return; // own handler decides
    const dest = back.dataset.back;
    if (dest) { e.preventDefault(); showView(dest); return; }
    // generic fallback: profile/settings/sounds parents, else feed
    const view = back.closest("section")?.id || "";
    showView(view === "settingsView" || view === "editProfileView" ? "profile" : "feed");
  });
})();

/* ===== v34 verification fixes ===== */
(function(){
  const showViewV33 = showView;
  showView = function(name) {
    const cp = $("#creatorProfileView"); if (cp) cp.hidden = true;
    const sheet = $("#shareProfileSheet"); if (sheet) sheet.hidden = true;
    showViewV33(name);
  };
  console.info("KwikTok v34 — verified screens/buttons/backend, back + deep-link fixes, DOB private profile.");
})();


/* ===== v38 Inbox: EXACT old signed-in KwikTok layout =====
   Inbox | Mark all as read (teal) / Activity Messages LIVE System pills /
   divider / All Likes Comments Replies Followers Friends Mentions Reposts
   Shares Calls chips / full-width dark cards. Messages = conversations
   only (no chips, no mark-read). No category rows or clutter. */
(function(){
  let main = "activity", chip = "all", renderSeq = 0;
  const actorCache = {};
  const KIND_ICON = { like:"❤️", comment:"💬", reply:"↩️", follow:"👥", friend:"🤝",
    mention:"@", repost:"🔁", share:"↗", call:"📞", live:"🔴", message:"✉️",
    announcement:"📣", system:"🔔" };
  const ACTION = { like:"liked your video", comment:"commented on your video",
    reply:"replied to your comment", follow:"started following you",
    friend:"is now your friend", mention:"mentioned you", repost:"reposted your video",
    share:"shared your video", call:"called you", live:"is LIVE now",
    message:"sent you a message" };
  function kindOf(n){
    const k = String(n.kind || "").toLowerCase(), t = String(n.text || "").toLowerCase();
    /* v108: an explicit kind always wins — a message/comment whose body
       mentions "live", "share" etc. must not be reclassified. */
    const KNOWN = { like:"like", liked:"like", comment:"comment", reply:"reply",
      follow:"follow", follower:"follow", friend:"friend", mention:"mention",
      repost:"repost", share:"share", call:"call", live:"live",
      message:"message", dm:"message", announcement:"announcement", system:"system" };
    if (KNOWN[k]) return KNOWN[k];
    if (t.startsWith("announcement:")) return "announcement";
    if (/\bis live\b|went live|live now/.test(t)) return "live";
    if (/reply|replied/.test(k + " " + t)) return "reply";
    if (/mention/.test(k + " " + t)) return "mention";
    if (/repost/.test(k + " " + t)) return "repost";
    if (/share/.test(k + " " + t)) return "share";
    if (/call/.test(k + " " + t)) return "call";
    if (/friend/.test(k + " " + t)) return "friend";
    if (/follow/.test(k + " " + t)) return "follow";
    if (/comment/.test(k + " " + t)) return "comment";
    if (/like|liked/.test(k + " " + t)) return "like";
    return k || "system";
  }
  function inMain(n){
    const k = kindOf(n);
    if (main === "live") return k === "live";
    if (main === "system") return k === "announcement" || k === "system";
    /* Activity > All means EVERYTHING: messages, likes, comments, replies,
       followers, friends, mentions, reposts, shares, calls, LIVE, system
       and announcements. A specific chip still narrows to that type. */
    if (chip === "all") return true;
    return !["message","live","announcement","system"].includes(k);
  }
  function inChip(n){
    if (chip === "all") return true;
    const k = kindOf(n);
    if (chip === "likes") return k === "like";
    if (chip === "comments") return k === "comment";
    if (chip === "replies") return k === "reply";
    if (chip === "followers") return k === "follow";
    if (chip === "friends") return k === "friend" ||
      (k === "follow" && n.actorId && follows.has(n.actorId) && followersSet.has(n.actorId));
    if (chip === "mentions") return k === "mention";
    if (chip === "reposts") return k === "repost";
    if (chip === "shares") return k === "share";
    if (chip === "calls") return k === "call";
    return true;
  }
  function age(when){
    const ms = Date.now() - Date.parse(when || 0);
    if (!when || isNaN(ms)) return "";
    const m = Math.max(0, Math.floor(ms / 60000));
    if (m < 1) return "now"; if (m < 60) return m + "m";
    const h = Math.floor(m / 60); if (h < 24) return h + "h";
    const d = Math.floor(h / 24); if (d < 7) return d + "d";
    return new Date(when).toLocaleDateString();
  }
  async function actorFor(n){
    if (!n.actorId) return null;
    if (actorCache[n.actorId]) return actorCache[n.actorId];
    let p = PEOPLE.find((x) => x.id === n.actorId);
    if (!p && kwiktokSupabase && isUuid(n.actorId)) {
      try {
        let { data, error } = await kwiktokSupabase.from("profiles")
          .select("id,username,display_name,avatar_url").eq("id", n.actorId).maybeSingle();
        if (error) ({ data } = await kwiktokSupabase.from("profiles")
          .select("id,username,display_name").eq("id", n.actorId).maybeSingle());
        if (data) p = { id: data.id, name: data.display_name || data.username,
          username: data.username, avatarUrl: data.avatar_url || "", handle: "@" + data.username };
      } catch {}
    }
    if (p) actorCache[n.actorId] = p;
    return p || null;
  }
  function videoFor(n){
    const id = n.videoId || n.entityId;
    return id ? allVideos().find((v) => String(v.id) === String(id)) : null;
  }
  async function markOneRead(n){
    if (n.read) return; n.read = true;
    store.set("notifications", localNotifs); store.set("announcementInbox", announcementNotifs);
    if (n.remote && kwiktokSupabase && authUser) {
      try { await kwiktokSupabase.from("notifications").update({ is_read: true })
        .eq("id", n.id).eq("user_id", authUser.id); } catch {}
    }
    updateInboxBadge();
  }
  function syncChrome(){
    document.querySelectorAll("[data-inbox-main]").forEach((b) => {
      const on = b.dataset.inboxMain === main;
      b.classList.toggle("active", on); b.setAttribute("aria-pressed", String(on));
    });
    document.querySelectorAll("[data-inbox-chip]").forEach((b) => {
      const on = b.dataset.inboxChip === chip;
      b.classList.toggle("active", on); b.setAttribute("aria-pressed", String(on));
    });
    $("#inboxChips").hidden = main !== "activity";
    $("#inboxNotifications").hidden = main === "messages";
    $("#inboxChats").hidden = main !== "messages";
    $("#notifMarkRead").hidden = main === "messages";
    inboxTab = main === "messages" ? "chats" : "notifications";
  }
  document.querySelectorAll("[data-inbox-main]").forEach((b) =>
    b.addEventListener("click", () => { main = b.dataset.inboxMain; syncChrome(); renderInbox(); }));
  document.querySelectorAll("[data-inbox-chip]").forEach((b) =>
    b.addEventListener("click", () => { chip = b.dataset.inboxChip; syncChrome(); renderInbox(); }));

  async function renderCards(seq){
    const list = $("#inboxList"); if (!list) return;
    let items = allNotifs().filter(inMain).filter(inChip);
    /* v108: Activity is aggregated from the SOURCE tables, not only the
       notifications table — so All truly shows everything even when no
       notification row was created: conversations both ways (including
       people YOU just messaged, latest per person with profile picture),
       followers, likes, comments/replies, mentions, reposts, shares and
       people LIVE now. Specific chips then narrow to only that type.
       Deduped against notification cards by kind+actor+entity. */
    if (main === "activity" && kwiktokSupabase && authUser) {
      const extra = [];
      const push = (kind, actorId, entityId, when, preview) => {
        if (!actorId || actorId === authUser.id) return;
        extra.push({ id: "src-" + kind + "-" + actorId + "-" + (entityId || when),
          kind, actorId, entityId: entityId || null, text: "", preview: preview || "",
          when: when || "", read: true });
      };
      const jobs = [];
      jobs.push((async () => { /* conversations: sent AND received */
        const { data } = await kwiktokSupabase.from("messages")
          .select("id,sender_id,receiver_id,body,voice_url,created_at")
          .or(`sender_id.eq.${authUser.id},receiver_id.eq.${authUser.id}`)
          .order("created_at", { ascending: false }).limit(200);
        const seenPeer = new Set();
        for (const m of (data || [])) {
          const peer = m.sender_id === authUser.id ? m.receiver_id : m.sender_id;
          if (seenPeer.has(peer)) continue; seenPeer.add(peer);
          const body = m.voice_url ? "Voice message" : (m.body || "Image");
          push("message", peer, m.id, m.created_at,
            (m.sender_id === authUser.id ? "You: " : "") + body);
        }
      })());
      jobs.push((async () => { /* followers */
        const { data } = await kwiktokSupabase.from("follows")
          .select("follower_id,created_at").eq("following_id", authUser.id)
          .order("created_at", { ascending: false }).limit(100);
        (data || []).forEach((r) => push("follow", r.follower_id, r.follower_id, r.created_at));
      })());
      jobs.push((async () => { /* people LIVE now */
        const since = new Date(Date.now() - 120000).toISOString();
        const { data } = await kwiktokSupabase.from("live_sessions")
          .select("host_id,title,started_at,last_seen").is("ended_at", null)
          .gte("last_seen", since).order("started_at", { ascending: false }).limit(50);
        (data || []).forEach((r) => push("live", r.host_id, r.host_id, r.started_at, r.title || ""));
      })());
      jobs.push((async () => { /* likes/comments/reposts/shares on my videos */
        const { data: vids } = await kwiktokSupabase.from("videos")
          .select("id").eq("author_id", authUser.id).limit(200);
        const ids = (vids || []).map((v) => v.id);
        if (!ids.length) return;
        const sub = [];
        sub.push((async () => {
          const { data } = await kwiktokSupabase.from("likes")
            .select("user_id,video_id,created_at").in("video_id", ids)
            .order("created_at", { ascending: false }).limit(100);
          (data || []).forEach((r) => push("like", r.user_id, r.video_id, r.created_at));
        })());
        sub.push((async () => {
          let { data, error } = await kwiktokSupabase.from("comments")
            .select("id,user_id,video_id,body,parent_id,created_at").in("video_id", ids)
            .order("created_at", { ascending: false }).limit(100);
          if (error) ({ data } = await kwiktokSupabase.from("comments")
            .select("id,user_id,video_id,body,created_at").in("video_id", ids)
            .order("created_at", { ascending: false }).limit(100));
          (data || []).forEach((r) => push(r.parent_id ? "reply" : "comment",
            r.user_id, r.id, r.created_at, String(r.body || "").slice(0, 80)));
        })());
        sub.push((async () => {
          const { data } = await kwiktokSupabase.from("reposts")
            .select("user_id,video_id,created_at").in("video_id", ids)
            .order("created_at", { ascending: false }).limit(100);
          (data || []).forEach((r) => push("repost", r.user_id, r.video_id, r.created_at));
        })());
        sub.push((async () => {
          const { data } = await kwiktokSupabase.from("video_shares")
            .select("user_id,video_id,created_at").in("video_id", ids)
            .order("created_at", { ascending: false }).limit(100);
          (data || []).forEach((r) => push("share", r.user_id, r.video_id, r.created_at));
        })());
        await Promise.allSettled(sub);
      })());
      jobs.push((async () => { /* mentions of @me in comments */
        const uname = String(user?.username || "").trim();
        if (!uname) return;
        const { data } = await kwiktokSupabase.from("comments")
          .select("id,user_id,body,created_at").ilike("body", "%@" + uname + "%")
          .order("created_at", { ascending: false }).limit(50);
        (data || []).forEach((r) => push("mention", r.user_id, r.id, r.created_at,
          String(r.body || "").slice(0, 80)));
      })());
      await Promise.allSettled(jobs);
      /* Source cards replace same-kind notification cards for messages
         (one card per person) and dedupe the rest by kind+actor+entity. */
      const msgPeers = new Set(extra.filter((n) => n.kind === "message").map((n) => n.actorId));
      if (msgPeers.size) items = items.filter((n) =>
        !(kindOf(n) === "message" && msgPeers.has(n.actorId)));
      const have = new Set(items.map((n) =>
        kindOf(n) + "|" + (n.actorId || "") + "|" + (n.entityId || "")));
      for (const n of extra) {
        const key = n.kind + "|" + n.actorId + "|" + (n.entityId || "");
        if (have.has(key)) continue; have.add(key);
        if (inMain(n) && inChip(n)) items.push(n);
      }
      items.sort((a, b) => String(b.when || "").localeCompare(String(a.when || "")));
    }
    if (seq !== renderSeq) return;
    list.innerHTML = "";
    let liveNow = [];
    if (main === "live" && kwiktokSupabase) {
      try {
        const since = new Date(Date.now() - 120000).toISOString();
        const { data } = await kwiktokSupabase.from("live_sessions")
          .select("host_id,title,started_at,last_seen")
          .is("ended_at", null).gte("last_seen", since)
          .order("started_at", { ascending: false }).limit(50);
        liveNow = data || [];
        for (const sess of liveNow) {
          if (seq !== renderSeq) return;
          const host = await actorFor({ actorId: sess.host_id });
          const li = document.createElement("li"); li.className = "inbox-card";
          const avWrap = document.createElement("span"); avWrap.className = "inbox-avatar-wrap";
          const av = document.createElement("span"); av.className = "avatar inbox-avatar";
          setAvatar(av, host || { name: "KwikTok" });
          const badge = document.createElement("span");
          badge.className = "inbox-kind-badge live"; badge.textContent = "\u{1F534}";
          avWrap.append(av, badge);
          const body = document.createElement("span"); body.className = "inbox-card-body";
          const line = document.createElement("span"); line.className = "inbox-card-line";
          const strong = document.createElement("strong");
          strong.textContent = host ? host.name : "KwikTok creator";
          const action = document.createElement("span");
          action.textContent = " is LIVE now" + (sess.title ? " \u00B7 " + sess.title : "");
          line.append(strong, action);
          const meta = document.createElement("span"); meta.className = "inbox-card-meta";
          meta.textContent = [host?.handle, age(sess.started_at)].filter(Boolean).join(" \u00B7 ");
          body.append(line, meta);
          const btn = document.createElement("button"); btn.type = "button";
          btn.className = "inbox-action-btn live"; btn.textContent = "Watch LIVE";
          btn.addEventListener("click", (e) => { e.stopPropagation(); showView("liveCenter"); });
          li.append(avWrap, body, btn);
          li.addEventListener("click", () => showView("liveCenter"));
          list.appendChild(li);
        }
      } catch { liveNow = []; }
    }
    if (!items.length && !liveNow.length) {
      const li = document.createElement("li"); li.className = "inbox-empty muted";
      li.textContent = main === "system" ? "No system notifications yet."
        : main === "live" ? "No one is LIVE right now. People who go LIVE will show here."
        : chip === "all" ? "Nothing yet. Messages, likes, comments, followers, LIVE and system updates will all appear here."
        : "No " + chip + " yet.";
      list.appendChild(li); return;
    }
    for (const n of items) {
      if (seq !== renderSeq) return;
      const k = kindOf(n), actor = await actorFor(n), video = videoFor(n);
      if (seq !== renderSeq) return;
      const li = document.createElement("li");
      li.className = "inbox-card" + (n.read ? "" : " unread");
      const avWrap = document.createElement("span"); avWrap.className = "inbox-avatar-wrap";
      const av = document.createElement("span"); av.className = "avatar inbox-avatar";
      if (k === "announcement" || k === "system") {
        const img = document.createElement("img"); img.src = "icons/icon.svg?v=" + kwiktokVersion(); img.alt = "";
        av.appendChild(img);
      } else setAvatar(av, actor || { name: n.text || "KwikTok" });
      const badge = document.createElement("span"); badge.className = "inbox-kind-badge " + k;
      badge.textContent = KIND_ICON[k] || "🔔";
      avWrap.append(av, badge);
      const body = document.createElement("span"); body.className = "inbox-card-body";
      const line = document.createElement("span"); line.className = "inbox-card-line";
      const strong = document.createElement("strong");
      const action = document.createElement("span");
      if (k === "announcement" || k === "system") {
        strong.textContent = "KwikTok";
        action.textContent = " " + String(n.text || "").replace(/^Announcement:\s*/i, "");
      } else if (actor) {
        strong.textContent = actor.name;
        action.textContent = " " + (ACTION[k] || n.text || "") +
          (n.preview && ["message","comment","reply","mention","live"].includes(k)
            ? (k === "live" ? " · " : ": ") + String(n.preview).slice(0, 80) : "");
      } else {
        strong.textContent = String(n.text || "Notification").replace(/\s*[❤️💬👥✉️📣🔔]\s*$/, "");
      }
      line.append(strong, action);
      const meta = document.createElement("span"); meta.className = "inbox-card-meta";
      meta.textContent = [actor?.handle, age(n.when)].filter(Boolean).join(" · ");
      body.append(line, meta);
      li.append(avWrap, body);
      if (video?.src) {
        const th = document.createElement("video"); th.className = "inbox-thumb";
        th.muted = true; th.playsInline = true; th.preload = "metadata"; th.src = video.src;
        th.setAttribute("aria-label", "Your video");
        th.addEventListener("click", (e) => { e.stopPropagation(); markOneRead(n);
          feedTab = "forYou"; showView("feed"); renderFeed();
          document.querySelector(`#feed [data-id="${CSS.escape(String(video.id))}"]`)
            ?.scrollIntoView({ behavior: "smooth" }); });
        li.appendChild(th);
      } else if ((k === "follow" || k === "friend") && actor) {
        const btn = document.createElement("button"); btn.type = "button";
        const following = follows.has(actor.id);
        btn.className = "inbox-action-btn" + (following ? " following" : "");
        btn.textContent = following ? "Following" : "Follow back";
        btn.addEventListener("click", (e) => { e.stopPropagation(); markOneRead(n);
          requireSignIn(() => {
            if (follows.has(actor.id)) follows.delete(actor.id); else follows.add(actor.id);
            store.set("follows", [...follows]);
            if (authUser && kwiktokSupabase) sbWrite("Follow", follows.has(actor.id)
              ? kwiktokSupabase.from("follows").insert({ follower_id: authUser.id, following_id: actor.id })
              : kwiktokSupabase.from("follows").delete().eq("follower_id", authUser.id).eq("following_id", actor.id));
            renderInbox();
          }); });
        li.appendChild(btn);
      } else if (k === "live") {
        const btn = document.createElement("button"); btn.type = "button";
        btn.className = "inbox-action-btn live"; btn.textContent = "LIVE";
        btn.addEventListener("click", (e) => { e.stopPropagation(); markOneRead(n); showView("liveCenter"); });
        li.appendChild(btn);
      }
      li.addEventListener("click", () => { markOneRead(n); li.classList.remove("unread");
        if (k === "live") showView("liveCenter");
        else if ((k === "call" || k === "message") && actor) openChat(actor);
        else if (actor) { const v = allVideos().find((x) => x.authorId === actor.id);
          if (v) openCreatorProfile(v); else showView("people"); }
        else if (video) showView("feed");
      });
      list.appendChild(li);
    }
  }
  async function renderConversations(){
    const conv = $("#conversationList"); if (!conv) return;
    conv.innerHTML = "";
    if (!user) {
      const li = document.createElement("li"); li.className = "inbox-empty muted";
      li.textContent = "Sign in to see people who messaged you and search people to message.";
      conv.appendChild(li); return;
    }
    await loadPeople();
    const q = ($("#conversationSearch")?.value || "").trim().toLowerCase();
    // People who messaged you / you messaged: latest message per peer from backend
    const summary = {};
    if (kwiktokSupabase && authUser) {
      try {
        const { data } = await kwiktokSupabase.from("messages")
          .select("sender_id,receiver_id,body,voice_url,created_at")
          .or(`sender_id.eq.${authUser.id},receiver_id.eq.${authUser.id}`)
          .order("created_at", { ascending: false }).limit(200);
        (data || []).forEach((m) => {
          const peer = m.sender_id === authUser.id ? m.receiver_id : m.sender_id;
          if (!summary[peer]) summary[peer] = { body: m.body || "", voice: m.voice_url || null,
            when: m.created_at, mine: m.sender_id === authUser.id };
        });
      } catch {}
    }
    let rows = [...PEOPLE];
    // Include anyone who messaged you even if not in the first people page
    const missing = Object.keys(summary).filter((id) => !rows.some((p) => p.id === id));
    if (missing.length && kwiktokSupabase) {
      try {
        const { data } = await kwiktokSupabase.from("profiles")
          .select("id,username,display_name,avatar_url").in("id", missing);
        (data || []).forEach((x) => rows.push({ id: x.id, name: x.display_name || x.username,
          username: x.username, avatarUrl: x.avatar_url || "", handle: "@" + x.username }));
      } catch {}
    }
    // Search people to message (server search by name/username, merged in)
    if (q.length >= 2 && kwiktokSupabase) {
      try {
        const { data } = await kwiktokSupabase.from("profiles")
          .select("id,username,display_name,avatar_url")
          .or(`username.ilike.%${q.replace(/[%_,()\\]/g,"")}%,display_name.ilike.%${q.replace(/[%_,()\\]/g,"")}%`).limit(20);
        (data || []).filter((x) => x.id !== authUser?.id).forEach((x) => {
          if (!rows.some((p) => p.id === x.id)) rows.push({ id: x.id,
            name: x.display_name || x.username, username: x.username,
            avatarUrl: x.avatar_url || "", handle: "@" + x.username });
        });
      } catch {}
    }
    const unread = store.get("chatUnread", {});
    rows.sort((a, b) => String((summary[b.id] || lastMessage(b.id))?.when || "")
      .localeCompare(String((summary[a.id] || lastMessage(a.id))?.when || "")));
    if (q) rows = rows.filter((p) =>
      (p.name + " " + p.handle).toLowerCase().includes(q));
    if (!rows.length) {
      const li = document.createElement("li"); li.className = "inbox-empty muted";
      li.textContent = q ? "No people found for \"" + q + "\"."
        : "No conversations yet. Search above to find people to message.";
      conv.appendChild(li); return;
    }
    rows.forEach((person) => {
      const li = document.createElement("li"); li.className = "inbox-card convo-card";
      const row = document.createElement("button"); row.className = "convo-row"; row.type = "button";
      const last = summary[person.id] || lastMessage(person.id);
      row.innerHTML = `<span class="avatar inbox-avatar"></span>
        <span class="inbox-card-body"><span class="inbox-card-line"><strong></strong></span>
        <span class="inbox-card-meta convo-last"></span></span>`;
      setAvatar(row.querySelector(".avatar"), person);
      row.querySelector("strong").textContent = person.name +
        (isFounder(person) ? " \u{1F451}" : (followerCounts[person.id] || 0) >= VERIFIED_MIN_FOLLOWERS ? " \u2713" : "");
      row.querySelector(".convo-last").textContent = last
        ? (last.mine ? "You: " : "") + (last.voice ? "\u{1F3A4} Voice message" : (last.body || "\u{1F5BC} Image")) +
          (last.when ? " \u00B7 " + age(last.when) : "")
        : person.handle + " \u00B7 Tap to message";
      if (unread[person.id]) { const d = document.createElement("span");
        d.className = "unread-dot"; d.textContent = unread[person.id]; row.appendChild(d); }
      row.addEventListener("click", () => openChat(person));
      li.appendChild(row); conv.appendChild(li);
    });
  }
  renderInbox = async function(){
    const seq = ++renderSeq;
    syncChrome(); updateInboxBadge();
    await loadNotifications();
    if (seq !== renderSeq) return;
    if (main === "messages") await renderConversations();
    else await renderCards(seq);
    updateInboxBadge();
  };
  syncChrome();
  console.info("KwikTok v40 — Inbox exact old signed-in layout: Activity/Messages/LIVE/System + chips.");
})();

/* v38 cache-bust: purge any legacy inbox category rows */
document.querySelectorAll("#inboxTopRow,#inboxCats,#storyRow,[data-inbox-cat]").forEach((el)=>el.remove());
console.info("KwikTok v40 — cache-bust, inbox Activity/Messages/LIVE/System + chips only.");

/* ===== v38: LIVE presence so Inbox LIVE shows people live now ===== */
(function(){
  let heartbeat = null;
  async function publishLive(){
    if (!kwiktokSupabase || !authUser) return;
    try {
      await kwiktokSupabase.from("live_sessions").upsert({
        host_id: authUser.id,
        title: ($("#liveTitle")?.value || "").trim() || "KwikTok LIVE",
        started_at: new Date().toISOString(),
        last_seen: new Date().toISOString(), ended_at: null
      }, { onConflict: "host_id" });
    } catch { /* live_sessions SQL tail not run yet: LIVE tab still shows notifications */ }
  }
  async function unpublishLive(){
    clearInterval(heartbeat); heartbeat = null;
    if (!kwiktokSupabase || !authUser) return;
    try { await kwiktokSupabase.from("live_sessions")
      .update({ ended_at: new Date().toISOString() }).eq("host_id", authUser.id); } catch {}
  }
  $("#startLiveBtn")?.addEventListener("click", () => {
    setTimeout(() => {
      if ($("#liveRoomView")?.hidden) return;
      publishLive();
      clearInterval(heartbeat);
      heartbeat = setInterval(async () => {
        if ($("#liveRoomView")?.hidden) { unpublishLive(); return; }
        if (kwiktokSupabase && authUser) try {
          await kwiktokSupabase.from("live_sessions")
            .update({ last_seen: new Date().toISOString() }).eq("host_id", authUser.id);
        } catch {}
      }, 30000);
    }, 800);
  });
  $("#endLiveBtn")?.addEventListener("click", unpublishLive);
  console.info("KwikTok v40 — Inbox Activity/Messages/LIVE/System verified, live presence + reply/mention notifications.");
})();

/* ===== v39 Profile exact old layout, real data only ===== */
(function(){
  function card(title, sub, onClick){
    const b = document.createElement("button"); b.type = "button"; b.className = "showcase-card";
    const t = document.createElement("strong"); t.textContent = title;
    const p = document.createElement("span"); p.className = "muted small"; p.textContent = sub;
    b.append(t, p); if (onClick) b.addEventListener("click", onClick);
    return b;
  }
  async function renderProfileExtras(){
    const founder = isFounder(user) ||
      (authUser?.email || "").toLowerCase() === FOUNDER_EMAIL;
    const pill = $("#profileAccountPill");
    if (pill) pill.textContent = founder ? "Business" : store.get("accountType", "Personal");
    const fc = $("#founderCard"); if (fc) fc.hidden = !founder;
    const pgl = $("#profileGoLiveBtn"); if (pgl) pgl.hidden = !founder;
    const fsb = $("#founderStatusBtn");
    if (fsb) fsb.textContent = user?.status ? user.status : "Add status +";
    const mine = myVideos().filter((v) => !v.private);
    const sv = $("#statVideos"); if (sv) sv.textContent = mine.length;
    const sw = $("#statViews");
    if (sw) {
      let views = mine.reduce((a, v) => a + (v.views || 0), 0);
      const ids = mine.filter((v) => isUuid(v.id)).map((v) => v.id);
      if (kwiktokSupabase && ids.length) {
        try {
          const { count, error } = await kwiktokSupabase.from("video_views")
            .select("video_id", { count: "exact", head: true }).in("video_id", ids);
          if (!error && count != null) views = count;
        } catch {}
      }
      sw.textContent = formatCount(views);
    }
    // LIVE BATTLES: real live presence only, honest empty otherwise
    const lb = $("#liveBattlesText");
    if (lb && kwiktokSupabase && authUser) {
      try {
        const since = new Date(Date.now() - 120000).toISOString();
        const { data } = await kwiktokSupabase.from("live_sessions")
          .select("host_id").is("ended_at", null).gte("last_seen", since);
        const others = (data || []).filter((r) => r.host_id !== authUser.id).length;
        const meLive = (data || []).some((r) => r.host_id === authUser.id);
        lb.textContent = meLive ? "You are LIVE now 🔴"
          : others ? others + (others === 1 ? " creator is" : " creators are") + " LIVE now" + (founder ? " — tap Go LIVE to battle." : ".")
          : founder ? "No live battles yet. Go LIVE to start one." : "No live battles yet.";
      } catch { lb.textContent = founder ? "No live battles yet. Go LIVE to start one." : "No live battles yet."; }
    }
    const launch = $("#launchShowcase"), miles = $("#milestonesRow"),
          feat = $("#featuredRow"), ann = $("#announcementsRow");
    if (launch) {
      launch.innerHTML = "";
      if (founder) launch.appendChild(card("👑 KwikTok — Official showcase",
        "Snap it, Kwik it, Chat it. · Dah-Master Studios", () => showView("feed")));
      else if (mine.length) launch.appendChild(card("🎬 " + (mine[0].caption || "My latest video"),
        "Your latest upload", () => { showView("feed"); }));
      else launch.appendChild(card("🚀 Launch Showcase", "Post your first video to launch here.",
        () => showView("create")));
    }
    if (miles) {
      miles.innerHTML = "";
      miles.append(
        card("👥 " + (myStats.followers || 0) + " followers",
          myStats.followers >= VERIFIED_MIN_FOLLOWERS ? "Blue-K verified ✓"
            : "Blue-K verified at 5,000 followers"),
        card("🎬 " + mine.length + " videos", "Published on KwikTok"),
        card("❤️ " + (myStats.likesReceived || 0) + " likes", "Likes received on your videos"));
      if (founder) miles.appendChild(card("👑 Founder", "Official KwikTok account"));
    }
    if (feat) {
      feat.innerHTML = "";
      const top = [...mine].sort((a, b) =>
        (likeCount(b) + (b.views || 0)) - (likeCount(a) + (a.views || 0)))[0];
      if (top) feat.appendChild(card("⭐ " + (top.caption || "Featured video"),
        "❤️ " + likeCount(top) + " · 👁 " + formatCount(top.views || 0),
        () => { showView("feed"); }));
      else feat.appendChild(card("⭐ Featured", "Nothing featured yet — post a video first.",
        () => showView("create")));
    }
    if (ann) {
      ann.innerHTML = "";
      const items = (typeof announcementNotifs !== "undefined" ? announcementNotifs : []).slice(0, 5);
      if (items.length) items.forEach((n) => ann.appendChild(card("📣 KwikTok",
        String(n.text || "").replace(/^Announcement:\s*/i, ""),
        () => { showView("inbox");
          document.querySelector('[data-inbox-main="system"]')?.click(); })));
      else ann.appendChild(card("📣 Announcements", "No announcements yet.",
        () => { showView("inbox");
          document.querySelector('[data-inbox-main="system"]')?.click(); }));
    }
  }
  const refreshV38 = refreshUser;
  refreshUser = function(){ refreshV38(); renderProfileExtras(); };
  const showV38 = showView;
  showView = function(name){ showV38(name); if (name === "profile") renderProfileExtras(); };
  // LIVE profile tab: people live now, honest empty
  const gridV38 = renderProfileGrid;
  renderProfileGrid = async function(){
    if (profileTab !== "live") return gridV38();
    const grid = $("#profileGrid"); grid.innerHTML = "";
    const note = $("#profileGridNote"); note.textContent = "";
    $("#playlistTools").hidden = true;
    let rows = [];
    if (kwiktokSupabase) {
      try {
        const since = new Date(Date.now() - 120000).toISOString();
        const { data } = await kwiktokSupabase.from("live_sessions")
          .select("host_id,title,started_at").is("ended_at", null)
          .gte("last_seen", since).order("started_at", { ascending: false });
        rows = data || [];
      } catch {}
    }
    if (!rows.length) {
      grid.innerHTML = '<p class="muted">No one is LIVE right now. Tap Go LIVE to be first 🔴</p>';
      return;
    }
    for (const sess of rows) {
      let host = PEOPLE.find((p) => p.id === sess.host_id);
      if (!host && kwiktokSupabase) {
        try {
          const { data } = await kwiktokSupabase.from("profiles")
            .select("id,username,display_name,avatar_url").eq("id", sess.host_id).maybeSingle();
          if (data) host = { id: data.id, name: data.display_name || data.username,
            handle: "@" + data.username, avatarUrl: data.avatar_url || "" };
        } catch {}
      }
      const b = document.createElement("button"); b.type = "button"; b.className = "tile live-tile";
      b.innerHTML = '<span class="live-badge">🔴 LIVE</span><span class="tile-cap"></span>';
      b.querySelector(".tile-cap").textContent =
        (host ? host.name + " " + host.handle : "KwikTok creator") +
        (sess.title ? " · " + sess.title : "");
      b.addEventListener("click", () => showView("liveCenter"));
      grid.appendChild(b);
    }
  };
  $("#profileMessageBtn")?.addEventListener("click", () => {
    showView("inbox");
    document.querySelector('[data-inbox-main="messages"]')?.click();
  });
  const addStatus = () => requireSignIn(async () => {
    const next = prompt("Add status", user?.status || "");
    if (next === null) return;
    await persistProfile({ status: next.trim().slice(0, 80) });
    toast("Status saved ✓"); renderProfileExtras();
  });
  $("#profileAddStatus")?.addEventListener("click", addStatus);
  $("#founderStatusBtn")?.addEventListener("click", addStatus);
  $("#profileGoLiveBtn")?.addEventListener("click", () => {
    const founder = isFounder(user) || (authUser?.email || "").toLowerCase() === FOUNDER_EMAIL;
    if (!founder) return;
    requireSignIn(() => { showView("liveSetup"); startCamera($("#liveSetupPreview")); });
  });
  console.info("KwikTok v40 — Profile exact old layout, real stats, no Sign out on Profile.");
})();

/* ===== v40 Edit profile exact old overlay ===== */
(function(){
  let pendingType = null;
  function links(){ return store.get("profileLinks", { music:"", brand:"", store:"", extra:[] }); }
  function extraRow(value = ""){
    const wrap = document.createElement("div"); wrap.className = "extra-link-row";
    const input = document.createElement("input"); input.type = "url";
    input.maxLength = 200; input.placeholder = "https://your-link.com"; input.value = value;
    input.className = "extra-link-input";
    const del = document.createElement("button"); del.type = "button";
    del.className = "remove-photo"; del.textContent = "Remove";
    del.setAttribute("aria-label", "Remove link");
    del.addEventListener("click", () => wrap.remove());
    wrap.append(input, del); return wrap;
  }
  function fillEditExtras(){
    const l = links();
    $("#editLinkMusic").value = l.music || "";
    $("#editLinkBrand").value = l.brand || "";
    $("#editLinkStore").value = l.store || "";
    const box = $("#editExtraLinks"); box.innerHTML = "";
    (l.extra || []).forEach((v) => box.appendChild(extraRow(v)));
    const founder = isFounder(user) ||
      (authUser?.email || "").toLowerCase() === FOUNDER_EMAIL;
    pendingType = store.get("accountType", founder ? "Business" : "Personal");
    syncPills();
  }
  function syncPills(){
    document.querySelectorAll("[data-account-type]").forEach((b) => {
      const on = b.dataset.accountType === pendingType;
      b.classList.toggle("active", on); b.setAttribute("aria-pressed", String(on));
    });
  }
  document.querySelectorAll("[data-account-type]").forEach((b) =>
    b.addEventListener("click", () => { pendingType = b.dataset.accountType; syncPills(); }));
  $("#addLinkBtn")?.addEventListener("click", () => {
    const box = $("#editExtraLinks");
    if (box.children.length >= 5) { toast("Up to 5 extra links."); return; }
    box.appendChild(extraRow());
    box.lastChild.querySelector("input")?.focus();
  });
  $("#editProfileClose")?.addEventListener("click", () => showView("profile"));
  $("#removeAvatarBtn")?.addEventListener("click", () => requireSignIn(async () => {
    if (!user?.avatarUrl) { toast("No profile photo to remove."); return; }
    await persistProfile({ avatarUrl: "" });
    setAvatar($("#editAvatar"), user); setAvatar($("#profileAvatar"), user);
    toast("Profile photo removed.");
  }));
  $("#saveProfileBtn")?.addEventListener("click", () => {
    const vals = ["#editLinkMusic","#editLinkBrand","#editLinkStore"]
      .map((id) => $(id).value.trim());
    const extra = [...document.querySelectorAll(".extra-link-input")]
      .map((i) => i.value.trim()).filter(Boolean);
    const bad = [...vals, ...extra].find((v) => v && !/^https?:\/\/\S+$/.test(v));
    if (bad) { $("#editProfileStatus").textContent = "Links must start with https://"; return; }
    store.set("profileLinks", { music: vals[0], brand: vals[1], store: vals[2], extra });
    if (pendingType) store.set("accountType", pendingType);
    renderProfileLinks();
  });
  function renderProfileLinks(){
    let box = $("#profileLinksRow");
    if (!box) {
      box = document.createElement("p"); box.id = "profileLinksRow"; box.className = "profile-links-row";
      $("#profileLink")?.closest("p")?.after(box);
    }
    const l = links(); box.innerHTML = "";
    [["🎵 Music", l.music], ["🏷️ Brand", l.brand], ["🛍️ Store", l.store],
     ...(l.extra || []).map((v) => ["🔗 Link", v])].forEach(([label, url]) => {
      if (!url) return;
      const a = document.createElement("a"); a.href = url; a.target = "_blank";
      a.rel = "noopener"; a.textContent = label; box.appendChild(a);
    });
    box.hidden = !box.children.length;
  }
  const showV39 = showView;
  showView = function(name){
    showV39(name);
    if (name === "editProfile") { fillEditProfile(); fillEditExtras(); }
    if (name === "profile") renderProfileLinks();
  };
  console.info("KwikTok v40 — Edit profile exact old overlay, links + account type pills.");
})();

console.info("KwikTok v42 — Profile top-right message + settings gear side by side, visible and clickable.");


/* ===== v43 Settings TikTok-orderly + all old features, search, honest rows ===== */
(function v43(){
  const view = $("#settingsView"); if (!view) return;
  /* Move injected v32 extra groups into their TikTok-order sections */
  const targets = [["Account type", "#acctExtra"], ["Privacy & interactions", "#privacyExtra"],
    ["Playback, data", "#playbackExtra"], ["Help", "#helpExtra"]];
  [...view.querySelectorAll(":scope > div > h3")].forEach((h) => {
    const t = targets.find(([k]) => h.textContent.includes(k));
    if (!t) return;
    const dest = $(t[1]); if (!dest) return;
    const list = h.nextElementSibling;
    dest.appendChild(h); if (list) dest.appendChild(list);
  });
  const go = (v) => () => requireSignIn(() => showView(v));
  const wire = (id, fn) => $("#"+id)?.addEventListener("click", fn);
  wire("toolPersonal", () => requireSignIn(() => showView("editProfile")));
  wire("toolCreator", go("studio"));
  wire("toolBusiness", go("shop"));
  wire("toolAssets", () => { showView("profile"); document.querySelector('[data-ptab="sounds"]')?.click(); });
  wire("toolStudio", go("studio"));
  wire("managePostsBtn", () => { showView("profile"); document.querySelector('[data-ptab="videos"]')?.click(); });
  wire("liveNotifBtn", () => $("#notifSettings")?.scrollIntoView({ behavior: "smooth" }));
  wire("familyPairingBtn", () => toast("Family pairing: parent links a teen account with a code — teen safety stays on until 18. Code linking is not live yet."));
  wire("ordersBtn", go("shop"));
  wire("monetizationBtn", go("wallet"));
  wire("payoutsBtn", () => toast("Payouts open when a payment provider connects — earnings stay in Wallet, no fake payout."));
  wire("creatorMusicBtn", () => showView("sounds"));
  wire("creatorEffectsBtn", () => requireSignIn(() => { showView("create"); startCamera(); }));
  wire("loginActivityBtn", () => toast("Login activity: this device session only — server login history is not connected yet."));
  wire("securityPhoneBtn", () => {
    const p = $("#settingsPhone")?.textContent;
    toast(p ? "Phone on file: " + p : "No phone on file — add it in Edit profile / account sign-up.");
  });
  [["connectInstagramBtn","Instagram"],["connectFacebookBtn","Facebook"],["connectPaypalBtn","PayPal"]]
    .forEach(([id, name]) => wire(id, () => toast(name + " is not connected to KwikTok yet — nothing was linked.")));
  /* General: units / region saved on this phone */
  const units = $("#unitsSelect"), region = $("#regionSelect");
  if (units) { units.value = store.get("units", "metric");
    units.addEventListener("change", () => { store.set("units", units.value); toast("Units saved ✓"); }); }
  if (region) { region.value = store.get("region", "");
    region.addEventListener("change", () => { store.set("region", region.value);
      toast(region.value === "US" ? "Region: United States 🇺🇸"
        : "Region saved ✓"); }); }
  /* Accessibility: larger text on this phone */
  const lt = $("#largeTextBtn");
  const applyLt = () => { const on = !!store.get("largeText", false);
    document.body.classList.toggle("large-text", on);
    if (lt) { lt.textContent = on ? "On" : "Off"; lt.setAttribute("aria-pressed", String(on)); } };
  lt?.addEventListener("click", () => { store.set("largeText", !store.get("largeText", false)); applyLt(); });
  applyLt();
  /* Search settings: filter rows + headings, real filtering */
  const search = $("#settingsSearch");
  search?.addEventListener("input", () => {
    const q = search.value.trim().toLowerCase();
    let any = false;
    view.querySelectorAll(".settings-top-row").forEach((b) => {
      const hit = !q || b.textContent.toLowerCase().includes(q);
      b.hidden = !hit; if (hit) any = true;
    });
    view.querySelectorAll("li").forEach((li) => {
      const hay = (li.textContent + " " + (li.dataset.keywords || "")).toLowerCase();
      const hit = !q || hay.includes(q);
      li.hidden = !hit; if (hit) any = true;
    });
    view.querySelectorAll("h3.settings-head, #acctExtra h3, #privacyExtra h3, #playbackExtra h3, #helpExtra h3")
      .forEach((h) => {
        let el = h.nextElementSibling, visible = !q;
        while (el && el.tagName !== "H3" && !el.classList.contains("settings-head")) {
          if (el.querySelector?.("li:not([hidden])") || (el.tagName === "LI" && !el.hidden)) visible = true;
          el = el.nextElementSibling;
          if (el && el.tagName === "H3") break;
        }
        h.hidden = !visible;
      });
    const nr = $("#settingsNoResults"); if (nr) nr.hidden = any || !q;
  });
  console.info("KwikTok v43 — Settings TikTok-orderly, search, all old features, sign out bottom.");
})();

/* ===== v44 Settings top exact TikTok screenshot + KwikTok Minis playable ===== */
(function v44(){
  const grid = document.querySelector("#settingsMenuGrid");
  if (!grid || grid.dataset.v44) return;
  grid.dataset.v44 = "1";
  const go = (v) => () => requireSignIn(() => showView(v));
  const icon = (p) => `<svg class="set-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
  const I = {
    wallet: '<svg class="set-ico wallet-ico" viewBox="0 0 48 48" aria-hidden="true" focusable="false"><defs><linearGradient id="mg6" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff3b0"/><stop offset=".5" stop-color="#d4af37"/><stop offset="1" stop-color="#9a7b1e"/></linearGradient><linearGradient id="ml6" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b2620"/><stop offset="1" stop-color="#070707"/></linearGradient></defs><rect x="13" y="4.5" width="24" height="16" rx="2.5" fill="url(#mg6)" stroke="#7a5f14" stroke-width="1"/><rect x="13" y="8" width="24" height="3.2" fill="#4a0013"/><rect x="16.5" y="14" width="5.5" height="4" rx="1" fill="#141210" opacity=".8"/><rect x="5" y="18" width="38" height="24" rx="4" fill="url(#ml6)" stroke="url(#mg6)" stroke-width="1.8"/><path d="M5 27.5 H43" stroke="#d4af37" stroke-width="1.3" opacity=".75"/><circle cx="36.5" cy="34.5" r="2.4" fill="url(#mg6)"/></svg>',
    clock: icon('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),
    offline: icon('<path d="M7 18a4.5 4.5 0 1 1 .6-8.96A6 6 0 0 1 19 11a3.5 3.5 0 0 1-1 6.83"/><path d="M12 12v7M8.5 15.5 12 19l3.5-3.5"/>'),
    qr: icon('<rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="4" y="14" width="6" height="6" rx="1"/><path d="M14 14h3v3h-3zM20 14v.01M14 20v.01M18 18h2v2h-2z"/>'),
    minis: icon('<path d="M12 3l7.8 4.5v9L12 21l-7.8-4.5v-9z"/><path d="M12 12l7.8-4.5M12 12v9M12 12L4.2 7.5"/>'),
    store: icon('<path d="M4 7l1.2-3h13.6L20 7M4 7h16M4 7v3a2.5 2.5 0 0 0 5 0 2.5 2.5 0 0 0 5 0 2.5 2.5 0 0 0 5 0V7M5.5 13.5V20h13v-6.5"/>'),
    studio: icon('<circle cx="10" cy="8" r="3.5"/><path d="M4 20c.8-3.2 3-4.8 6-4.8 1.2 0 2.3.3 3.2.8M17.5 14.5l.9 1.9 2.1.3-1.5 1.5.35 2.1-1.85-1-1.85 1 .35-2.1-1.5-1.5 2.1-.3z"/>'),
    bulb: icon('<path d="M9 18h6M10 21h4M12 3a6 6 0 0 1 3.5 10.9c-.7.5-1 1.2-1 2.1h-5c0-.9-.3-1.6-1-2.1A6 6 0 0 1 12 3zM18.5 4.5l.7-.7M5.5 4.5l-.7-.7"/>'),
    flame: icon('<path d="M12 21c-4 0-6.5-2.6-6.5-6.2 0-2.6 1.6-4.6 3-6.3.4 1 1 1.8 2 2.3C10.3 8 11 5 13.5 3c-.2 3 .8 4.6 2 6.2 1.1 1.5 2 3 2 5C17.5 18.4 15.5 21 12 21z"/>'),
    gear: icon('<circle cx="12" cy="12" r="3.2"/><path d="M12 2.8v3M12 18.2v3M2.8 12h3M18.2 12h3M5.5 5.5l2.1 2.1M16.4 16.4l2.1 2.1M18.5 5.5l-2.1 2.1M7.6 16.4l-2.1 2.1"/>'),
  };
  const head = (t) => { const h = document.createElement("h3");
    h.className = "settings-group-head"; h.textContent = t; return h; };
  const row = (ico, label, fn, kw) => { const b = document.createElement("button");
    b.type = "button"; b.className = "set-row settings-top-row settings-shot-row";
    b.dataset.keywords = kw || label.toLowerCase();
    b.innerHTML = `${ico}<span class="set-label">${label}</span><span class="chev">›</span>`;
    b.addEventListener("click", fn); return b; };
  const divider = () => { const d = document.createElement("div"); d.className = "settings-divider"; return d; };

  const games = [
    { id:"ball", name:"Ball Loop", art:"🌀", cls:"mini-ball", sub:"Tap to loop the hoops" },
    { id:"brain", name:"Brain Fun", art:"🧠", cls:"mini-brain", sub:"Quick maths, 60 seconds" },
    { id:"wheel", name:"Wheel Merge", art:"🛞", cls:"mini-wheel", sub:"Spin, slide, merge tiles" },
    { id:"tap", name:"Future Tap", art:"🚀", cls:"mini-tap", sub:"Tap the orbs, 30 seconds" },
  ];
  const tiles = document.createElement("div"); tiles.className = "minis-tiles";
  games.forEach((g) => { const b = document.createElement("button"); b.type = "button";
    b.className = "mini-tile"; b.dataset.game = g.id; b.setAttribute("aria-label", "Play " + g.name);
    b.innerHTML = `<span class="mini-art ${g.cls}">${g.art}</span><span class="mini-name">${g.name}</span>`;
    b.addEventListener("click", () => openMini(g)); tiles.appendChild(b); });

  grid.replaceChildren(
    head("Assets"),
    row(I.wallet, "Balance", go("wallet"), "balance wallet coins money assets"),
    divider(),
    head("Personal tools"),
    row(I.clock, "Activity center", go("studio"), "activity center analytics personal tools"),
    row(I.offline, "Offline videos", () => { showView("profile");
      document.querySelector('[data-ptab="saved"]')?.click(); }, "offline videos saved downloads personal tools"),
    row(I.qr, "Your QR code", () => openShareProfile(), "your qr code share profile personal tools"),
    row(I.minis, "KwikTok Minis", () => openMini(games[0]), "kwiktok minis games ball loop brain fun wheel merge future tap personal tools"),
    tiles,
    divider(),
    head("Creation & business tools"),
    row(I.store, "Business Suite", go("shop"), "business suite shop seller creation business tools"),
    row(I.studio, "KwikTok Studio", go("studio"), "kwiktok studio creator analytics creation business tools"),
    row(I.bulb, "Creator Search Insights", go("studio"), "creator search insights trending creation business tools"),
    row(I.flame, "Promote", () => toast("Promote opens when the payment provider connects — no fake spend."),
      "promote ads boost creation business tools"),
    divider(),
    row(I.gear, "Settings and privacy", () =>
      document.querySelector("#settingsAccountHead")?.scrollIntoView({ behavior:"smooth" }),
      "settings and privacy account security"),
  );

  /* Search: hide group headings / tiles / dividers with no matching row */
  document.querySelector("#settingsSearch")?.addEventListener("input", (e) => {
    const q = e.target.value.trim().toLowerCase();
    grid.querySelectorAll(".settings-shot-row").forEach((b) => {
      b.hidden = !!q && !(b.textContent + " " + (b.dataset.keywords || "")).toLowerCase().includes(q); });
    tiles.hidden = !!q && !("kwiktok minis games ball loop brain fun wheel merge future tap".includes(q));
    let group = [];
    const flush = () => { const vis = group.some((el) => el.classList.contains("settings-shot-row") && !el.hidden)
        || (group.includes(tiles) && !tiles.hidden);
      group.forEach((el) => { if (el.classList.contains("settings-group-head") ||
        el.classList.contains("settings-divider")) el.hidden = !!q && !vis; }); group = []; };
    [...grid.children].forEach((el) => { if (el.classList.contains("settings-group-head")) flush();
      group.push(el); });
    flush();
  });

  /* ---- KwikTok Minis overlay: 4 real playable mini games, best score saved on phone ---- */
  let overlay = null, cleanup = null;
  function openMini(game) {
    closeMini();
    overlay = document.createElement("div"); overlay.id = "minisOverlay"; overlay.className = "minis-overlay";
    overlay.setAttribute("role", "dialog"); overlay.setAttribute("aria-label", game.name);
    overlay.innerHTML = `<div class="minis-head">
        <button type="button" class="minis-back" aria-label="Back">←</button>
        <div><strong>${game.art} ${game.name}</strong><div class="muted small">${game.sub}</div></div>
        <div class="minis-score">Score <strong id="miniScore">0</strong><div class="muted small" id="miniBest"></div></div>
      </div>
      <div class="minis-switch">${games.map((g) =>
        `<button type="button" data-mini="${g.id}" class="${g.id === game.id ? "active" : ""}">${g.art} ${g.name}</button>`).join("")}</div>
      <div class="minis-stage" id="miniStage"></div>
      <p class="muted small minis-note" id="miniNote"></p>`;
    document.body.appendChild(overlay);
    overlay.querySelector(".minis-back").addEventListener("click", closeMini);
    overlay.querySelectorAll("[data-mini]").forEach((b) => b.addEventListener("click", () =>
      openMini(games.find((g) => g.id === b.dataset.mini))));
    const best = store.get("miniBest:" + game.id, 0);
    overlay.querySelector("#miniBest").textContent = best ? "Best " + best : "";
    const setScore = (n) => { const el = overlay?.querySelector("#miniScore"); if (el) el.textContent = n;
      if (n > store.get("miniBest:" + game.id, 0)) { store.set("miniBest:" + game.id, n);
        const b = overlay?.querySelector("#miniBest"); if (b) b.textContent = "Best " + n; } };
    const note = (t) => { const el = overlay?.querySelector("#miniNote"); if (el) el.textContent = t; };
    const stage = overlay.querySelector("#miniStage");
    cleanup = ({ ball: playBall, brain: playBrain, wheel: playWheel, tap: playTap })[game.id](stage, setScore, note);
  }
  function closeMini() { if (cleanup) { try { cleanup(); } catch {} cleanup = null; }
    overlay?.remove(); overlay = null; }

  function playBall(stage, setScore, note) {
    note("Tap / click / press Space to bounce. Fly through the middle of every hoop — miss one and the loop ends.");
    const cv = document.createElement("canvas"); cv.width = 340; cv.height = 430; cv.className = "mini-canvas";
    stage.appendChild(cv); const x = cv.getContext("2d");
    let y = 200, vy = 0, score = 0, over = false, raf = 0, frame = 0;
    let hoops = [{ hx: 340, cy: 200, passed: false }];
    const bounce = () => { if (over) return; vy = -7.5; };
    const key = (e) => { if (e.code === "Space") { e.preventDefault(); bounce(); } };
    cv.addEventListener("pointerdown", bounce); addEventListener("keydown", key);
    const again = document.createElement("button"); again.type = "button"; again.className = "chip";
    again.textContent = "↻ Play again"; again.hidden = true;
    again.addEventListener("click", () => { y = 200; vy = 0; score = 0; over = false; frame = 0;
      hoops = [{ hx: 340, cy: 200, passed: false }]; again.hidden = true; setScore(0); loop(); });
    stage.appendChild(again);
    function loop() {
      if (over) return;
      frame++; vy += 0.42; y += vy;
      if (y > 414) { y = 414; vy = 0; } if (y < 16) { y = 16; vy = 0; }
      const speed = 2.4 + Math.min(2.2, score * 0.15);
      hoops.forEach((h) => h.hx -= speed);
      if (hoops[hoops.length - 1].hx < 170)
        hoops.push({ hx: 370, cy: 70 + Math.random() * 290, passed: false });
      hoops = hoops.filter((h) => h.hx > -40);
      for (const h of hoops) if (!h.passed && h.hx < 80) { h.passed = true;
        if (Math.abs(y - h.cy) <= 52) { score++; setScore(score); }
        else { over = true; note("Loop ended at " + score + " — tap Play again, bredrin."); again.hidden = false; } }
      x.clearRect(0, 0, 340, 430);
      const bg = x.createLinearGradient(0, 0, 0, 430); bg.addColorStop(0, "#101828"); bg.addColorStop(1, "#000");
      x.fillStyle = bg; x.fillRect(0, 0, 340, 430);
      hoops.forEach((h) => { x.strokeStyle = "#25f4ee"; x.lineWidth = 7;
        x.beginPath(); x.arc(h.hx, h.cy, 58, 0, Math.PI * 2); x.stroke();
        x.strokeStyle = "rgba(254,44,85,.85)"; x.lineWidth = 3;
        x.beginPath(); x.arc(h.hx, h.cy, 66, 0, Math.PI * 2); x.stroke(); });
      const g = x.createRadialGradient(72, y - 6, 3, 80, y, 18);
      g.addColorStop(0, "#fff"); g.addColorStop(0.45, "#ffd93d"); g.addColorStop(1, "#fe2c55");
      x.fillStyle = g; x.beginPath(); x.arc(80, y, 16, 0, Math.PI * 2); x.fill();
      if (!over) raf = requestAnimationFrame(loop);
    }
    loop();
    return () => { cancelAnimationFrame(raf); removeEventListener("keydown", key); };
  }

  function playBrain(stage, setScore, note) {
    note("Answer as many as you can in 60 seconds. Streaks earn bonus points.");
    let score = 0, streak = 0, left = 60, timer = 0, answer = 0;
    const q = document.createElement("div"); q.className = "mini-question";
    const opts = document.createElement("div"); opts.className = "mini-opts";
    const time = document.createElement("div"); time.className = "mini-timer";
    const again = document.createElement("button"); again.type = "button"; again.className = "chip";
    again.textContent = "↻ Play again"; again.hidden = true;
    stage.append(time, q, opts, again);
    const next = () => { const op = ["+", "−", "×"][Math.floor(Math.random() * 3)];
      let a = 2 + Math.floor(Math.random() * 28), b = 2 + Math.floor(Math.random() * 28);
      if (op === "×") { a = 2 + Math.floor(Math.random() * 11); b = 2 + Math.floor(Math.random() * 11); }
      if (op === "−" && b > a) [a, b] = [b, a];
      answer = op === "+" ? a + b : op === "−" ? a - b : a * b;
      q.textContent = `${a} ${op} ${b} = ?`;
      const set = new Set([answer]);
      while (set.size < 3) set.add(answer + [1, -1, 2, -2, 10, -10][Math.floor(Math.random() * 6)]);
      opts.replaceChildren(...[...set].sort(() => Math.random() - 0.5).map((n) => {
        const btn = document.createElement("button"); btn.type = "button"; btn.className = "mini-opt";
        btn.textContent = n;
        btn.addEventListener("click", () => { if (left <= 0) return;
          if (n === answer) { streak++; score += 10 + Math.min(20, streak * 2); btn.classList.add("good"); }
          else { streak = 0; score = Math.max(0, score - 5); btn.classList.add("bad"); }
          setScore(score); setTimeout(next, 180); });
        return btn; })); };
    const start = () => { score = 0; streak = 0; left = 60; again.hidden = true; setScore(0);
      time.textContent = "⏱ 60s"; next(); clearInterval(timer);
      timer = setInterval(() => { left--; time.textContent = "⏱ " + Math.max(0, left) + "s";
        if (left <= 0) { clearInterval(timer); q.textContent = "Time! Score " + score + " 🧠";
          opts.replaceChildren(); again.hidden = false; } }, 1000); };
    again.addEventListener("click", start); start();
    return () => clearInterval(timer);
  }

  function playWheel(stage, setScore, note) {
    note("Spin drops a tile on the wheel board. Slide with the arrows — equal tiles merge and score. Fill the board and it ends.");
    let board = Array(9).fill(0), score = 0;
    const gridEl = document.createElement("div"); gridEl.className = "mini-grid";
    const spin = document.createElement("button"); spin.type = "button"; spin.className = "chip";
    spin.textContent = "🎡 Spin — drop tile";
    const dirs = document.createElement("div"); dirs.className = "mini-dirs";
    const again = document.createElement("button"); again.type = "button"; again.className = "chip";
    again.textContent = "↻ New board"; again.hidden = true;
    stage.append(gridEl, spin, dirs, again);
    const draw = () => gridEl.replaceChildren(...board.map((v) => { const d = document.createElement("div");
      d.className = "mini-cell" + (v ? " v" + Math.min(256, v) : ""); d.textContent = v || ""; return d; }));
    const empty = () => board.map((v, i) => v ? -1 : i).filter((i) => i >= 0);
    const drop = () => { const e = empty(); if (!e.length) return false;
      board[e[Math.floor(Math.random() * e.length)]] = Math.random() < 0.8 ? 2 : 4; draw(); return true; };
    const slide = (dir) => { let moved = false;
      const lines = dir === "left" || dir === "right" ? [[0,1,2],[3,4,5],[6,7,8]]
        : [[0,3,6],[1,4,7],[2,5,8]];
      lines.forEach((line) => { const idx = (dir === "right" || dir === "down") ? [...line].reverse() : line;
        const vals = idx.map((i) => board[i]).filter(Boolean); const out = [];
        for (let i = 0; i < vals.length; i++) if (vals[i] === vals[i + 1]) {
          out.push(vals[i] * 2); score += vals[i] * 2; i++; } else out.push(vals[i]);
        idx.forEach((cell, k) => { const v = out[k] || 0;
          if (board[cell] !== v) moved = true; board[cell] = v; }); });
      if (moved) { setScore(score); drop(); }
      if (!empty().length && !board.some((v, i) => (i % 3 < 2 && board[i + 1] === v) ||
          (i < 6 && board[i + 3] === v))) { note("Board full — final score " + score + " 🛞"); again.hidden = false; }
      draw(); };
    [["←","left"],["↑","up"],["↓","down"],["→","right"]].forEach(([label, dir]) => {
      const b = document.createElement("button"); b.type = "button"; b.className = "mini-dir";
      b.textContent = label; b.setAttribute("aria-label", "Slide " + dir);
      b.addEventListener("click", () => slide(dir)); dirs.appendChild(b); });
    spin.addEventListener("click", () => { spin.classList.remove("spinning"); void spin.offsetWidth;
      spin.classList.add("spinning"); if (!drop()) note("Board full — slide to merge, or start a new board."); });
    const start = () => { board = Array(9).fill(0); score = 0; setScore(0); again.hidden = true;
      drop(); drop(); draw(); };
    again.addEventListener("click", start); start();
    return () => {};
  }

  function playTap(stage, setScore, note) {
    note("Tap every glowing orb before it fades. 30 seconds — they get faster.");
    let score = 0, left = 30, timer = 0, spawnT = 0, playing = true;
    const field = document.createElement("div"); field.className = "mini-field";
    const time = document.createElement("div"); time.className = "mini-timer";
    const again = document.createElement("button"); again.type = "button"; again.className = "chip";
    again.textContent = "↻ Play again"; again.hidden = true;
    stage.append(time, field, again);
    const spawn = () => { if (!playing) return;
      const orb = document.createElement("button"); orb.type = "button"; orb.className = "mini-orb";
      orb.textContent = ["🚀","⭐","🪐","☄️"][Math.floor(Math.random() * 4)];
      orb.style.left = (4 + Math.random() * 78) + "%"; orb.style.top = (4 + Math.random() * 74) + "%";
      orb.addEventListener("pointerdown", (e) => { e.stopPropagation(); if (!playing) return;
        score += 10; setScore(score); orb.remove(); spawn(); });
      field.appendChild(orb);
      setTimeout(() => orb.remove(), Math.max(650, 1500 - score * 4));
      spawnT = setTimeout(spawn, Math.max(420, 950 - score * 3)); };
    const start = () => { score = 0; left = 30; playing = true; again.hidden = true; setScore(0);
      field.replaceChildren(); time.textContent = "⏱ 30s"; clearInterval(timer); clearTimeout(spawnT); spawn();
      timer = setInterval(() => { left--; time.textContent = "⏱ " + Math.max(0, left) + "s";
        if (left <= 0) { playing = false; clearInterval(timer); clearTimeout(spawnT);
          field.replaceChildren(); time.textContent = "Time! Score " + score + " 🚀"; again.hidden = false; } }, 1000); };
    again.addEventListener("click", start); start();
    return () => { playing = false; clearInterval(timer); clearTimeout(spawnT); };
  }
  console.info("KwikTok v44 — Settings top exact TikTok screenshot, KwikTok Minis playable.");
})();

/* ===== v45 Founder/Staff Settings + Verification Review + private ID docs =====
   Founder Controls (founder), Staff Controls (staff/manager/founder),
   Verification Review queue approve/decline — founder or staff with verify
   permission only (backend RLS/RPC enforces). Users apply in Settings with a
   private passport / driver's license / ID card upload (private bucket,
   signed URLs for reviewers only, never public). Approval = eligibility
   only; Blue-K badge still opens at 5,000 followers for everybody. */
(function v45(){
  const adminView = $("#adminView"), settingsView = $("#settingsView");
  if (!adminView || !settingsView || adminView.dataset.v45) return;
  adminView.dataset.v45 = "1";
  const canVerify = () => myStaff?.role === "founder" || !!myStaff?.permissions?.verify;
  const isFounder45 = () => myStaff?.role === "founder";
  const DOC_LABEL = { passport: "🛂 Passport", drivers_license: "🪪 Driver's license", id_card: "🪪 ID card" };

  /* --- Settings rows: Founder Controls / Staff Controls / Verification Review --- */
  const adminUl = $("#settingsAdmin")?.closest("ul");
  const mkRow = (id, label, keywords) => {
    const li = document.createElement("li");
    li.dataset.keywords = keywords; li.hidden = true; li.id = id + "Li";
    li.innerHTML = `<button class="set-row" id="${id}" type="button">${label} <span class="chev">›</span></button>`;
    adminUl?.appendChild(li); return li;
  };
  const founderLi = mkRow("founderControlsBtn", "👑 Founder Controls", "founder controls admin staff verification");
  const staffLi = mkRow("staffControlsBtn", "🛡️ Staff Controls", "staff controls support verification");
  const reviewLi = mkRow("verificationReviewBtn", "✅ Verification Review", "verification review approve decline identity passport");

  /* --- Apply for verification (Settings → Account, under Verification tiers) --- */
  const tiersLi = [...settingsView.querySelectorAll("li")].find(li => li.textContent.includes("Verification tiers"));
  const applyLi = document.createElement("li");
  applyLi.dataset.keywords = "apply verification verified blue k passport id license";
  applyLi.innerHTML = `
    <button class="set-row" id="applyVerificationBtn" type="button">✅ Apply for verification <span class="chev">›</span></button>
    <div id="applyVerificationBox" hidden>
      <p class="muted small" id="applyVerificationStatus">Founder/Staff review your application.
        Approval means you are eligible — the Blue-K badge still opens at 5,000 followers.</p>
      <label>Account type <select id="applyVerifType">
        <option>Creator</option><option>Artist</option><option>Business</option><option>Personal</option></select></label>
      <label>Why should you be verified? <textarea id="applyVerifReason" rows="3" maxlength="1000"
        placeholder="Tell us who you are and what you create"></textarea></label>
      <label>Links (music, brand, store, press) <input id="applyVerifLinks" type="text" maxlength="1000"
        placeholder="https://…"></label>
      <label>Identity document <select id="applyVerifDocType">
        <option value="passport">🛂 Passport</option>
        <option value="drivers_license">🪪 Driver's license</option>
        <option value="id_card">🪪 ID card</option></select></label>
      <label>Upload document (photo or PDF, private)
        <input id="applyVerifDoc" type="file" accept="image/*,.pdf"></label>
      <p class="muted small">🔒 Your document is stored privately. Only the Founder and Staff
        with verify permission can view it for review — it is never public.</p>
      <button id="applyVerifSubmit" class="primary" type="button">Submit application</button>
    </div>`;
  tiersLi?.after(applyLi);
  $("#applyVerificationBtn").addEventListener("click", () => {
    const box = $("#applyVerificationBox"); box.hidden = !box.hidden;
    if (!box.hidden) loadMyApplication();
  });
  async function loadMyApplication() {
    const st = $("#applyVerificationStatus"); if (!st) return;
    if (!authUser || !kwiktokSupabase) { st.textContent = "Sign in first, then apply for verification."; return; }
    try {
      const { data, error } = await kwiktokSupabase.from("verification_applications")
        .select("status,review_note,created_at").eq("user_id", authUser.id)
        .order("created_at", { ascending: false }).limit(1).maybeSingle();
      if (error) throw error;
      if (!data) return;
      st.textContent = data.status === "pending" ? "⏳ Application pending — Founder/Staff will review it."
        : data.status === "approved" ? "✅ Approved — you are verification eligible. Blue-K badge opens at 5,000 followers."
        : "❌ Declined" + (data.review_note ? ": " + data.review_note : "") + " — you can apply again below.";
      $("#applyVerifSubmit").disabled = data.status !== "declined";
    } catch { /* backend update may still be needed; form stays usable */ }
  }
  $("#applyVerifSubmit").addEventListener("click", async () => {
    if (!authUser || !kwiktokSupabase) { requireSignIn(() => {}); return; }
    const file = $("#applyVerifDoc").files?.[0];
    if (!file) { toast("Upload your passport, driver's license, or ID card first."); return; }
    if (file.size > 10 * 1024 * 1024) { toast("Document too large — 10 MB max."); return; }
    const btn = $("#applyVerifSubmit"); btn.disabled = true; btn.textContent = "Uploading privately…";
    const safe = file.name.replace(/[^A-Za-z0-9._-]/g, "_").slice(-80);
    const path = authUser.id + "/" + Date.now() + "-" + safe;
    try {
      const up = await kwiktokSupabase.storage.from("verification-docs")
        .upload(path, file, { contentType: file.type || "application/octet-stream", upsert: false });
      if (up.error) throw up.error;
      const { data, error } = await kwiktokSupabase.rpc("apply_verification", {
        p_account_type: $("#applyVerifType").value,
        p_reason: $("#applyVerifReason").value.trim(),
        p_links: $("#applyVerifLinks").value.trim(),
        p_document_type: $("#applyVerifDocType").value,
        p_document_path: path });
      if (error) { await kwiktokSupabase.storage.from("verification-docs").remove([path]).catch(() => {}); throw error; }
      toast(data?.status === "approved" ? "✅ Already approved — Blue-K at 5,000 followers."
        : "⏳ Application sent — pending Founder/Staff review.");
      loadMyApplication();
    } catch (e) {
      toast("Could not apply yet: " + (e.message || e) + " (verification database update may still be needed)");
    } finally { btn.disabled = false; btn.textContent = "Submit application"; }
  });

  /* --- Admin: Founder Controls / Staff Controls / Verification Review queue --- */
  const panel = document.createElement("div"); panel.id = "v45Panel";
  panel.innerHTML = `
    <div id="founderControls" hidden>
      <h3>👑 Founder Controls</h3>
      <p class="muted small">Announcements, staff access and verification decisions — Founder only.</p>
      <button class="chip" id="fcAnnouncement" type="button">📣 Announcement</button>
      <button class="chip" id="fcStaff" type="button">🛡️ Staff manager</button>
      <button class="chip" id="fcReview" type="button">✅ Verification Review</button>
    </div>
    <div id="staffControls" hidden>
      <h3>🛡️ Staff Controls</h3>
      <p class="muted small">Support and verification review only — staff cannot change the app, data or settings.</p>
      <button class="chip" id="scSupport" type="button">🎧 Support Inbox</button>
      <button class="chip" id="scReview" type="button">✅ Verification Review</button>
    </div>
    <div id="verificationReview" hidden>
      <h3>✅ Verification Review</h3>
      <p class="muted small">Approve = verification eligible. Blue-K badge still opens at 5,000 followers — nobody is verified under 5,000.
        ID documents are private; view opens a short-lived private link.</p>
      <button class="chip" id="verifRefresh" type="button">↻ Refresh queue</button>
      <label>Show <select id="verifFilter"><option value="pending">Pending</option>
        <option value="all">All</option><option value="approved">Approved</option>
        <option value="declined">Declined</option></select></label>
      <div id="verifQueue"></div>
    </div>`;
  adminView.insertBefore(panel, $("#staffManager") || null);
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  $("#fcAnnouncement").addEventListener("click", () => { $("#adminAnnouncement")?.focus(); scrollTo("adminAnnouncement"); });
  $("#fcStaff").addEventListener("click", () => scrollTo("staffManager"));
  $("#fcReview").addEventListener("click", () => scrollTo("verificationReview"));
  $("#scReview").addEventListener("click", () => scrollTo("verificationReview"));
  $("#scSupport").addEventListener("click", () => openSupport());
  $("#verifRefresh").addEventListener("click", loadQueue);
  $("#verifFilter").addEventListener("change", loadQueue);

  function gateAdmin() {
    const founder = isFounder45();
    // Non-founder staff see Staff Controls + queue only, never owner tools.
    [$("#adminAnnouncement")?.closest("label"), $("#adminPublishAnnouncement"),
     $("#staffManager")].forEach(el => { if (el) el.hidden = !founder; });
    adminView.querySelectorAll("h3").forEach(h => {
      if (["Reports", "Videos"].includes(h.textContent.trim())) h.hidden = !founder; });
    ["#reportList", "#adminVideoList"].forEach(s => { const el = $(s); if (el) el.hidden = !founder; });
    $("#founderControls").hidden = !founder;
    $("#staffControls").hidden = !myStaff || founder;
    $("#verificationReview").hidden = !canVerify();
  }
  function openControls() {
    if (!myStaff) { toast("Founder/Staff only."); return; }
    gateAdmin(); showView("admin");
    if (canVerify()) loadQueue();
  }
  $("#founderControlsBtn").addEventListener("click", openControls);
  $("#staffControlsBtn").addEventListener("click", openControls);
  $("#verificationReviewBtn").addEventListener("click", openControls);
  // Staff with verify permission reach the queue from Admin panel too.
  $("#settingsAdmin")?.addEventListener("click", (e) => {
    if (myStaff && !isFounder45() && canVerify()) { e.stopImmediatePropagation(); openControls(); }
  }, true);

  async function loadQueue() {
    const box = $("#verifQueue"); if (!box || !canVerify()) return;
    box.innerHTML = '<p class="muted">Loading applications…</p>';
    try {
      let q = kwiktokSupabase.from("verification_applications").select("*")
        .order("created_at", { ascending: false }).limit(100);
      const f = $("#verifFilter").value;
      if (f !== "all") q = q.eq("status", f);
      const { data, error } = await q; if (error) throw error;
      box.innerHTML = data?.length ? "" : '<p class="muted">No applications here. 🎉</p>';
      (data || []).forEach(app => box.appendChild(appCard(app)));
    } catch (e) {
      box.innerHTML = '<p class="muted">Queue loads after the verification database update. (' +
        escapeHtml(e.message || e) + ")</p>";
    }
  }
  function appCard(app) {
    const card = document.createElement("div"); card.className = "card";
    const when = app.created_at ? new Date(app.created_at).toLocaleDateString() : "";
    card.innerHTML = `
      <strong>${escapeHtml(app.display_name || app.username || "User")}</strong>
      <span class="muted">@${escapeHtml(app.username || "")} · ${escapeHtml(app.account_type || "")} ·
        ${app.follower_count ?? 0} followers · ${when}</span>
      <p class="muted small">${escapeHtml(app.email || "")}</p>
      ${app.reason ? `<p>${escapeHtml(app.reason)}</p>` : ""}
      ${app.links ? `<p class="muted small">${escapeHtml(app.links)}</p>` : ""}
      <p><strong>${app.status === "pending" ? "⏳ Pending" : app.status === "approved" ? "✅ Approved (eligible)" : "❌ Declined"}</strong>
      ${app.reviewer_email ? `<span class="muted small"> by ${escapeHtml(app.reviewer_email)}</span>` : ""}
      ${app.review_note ? `<span class="muted small"> — ${escapeHtml(app.review_note)}</span>` : ""}</p>`;
    if (app.document_path) {
      const view = document.createElement("button"); view.className = "chip"; view.type = "button";
      view.textContent = "🔒 View " + (DOC_LABEL[app.document_type] || "ID document");
      view.addEventListener("click", async () => {
        const { data, error } = await kwiktokSupabase.storage.from("verification-docs")
          .createSignedUrl(app.document_path, 300);
        if (error || !data?.signedUrl) { toast("Could not open document: " + (error?.message || "no link")); return; }
        window.open(data.signedUrl, "_blank", "noopener");
      });
      card.appendChild(view);
    }
    if (app.status === "pending") {
      const note = document.createElement("input");
      note.type = "text"; note.placeholder = "Review note (optional)"; note.maxLength = 1000;
      card.appendChild(note);
      [["approved", "✅ Approve eligibility"], ["declined", "❌ Decline"]].forEach(([decision, label]) => {
        const b = document.createElement("button"); b.className = "chip"; b.type = "button"; b.textContent = label;
        b.addEventListener("click", async () => {
          if (!confirm(label + " for @" + (app.username || "user") + "?" +
            (decision === "approved" ? "\nBlue-K badge still opens at 5,000 followers." : ""))) return;
          b.disabled = true;
          try {
            const { error } = await kwiktokSupabase.rpc("review_verification",
              { p_id: app.id, p_decision: decision, p_note: note.value.trim() });
            if (error) throw error;
            toast(decision === "approved" ? "✅ Approved — eligible, Blue-K at 5,000." : "❌ Declined.");
            loadQueue();
          } catch (e) { toast("Review failed: " + (e.message || e)); b.disabled = false; }
        });
        card.appendChild(b);
      });
    }
    return card;
  }

  /* Visibility follows sign-in/staff load; search still filters rows. */
  function syncRows() {
    founderLi.hidden = !isFounder45();
    staffLi.hidden = !myStaff || isFounder45();
    reviewLi.hidden = !canVerify();
  }
  syncRows(); setInterval(syncRows, 2000);
  console.info("KwikTok v45 — Founder/Staff Controls, Verification Review approve/decline, private ID documents.");
})();

/* ===== v46 Payout gate: verified + provider-connected payout + provider =====
   Withdraw disabled until ALL: verification approved, PayPal/bank connected
   on the provider's secure page, payment provider live. Bank details are
   never collected in the app or chat. */
(function v46(){
  const gate = $("#payoutGate"); if (!gate || gate.dataset.v46) return;
  gate.dataset.v46 = "1";
  async function refreshGate() {
    const v = $("#gateVerified"), p = $("#gatePayout"), pr = $("#gateProvider");
    const btn = $("#withdrawBtn"), amt = $("#withdrawAmount");
    let verified = false, payout = false, provider = false;
    if (authUser && kwiktokSupabase) {
      try {
        const { data, error } = await kwiktokSupabase.rpc("payout_eligibility");
        if (!error && data) { verified = !!data.verified_approved;
          payout = !!data.payout_connected; provider = !!data.provider_live; }
        else throw error || new Error("no data");
      } catch {
        try { // pre-SQL fallback: read own application status only
          const { data } = await kwiktokSupabase.from("verification_applications")
            .select("status").eq("user_id", authUser.id)
            .order("created_at", { ascending: false }).limit(1).maybeSingle();
          verified = data?.status === "approved";
        } catch {}
      }
    }
    if (v) v.textContent = !authUser ? "Sign in first" : verified ? "✅ Approved" : "Not approved yet — apply in Settings";
    if (p) p.textContent = payout ? "✅ Connected" : "Not connected";
    if (pr) pr.textContent = provider ? "✅ Live" : "Not live yet";
    const can = verified && payout && provider;
    if (btn) { btn.disabled = !can;
      btn.textContent = can ? "Withdraw" : "Withdrawals open after verification + payout + provider"; }
    if (amt) amt.disabled = !can;
  }
  $("#connectPayoutBtn")?.addEventListener("click", () =>
    toast("Payout connects on the payment provider's secure page once the provider is live. Never enter bank details in KwikTok or chat."));
  $("#withdrawBtn")?.addEventListener("click", () =>
    toast("Withdraw opens only after verification approval + payout connection + provider live."));
  $("#payoutsBtn")?.addEventListener("click", (e) => {
    e.stopImmediatePropagation(); requireSignIn(() => { showView("wallet"); refreshGate();
      setTimeout(() => $("#payoutGate")?.scrollIntoView({ behavior: "smooth" }), 150); });
  }, true);
  const walletBtns = document.querySelectorAll("[data-view='wallet'], #settingsWallet, #profileWalletBtn");
  walletBtns.forEach(b => b.addEventListener("click", () => setTimeout(refreshGate, 300)));
  refreshGate(); setInterval(refreshGate, 30000);
  console.info("KwikTok v46 — payout gate: verification approved + provider payout + provider live, no bank details in app.");
})();

/* ===== v47 Settings trim: screenshot top + essentials only =====
   Removed duplicates/extras/clutter: Tools section (dup of top), Record/
   Upload/People, duplicate privacy/playback/help groups, test-call demo,
   interests chips, duplicate Child Safety/Orders/Studio/Language/Support
   rows, About logo/text. Kept: exact TikTok screenshot top, then Account,
   Privacy, Security, Notifications, Content, LIVE, Family, Orders, Wallet,
   Creator, Connected, Accessibility, General, Support, Policies, About,
   Admin, Switch account, Sign out. */
(function v47(){
  const view = $("#settingsView"); if (!view || view.dataset.v47) return;
  view.dataset.v47 = "1";
  const kill = (el) => el?.remove();
  const killRow = (id) => kill(document.getElementById(id)?.closest("li"));
  /* Tools section duplicates the screenshot top */
  const toolsHead = $("#settingsAccountHead");
  const accountHead = [...view.querySelectorAll("h3.settings-head")]
    .find(h => h.textContent.includes("Account"));
  if (accountHead) accountHead.id = "settingsAccountHead";
  kill(toolsHead?.nextElementSibling); kill(toolsHead);
  /* Account clutter (Create tab / Profile already cover these) */
  ["settingsPeople", "settingsRecord", "settingsUpload"].forEach(killRow);
  /* Account-type extra: keep type + age safety, drop dup verification/policy */
  document.querySelectorAll("#acctExtra li").forEach(li => {
    if (/^Verification/.test(li.textContent.trim()) ||
        li.querySelector('a[href="child-safety-standards.html"]')) kill(li);
  });
  const acctH = document.querySelector("#acctExtra h3");
  if (acctH) acctH.textContent = "👤 Account type";
  /* Privacy extra: keep only unique interaction toggles, no sub-heading */
  document.querySelectorAll("#privacyExtra [data-pref]").forEach(b => {
    if (["privateDefault", "dmFollowersOnly", "allowDownload"].includes(b.dataset.pref))
      kill(b.closest("li"));
  });
  kill(document.querySelector("#privacyExtra h3"));
  /* Playback extra: keep captions + data saver only */
  document.querySelectorAll("#playbackExtra [data-pref]").forEach(b => {
    if (!["captions", "dataSaver"].includes(b.dataset.pref)) kill(b.closest("li"));
  });
  ["freeSpaceBtn", "deactivateBtn", "sellerBtn"].forEach(killRow);
  kill(document.querySelector("#playbackExtra h3"));
  /* Help extra duplicates Support section */
  kill($("#helpExtra"));
  /* Notifications / Content clutter */
  killRow("testVoiceCallBtn");
  kill($("#interestChips"));
  [...view.querySelectorAll("p.muted.small")].forEach(p => {
    if (p.textContent.startsWith("Interests (saved")) kill(p);
  });
  /* Duplicate rows elsewhere */
  killRow("ordersBtn");            // Shop & orders covers it
  killRow("settingsStudio");       // KwikTok Studio in screenshot top
  kill($("#settingsLang")?.closest("li")); // Content language covers it
  kill($("#faceIdStatus")?.closest("li"));
  view.querySelectorAll('a[href="child-safety-standards.html"]').forEach(a => {
    if (!a.closest("ul")?.previousElementSibling?.textContent.includes("Policies"))
      kill(a.closest("li"));       // keep only Policies copy
  });
  view.querySelectorAll('a[href^="mailto:kwiktokapp"]').forEach(a => kill(a.closest("li")));
  /* About: version only */
  kill(view.querySelector(".about-logo-row"));
  [...view.querySelectorAll("li")].forEach(li => {
    if (li.textContent.startsWith("AboutSnap it")) kill(li);
  });
  console.info("KwikTok v47 — Settings trimmed: screenshot top + essentials, duplicates/clutter removed.");
})();

/* ===== v48 Settings short list: no test-call demo, no App sounds row ===== */
(function v48(){
  const view = $("#settingsView"); if (!view || view.dataset.v48) return;
  view.dataset.v48 = "1";
  ["settingsSoundBtn", "testVoiceCallBtn", "testVideoCallBtn"].forEach(id =>
    document.getElementById(id)?.closest("li")?.remove());
  console.info("KwikTok v48 — Settings short list, test-call/App sounds clutter removed.");
})();


/* ===== v49 Back navigation stack + Settings folders only outside =====
   Every screen remembers where it was opened from. Back arrow returns to
   that screen (Settings-opened Studio/Wallet/Balance/Activity/Offline/QR/
   Business/Creator Search/Promote/Admin/Support/Shop -> Settings, never
   Profile). Settings outside = TikTok screenshot rows only; "Settings and
   privacy" opens folder names only; each folder holds only its necessary
   items inside. No long outside list, no fake buttons. */
(function v49(){
  /* ---------- navigation stack ---------- */
  const VIEW_ID = { feed:"feed", discover:"discoverView", sounds:"soundsView",
    soundProfile:"soundProfileView", create:"createView", liveSetup:"liveSetupView",
    liveRoom:"liveRoomView", inbox:"inboxView", chat:"chatView", profile:"profileView",
    wallet:"walletView", people:"peopleView", settings:"settingsView", admin:"adminView",
    editProfile:"editProfileView", studio:"studioView", liveCenter:"liveCenterView",
    shop:"shopView", support:"supportView" };
  let current = "feed";
  for (const [name, id] of Object.entries(VIEW_ID)) {
    const el = document.getElementById(id);
    if (el && !el.hidden && name !== "feed") { current = name; break; }
  }
  let stack = [], histDepth = 0, resetNext = false, suppress = null;
  try { history.replaceState({ kt: current, d: 0 }, "", location.href); } catch {}
  const innerShow = showView;
  const profileReturn = document.createElement("button");
  profileReturn.type = "button"; profileReturn.className = "back-btn profile-return-btn";
  profileReturn.textContent = "←"; profileReturn.setAttribute("aria-label", "Back to Settings");
  profileReturn.hidden = true;
  $("#profileView")?.prepend(profileReturn);
  const syncProfileReturn = () => {
    profileReturn.hidden = !(current === "profile" && stack[stack.length - 1] === "settings");
  };
  function goBack(fallback) {
    /* v53: open Studio folder closes first, then back to Settings */
    if (current === "studio" && window.kwiktokStudioFolderOpen?.()) {
      window.kwiktokCloseStudioFolders(); return;
    }
    let dest = null;
    while (stack.length) { const d = stack.pop(); if (d !== current) { dest = d; break; } }
    if (!dest) dest = fallback || (current === "settings" || current === "editProfile" ? "profile" : "feed");
    if (dest === current) dest = "feed";
    current = dest; innerShow(dest); syncProfileReturn();
    try { history.replaceState({ kt: dest, d: histDepth }, "",
      location.pathname + location.search + (dest === "feed" ? "" : "#" + dest)); } catch {}
    if (dest === "settings") setSettingsLevel(0);
  }
  showView = function(name) {
    if (suppress && suppress.name === name && Date.now() - suppress.at < 600) {
      suppress = null; current = name; innerShow(name); syncProfileReturn(); return;
    }
    if (name === current) { innerShow(name); syncProfileReturn(); return; }
    if (resetNext) { stack = []; resetNext = false; }
    else if (stack.includes(name)) { while (stack.length && stack[stack.length - 1] !== name) stack.pop(); stack.pop(); }
    else if (current) { stack.push(current); if (stack.length > 50) stack.shift(); }
    current = name; innerShow(name); syncProfileReturn();
    histDepth++;
    try { history.pushState({ kt: name, d: histDepth }, "",
      location.pathname + location.search + (name === "feed" ? "" : "#" + name)); } catch {}
    if (name === "settings") setSettingsLevel(0);
  };
  window.kwiktokGoBack = goBack;
  window.kwiktokNavStack = () => ({ current, stack: [...stack] });
  addEventListener("popstate", () => {
    if (histDepth > 0) histDepth--;
    const before = current;
    goBack();
    suppress = { name: before, at: Date.now() };
  });
  document.addEventListener("click", (e) => {
    if (e.target.closest("#bottomNav button, #settingsSignOutBtn, #switchAccountBtn")) resetNext = true;
  }, true);
  profileReturn.addEventListener("click", () => goBack("settings"));

  /* ---------- Settings folders ---------- */
  const sView = $("#settingsView");
  let level = 0, openFolder = null;
  const folderList = document.createElement("div");
  folderList.id = "settingsFolderList"; folderList.hidden = true;
  const folders = [];
  if (sView) {
    const heads = [...sView.querySelectorAll(":scope > h3.settings-head")];
    heads.forEach((head) => {
      const body = document.createElement("div");
      body.className = "settings-folder-body"; body.hidden = true;
      head.after(body);
      let el = body.nextSibling;
      while (el && !(el.tagName === "H3" && el.classList.contains("settings-head")) &&
             !el.classList?.contains("settings-bottom")) {
        const next = el.nextSibling; body.appendChild(el); el = next;
      }
      head.hidden = true;
      const rowBtn = document.createElement("button");
      rowBtn.type = "button"; rowBtn.className = "set-row settings-folder-row";
      rowBtn.innerHTML = `<span class="set-label"></span><span class="chev">›</span>`;
      rowBtn.querySelector(".set-label").textContent = head.textContent.trim();
      rowBtn.dataset.keywords = head.textContent.toLowerCase();
      const folder = { head, body, rowBtn, label: head.textContent.trim() };
      rowBtn.addEventListener("click", () => setSettingsLevel(2, folder));
      folders.push(folder); folderList.appendChild(rowBtn);
    });
    const firstHead = heads[0];
    if (firstHead) sView.insertBefore(folderList, firstHead);
    const bottom = sView.querySelector(".settings-bottom");
    if (bottom) { bottom.hidden = true; folderList.after(bottom); }
  }
  function setSettingsLevel(n, folder) {
    if (n === 0) { const q = $("#settingsSearch");
      if (q && q.value) { q.value = ""; q.dispatchEvent(new Event("input", { bubbles: true })); return; } }
    level = n; openFolder = folder || null;
    const grid = $("#settingsMenuGrid");
    if (grid) grid.hidden = n !== 0;
    folderList.hidden = n !== 1;
    const bottom = sView?.querySelector(".settings-bottom");
    if (bottom) bottom.hidden = n !== 1;
    folders.forEach((f) => {
      const open = n === 2 && f === folder;
      f.body.hidden = !open; f.head.hidden = !open;
    });
    if (n === 1) sView?.scrollIntoView({ block: "start" });
    if (n === 2) window.scrollTo({ top: 0 });
  }
  window.kwiktokSettingsLevel = () => level;
  /* "Settings and privacy" row opens the folder list, not a long scroll */
  document.addEventListener("click", (e) => {
    const row = e.target.closest(".settings-shot-row");
    if (row && row.textContent.includes("Settings and privacy")) setSettingsLevel(1);
  });
  /* Search: show matching items inside folders; clear returns outside */
  $("#settingsSearch")?.addEventListener("input", (e) => {
    const q = e.target.value.trim();
    if (q) {
      const grid = $("#settingsMenuGrid"); if (grid) grid.hidden = true;
      folderList.hidden = true;
      folders.forEach((f) => { f.body.hidden = false; });
    } else setSettingsLevel(0);
  });

  /* ---------- back arrows: stack first, always ---------- */
  document.addEventListener("click", (e) => {
    const back = e.target.closest(".back-btn, [data-back], #editProfileClose, #camClose");
    if (!back || back.classList.contains("profile-return-btn")) return;
    e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation();
    const creator = $("#creatorProfileView");
    if (creator && !creator.hidden && back.closest("#creatorProfileView")) {
      creator.hidden = true; innerShow(current); syncProfileReturn(); return;
    }
    if (current === "settings" && level === 2) { setSettingsLevel(1); return; }
    if (current === "settings" && level === 1) { setSettingsLevel(0); return; }
    goBack(back.dataset?.back || undefined);
  }, true);
  console.info("KwikTok v49 — back stack: Settings-opened screens return to Settings; Settings folders only outside.");
})();


/* ===== v50 Account folder: own signed-in email, username, phone, verification ===== */
(function v50(){
  const emailLi = $("#settingsEmail")?.closest("li"); if (!emailLi || $("#settingsUsername")) return;
  const userLi = document.createElement("li");
  userLi.innerHTML = `<span>Username</span><span class="muted" id="settingsUsername">—</span>`;
  emailLi.after(userLi);
  const tiersLi = [...document.querySelectorAll("#settingsView li")]
    .find(li => li.textContent.includes("Verification tiers"));
  const verLi = document.createElement("li");
  verLi.dataset.keywords = "verification status apply verified";
  verLi.innerHTML = `<span>Verification</span><span class="muted" id="settingsVerificationStatus">—</span>`;
  tiersLi?.after(verLi);
  async function refreshAccountInfo() {
    const em = $("#settingsEmail"), un = $("#settingsUsername"), vs = $("#settingsVerificationStatus");
    if (em) em.textContent = authUser?.email || user?.email || "Sign in first";
    if (un) un.textContent = user?.username ? "@" + user.username : "Sign in first";
    const phone = user?.phone || "";
    const pr = $("#settingsPhoneRow"); if (pr) pr.hidden = !phone;
    if ($("#settingsPhone")) $("#settingsPhone").textContent = phone;
    if (!vs) return;
    if (!authUser || !kwiktokSupabase) { vs.textContent = "Sign in to apply"; return; }
    try {
      const { data, error } = await kwiktokSupabase.from("verification_applications")
        .select("status").eq("user_id", authUser.id)
        .order("created_at", { ascending: false }).limit(1).maybeSingle();
      if (error) throw error;
      vs.textContent = !data ? "Not applied — tap Apply for verification below"
        : data.status === "pending" ? "⏳ Pending Founder/Staff review"
        : data.status === "approved" ? "✅ Approved — Blue-K at 5,000 followers"
        : "❌ Declined — you can apply again below";
    } catch { vs.textContent = "Apply below — status loads when backend is ready"; }
  }
  window.kwiktokRefreshAccountInfo = refreshAccountInfo;
  refreshAccountInfo(); setInterval(refreshAccountInfo, 15000);
  document.addEventListener("click", (e) => {
    if (e.target.closest("#settingsBtn, .settings-folder-row")) setTimeout(refreshAccountInfo, 50);
  }, true);
  console.info("KwikTok v50 — Account folder: own email, username, phone, verification apply/status.");
})();


/* ===== v51 Account information folder: email/phone/password/type/verification =====
   Inside only: signed-in email, username, phone if set, password, account
   type, verification apply/status, edit profile, delete. Unnecessary
   duplicates outside the folder removed (password/change-email/phone rows
   moved in from Security, Manage posts removed). */
(function v51(){
  const body = $("#settingsEmail")?.closest(".settings-folder-body"); if (!body) return;
  const rowBtn = [...document.querySelectorAll(".settings-folder-row")]
    .find(b => b.textContent.includes("Account"));
  if (rowBtn) rowBtn.querySelector(".set-label").textContent = "👤 Account information";
  const head = body.previousElementSibling;
  if (head?.classList.contains("settings-head")) head.textContent = "👤 Account information";
  const firstUl = body.querySelector("ul");
  const phoneRow = $("#settingsPhoneRow");
  const moveAfter = (el, ref) => { if (el && ref) ref.after(el); };
  moveAfter($("#passwordResetBtn")?.closest("li"), phoneRow);
  moveAfter($("#changeEmailBtn")?.closest("li"), $("#passwordResetBtn")?.closest("li"));
  $("#managePostsBtn")?.closest("li")?.remove();
  $("#securityPhoneBtn")?.closest("li")?.remove();
  /* Order: account type before verification block */
  const acctExtra = $("#acctExtra");
  const tiersLi = [...body.querySelectorAll("li")].find(li => li.textContent.includes("Verification tiers"));
  if (acctExtra && tiersLi) {
    const verUl = document.createElement("ul"); verUl.className = "list settings-list";
    [tiersLi, $("#settingsVerificationStatus")?.closest("li"),
     $("#applyVerificationBtn")?.closest("li")].forEach(li => { if (li) verUl.appendChild(li); });
    acctExtra.after(verUl);
  }
  console.info("KwikTok v51 — Account information folder: email, phone, password, account type, verification.");
})();


/* ===== v52 Every Settings row clickable/working (audit) =====
   Content preferences rows (language, captions, data saver) and every
   toggle/select row in Settings: tapping anywhere on the row works, not
   only the small button. LIVE notifications opens the Notifications
   folder (its old scroll target is inside that folder now). */
(function v52(){
  const view = $("#settingsView"); if (!view) return;
  view.addEventListener("click", (e) => {
    if (e.target.closest("button, a, select, input, textarea, label")) return;
    const li = e.target.closest("li"); if (!li || !view.contains(li)) return;
    const btn = li.querySelector("button:not([disabled])");
    if (btn) { btn.click(); return; }
    const sel = li.querySelector("select");
    if (sel) { sel.focus(); sel.click(); }
  });
  view.querySelectorAll("li").forEach((li) => {
    if (li.querySelector("button, a, select")) li.classList.add("settings-clickable-row");
  });
  $("#liveNotifBtn")?.addEventListener("click", () => {
    const row = [...document.querySelectorAll(".settings-folder-row")]
      .find(b => b.textContent.includes("Notifications"));
    if (row) row.click();
  });
  window.kwiktokSettingsAudit = () => [...view.querySelectorAll("button, a, select")]
    .filter(el => !el.closest("[hidden]") || el.closest(".settings-folder-body"))
    .map(el => ({ id: el.id || "", text: el.textContent.trim().slice(0, 40),
      disabled: !!el.disabled, href: el.getAttribute("href") || "" }));
  console.info("KwikTok v52 — Settings rows clickable/working audit, content preferences rows tap anywhere.");
})();


/* ===== v53 Creator Studio orderly folders =====
   Outside folder rows only: Create, Go LIVE, Wallet & gifts, Promote.
   Record renamed Create; Upload inside Create (Record video + Upload
   video inside), never outside. Go LIVE folder packed inside: Start
   Go LIVE + LIVE Center. One folder open at a time. Back arrow closes
   the open folder first, then returns to Settings (v49 nav stack). */
(function v53(){
  const createBtn = $("#studioCreateFolderBtn"), liveBtn = $("#studioLiveFolderBtn");
  const createPanel = $("#studioCreatePanel"), livePanel = $("#studioLivePanel");
  if (!createBtn || !liveBtn || !createPanel || !livePanel) return;
  const folders = [[createBtn, createPanel], [liveBtn, livePanel]];
  function closeFolders() {
    folders.forEach(([btn, panel]) => { panel.hidden = true; btn.setAttribute("aria-expanded", "false"); });
  }
  function toggle(btn, panel) {
    const open = panel.hidden;
    closeFolders();
    if (open) { panel.hidden = false; btn.setAttribute("aria-expanded", "true"); }
  }
  createBtn.addEventListener("click", () => toggle(createBtn, createPanel));
  liveBtn.addEventListener("click", () => toggle(liveBtn, livePanel));
  $("#studioLiveCenterBtn")?.addEventListener("click", () => showView("liveCenter"));
  window.kwiktokStudioFolderOpen = () => !createPanel.hidden || !livePanel.hidden;
  window.kwiktokCloseStudioFolders = closeFolders;
  /* Fresh entry from Settings starts at the folder list, orderly */
  document.addEventListener("click", (e) => {
    const row = e.target.closest(".settings-shot-row, #toolCreator, #toolStudio, #studioBtn");
    if (row && (row.id || row.textContent.includes("KwikTok Studio"))) closeFolders();
  }, true);
  console.info("KwikTok v53 — Creator Studio folders: Create (Record+Upload inside), Go LIVE packed, back to Settings.");
})();


/* ===== v54 Gift split 70/30 + $2 withdraw fee shown before confirm =====
   LIVE gifts: receiver 70%, KwikTok system 30% (backend ledger when real
   gifts open; no fake money, no fake coins spent). Withdraw: $2.00 fee
   shown in Wallet before any confirm; summary updates with the amount.
   PayPal/bank connect + verification + provider gate unchanged (v46). */
(function v54(){
  const RECEIVER = 0.70, SYSTEM = 0.30;
  /* v55: min $10, fee $0.99 on $10 scaling 9.9% up to $2.00 max */
  const withdrawFee = (v) => Math.min(2, Math.max(0.99, Math.round(v * 0.099 * 100) / 100));
  window.kwiktokGiftSplit = (coins) => ({ receiver: coins * RECEIVER, system: coins * SYSTEM });
  window.kwiktokWithdrawFee = withdrawFee;
  const amt = $("#withdrawAmount"), summary = $("#withdrawFeeSummary");
  function refreshFee() {
    if (!summary) return;
    const v = parseFloat(amt?.value || "");
    summary.textContent = (isFinite(v) && v >= 10)
      ? "Withdraw $" + v.toFixed(2) + " → fee $" + withdrawFee(v).toFixed(2) +
        " → you receive $" + (v - withdrawFee(v)).toFixed(2) + " to your connected PayPal / bank."
      : (isFinite(v) && v > 0)
        ? "Minimum withdraw is $10.00 — fee on $10.00 is $0.99, you receive $9.01."
        : "Enter an amount ($10.00 minimum) to see your exact fee and what you receive.";
  }
  amt?.addEventListener("input", refreshFee); refreshFee();
  /* Fee shown before confirm: intercept an enabled Withdraw click */
  $("#withdrawBtn")?.addEventListener("click", (e) => {
    const btn = e.currentTarget; if (btn.disabled) return;
    const v = parseFloat(amt?.value || "");
    if (!isFinite(v) || v < 10) { e.stopImmediatePropagation(); toast("Minimum withdrawal is $10.00. Fee on $10.00 is $0.99, scaling to $2.00 max — shown before you confirm."); return; }
    e.stopImmediatePropagation();
    if (!confirm("Confirm withdrawal?\nAmount: $" + v.toFixed(2) +
        "\nWithdraw fee: $" + withdrawFee(v).toFixed(2) + "\nYou receive: $" + (v - withdrawFee(v)).toFixed(2) +
        "\nTo: your connected PayPal / bank")) return;
    toast("Withdrawal is sent only by the live payment provider — no fake payout.");
  }, true);
  console.info("KwikTok v55 — gift split 70/30, min withdraw $10, fee $0.99 on $10 scaling to $2 max, shown before confirm.");
})();

/* ===== v56: DM exact old layout — header/composer/attach/emoji/sticker,
   real voice + document send to backend storage, honest call limit ===== */
(function dmV56() {
  const panels = ["#dmAttachPanel", "#dmEmojiPanel", "#dmStickerPanel"];
  const togglePanel = (sel) => panels.forEach((p) => { const el = $(p); if (el) el.hidden = p === sel ? !el.hidden : true; });
  const closePanels = () => panels.forEach((p) => { const el = $(p); if (el) el.hidden = true; });
  $("#dmAttachBtn")?.addEventListener("click", () => togglePanel("#dmAttachPanel"));
  $("#dmEmojiBtn")?.addEventListener("click", () => togglePanel("#dmEmojiPanel"));
  $("#dmStickerBtn")?.addEventListener("click", () => togglePanel("#dmStickerPanel"));
  $("#dmAttachSticker")?.addEventListener("click", () => togglePanel("#dmStickerPanel"));
  $("#chatInput")?.addEventListener("focus", closePanels);

  const EMOJIS = "😀 😂 🥰 😍 😎 🤩 😭 😡 👍 👎 👏 🙏 🔥 ❤️ 💯 🎉 🎶 👑 💪 👀 🤔 😴 🥳 😘 🤣 😅 🙌 ✨ 🌟 🍀 🌹".split(" ");
  const emojiPanel = $("#dmEmojiPanel");
  EMOJIS.forEach((e) => { const b = document.createElement("button"); b.type = "button"; b.textContent = e;
    b.setAttribute("aria-label", "Emoji " + e);
    b.addEventListener("click", () => { const i = $("#chatInput"); i.value += e; i.focus(); });
    emojiPanel?.appendChild(b); });

  const STICKERS = ["🔥","👑","❤️","😂","🥳","💯","🎶","🌹","🦁","⭐","🎁","💎"];
  const stickerPanel = $("#dmStickerPanel");
  STICKERS.forEach((st) => { const b = document.createElement("button"); b.type = "button"; b.textContent = st;
    b.setAttribute("aria-label", "Send sticker " + st);
    b.addEventListener("click", () => { closePanels(); requireSignIn(() => sendDmExtra({ sticker: st })); });
    stickerPanel?.appendChild(b); });

  async function uploadDmFile(file, kind) {
    if (!kwiktokSupabase || !authUser) return null;
    const safe = (file.name || kind).replace(/[^\w.]+/g, "_").slice(-80);
    const path = authUser.id + "/dm-" + kind + "-" + Date.now() + "-" + safe;
    const up = await kwiktokSupabase.storage.from("videos").upload(path, file, { contentType: file.type || "application/octet-stream" });
    if (up.error) throw up.error;
    return kwiktokSupabase.storage.from("videos").getPublicUrl(path).data.publicUrl;
  }
  async function sendDmExtra({ sticker = null, documentUrl = null, documentName = null, body = "" }) {
    if (!chatPeer) return;
    const cid = clientUuid();
    const msg = { id: "local-" + cid, mine: true, body, voice: null, image: null, sticker,
      documentUrl, documentName, when: new Date().toISOString(), delivered: false };
    (chatMessagesCache[chatPeer.id] = chatMessagesCache[chatPeer.id] || []).push(msg);
    saveLocalChat(chatPeer.id, msg); renderChatMessages(); playSound("message");
    if (kwiktokSupabase && authUser && isUuid(chatPeer.id)) {
      let { error } = await kwiktokSupabase.from("messages").insert(
        { sender_id: authUser.id, receiver_id: chatPeer.id, body: body || null,
          sticker, document_url: documentUrl, document_name: documentName, client_id: cid });
      if (error) ({ error } = await kwiktokSupabase.from("messages").insert(
        { sender_id: authUser.id, receiver_id: chatPeer.id,
          body: body || (sticker ? sticker : "📄 " + (documentName || "Document") + ": " + documentUrl) }));
      msg.delivered = !error; renderChatMessages();
      if (error) toast("Saved on this phone only — online send failed: " + error.message);
    }
  }
  async function handleDmFile(file, kind) {
    if (!file || !chatPeer) return;
    closePanels();
    if (file.size > 25 * 1024 * 1024) { toast("File too big — 25 MB max."); return; }
    requireSignIn(async () => {
      toast(kind === "document" ? "Sending document…" : "Sending video…");
      let url = URL.createObjectURL(file), online = false;
      try { const up = await uploadDmFile(file, kind); if (up) { url = up; online = true; } }
      catch (err) { toast("Saved on this phone only: " + (err.message || err)); }
      if (kind === "video") sendDmExtra({ body: "🎥 Video: " + url });
      else sendDmExtra({ documentUrl: url, documentName: file.name });
      if (online) toast(kind === "document" ? "Document sent ✓" : "Video sent ✓");
    });
  }
  $("#chatVideoInput")?.addEventListener("change", (e) => { handleDmFile(e.target.files[0], "video"); e.target.value = ""; });
  $("#chatDocInput")?.addEventListener("change", (e) => { handleDmFile(e.target.files[0], "document"); e.target.value = ""; });
  $("#chatImageInput")?.addEventListener("change", closePanels);

  /* Header exact: @name + Direct message; calls honest about backend */
  const openChatV56 = openChat;
  openChat = async function(peer) {
    await openChatV56(peer);
    const handle = peer.handle || (peer.username ? "@" + peer.username : "");
    $("#chatName").textContent = handle || peer.name;
    $("#chatHandle").textContent = "Direct message";
    closePanels();
  };
  ["#chatVoiceCall", "#chatVideoCall"].forEach((sel) =>
    $(sel)?.addEventListener("click", () =>
      toast("Call opens on this device — person-to-person calling connects with the call backend (LiveKit/WebRTC).")));

  /* Load + render document/sticker/video messages */
  const loadChatV56 = loadChatMessages;
  loadChatMessages = async function(peer) {
    const msgs = await loadChatV56(peer);
    if (kwiktokSupabase && authUser && isUuid(peer.id)) {
      try {
        const { data, error } = await kwiktokSupabase.from("messages")
          .select("id,image_url,document_url,document_name,sticker")
          .or(`and(sender_id.eq.${authUser.id},receiver_id.eq.${peer.id}),and(sender_id.eq.${peer.id},receiver_id.eq.${authUser.id})`)
          .order("created_at", { ascending: true }).limit(200);
        if (!error) { const byId = {}; (data || []).forEach((r) => byId[r.id] = r);
          msgs.forEach((m) => { const r = byId[m.id]; if (r) { m.image = m.image || r.image_url;
            m.documentUrl = r.document_url; m.documentName = r.document_name; m.sticker = r.sticker; } }); }
      } catch { /* v56 columns connect with the SQL step; body fallback still shows */ }
    }
    return msgs;
  };
  const renderChatV56 = renderChatMessages;
  renderChatMessages = function() {
    renderChatV56();
    const msgs = chatMessagesCache[chatPeer?.id] || [];
    [...$("#chatMessages").children].forEach((li, i) => {
      const m = msgs[i]; if (!m) return;
      if (m.sticker && !li.querySelector(".dm-sticker")) {
        const s = document.createElement("span"); s.className = "dm-sticker"; s.textContent = m.sticker; li.prepend(s);
      }
      if (m.documentUrl && !li.querySelector(".dm-doc")) {
        const a = document.createElement("a"); a.className = "dm-doc"; a.href = m.documentUrl;
        a.target = "_blank"; a.rel = "noopener"; a.textContent = "📄 " + (m.documentName || "Document");
        li.prepend(a);
      }
      const vid = /^🎥 Video: (\S+)$/.exec(m.body || "");
      if (vid && !li.querySelector("video")) {
        const v = document.createElement("video"); v.className = "chat-image"; v.controls = true;
        v.src = vid[1]; v.preload = "metadata"; li.prepend(v);
        const span = li.querySelector("span"); if (span) span.remove();
      }
    });
  };
  console.info("KwikTok v56 — DM exact old layout, attach Photo/Video/Document/Sticker, emoji/sticker panels, real voice/document storage.");
})();

/* ===== v57 Founder/Staff people controls: remove / delete / restore =====
   Founder, or Staff with 'people' permission. Backend RPCs enforce the
   permission (can_manage_people); delete is soft-delete, restore brings the
   account back. Verification approve/decline: Verification Review (v45),
   gated by can_verify in backend. Founder account can never be targeted. */
(function v57(){
  const adminView = $("#adminView"); if (!adminView || adminView.dataset.v57) return;
  adminView.dataset.v57 = "1";
  const canPeople = () => myStaff?.role === "founder" || !!myStaff?.permissions?.people;

  /* People permission tick in Staff manager + include it when adding staff */
  const verifyLabel = $("#staffPermVerify")?.closest("label");
  if (verifyLabel && !$("#staffPermPeople")) {
    const l = document.createElement("label");
    l.innerHTML = '<input type="checkbox" id="staffPermPeople"> People (remove/delete/restore accounts)';
    verifyLabel.after(l);
  }
  $("#staffAddBtn")?.addEventListener("click", async (e) => {
    if (!$("#staffPermPeople")) return; // fall back to original handler
    e.stopImmediatePropagation();
    if (myStaff?.role !== "founder") { toast("Founder only."); return; }
    const email = $("#staffEmail").value.trim().toLowerCase();
    if (!email) { toast("Enter staff email or @username."); return; }
    try {
      const perms = { support: $("#staffPermSupport").checked,
          verify: $("#staffPermVerify").checked, people: $("#staffPermPeople").checked };
      const { error } = email.includes("@")
        ? await kwiktokSupabase.rpc("add_staff", { p_email: email, p_role: $("#staffRole").value, p_permissions: perms })
        : await kwiktokSupabase.rpc("add_staff_by_username", { p_username: email, p_role: $("#staffRole").value, p_permissions: perms });
      if (false) { const { error } = await kwiktokSupabase.rpc("add_staff", {
        p_email: email, p_role: $("#staffRole").value,
        p_permissions: perms }); }
      if (error) throw error;
      $("#staffStatus").textContent = "🛡️ Staff added: " + email + " — only the ticked access is active when they sign in.";
      $("#staffEmail").value = ""; loadStaffList();
    } catch (err) { $("#staffStatus").textContent = "Could not add staff yet: " + (err.message || err); }
  }, true);

  const panel = document.createElement("div"); panel.id = "peopleControls"; panel.hidden = true;
  panel.innerHTML = `
    <h3>👥 People controls</h3>
    <p class="muted small">Remove = account taken down (can restore). Delete account = deleted
      (Founder/Staff can still restore it). Every action is logged. Founder account is protected.</p>
    <input type="search" id="peopleSearch" placeholder="Search name, @username or email" aria-label="Search people">
    <button class="chip" id="peopleRefresh" type="button">↻ Refresh people</button>
    <button class="chip" id="peopleVerify" type="button">✅ Verification Review (approve/decline)</button>
    <div id="peopleList"></div>`;
  adminView.insertBefore(panel, $("#staffManager") || null);
  $("#peopleVerify").addEventListener("click", () =>
    document.getElementById("verificationReview")?.scrollIntoView({ behavior: "smooth" }));
  $("#peopleRefresh").addEventListener("click", loadPeopleAdmin);
  let searchT = null;
  $("#peopleSearch").addEventListener("input", () => { clearTimeout(searchT); searchT = setTimeout(loadPeopleAdmin, 350); });

  async function setStatus(person, status, label) {
    const reason = prompt(label + " @" + person.username + "?\nReason (optional, logged):", "");
    if (reason === null) return;
    if (!confirm(label + " @" + person.username + " — are you sure?")) return;
    try {
      const { error } = await kwiktokSupabase.rpc("admin_set_account_status",
        { p_user_id: person.id, p_status: status, p_reason: reason.trim() });
      if (error) throw error;
      toast(label + " done: @" + person.username); loadPeopleAdmin();
    } catch (e) { toast(label + " failed: " + (e.message || e) +
      " (people-controls database update may still be needed)"); }
  }
  async function loadPeopleAdmin() {
    const box = $("#peopleList"); if (!box || !canPeople()) return;
    box.innerHTML = '<p class="muted">Loading people…</p>';
    try {
      const { data, error } = await kwiktokSupabase.rpc("admin_people",
        { p_search: $("#peopleSearch").value.trim() });
      if (error) throw error;
      box.innerHTML = data?.length ? "" : '<p class="muted">No people found.</p>';
      (data || []).forEach((person) => {
        const card = document.createElement("div"); card.className = "card";
        const st = person.account_status || "active";
        card.innerHTML = `<strong>${escapeHtml(person.display_name || person.username)}</strong>
          <span class="muted">@${escapeHtml(person.username)} · ${escapeHtml(person.role || "user")}</span>
          <p class="muted small">${escapeHtml(person.email || "")}</p>
          <p><strong>${st === "active" ? "✅ Active" : st === "removed" ? "🚫 Removed" : "🗑️ Deleted"}</strong>
          ${person.account_status_reason ? `<span class="muted small"> — ${escapeHtml(person.account_status_reason)}</span>` : ""}</p>`;
        const mk = (label, status) => { const b = document.createElement("button");
          b.className = "chip"; b.type = "button"; b.textContent = label;
          b.addEventListener("click", () => setStatus(person, status, label.replace(/^\S+\s/, "")));
          card.appendChild(b); };
        if (st === "active") { mk("🚫 Remove", "removed"); mk("🗑️ Delete account", "deleted"); }
        else mk("♻️ Restore account", "active");
        box.appendChild(card);
      });
    } catch (e) {
      box.innerHTML = '<p class="muted">People list loads after the people-controls database update. (' +
        escapeHtml(e.message || e) + ")</p>";
    }
  }
  function syncPeople() {
    const show = canPeople();
    if (panel.hidden === show) { panel.hidden = !show; if (show) loadPeopleAdmin(); }
  }
  syncPeople(); setInterval(syncPeople, 2000);
  console.info("KwikTok v57 — Founder/Staff people controls remove/delete/restore, people permission, backend gated.");
})();
/* v57b: People Controls entry row for staff with people permission */
(function v57b(){
  const adminUl = $("#settingsAdmin")?.closest("ul"); if (!adminUl || $("#peopleControlsBtn")) return;
  const li = document.createElement("li"); li.hidden = true; li.id = "peopleControlsBtnLi";
  li.dataset.keywords = "people controls remove delete restore account admin staff founder";
  li.innerHTML = '<button class="set-row" id="peopleControlsBtn" type="button">👥 People Controls <span class="chev">›</span></button>';
  adminUl.appendChild(li);
  $("#peopleControlsBtn").addEventListener("click", () => {
    if (!(myStaff?.role === "founder" || myStaff?.permissions?.people)) { toast("Founder/Staff with people permission only."); return; }
    showView("admin");
    setTimeout(() => document.getElementById("peopleControls")?.scrollIntoView({ behavior: "smooth" }), 150);
  });
  const sync = () => { li.hidden = !(myStaff?.role === "founder" || myStaff?.permissions?.people); };
  sync(); setInterval(sync, 2000);
})();

/* ===== v58 Admin folder: Founder/Staff/Verification visible to Founder =====
   Admin folder row stays clickable; inside it Founder sees Founder Controls,
   Staff Controls, Verification Review, People Controls. Add-staff field
   (email or @username) + permission ticks live inside Founder Controls,
   staff badge shown in staff list and on staff profiles. */
(function v58(){
  const adminView = $("#adminView"); if (!adminView || adminView.dataset.v58) return;
  adminView.dataset.v58 = "1";
  const founderNow = () => myStaff?.role === "founder" || isFounder(user) ||
    (authUser?.email || "").toLowerCase() === FOUNDER_EMAIL;
  /* Add-staff form inside Founder Controls, field accepts email or @username */
  const fc = $("#founderControls"), mgr = $("#staffManager");
  if (fc && mgr && mgr.parentElement !== fc) fc.appendChild(mgr);
  const emailInput = $("#staffEmail");
  if (emailInput) { emailInput.type = "text";
    emailInput.placeholder = "Staff email or @username"; emailInput.setAttribute("aria-label", "Staff email or username"); }
  const mgrHead = mgr?.querySelector("h3");
  if (mgrHead) mgrHead.textContent = "🛡️ Add staff (Founder only) — email or @username";
  function syncAdmin() {
    const founder = founderNow();
    /* Settings → Admin folder inside rows */
    const show = (id, on) => { const el = document.getElementById(id); if (el) el.hidden = !on; };
    show("founderControlsBtnLi", founder);
    show("staffControlsBtnLi", founder || !!myStaff);
    show("verificationReviewBtnLi", founder || !!myStaff?.permissions?.verify);
    show("peopleControlsBtnLi", founder || !!myStaff?.permissions?.people);
    /* Admin panel: Founder sees all three control panels + add-staff form */
    if (!adminView.hidden && founder) {
      show("founderControls", true); show("staffControls", true);
      show("verificationReview", true); show("peopleControls", true);
      if (mgr) mgr.hidden = false;
    }
  }
  syncAdmin(); setInterval(syncAdmin, 1500);
  document.addEventListener("click", (e) => {
    if (e.target.closest("#settingsAdmin, #founderControlsBtn, #staffControlsBtn, #verificationReviewBtn, .settings-folder-row"))
      setTimeout(syncAdmin, 100);
  });
  console.info("KwikTok v58 — Admin folder clickable, Founder/Staff/Verification visible to Founder, add staff by email/@username, staff badge.");
})();

/* ===== v59 Support/Help + all folders audit; live agent notify + join =====
   Every Settings folder row clickable; Support/Help inside opens Support.
   Live agent request notifies Founder/Staff System Inbox (backend trigger);
   staff join the live support chat from the ticket. */
(function v59(){
  const sView = $("#settingsView"); if (!sView || sView.dataset.v59) return;
  sView.dataset.v59 = "1";
  /* Folder audit: rows are real buttons, pointer, keyboard-focusable */
  document.querySelectorAll(".settings-folder-row, .set-row").forEach((b) => {
    b.style.cursor = "pointer"; if (b.tagName === "BUTTON") b.type = b.type || "button";
  });
  /* Blocked accounts info row -> working list toast */
  const blockedLi = $("#blockedCount")?.closest("li");
  if (blockedLi) { blockedLi.style.cursor = "pointer";
    blockedLi.addEventListener("click", () =>
      toast(blockedAuthors.size ? "🚫 Blocked: " + [...blockedAuthors].join(", ") : "No blocked accounts.")); }
  /* Support/Help inside rows always open Support / mail */
  $("#settingsSupport")?.addEventListener("click", () => openSupport());
  /* System notification tap: live agent / support -> join in Support */
  document.addEventListener("click", (e) => {
    const row = e.target.closest?.(".notif-row"); if (!row) return;
    const text = row.textContent.toLowerCase();
    if (text.includes("live agent") || text.includes("support")) {
      e.stopImmediatePropagation(); openSupport();
      setTimeout(() => $("#staffInbox")?.scrollIntoView({ behavior: "smooth" }), 200);
    }
  }, true);
  /* Staff: Join live chat button on live-agent tickets + quick alerts */
  const loadStaffV59 = loadStaffTickets;
  loadStaffTickets = async function() {
    await loadStaffV59();
    if (!myStaff?.permissions?.support || !kwiktokSupabase) return;
    try {
      const { data } = await kwiktokSupabase.from("support_tickets").select("*")
        .eq("category", "live-agent").neq("status", "closed")
        .order("created_at", { ascending: false }).limit(20);
      const box = $("#staffTickets"); if (!box || !data?.length) return;
      [...box.children].forEach((row) => {
        if (row.querySelector(".join-live-btn")) return;
        const t = data.find((x) => row.textContent.includes(x.email));
        if (!t) return;
        const b = document.createElement("button");
        b.className = "primary join-live-btn"; b.type = "button"; b.textContent = "🎧 Join live chat";
        b.addEventListener("click", async () => {
          try { await kwiktokSupabase.from("support_tickets")
            .update({ status: "pending", assigned_to: (authUser?.email || "").toLowerCase() }).eq("id", t.id);
            await sendSupportMessage(t, (myStaff.role === "founder" ? "👑 Founder" : "🛡️ Staff") +
              " joined the live support chat. How can I help?");
          } catch {}
          openSupport(); openTicket(t); toast("🎧 Joined live support chat");
        });
        row.appendChild(b);
      });
    } catch {}
  };
  let lastLiveSeen = store.get("lastLiveAgentAt", "");
  async function pollLiveAgent() {
    if (!myStaff?.permissions?.support || !kwiktokSupabase) return;
    try {
      const { data } = await kwiktokSupabase.from("support_tickets").select("id,email,created_at")
        .eq("category", "live-agent").neq("status", "closed")
        .order("created_at", { ascending: false }).limit(1);
      const t = data?.[0];
      if (t && t.created_at > lastLiveSeen) {
        lastLiveSeen = t.created_at; store.set("lastLiveAgentAt", lastLiveSeen);
        toast("🎧 Live agent request from " + t.email + " — Support → Join live chat");
        playSound("notification"); loadStaffTickets(); loadNotifications();
      }
    } catch {}
  }
  setInterval(pollLiveAgent, 20000); setTimeout(pollLiveAgent, 4000);
  console.info("KwikTok v59 — folders audited clickable, Support/Help working, live agent notifies Founder/Staff, join live chat.");
})();

console.info("KwikTok v60 — Profile tabs icon-only TikTok-style, no word labels, all sections by icon tap.");

/* ===== v61 TikTok profile: screenshot icon row, recent-first grid,
   regular profile clean, founder extras separate, other-user call/message ===== */
(function v61(){
  const founderNow = () => isFounder(user) || (authUser?.email || "").toLowerCase() === FOUNDER_EMAIL;
  function tidyProfile(){
    const f = founderNow();
    const sec = document.querySelector(".profile-sections"); if (sec) sec.hidden = !f;
    const lb = $("#liveBattlesCard"); if (lb) lb.hidden = !f;
    const hl = $("#highlightsRow");
    if (hl && !hl.dataset.done) {
      hl.dataset.done = "1";
      const mk = (label, inner, fn) => { const b = document.createElement("button");
        b.type = "button"; b.className = "highlight-item";
        b.innerHTML = `<span class="highlight-circle">${inner}</span><span>${label}</span>`;
        b.addEventListener("click", fn); return b; };
      hl.appendChild(mk("New", "+", () => requireSignIn(() => { showView("create"); startCamera(); })));
      myVideos().filter((v) => !v.private).slice(0, 4).forEach((v) =>
        hl.appendChild(mk("Highlight", `<video src="${v.src}" muted playsinline preload="metadata"></video>`,
          () => { showView("feed"); renderFeed();
            document.querySelector(`.card[data-id="${v.id}"]`)?.scrollIntoView(); })));
    }
  }
  const refresh61 = refreshUser; refreshUser = function(){ refresh61(); tidyProfile(); };
  const show61 = showView; showView = function(n){ show61(n); if (n === "profile") tidyProfile(); };
  // videos caret menu: sort + Drafts/Playlists/LIVE stay reachable
  const menu = $("#profileSortMenu"), vbtn = document.querySelector('.profile-tabs [data-ptab="videos"]');
  let pressTimer = null;
  vbtn?.addEventListener("click", () => { if (menu) menu.hidden = true; });
  vbtn?.addEventListener("contextmenu", (e) => { e.preventDefault(); if (menu) menu.hidden = !menu.hidden; });
  vbtn?.addEventListener("pointerdown", () => { pressTimer = setTimeout(() => { if (menu) menu.hidden = false; }, 550); });
  ["pointerup","pointerleave"].forEach((ev) => vbtn?.addEventListener(ev, () => clearTimeout(pressTimer)));
  $("#sortRecentBtn")?.addEventListener("click", () => { window.__profileSortOldest = false;
    if (menu) menu.hidden = true; document.querySelector('.profile-tabs [data-ptab="videos"]')?.click(); });
  $("#sortOldestBtn")?.addEventListener("click", () => { window.__profileSortOldest = true;
    if (menu) menu.hidden = true; document.querySelector('.profile-tabs [data-ptab="videos"]')?.click(); });
  menu?.querySelectorAll("[data-ptab]").forEach((b) =>
    b.addEventListener("click", () => { menu.hidden = true; }));
  // other-user profile: message + voice/video call icons, recent-first grid
  const open61 = openCreatorProfile;
  openCreatorProfile = function(v){
    open61(v);
    const view = $("#creatorProfileView"); if (!view) return;
    const head = view.querySelector(".creator-profile-head");
    const grid = view.querySelector(".grid");
    const mine = allVideos().filter((x) => x.author === v.author && !x.private)
      .sort((a,b) => (Date.parse(b.createdAt||"")||0) - (Date.parse(a.createdAt||"")||0));
    if (grid && mine.length) { grid.innerHTML = ""; mine.forEach((x) => grid.appendChild(tile(x))); }
    if (!head || head.querySelector(".creator-actions")) return;
    const peer = { id: v.authorId || v.author, name: v.name || v.author, handle: "@" + v.author };
    const row = document.createElement("div"); row.className = "creator-actions";
    const mk = (label, icon, fn) => { const b = document.createElement("button");
      b.type = "button"; b.className = "creator-action-btn"; b.setAttribute("aria-label", label); b.title = label;
      b.innerHTML = icon; b.addEventListener("click", () => requireSignIn(fn)); return b; };
    const svg = (p) => `<svg class="dm-ico" viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`;
    row.append(
      mk("Message", svg('<path class="dm-fill" d="M12 3a8.5 8.5 0 0 0-7.3 13L3.5 20.5l4.7-1.2A8.5 8.5 0 1 0 12 3z"/><circle class="dm-cut" cx="8.2" cy="11.5" r="1.25"/><circle class="dm-cut" cx="12" cy="11.5" r="1.25"/><circle class="dm-cut" cx="15.8" cy="11.5" r="1.25"/>'),
        () => { view.hidden = true; openChat(peer); }),
      mk("Voice call", svg('<path class="dm-fill" d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>'),
        () => { chatPeer = peer; startOutgoingCall("voice"); }),
      mk("Video call", svg('<path class="dm-fill" d="M17 10.5V7a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-3.5l4 4v-11l-4 4z"/><circle class="dm-cut" cx="9.5" cy="12" r="2.6"/><circle class="dm-fill" cx="9.5" cy="12" r="1.15"/>'),
        () => { chatPeer = peer; startOutgoingCall("video"); }));
    head.appendChild(row);
  };
  console.info("KwikTok v61 — TikTok profile icon row, recent-first grid, regular clean / founder extras separate, other-user message+voice/video call icons.");
})();

/* ---- v62 camera exact layout controls (every user) ---- */
$("#camExpandBtn")?.addEventListener("click", (e) => {
  const p = $("#camMoreTools"); p.hidden = !p.hidden;
  e.currentTarget.setAttribute("aria-expanded", String(!p.hidden));
});
$("#layoutBtn")?.addEventListener("click", () => {
  camLayout = camLayout === "full" ? "split" : camLayout === "split" ? "square" : "full";
  $("#layoutBtn").classList.toggle("on", camLayout !== "full");
  applyCameraLook();
  toast("Layout: " + (camLayout === "full" ? "Full screen" : camLayout === "split" ? "Split" : "Square"));
});
document.querySelectorAll("[data-cam-dur]").forEach((b) => b.addEventListener("click", () => {
  if (recorder && recorder.state !== "inactive") { toast("Finish this recording first."); return; }
  document.querySelectorAll("[data-cam-dur]").forEach((x) => {
    x.classList.toggle("on", x === b); x.setAttribute("aria-pressed", String(x === b)); });
  if (b.dataset.camDur === "photo") { camMode = "photo"; }
  else { camMode = "video"; camDurationLimit = Number(b.dataset.camDur); }
  $("#recordBtn").classList.toggle("photo-mode", camMode === "photo");
  $("#recordBtn").setAttribute("aria-label", camMode === "photo" ? "Take photo" : "Record");
  toast(camMode === "photo" ? "📸 Photo — tap the white button." :
    "⏱ " + (camDurationLimit === 600 ? "10m" : camDurationLimit + "s") + " recording.");
}));
$("#effectCycleBtn")?.addEventListener("click", () => {
  const fx = ["✨", "🔥", "❤️", "⭐", "🌺", "👑", ""];
  effectSticker = fx[(fx.indexOf(effectSticker) + 1) % fx.length]; window.setKwikAR(effectSticker ? {name:effectSticker,icon:effectSticker} : null);
  $("#effectCycleBtn").textContent = effectSticker || "🚫";
  applyCameraLook(); toast(effectSticker ? "Effect " + effectSticker + " on." : "Effect off.");
});
function setCamCaption(text) {
  camCaption = (text || "").trim();
  const p = $("#camCaptionPreview");
  p.textContent = camCaption; p.hidden = !camCaption;
  $("#captionsBtn")?.classList.toggle("on", !!camCaption);
}
$("#captionsBtn")?.addEventListener("click", () => {
  const t = $("#captionTray"); t.hidden = !t.hidden;
  $("#soundTray").hidden = true; $("#filterTray").hidden = true; $("#createTray").hidden = true;
  if (!t.hidden) $("#camCaptionText").focus();
});
$("#captionTrayClose")?.addEventListener("click", () => { $("#captionTray").hidden = true; });
$("#captionApplyBtn")?.addEventListener("click", () => {
  setCamCaption($("#camCaptionText").value);
  toast(camCaption ? "Captions on." : "Type your captions first.");
  if (camCaption) $("#captionTray").hidden = true;
});
$("#captionOffBtn")?.addEventListener("click", () => {
  $("#camCaptionText").value = ""; setCamCaption(""); $("#captionTray").hidden = true; toast("Captions off.");
});
let captionRec = null;
$("#captionAutoBtn")?.addEventListener("click", () => {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) { toast("Auto captions are not supported on this phone browser — type captions instead."); return; }
  if (captionRec) { captionRec.stop(); captionRec = null; $("#captionAutoBtn").textContent = "🎙 Auto captions"; return; }
  captionRec = new SR(); captionRec.continuous = true; captionRec.interimResults = true;
  captionRec.lang = navigator.language || "en-US";
  captionRec.onresult = (e) => {
    let text = "";
    for (const r of e.results) text += r[0].transcript + " ";
    $("#camCaptionText").value = text.trim().slice(-90); setCamCaption($("#camCaptionText").value);
  };
  captionRec.onerror = () => { toast("Auto captions stopped — check microphone permission."); captionRec = null; $("#captionAutoBtn").textContent = "🎙 Auto captions"; };
  captionRec.onend = () => { captionRec = null; $("#captionAutoBtn").textContent = "🎙 Auto captions"; };
  try { captionRec.start(); $("#captionAutoBtn").textContent = "⏹ Stop auto captions"; toast("🎙 Listening — speak for captions."); }
  catch { toast("Auto captions could not start."); }
});
$("#camModeCamera")?.addEventListener("click", () => {
  $("#createTray").hidden = true;
  document.querySelectorAll(".cam-modes button").forEach((x) => x.classList.toggle("on", x.id === "camModeCamera"));
});
$("#camModeCreate")?.addEventListener("click", () => {
  const t = $("#createTray"); t.hidden = !t.hidden;
  $("#soundTray").hidden = true; $("#filterTray").hidden = true; $("#captionTray").hidden = true;
  document.querySelectorAll(".cam-modes button").forEach((x) => x.classList.toggle("on", x.id === "camModeCreate"));
});
$("#createTrayClose")?.addEventListener("click", () => { $("#createTray").hidden = true; $("#camModeCamera")?.click(); });
$("#createUploadBtn")?.addEventListener("click", () => { $("#createTray").hidden = true; $("#uploadBtn").click(); });
$("#createPhotoBtn")?.addEventListener("click", () => {
  $("#createTray").hidden = true;
  document.querySelector('[data-cam-dur="photo"]')?.click();
});
$("#createSoundBtn")?.addEventListener("click", () => { $("#createTray").hidden = true; $("#addSoundBtn").click(); });
$("#createDraftsBtn")?.addEventListener("click", () => {
  $("#createTray").hidden = true; showView("profile");
  setTimeout(() => document.querySelector('[data-ptab="drafts"]')?.click(), 60);
});

/* ---- v63 LIVE setup exact screenshot controls (every user) ---- */
(function(){
  const panel = () => $("#liveSetupPanel");
  function openPanel(title, build){
    const p = panel(); p.innerHTML = "";
    const head = document.createElement("div"); head.className = "drawer-head";
    const h = document.createElement("strong"); h.textContent = title;
    const x = document.createElement("button"); x.type = "button"; x.textContent = "×"; x.setAttribute("aria-label","Close");
    x.addEventListener("click", () => { p.hidden = true; });
    head.append(h, x); p.appendChild(head); build(p);
    $("#liveTray").hidden = true; p.hidden = false;
  }
  const note = (p, text) => { const el = document.createElement("p"); el.className = "muted small"; el.textContent = text; p.appendChild(el); };
  const input = (p, id, ph, val) => { const el = document.createElement("input"); el.className = "panel-input"; el.id = id; el.placeholder = ph; el.maxLength = 90; el.value = val || ""; p.appendChild(el); return el; };
  const action = (p, label, fn, primary) => { const b = document.createElement("button"); b.type = "button"; b.textContent = label; if (primary) b.className = "primary"; b.addEventListener("click", fn); p.appendChild(b); return b; };
  $("#liveSetupClose")?.addEventListener("click", () => { showView("create"); startCamera(); });
  $("#liveModeCamera")?.addEventListener("click", () => { showView("create"); startCamera(); });
  $("#liveModeCreate")?.addEventListener("click", () => { showView("create"); startCamera(); setTimeout(() => $("#camModeCreate")?.click(), 80); });
  const rewards = () => openPanel("Scaled LIVE Rewards", (p) => {
    note(p, "Minimum withdraw $10, fee $0.99–$2.00. Real payouts open when the payment provider connects — no fake money.");
    action(p, "Open Wallet", () => { panel().hidden = true; showView("wallet"); }, true);
  });
  $("#liveRewardsBtn")?.addEventListener("click", rewards);
  $("#liveFestIconBtn")?.addEventListener("click", rewards);
  $("#liveHomeBtn")?.addEventListener("click", () => { showView("feed"); $("#tabLive")?.click(); });
  $("#liveFlipBtn")?.addEventListener("click", () => { facing = facing === "user" ? "environment" : "user"; startCamera($("#liveSetupPreview")); });
  $("#liveEnhanceBtn")?.addEventListener("click", () => { buildToolTray($("#liveTray"), "smooth"); panel().hidden = true; });
  function liveSettings(){
    openPanel("LIVE Settings", (p) => {
      const list = document.createElement("div"); list.className = "live-settings-list"; p.appendChild(list);
      const row = (icon, label, sub, fn) => {
        const b = document.createElement("button"); b.type = "button"; b.className = "live-setting-row";
        const i = document.createElement("span"); i.className = "live-setting-icon"; i.textContent = icon;
        const t = document.createElement("span"); t.className = "live-setting-text";
        const strong = document.createElement("strong"); strong.textContent = label; t.appendChild(strong);
        if (sub) { const small = document.createElement("small"); small.textContent = sub; t.appendChild(small); }
        const chev = document.createElement("span"); chev.className = "live-setting-chev"; chev.textContent = "›";
        b.append(i, t, chev); b.addEventListener("click", fn); list.appendChild(b); return b;
      };
      const toggle = (icon, label, sub, key, def, onChange) => {
        let on = store.get(key, def) !== false && store.get(key, def) === true ? true : (store.get(key, def) === true);
        on = store.get(key, def) === true;
        const b = row(icon, label, sub, () => {
          on = !on; store.set(key, on); sw.classList.toggle("on", on); sw.setAttribute("aria-checked", String(on));
          if (onChange) onChange(on);
          toast(label + " " + (on ? "on" : "off") + ".");
        });
        b.querySelector(".live-setting-chev").remove();
        const sw = document.createElement("span"); sw.className = "live-switch" + (on ? " on" : "");
        sw.setAttribute("role", "switch"); sw.setAttribute("aria-checked", String(on)); sw.setAttribute("aria-label", label);
        b.appendChild(sw); return b;
      };
      const heading = (text) => { const h = document.createElement("h4");
        h.className = "live-section-head live-settings-head"; h.textContent = text; list.appendChild(h); };
      const back = (p2) => action(p2, "‹ Back to LIVE Settings", liveSettings);
      const sub = (title, build) => openPanel(title, (p2) => { build(p2); back(p2); });

      heading("Profile");
      row("👤", "About me", store.get("liveAboutMe","") || user?.bio || "Tell viewers about you", () => sub("About me", (p2) => {
        note(p2, "Tell viewers who you are. This is your bio — shown on your profile and your LIVE.");
        const el = document.createElement("textarea");
        el.className = "panel-input live-about-input"; el.id = "liveAboutMeInput"; el.rows = 4; el.maxLength = 160;
        el.placeholder = "About me — e.g. Artist · Dah-Master Record 🔥";
        el.value = store.get("liveAboutMe","") || user?.bio || "";
        p2.appendChild(el);
        const count = document.createElement("p"); count.className = "muted small live-about-count";
        const paintCount = () => { count.textContent = el.value.length + " / 160"; };
        el.addEventListener("input", paintCount); paintCount(); p2.appendChild(count);
        const saveBtn = action(p2, "Save About me", async () => {
          const v = el.value.trim(); saveBtn.disabled = true; saveBtn.textContent = "Saving…";
          store.set("liveAboutMe", v);
          let online = false;
          try { online = await persistProfile({ bio: v }); } catch {}
          toast(v ? (online ? "👤 About me saved ✓" : "👤 About me saved on this phone ✓") : "About me cleared.");
          liveSettings();
        }, true);
        if (el.value) action(p2, "Clear About me", () => { el.value = ""; paintCount(); el.focus(); });
        setTimeout(() => el.focus(), 60);
      }));
      heading("Sound & connection");
      toggle("🔇", "Noise suppression", "Reduce background noise", "liveNoiseSuppression", true, async (on) => {
        const track = camStream && camStream.getAudioTracks()[0];
        if (track && track.applyConstraints) { try { await track.applyConstraints({ noiseSuppression: on, echoCancellation: on }); } catch {} }
      });
      toggle("📶", "Optimize stability", "Smoother LIVE on weak connection", "liveOptimizeStability", false, async (on) => {
        const track = camStream && camStream.getVideoTracks()[0];
        if (track && track.applyConstraints) { try { await track.applyConstraints({ frameRate: { max: on ? 24 : 30 } }); } catch {} }
      });
      heading("Growth");
      row("📣", "Market viewers", "Bring more viewers to your LIVE", () => sub("Market viewers", (p2) => {
        note(p2, "Share your LIVE invite free. Paid viewer marketing opens when the payment provider connects — no fake viewers, nothing charged.");
        action(p2, "Copy LIVE invite link", async () => {
          const url = location.href.split("#")[0] + "#live";
          try { await navigator.clipboard.writeText("Join my KwikTok LIVE 🔴 " + url); toast("🔗 LIVE invite link copied."); }
          catch { toast(url); }
        }, true);
      }));
      heading("People & safety");
      row("🛡️", "Moderators", (store.get("liveModerators",[]).length || 0) + " added", () => sub("Moderators", (p2) => {
        note(p2, "Moderators help watch comments during your LIVE. Full moderator powers connect with the streaming backend.");
        const mods = () => store.get("liveModerators", []);
        const isMod = (person) => mods().includes("@" + person.username) || mods().includes(person.username);
        const personRow = (person) => {
          const r = document.createElement("div"); r.className = "live-person-row";
          const av = document.createElement("span"); av.className = "live-person-avatar";
          if (person.avatarUrl) { av.style.backgroundImage = "url(" + person.avatarUrl + ")"; }
          else av.textContent = (person.name || "?")[0].toUpperCase();
          const t = document.createElement("span"); t.className = "live-person-text";
          const strong = document.createElement("strong"); strong.textContent = person.name || person.username;
          const small = document.createElement("small");
          small.textContent = "@" + person.username + (follows.has(person.id) ? " · Following" : "");
          t.append(strong, small);
          const btn = document.createElement("button"); btn.type = "button";
          btn.className = "live-person-btn" + (isMod(person) ? " remove" : "");
          btn.textContent = isMod(person) ? "Remove" : "Add";
          btn.addEventListener("click", () => {
            const cur = mods(); const key = "@" + person.username;
            if (cur.includes(key) || cur.includes(person.username)) {
              store.set("liveModerators", cur.filter((x) => x !== key && x !== person.username));
              toast("Moderator removed: " + key);
            } else { cur.push(key); store.set("liveModerators", cur); toast("🛡️ Moderator added: " + key); }
            renderAll();
          });
          r.append(av, t, btn); return r;
        };
        const curHead = document.createElement("h4"); curHead.className = "live-section-head"; p2.appendChild(curHead);
        const curBox = document.createElement("div"); p2.appendChild(curBox);
        const addHead = document.createElement("h4"); addHead.className = "live-section-head";
        addHead.textContent = "Add moderators"; p2.appendChild(addHead);
        const search = input(p2, "liveModSearch", "🔍 Search friends / people — name or @username", "");
        const results = document.createElement("div"); p2.appendChild(results);
        const manual = input(p2, "liveModInput", "Or add by @username or email", "");
        action(p2, "Add by @username / email", () => {
          let v = manual.value.trim(); if (!v) { toast("Enter a @username or email."); return; }
          if (!v.includes("@") || v.startsWith("@")) v = "@" + v.replace(/^@/, "");
          const cur = mods();
          if (cur.includes(v)) { toast("Already a moderator."); return; }
          cur.push(v); store.set("liveModerators", cur); manual.value = "";
          toast("🛡️ Moderator added: " + v); renderAll();
        }, true);
        function renderCurrent() {
          const cur = mods();
          curHead.textContent = "Current moderators · " + cur.length;
          curBox.innerHTML = "";
          if (!cur.length) {
            const e = document.createElement("p"); e.className = "muted small";
            e.textContent = "No moderators yet — add from your friends / people below.";
            curBox.appendChild(e); return;
          }
          cur.forEach((m) => {
            const person = PEOPLE.find((x) => "@" + x.username === m || x.username === m);
            if (person) { curBox.appendChild(personRow(person)); return; }
            const r = document.createElement("div"); r.className = "live-person-row";
            const av = document.createElement("span"); av.className = "live-person-avatar"; av.textContent = "🛡️";
            const t = document.createElement("span"); t.className = "live-person-text";
            const strong = document.createElement("strong"); strong.textContent = m; t.appendChild(strong);
            const btn = document.createElement("button"); btn.type = "button";
            btn.className = "live-person-btn remove"; btn.textContent = "Remove";
            btn.addEventListener("click", () => {
              store.set("liveModerators", mods().filter((x) => x !== m));
              toast("Moderator removed: " + m); renderAll();
            });
            r.append(av, t, btn); curBox.appendChild(r);
          });
        }
        function renderResults() {
          const q = search.value.trim().toLowerCase().replace(/^@/, "");
          results.innerHTML = "";
          const rows = PEOPLE
            .filter((x) => !q || (x.name || "").toLowerCase().includes(q) || (x.username || "").toLowerCase().includes(q))
            .sort((a, b) => (follows.has(b.id) ? 1 : 0) - (follows.has(a.id) ? 1 : 0))
            .slice(0, 30);
          if (!rows.length) {
            const e = document.createElement("p"); e.className = "muted small";
            e.textContent = PEOPLE.length ? "Nobody matches “" + search.value.trim() + "”." :
              "Loading people… if nobody appears, add by @username / email below.";
            results.appendChild(e); return;
          }
          rows.forEach((person) => results.appendChild(personRow(person)));
        }
        function renderAll() { renderCurrent(); renderResults(); }
        let searchTimer = null;
        search.addEventListener("input", () => {
          renderResults();
          clearTimeout(searchTimer);
          const q = search.value.trim().replace(/^@/, "");
          if (q.length < 2 || !kwiktokSupabase) return;
          searchTimer = setTimeout(async () => {
            try {
              const { data } = await kwiktokSupabase.from("profiles")
                .select("id,username,display_name,avatar_url")
                .or("username.ilike.%" + q + "%,display_name.ilike.%" + q + "%").limit(30);
              (data || []).forEach((x) => {
                if (x.id !== authUser?.id && !PEOPLE.some((y) => y.id === x.id))
                  PEOPLE.push({ id: x.id, name: x.display_name || x.username, username: x.username,
                    avatarUrl: x.avatar_url || "", handle: "@" + x.username });
              });
              renderResults();
            } catch {}
          }, 350);
        });
        renderAll();
        if (!PEOPLE.length && typeof loadPeople === "function") loadPeople().then(renderAll).catch(() => {});
      }));
      heading("Money");
      toggle("🎁", "LIVE gifts", "Activate gifts on your LIVE", "liveGiftsOn", true, (on) => {
        if (on) toast("🎁 LIVE gifts active — real money opens with the payment provider.");
      });
      row("🧑‍🤝‍🧑", "Guardian", store.get("liveGuardian","") || "Add a guardian for your LIVE", () => sub("Guardian", (p2) => {
        note(p2, "Your guardian can help watch over your LIVE and report problems.");
        const el = input(p2, "liveGuardianInput", "Guardian @username or email", store.get("liveGuardian",""));
        action(p2, "Save guardian", () => { store.set("liveGuardian", el.value.trim()); toast(el.value.trim() ? "🧑‍🤝‍🧑 Guardian saved: " + el.value.trim() : "Guardian cleared."); liveSettings(); }, true);
      }));
      row("🏆", "Ranking", "LIVE ranking & battles", () => sub("Ranking", (p2) => {
        note(p2, "Rankings open with the real streaming backend — no fake rankings. Your opt-in is saved now.");
        const on = store.get("liveRankingOptIn", false) === true;
        action(p2, (on ? "✓ " : "") + "Join LIVE ranking when it opens", () => {
          store.set("liveRankingOptIn", !on); toast("Ranking " + (!on ? "opt-in saved." : "opt-in off.")); liveSettings();
        }, true);
      }));
      row("⏺️", "LIVE recordings", store.get("liveAutoRecord", false) ? "Auto-record on" : "Save replays of your LIVE", () => sub("LIVE recordings", (p2) => {
        note(p2, "Replay saving connects with the streaming backend. Your choice is saved now — nothing is recorded secretly.");
        const on = store.get("liveAutoRecord", false) === true;
        action(p2, (on ? "✓ " : "") + "Save a replay after each LIVE", () => {
          store.set("liveAutoRecord", !on); toast("LIVE recordings " + (!on ? "on." : "off.")); liveSettings();
        }, true);
      }));
      row("🧲", "LIVE setup client acquisition", "Turn viewers into clients", () => sub("LIVE setup client acquisition", (p2) => {
        note(p2, "Add a booking / shop link viewers can tap during your LIVE.");
        const el = input(p2, "liveClientLinkInput", "Booking or shop link — https://…", store.get("liveClientLink",""));
        el.maxLength = 200;
        action(p2, "Save client link", () => {
          const v = el.value.trim();
          if (v && !/^https?:\/\//i.test(v)) { toast("Link must start with https://"); return; }
          store.set("liveClientLink", v); toast(v ? "🧲 Client link saved." : "Client link cleared."); liveSettings();
        }, true);
      }));
      heading("Content");
      toggle("🤖", "AI summaries", "Auto summary after your LIVE", "liveAiSummaries", false);
      toggle("🔞", "Audience 18+", "Only viewers 18 and over", "liveAudience18", false, (on) => {
        if (on) toast("🔞 Audience set to 18+ for this LIVE.");
      });
      toggle("🏷️", "AI-generated disclosure", "Label AI-generated content", "liveAiDisclosure", false);
      row("🖼️", "LIVE cover", "Cover image for your LIVE", () => sub("LIVE cover", (p2) => {
        note(p2, "Choose the cover image viewers see for your LIVE.");
        const prev = document.createElement("img"); prev.className = "live-cover-panel-preview"; prev.alt = "LIVE cover";
        const cur = $("#liveCoverPreview");
        if (cur && !cur.hidden && cur.src) { prev.src = cur.src; } else { prev.hidden = true; }
        p2.appendChild(prev);
        const file = document.createElement("input");
        file.type = "file"; file.accept = "image/*"; file.className = "panel-input"; file.id = "liveCoverPanelInput";
        p2.appendChild(file);
        file.addEventListener("change", () => {
          const f = file.files && file.files[0]; if (!f) return;
          const url = URL.createObjectURL(f);
          prev.src = url; prev.hidden = false;
          if (cur) { cur.src = url; cur.hidden = false; }
          toast("🖼️ LIVE cover set ✓");
        });
        action(p2, "Done", liveSettings, true);
      }));
    });
  }
  $("#liveSettingsBtn")?.addEventListener("click", liveSettings);
  $("#liveBoardsBtn")?.addEventListener("click", () => openPanel("Boards", (p) => {
    note(p, "Pin a board message on your LIVE screen for viewers.");
    const el = input(p, "liveBoardText", "Board message — e.g. New song tonight 🔥", store.get("liveBoard",""));
    action(p, "Pin board", () => {
      store.set("liveBoard", el.value.trim());
      const chip = $("#liveBoardChip"); chip.textContent = el.value.trim(); chip.hidden = !el.value.trim();
      panel().hidden = true; toast(el.value.trim() ? "📌 Board pinned." : "Board cleared.");
    }, true);
  }));
  $("#liveServiceBtn")?.addEventListener("click", () => openPanel("Service+", (p) => {
    note(p, "Need help with your LIVE? Support and a live agent are in Support / Help.");
    action(p, "Open Support", () => { panel().hidden = true; showView("support"); }, true);
  }));
  $("#liveFanClubBtn")?.addEventListener("click", () => openPanel("Fan Club", (p) => {
    note(p, "Name your Fan Club. Paid memberships open when the payment provider connects — joining is free until then, no fake charges.");
    const el = input(p, "fanClubName", "Fan Club name", store.get("fanClubName",""));
    action(p, "Save Fan Club", () => { store.set("fanClubName", el.value.trim()); panel().hidden = true; toast(el.value.trim() ? "❤️ Fan Club: " + el.value.trim() : "Fan Club name cleared."); }, true);
  }));
  $("#liveInteractBtn")?.addEventListener("click", () => openPanel("Interact", (p) => {
    note(p, "Set a question for viewers during your LIVE.");
    const el = input(p, "livePollQ", "Question — e.g. Which song next?", store.get("livePollQ",""));
    action(p, "Save question", () => { store.set("livePollQ", el.value.trim()); panel().hidden = true; toast(el.value.trim() ? "💬 Interact question saved." : "Question cleared."); }, true);
  }));
  $("#liveShareSetupBtn")?.addEventListener("click", async () => {
    const url = location.href.split("#")[0] + "#live";
    const text = "Join my KwikTok LIVE 🔴 " + ($("#liveTitle").value.trim() || "Let's enjoy a good time");
    if (navigator.share) { try { await navigator.share({ title: "KwikTok LIVE", text, url }); return; } catch {} }
    try { await navigator.clipboard.writeText(text + " " + url); toast("🔗 LIVE invite link copied."); }
    catch { toast(url); }
  });
  $("#livePromoteBtn")?.addEventListener("click", () => openPanel("Promote", (p) => {
    note(p, "Promote needs a real payment provider before it can run — nothing is charged and no fake promotion is sold.");
  }));
  $("#liveGoalBtn")?.addEventListener("click", () => openPanel("LIVE goal", (p) => {
    note(p, "Set a gift goal for this LIVE.");
    const el = input(p, "liveGoalText", "Goal — e.g. 500 coins for a new song", store.get("liveGoal",""));
    action(p, "Save LIVE goal", () => {
      store.set("liveGoal", el.value.trim()); panel().hidden = true;
      $("#liveGoalBtn").textContent = el.value.trim() ? "◎ " + el.value.trim().slice(0, 22) : "◎ LIVE goal";
      toast(el.value.trim() ? "◎ LIVE goal saved." : "LIVE goal cleared.");
    }, true);
  }));
  const savedGoal = store.get("liveGoal","");
  if (savedGoal) $("#liveGoalBtn").textContent = "◎ " + savedGoal.slice(0, 22);
  const savedBoard = store.get("liveBoard","");
  if (savedBoard) { const chip = $("#liveBoardChip"); chip.textContent = savedBoard; chip.hidden = false; }
  document.querySelectorAll("[data-live-mode]").forEach((b) => b.addEventListener("click", async () => {
    const mode = b.dataset.liveMode;
    if (mode === "gaming") {
      if (!navigator.mediaDevices?.getDisplayMedia) { toast("Mobile gaming screen share is not supported on this phone browser."); return; }
      try {
        const stream = await navigator.mediaDevices.getDisplayMedia({ video: true, audio: true });
        stopCamera(true); camStream = stream; activeVideo = $("#liveSetupPreview"); activeCanvas = $("#liveSetupCanvas");
        activeVideo.srcObject = stream; await activeVideo.play().catch(() => {});
        sizeCanvas(activeVideo, activeCanvas); cancelAnimationFrame(rafId); rafId = requestAnimationFrame(frameLoop);
        toast("📱 Mobile gaming — your screen is the LIVE preview.");
      } catch { toast("Screen share cancelled."); return; }
    } else if (mode === "voice") {
      await startCamera($("#liveSetupPreview"));
      camStream?.getVideoTracks().forEach((t) => { t.enabled = false; });
      toast("📞 Voice chat — camera off, microphone on.");
    } else {
      await startCamera($("#liveSetupPreview"));
      toast("📹 Device camera on.");
    }
    document.querySelectorAll("[data-live-mode]").forEach((x) => {
      x.classList.toggle("on", x === b); x.setAttribute("aria-pressed", String(x === b)); });
  }));
})();
console.info("KwikTok v64 — LIVE banner removed.");
console.info("KwikTok v72 — LIVE Settings About me bio editor, orderly sections, Moderators search people Add/Remove + current moderators, every arrow opens a real panel; v65 LIVE Settings exact: About me, noise suppression, stability, market, moderators, gifts, guardian, ranking, recordings, client acquisition, AI summaries, 18+, AI disclosure, cover.");

/* ===== v66 For You exact screenshot + correction: rail LEFT =====
   Top: LIVE STEM Community Following For You (Local/Shop/Trending/Discover
   scroll after) + search. Rail LEFT: live red-ring profile, heart, comment,
   save, share — real counts — spinning music disc. Caption aligned beside
   rail. Bottom: Home Friends + Inbox Profile. Repost/report live in the
   share sheet so the rail stays clean/orderly. */
(function v66() {
  const SVG = {
    heart: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 21s-7.5-4.9-10-9.3C.4 8.6 2.3 5 5.7 5c2 0 3.4 1.1 4.3 2.4h4C15 6.1 16.4 5 18.4 5c3.4 0 5.3 3.6 3.7 6.7C19.5 16.1 12 21 12 21z" transform="scale(.92) translate(1,0)"/></svg>',
    comment: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 3C6.5 3 2 6.9 2 11.7c0 2.7 1.5 5.1 3.8 6.6L5 22l4.3-2.1c.9.2 1.8.3 2.7.3 5.5 0 10-3.9 10-8.7S17.5 3 12 3z"/><circle cx="8" cy="11.5" r="1.4" fill="#000"/><circle cx="12" cy="11.5" r="1.4" fill="#000"/><circle cx="16" cy="11.5" r="1.4" fill="#000"/></svg>',
    save: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 3h12a1 1 0 0 1 1 1v17l-7-4.6L5 21V4a1 1 0 0 1 1-1z"/></svg>',
    share: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13 5.5V3l8 7-8 7v-2.6C7 14.4 4 16.6 2.5 20 2.8 13.5 6 8.6 13 5.5z"/></svg>'
  };
  const fmt = (n) => { n = Number(n) || 0;
    return n >= 1e6 ? (n / 1e6).toFixed(1).replace(/\.0$/, "") + "M" : n.toLocaleString("en-US"); };
  let commentCounts = {}, saveCounts = {}, shareCounts = {}, liveHosts = new Set();
  let myShares = store.get("myShares", {});
  const commentCount = (v) => Math.max(commentCounts[v.id] || 0, (comments[v.id] || []).length);
  const saveCount = (v) => Math.max(saveCounts[v.id] || 0, savedVideos.has(v.id) ? 1 : 0);
  const shareCount = (v) => Math.max(shareCounts[v.id] || 0, myShares[v.id] || 0);

  async function loadCounts() {
    if (!kwiktokSupabase) return;
    try {
      const { data } = await kwiktokSupabase.from("comments").select("video_id")
        .eq("status", "published").limit(2000);
      commentCounts = {}; (data || []).forEach((r) =>
        commentCounts[r.video_id] = (commentCounts[r.video_id] || 0) + 1);
    } catch {}
    try {
      const { data, error } = await kwiktokSupabase.rpc("video_save_counts");
      if (!error && data) { saveCounts = {};
        data.forEach((r) => saveCounts[r.video_id] = Number(r.saves) || 0); }
    } catch {}
    try {
      const { data, error } = await kwiktokSupabase.from("video_shares")
        .select("video_id").limit(2000);
      if (!error && data) { shareCounts = {};
        data.forEach((r) => shareCounts[r.video_id] = (shareCounts[r.video_id] || 0) + 1); }
    } catch {}
    paintCounts();
  }
  async function loadLiveHosts() {
    if (!kwiktokSupabase) return;
    try {
      const since = new Date(Date.now() - 120000).toISOString();
      const { data, error } = await kwiktokSupabase.from("live_sessions")
        .select("host_id").is("ended_at", null).gte("last_seen", since);
      if (error) return;
      liveHosts = new Set((data || []).map((r) => r.host_id));
      paintLive();
    } catch {}
  }
  function paintCounts() {
    document.querySelectorAll("#feed .card").forEach((card) => {
      const v = allVideos().find((x) => String(x.id) === String(card.dataset.id));
      if (!v) return;
      const set = (sel, n) => { const c = card.querySelector(sel + " .count");
        if (c) c.textContent = fmt(n); };
      set(".like-btn", likeCount(v)); set(".comment-btn", commentCount(v));
      set(".save-btn", saveCount(v)); set(".share-btn", shareCount(v));
    });
  }
  function paintLive() {
    document.querySelectorAll("#feed .card").forEach((card) => {
      const v = allVideos().find((x) => String(x.id) === String(card.dataset.id));
      const av = card.querySelector(".creator-avatar");
      if (!v || !av) return;
      const live = !!(v.authorId && liveHosts.has(v.authorId));
      av.classList.toggle("is-live", live);
      av.querySelector(".live-pill")?.remove();
      av.querySelector(".follow-plus")?.remove();
      if (live) { const p = document.createElement("span");
        p.className = "live-pill"; p.textContent = "LIVE"; av.appendChild(p);
        av.setAttribute("aria-label", "@" + v.author + " is LIVE — tap to watch");
      } else if (!follows.has(v.author)) { const p = document.createElement("span");
        p.className = "follow-plus"; p.textContent = "+"; av.appendChild(p); }
      av.onclick = (e) => { e.stopPropagation();
        if (live) showView("liveCenter"); else openCreatorProfile(v); };
    });
  }

  const STEM_RE = /stem|science|math|tech|engineer|code|coding|computer|physics|chemistry|biology|space|robot|ai\b|learn|school|education/i;
  const renderFeedV65 = renderFeed;
  renderFeed = function() {
    const tab = feedTab;
    if (tab === "stem") feedTab = "forYou";
    renderFeedV65();
    feedTab = tab;
    if (tab === "stem") {
      let kept = 0;
      document.querySelectorAll("#feed .card").forEach((card) => {
        const v = allVideos().find((x) => String(x.id) === String(card.dataset.id));
        const hit = v && STEM_RE.test((v.caption || "") + " " + (v.soundName || ""));
        if (hit) kept++; else { const cv = card.querySelector("video"); if (cv) pauseFeedVideo(cv); card.remove(); }
      });
      if (!kept) $("#feed").innerHTML =
        '<div class="empty-feed"><h2>STEM</h2><p>No STEM videos yet — post science, tech, math or coding and it lands here.</p></div>';
      observeCards();
    }
    document.querySelectorAll("#feed .card").forEach((card) => {
      const v = allVideos().find((x) => String(x.id) === String(card.dataset.id));
      const actions = card.querySelector(".actions");
      if (!v || !actions) return;
      actions.querySelector(".repost-btn")?.remove();
      actions.querySelector(".report-btn")?.remove();
      const swap = (sel, svg) => { const b = actions.querySelector(sel);
        if (!b) return null;
        const icon = b.querySelector(".icon"); if (icon) icon.innerHTML = svg;
        let c = b.querySelector(".count");
        if (!c) { const last = b.querySelector("span:last-child");
          if (last) { last.className = "count"; c = last; } }
        return b; };
      swap(".like-btn", SVG.heart); swap(".comment-btn", SVG.comment);
      swap(".save-btn", SVG.save); swap(".share-btn", SVG.share);
      // spinning music disc at the bottom of the rail
      if (!actions.querySelector(".music-disc")) {
        const disc = document.createElement("button");
        disc.type = "button"; disc.className = "music-disc";
        disc.setAttribute("aria-label", "Sound: " + (v.soundName || "Original sound"));
        disc.title = v.soundName || ("Original sound · @" + v.author);
        if (v.avatarUrl && /^https:\/\//.test(v.avatarUrl))
          disc.style.backgroundImage = `url("${v.avatarUrl.replace(/"/g, "%22")}")`;
        else disc.textContent = "♪";
        disc.addEventListener("click", (e) => { e.stopPropagation();
          if (typeof openSoundProfile === "function") openSoundProfile(v); });
        actions.appendChild(disc);
        const video = card.querySelector("video");
        if (video) { const sync = () =>
            disc.classList.toggle("paused", video.paused);
          video.addEventListener("play", sync);
          video.addEventListener("pause", sync); sync(); }
      }
      // caption: display name like the screenshot, sound line with ♪
      const name = card.querySelector(".author-name");
      if (name) name.textContent = v.name || v.author;
      const sound = card.querySelector(".sound-line");
      if (sound) sound.textContent = "♪ " + (v.soundName || ("Original sound · @" + v.author));
    });
    paintCounts(); paintLive();
  };

  // STEM tab + exact top order behaviour
  $("#tabStem")?.addEventListener("click", () => {
    feedTab = "stem";
    document.querySelectorAll("#topbar .tab").forEach((x) =>
      x.classList.toggle("active", x.id === "tabStem"));
    showView("feed"); renderFeed();
  });

  // Friends bottom tab highlights itself (people view)
  const showViewV65 = showView;
  showView = function(name) {
    showViewV65(name);
    if (name === "people") document.querySelectorAll("#bottomNav button")
      .forEach((b) => b.classList.toggle("active", b.dataset.view === "people"));
    if (name === "feed") { loadCounts(); loadLiveHosts(); }
  };

  // Real share count: every completed share action records one share
  document.querySelectorAll("[data-share]").forEach((b) =>
    b.addEventListener("click", () => {
      const kind = b.dataset.share;
      if (!["copy", "whatsapp", "messenger", "x", "facebook", "more"].includes(kind) || !shareVideo) return;
      const id = shareVideo.id;
      myShares[id] = (myShares[id] || 0) + 1; store.set("myShares", myShares);
      shareCounts[id] = Math.max(shareCounts[id] || 0, myShares[id]);
      paintCounts();
      if (kwiktokSupabase && isUuid(id))
        kwiktokSupabase.rpc("record_share", { p_video_id: id }).then(() => {}, () => {});
    }));
  // Save/like/comment taps repaint real counts right away
  document.addEventListener("click", (e) => {
    if (e.target.closest("#feed .save-btn, #feed .like-btn"))
      setTimeout(() => { paintCounts(); loadCounts(); }, 350);
  });

  loadCounts(); loadLiveHosts();
  setInterval(loadLiveHosts, 60000);
  if (!$("#feed").hidden) renderFeed();
})();
console.info("KwikTok v66 — For You exact: LIVE STEM Community Following For You, rail LEFT with live profile + real counts + spinning disc, Home Friends + Inbox Profile.");

/* ===== v67 comments exact screenshot + voice comments backend =====
   Bottom sheet over video top: Search related · N comments + sort ·
   ring avatar/name/text/date/Reply/creator-heart · like count + dislike ·
   View replies · Add comment pill with image/emoji/@/mic. Replies and
   likes write to Supabase; voice records, uploads, plays. */
(() => {
  const drawer = $("#commentDrawer"); if (!drawer) return;
  let sortMode = store.get("commentSort", "top");
  let expanded = new Set();
  let dislikes = new Set(store.get("commentDislikes", []));
  let reportedComments = new Set(store.get("reportedComments", []));
  let likeCounts = {}, dislikeCounts = {};
  let pendingImage = null; // {file,url}
  const HEART = '<svg viewBox="0 0 24 24" fill="none"><path d="M12 20.7C6.4 17 3 13.6 3 9.9 3 7.2 5 5 7.6 5c1.7 0 3.4.9 4.4 2.4C13 5.9 14.7 5 16.4 5 19 5 21 7.2 21 9.9c0 3.7-3.4 7.1-9 10.8z" stroke="currentColor" stroke-width="1.8"/></svg>';
  const DISLIKE = '<svg viewBox="0 0 24 24" fill="none"><path d="M7 11v9H4.5A1.5 1.5 0 0 1 3 18.5v-6A1.5 1.5 0 0 1 4.5 11H7zm0 0l4.2-7.2c1.5 0 2.6 1.2 2.4 2.7L13 10h6.1c1 0 1.8.9 1.6 1.9l-1 6.4c-.2 1-1 1.7-2 1.7H7" stroke="currentColor" stroke-width="1.7" transform="scale(1,-1) translate(0,-24)"/></svg>';
  const FLAG = '<svg viewBox="0 0 24 24" fill="none"><path d="M5 21V4" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/><path d="M5 4.5c4-2 7 2 12 0v8c-5 2-8-2-12 0" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>';
  const SORT = '<svg viewBox="0 0 24 24" fill="none"><path d="M4 6h13M4 11h9M4 16h5M18 9v9m0 0l-3-3m3 3l3-3" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const ICO = {
    image: '<svg viewBox="0 0 24 24" fill="none"><rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" stroke-width="1.8"/><circle cx="8.5" cy="10" r="1.6" fill="currentColor"/><path d="M4 17l5-4 4 3 3-2 4 3" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>',
    emoji: '<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.8"/><circle cx="8.8" cy="10" r="1.2" fill="currentColor"/><circle cx="15.2" cy="10" r="1.2" fill="currentColor"/><path d="M8 14.5c1 1.4 2.4 2 4 2s3-.6 4-2" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    at: '<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="4" stroke="currentColor" stroke-width="1.8"/><path d="M16 8v5a2.5 2.5 0 0 0 5 0V12a9 9 0 1 0-3.5 7" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    mic: '<svg viewBox="0 0 24 24" fill="none"><rect x="9" y="3" width="6" height="11" rx="3" stroke="currentColor" stroke-width="1.8"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>'
  };

  /* --- rebuild drawer chrome, keep #commentList + #replyBanner --- */
  const oldForm = $("#commentForm");
  const form = document.createElement("form"); form.id = "commentForm"; form.className = "cmt-composer";
  form.innerHTML = `
    <button type="button" class="cmt-my-ava" id="cmtMyAva" aria-label="Your profile">K</button>
    <div class="cmt-pill">
      <input type="text" id="commentInput" placeholder="Add comment..." maxlength="300" autocomplete="off">
      <button type="button" class="cmt-ico" id="cmtImageBtn" aria-label="Add photo">${ICO.image}</button>
      <button type="button" class="cmt-ico" id="cmtEmojiBtn" aria-label="Emoji">${ICO.emoji}</button>
      <button type="button" class="cmt-ico" id="cmtAtBtn" aria-label="Mention">@</button>
      <button type="button" class="cmt-ico" id="voiceCommentBtn" aria-label="Voice comment">${ICO.mic}</button>
    </div>
    <button type="submit" class="cmt-post" id="cmtPostBtn" aria-label="Post comment" hidden>➤</button>
    <input type="file" id="cmtImageFile" accept="image/*" hidden>`;
  form.querySelector("#cmtAtBtn").innerHTML = ICO.at;
  oldForm.replaceWith(form);

  const searchRow = document.createElement("div"); searchRow.className = "cmt-search-row";
  searchRow.innerHTML = `<button type="button" class="cmt-search" id="cmtSearch"></button>
    <button type="button" class="cmt-x" id="cmtCloseX" aria-label="Close comments">✕</button>`;
  const countRow = document.createElement("div"); countRow.className = "cmt-count-row";
  countRow.innerHTML = `<span id="cmtCount">0 comments</span>
    <button type="button" class="cmt-sort" id="cmtSortBtn" aria-label="Sort comments">${SORT}</button>
    <div class="cmt-sort-menu" id="cmtSortMenu" hidden>
      <button type="button" data-sort="top">Top</button>
      <button type="button" data-sort="newest">Newest</button>
    </div>`;
  const panel = document.createElement("div"); panel.className = "cmt-panel"; panel.id = "cmtPanel"; panel.hidden = true;
  const attachBox = document.createElement("div"); attachBox.id = "cmtAttachBox";
  const recBar = document.createElement("div"); recBar.id = "cmtRecBar"; recBar.hidden = true;
  drawer.prepend(countRow); drawer.prepend(searchRow);
  form.before(panel); form.before(attachBox); form.before(recBar);

  const input = () => $("#commentInput");
  const video = () => allVideos().find((v) => v.id === commentVideoId);
  function closeComments() {
    drawer.hidden = true; document.body.classList.remove("comments-open");
    panel.hidden = true; stopVoice(true);
  }
  $("#cmtCloseX").addEventListener("click", closeComments);
  $("#commentClose")?.addEventListener("click", closeComments);
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !drawer.hidden) closeComments(); });
  $("#feed")?.addEventListener("click", () => { if (!drawer.hidden) closeComments(); }, true);

  function relatedTerms() {
    const v = video(); if (!v) return "kwiktok";
    const tags = (v.caption || "").match(/#[\p{L}\p{N}_]+/gu) || [];
    const words = (v.caption || "").replace(/#\S+/g, "").split(/\s+/).filter((w) => w.length > 2).slice(0, 3);
    return (tags.map((x) => x.slice(1)).concat(words).join(" ") || v.author || "kwiktok").toLowerCase();
  }
  $("#cmtSearch").addEventListener("click", () => {
    const q = relatedTerms(); closeComments();
    const si = $("#searchInput"); if (si) si.value = q;
    if (typeof showView === "function") showView("discover");
    if (typeof renderDiscover === "function") renderDiscover();
  });
  const sortMenu = $("#cmtSortMenu");
  $("#cmtSortBtn").addEventListener("click", () => {
    sortMenu.hidden = !sortMenu.hidden;
    sortMenu.querySelectorAll("[data-sort]").forEach((b) => b.classList.toggle("active", b.dataset.sort === sortMode));
  });
  sortMenu.querySelectorAll("[data-sort]").forEach((b) => b.addEventListener("click", () => {
    sortMode = b.dataset.sort; store.set("commentSort", sortMode);
    sortMenu.hidden = true; renderComments();
  }));

  function paintMyAvatar() {
    const el = $("#cmtMyAva"); if (!el) return;
    if (user?.avatarUrl && /^https:\/\//.test(user.avatarUrl)) {
      el.style.backgroundImage = `url("${user.avatarUrl.replace(/"/g, "%22")}")`; el.textContent = "";
    } else { el.style.backgroundImage = ""; el.textContent = user ? (user.name || "K").trim()[0].toUpperCase() : "K"; }
  }
  $("#cmtMyAva").addEventListener("click", () => { closeComments(); if (typeof showView === "function") showView("profile"); });
  function paintPost() { $("#cmtPostBtn").hidden = !(input().value.trim() || pendingImage); }
  input().addEventListener("input", paintPost);

  /* --- backend load: comments + profiles + like/dislike counts --- */
  loadRemoteComments = async function (videoId) {
    if (!kwiktokSupabase || !isUuid(videoId)) return;
    try {
      const cols = [
        "id,user_id,body,voice_url,image_url,creator_liked,parent_id,created_at",
        "id,user_id,body,voice_url,parent_id,created_at",
        "id,user_id,body,created_at"
      ];
      let data = null;
      for (const c of cols) {
        const r = await kwiktokSupabase.from("comments").select(c)
          .eq("video_id", videoId).order("created_at", { ascending: true }).limit(300);
        if (!r.error) { data = r.data; break; }
      }
      if (!data) return;
      const ids = [...new Set(data.map((c) => c.user_id).filter(Boolean))];
      let profs = {};
      if (ids.length) {
        let r = await kwiktokSupabase.from("profiles")
          .select("id,username,display_name,avatar_url").in("id", ids);
        if (r.error) r = await kwiktokSupabase.from("profiles")
          .select("id,username,display_name").in("id", ids);
        profs = Object.fromEntries((r.data || []).map((p) => [p.id, p]));
        fetchFollowerCounts(ids);
      }
      const cids = data.map((c) => c.id);
      likeCounts = {}; dislikeCounts = {};
      if (cids.length) {
        const { data: lk } = await kwiktokSupabase.from("comment_likes")
          .select("comment_id,user_id").in("comment_id", cids);
        (lk || []).forEach((r) => {
          likeCounts[r.comment_id] = (likeCounts[r.comment_id] || 0) + 1;
          if (authUser && r.user_id === authUser.id) commentLikes.add(r.comment_id);
        });
        try {
          const { data: dk } = await kwiktokSupabase.from("comment_dislikes")
            .select("comment_id,user_id").in("comment_id", cids);
          (dk || []).forEach((r) => {
            dislikeCounts[r.comment_id] = (dislikeCounts[r.comment_id] || 0) + 1;
            if (authUser && r.user_id === authUser.id) dislikes.add(r.comment_id);
          });
        } catch {}
      }
      const remote = data.map((c) => {
        const p = profs[c.user_id] || {};
        return { id: c.id, userId: c.user_id, who: "@" + (p.username || "kwiktok"),
          name: p.display_name || p.username || "KwikTok user", avatarUrl: p.avatar_url || "",
          text: c.body || "", voice: c.voice_url || null, image: c.image_url || null,
          creatorLiked: !!c.creator_liked, parentId: c.parent_id || null, when: c.created_at };
      });
      const local = (comments[videoId] || []).filter((c) => !c.id || String(c.id).startsWith("local-"));
      comments[videoId] = [...remote, ...local];
      store.set("comments", comments);
      if (commentVideoId === videoId) renderComments();
      const btn = document.querySelector(`.card[data-id="${CSS.escape(videoId)}"] .comment-btn .count`);
      if (btn) btn.textContent = formatCount(comments[videoId].length);
    } catch {}
  };

  function fmtDate(when) {
    if (!when) return "";
    const d = new Date(when), s = (Date.now() - d) / 1000;
    if (s < 60) return "now";
    if (s < 3600) return Math.floor(s / 60) + "m";
    if (s < 86400) return Math.floor(s / 3600) + "h";
    if (s < 604800) return Math.floor(s / 86400) + "d";
    return (d.getMonth() + 1) + "-" + d.getDate();
  }
  function richText(el, text) {
    String(text || "").split(/(@[\p{L}\p{N}_.]+|#[\p{L}\p{N}_]+)/gu).forEach((part) => {
      if (/^[@#]/.test(part)) {
        const b = document.createElement("button");
        b.type = "button"; b.className = part[0] === "@" ? "mention" : "hashtag"; b.textContent = part;
        b.addEventListener("click", () => {
          closeComments();
          const si = $("#searchInput"); if (si) si.value = part.slice(1);
          if (typeof showView === "function") showView("discover");
          if (typeof renderDiscover === "function") renderDiscover();
        });
        el.appendChild(b);
      } else el.appendChild(document.createTextNode(part));
    });
  }
  function avatarEl(c) {
    const ring = document.createElement("button");
    ring.type = "button"; ring.className = "cmt-ring"; ring.setAttribute("aria-label", c.who || "profile");
    const av = document.createElement("span"); av.className = "cmt-ava";
    if (c.avatarUrl && /^https:\/\//.test(c.avatarUrl)) av.style.backgroundImage = `url("${c.avatarUrl.replace(/"/g, "%22")}")`;
    else av.textContent = (c.name || c.who || "K").replace(/^@/, "").trim()[0]?.toUpperCase() || "K";
    ring.appendChild(av);
    ring.addEventListener("click", () => {
      const v = video();
      closeComments();
      if (typeof openCreatorProfile === "function")
        openCreatorProfile({ author: (c.who || "").replace(/^@/, ""), name: c.name || c.who,
          authorId: c.userId || "", avatarUrl: c.avatarUrl || "", id: v?.id });
    });
    return ring;
  }
  let playingAudio = null;
  function voicePlayer(c) {
    const btn = document.createElement("button");
    btn.type = "button"; btn.className = "cmt-voice"; btn.setAttribute("aria-label", "Play voice comment");
    const bars = Array.from({ length: 18 }, (_, i) =>
      `<i style="height:${6 + Math.abs(Math.sin(i * 1.7 + String(c.id).length)) * 14}px"></i>`).join("");
    btn.innerHTML = `<span class="vp">▶</span><span class="bars">${bars}</span><span class="vd">Voice</span>`;
    const audio = new Audio(c.voice); audio.preload = "metadata";
    audio.addEventListener("loadedmetadata", () => {
      if (isFinite(audio.duration)) btn.querySelector(".vd").textContent =
        Math.floor(audio.duration / 60) + ":" + String(Math.floor(audio.duration % 60)).padStart(2, "0");
    });
    audio.addEventListener("ended", () => { btn.classList.remove("playing"); btn.querySelector(".vp").textContent = "▶"; });
    btn.addEventListener("click", () => {
      if (playingAudio && playingAudio !== audio) playingAudio.pause();
      if (audio.paused) { audio.play().catch(() => toast("Could not play voice comment.")); playingAudio = audio;
        btn.classList.add("playing"); btn.querySelector(".vp").textContent = "⏸"; }
      else { audio.pause(); btn.classList.remove("playing"); btn.querySelector(".vp").textContent = "▶"; }
    });
    return btn;
  }

  renderComments = function () {
    const list = $("#commentList"); if (!list) return;
    const all = comments[commentVideoId] || [];
    $("#cmtCount").textContent = all.length.toLocaleString() + (all.length === 1 ? " comment" : " comments");
    list.innerHTML = "";
    if (!all.length) { list.innerHTML = '<li class="cmt-empty">No comments yet. Be first 💬</li>'; return; }
    const byParent = {};
    all.forEach((c) => { const k = c.parentId || "root"; (byParent[k] = byParent[k] || []).push(c); });
    const roots = [...(byParent.root || [])];
    if (sortMode === "newest") roots.sort((a, b) => new Date(b.when || 0) - new Date(a.when || 0));
    else roots.sort((a, b) => ((likeCounts[b.id] || 0) - (likeCounts[a.id] || 0)) ||
      (new Date(b.when || 0) - new Date(a.when || 0)));
    const v = video();
    const iAmCreator = !!(authUser && v && (v.authorId === authUser.id ||
      (user && v.author && v.author.toLowerCase() === (user.username || "").toLowerCase())));

    const draw = (c, isReply) => {
      const li = document.createElement("li");
      li.className = "cmt" + (isReply ? " reply" : "");
      li.appendChild(avatarEl(c));
      const main = document.createElement("div"); main.className = "cmt-main";
      const name = document.createElement("div"); name.className = "cmt-name";
      name.appendChild(document.createTextNode(c.name || (c.who || "").replace(/^@/, "") || "KwikTok user"));
      const badge = document.createElement("span");
      badge.innerHTML = badgeHtml({ username: (c.who || "").replace(/^@/, ""), id: c.userId }, followerCounts[c.userId]);
      if (badge.innerHTML) name.appendChild(badge);
      main.appendChild(name);
      const imgInText = !c.image && /(https:\/\/\S+\.(?:jpg|jpeg|png|webp|gif)(?:\?\S*)?)/i.exec(c.text || "");
      const shownText = (c.text || "").replace(imgInText ? imgInText[1] : "", "").trim();
      if (shownText && shownText !== "🎤 Voice comment") {
        const tx = document.createElement("div"); tx.className = "cmt-text"; richText(tx, shownText); main.appendChild(tx);
      }
      const imgUrl = c.image || (imgInText && imgInText[1]);
      if (imgUrl) { const im = document.createElement("img"); im.className = "cmt-img"; im.src = imgUrl; im.alt = "Comment photo"; im.loading = "lazy"; main.appendChild(im); }
      if (c.voice) main.appendChild(voicePlayer(c));
      const meta = document.createElement("div"); meta.className = "cmt-meta";
      const date = document.createElement("span"); date.textContent = fmtDate(c.when); meta.appendChild(date);
      const reply = document.createElement("button"); reply.type = "button"; reply.textContent = "Reply";
      reply.addEventListener("click", () => requireSignIn(() => {
        replyToComment = isReply ? (all.find((x) => x.id === c.parentId) || c) : c;
        updateReplyBanner();
        if (isReply && c.who) input().value = c.who + " ";
        paintPost(); input().focus();
      }));
      meta.appendChild(reply);
      if (c.creatorLiked && v) {
        const ch = document.createElement("span"); ch.className = "cmt-creator";
        ch.title = "Liked by creator";
        const av = document.createElement("span"); av.className = "cmt-ava";
        if (v.avatarUrl && /^https:\/\//.test(v.avatarUrl)) av.style.backgroundImage = `url("${v.avatarUrl.replace(/"/g, "%22")}")`;
        else av.textContent = (v.name || v.author || "K")[0].toUpperCase();
        ch.append(av, Object.assign(document.createElement("i"), { textContent: "❤️" }));
        meta.appendChild(ch);
      }
      if (iAmCreator && isUuid(c.id)) {
        const cl = document.createElement("button"); cl.type = "button";
        cl.textContent = c.creatorLiked ? "❤️ Creator" : "🤍 Creator";
        cl.title = "Creator like";
        cl.addEventListener("click", async () => {
          c.creatorLiked = !c.creatorLiked; renderComments();
          if (kwiktokSupabase) {
            const { error } = await kwiktokSupabase.from("comments")
              .update({ creator_liked: c.creatorLiked }).eq("id", c.id);
            if (error) toast("Creator like saved on this phone only — database update may still be needed.");
          }
        });
        meta.appendChild(cl);
      }
      main.appendChild(meta);
      li.appendChild(main);

      const side = document.createElement("div"); side.className = "cmt-side";
      const like = document.createElement("button"); like.type = "button";
      like.className = "cmt-like" + (commentLikes.has(c.id) ? " on" : "");
      like.setAttribute("aria-label", "Like comment");
      like.innerHTML = HEART + `<span>${formatCount(likeCounts[c.id] || 0)}</span>`;
      like.addEventListener("click", () => requireSignIn(async () => {
        const on = !commentLikes.has(c.id);
        if (on) { commentLikes.add(c.id); likeCounts[c.id] = (likeCounts[c.id] || 0) + 1;
          if (dislikes.delete(c.id)) dislikeCounts[c.id] = Math.max(0, (dislikeCounts[c.id] || 1) - 1); }
        else { commentLikes.delete(c.id); likeCounts[c.id] = Math.max(0, (likeCounts[c.id] || 1) - 1); }
        store.set("commentLikes", [...commentLikes]); store.set("commentDislikes", [...dislikes]);
        renderComments();
        if (kwiktokSupabase && authUser && isUuid(c.id)) {
          try {
            if (on) { await kwiktokSupabase.from("comment_likes").insert({ user_id: authUser.id, comment_id: c.id });
              await kwiktokSupabase.from("comment_dislikes").delete().eq("user_id", authUser.id).eq("comment_id", c.id); }
            else await kwiktokSupabase.from("comment_likes").delete().eq("user_id", authUser.id).eq("comment_id", c.id);
          } catch {}
        }
      }));
      const dislike = document.createElement("button"); dislike.type = "button";
      dislike.className = "cmt-dislike" + (dislikes.has(c.id) ? " on" : "");
      dislike.setAttribute("aria-label", "Dislike comment");
      dislike.innerHTML = DISLIKE + (dislikeCounts[c.id] ? `<span>${formatCount(dislikeCounts[c.id])}</span>` : "");
      dislike.addEventListener("click", () => requireSignIn(async () => {
        const on = !dislikes.has(c.id);
        if (on) { dislikes.add(c.id); dislikeCounts[c.id] = (dislikeCounts[c.id] || 0) + 1;
          if (commentLikes.delete(c.id)) likeCounts[c.id] = Math.max(0, (likeCounts[c.id] || 1) - 1); }
        else { dislikes.delete(c.id); dislikeCounts[c.id] = Math.max(0, (dislikeCounts[c.id] || 1) - 1); }
        store.set("commentLikes", [...commentLikes]); store.set("commentDislikes", [...dislikes]);
        renderComments();
        if (kwiktokSupabase && authUser && isUuid(c.id)) {
          try {
            if (on) { const r = await kwiktokSupabase.from("comment_dislikes").insert({ user_id: authUser.id, comment_id: c.id });
              if (r.error) toast("Dislike saved on this phone only — database update may still be needed.");
              await kwiktokSupabase.from("comment_likes").delete().eq("user_id", authUser.id).eq("comment_id", c.id); }
            else await kwiktokSupabase.from("comment_dislikes").delete().eq("user_id", authUser.id).eq("comment_id", c.id);
          } catch {}
        }
      }));
      const report = document.createElement("button"); report.type = "button";
      report.className = "cmt-report" + (reportedComments.has(c.id) ? " on" : "");
      report.setAttribute("aria-label", "Report comment");
      report.setAttribute("aria-pressed", String(reportedComments.has(c.id)));
      report.title = "Report comment";
      report.innerHTML = FLAG;
      report.addEventListener("click", () => requireSignIn(() => {
        if (reportedComments.has(c.id)) { toast("Comment already reported — our team will review."); return; }
        if (authUser && c.userId && c.userId === authUser.id) { toast("This is your comment."); return; }
        window.openKwikReportDialog({ title: "Report comment", onSubmit: async (reason, details) => {
          const fullReason = "comment report: " + reason + (details ? " — " + details : "");
          reportedComments.add(c.id); store.set("reportedComments", [...reportedComments]);
          report.classList.add("on"); report.setAttribute("aria-pressed", "true");
          reports.push({ videoId: commentVideoId, commentId: c.id,
            at: new Date().toISOString(), reason: fullReason });
          store.set("reports", reports); if (typeof renderAdmin === "function") renderAdmin();
          if (authUser && kwiktokSupabase && isUuid(c.id)) {
            const { error } = await kwiktokSupabase.from("reports").insert({
              reporter_id: authUser.id,
              video_id: isUuid(commentVideoId) ? commentVideoId : null,
              comment_id: c.id, reason: fullReason });
            toast(error ? "Comment report saved on this phone only: " + error.message
                        : "Comment reported. Thank you — our team will review.");
          } else toast("Comment reported on this phone — online reporting opens on uploaded videos.");
        }});
      }));
      side.append(like, dislike, report);
      li.appendChild(side);
      list.appendChild(li);

      if (!isReply) {
        const kids = [...(byParent[c.id] || [])].sort((a, b) => new Date(a.when || 0) - new Date(b.when || 0));
        if (kids.length) {
          const open = expanded.has(c.id);
          const vr = document.createElement("button"); vr.type = "button"; vr.className = "cmt-view-replies";
          vr.textContent = open ? "Hide replies ⌃" : `View ${kids.length} ${kids.length === 1 ? "reply" : "replies"} ⌄`;
          vr.addEventListener("click", () => { open ? expanded.delete(c.id) : expanded.add(c.id); renderComments(); });
          list.appendChild(vr);
          if (open) kids.forEach((k) => draw(k, true));
        }
      }
    };
    roots.forEach((c) => draw(c, false));
  };

  openComments = function (id) {
    commentVideoId = id; replyToComment = null; updateReplyBanner();
    expanded = new Set();
    $("#cmtSearch").innerHTML = "Search: <b></b>";
    $("#cmtSearch b").textContent = relatedTerms() + " 🔍";
    paintMyAvatar(); paintPost();
    renderComments();
    drawer.hidden = false; document.body.classList.add("comments-open");
    loadRemoteComments(id);
  };

  /* --- composer: emoji / @mention / image --- */
  const EMOJIS = ["😂","❤️","🔥","🥰","😍","👏","🙏","💯","😭","🤣","🥳","😎","👑","💎","🎶","🌹","🦁","⭐","😘","🤔","😮","👍","🙌","💪","🎉","😴","🤯","🥹","😅","🫶","👀","💥"];
  function togglePanel(kind) {
    if (!panel.hidden && panel.dataset.kind === kind) { panel.hidden = true; return; }
    panel.dataset.kind = kind; panel.hidden = false; panel.innerHTML = "";
    if (kind === "emoji") {
      const grid = document.createElement("div"); grid.className = "cmt-emoji-grid";
      EMOJIS.forEach((e) => { const b = document.createElement("button"); b.type = "button"; b.textContent = e;
        b.addEventListener("click", () => { input().value += e; paintPost(); input().focus(); }); grid.appendChild(b); });
      panel.appendChild(grid);
    } else {
      panel.innerHTML = '<div class="muted small" style="padding:6px">Mention someone…</div>';
      const drawPeople = () => {
        const seen = new Set(); const rows = [];
        (comments[commentVideoId] || []).forEach((c) => {
          const u = (c.who || "").replace(/^@/, ""); if (u && !seen.has(u)) { seen.add(u);
            rows.push({ username: u, name: c.name || u, avatarUrl: c.avatarUrl || "" }); } });
        (typeof PEOPLE !== "undefined" ? PEOPLE : []).forEach((p) => {
          if (p.username && !seen.has(p.username)) { seen.add(p.username); rows.push(p); } });
        panel.innerHTML = rows.length ? "" : '<div class="muted small" style="padding:6px">No people yet — type @username.</div>';
        rows.slice(0, 20).forEach((p) => {
          const b = document.createElement("button"); b.type = "button"; b.className = "cmt-mention-row";
          const av = document.createElement("span"); av.className = "cmt-ava";
          if (p.avatarUrl && /^https:\/\//.test(p.avatarUrl)) av.style.backgroundImage = `url("${p.avatarUrl.replace(/"/g, "%22")}")`;
          else av.textContent = (p.name || p.username)[0].toUpperCase();
          const tx = document.createElement("span");
          tx.innerHTML = `<strong></strong><small>@${escapeHtml(p.username)}</small>`;
          tx.querySelector("strong").textContent = p.name || p.username;
          b.append(av, tx);
          b.addEventListener("click", () => {
            input().value = (input().value.replace(/@\S*$/, "") + "@" + p.username + " ");
            panel.hidden = true; paintPost(); input().focus();
          });
          panel.appendChild(b);
        });
      };
      drawPeople();
      if (typeof loadPeople === "function") loadPeople().then(() => { if (!panel.hidden && panel.dataset.kind === "at") drawPeople(); });
    }
  }
  $("#cmtEmojiBtn").addEventListener("click", () => togglePanel("emoji"));
  $("#cmtAtBtn").addEventListener("click", () => togglePanel("at"));
  $("#cmtImageBtn").addEventListener("click", () => requireSignIn(() => $("#cmtImageFile").click()));
  $("#cmtImageFile").addEventListener("change", (e) => {
    const f = e.target.files[0]; e.target.value = ""; if (!f) return;
    if (!f.type.startsWith("image/")) { toast("Pick a photo for your comment."); return; }
    if (f.size > 10 * 1024 * 1024) { toast("Photo is over 10 MB — pick a smaller one."); return; }
    pendingImage = { file: f, url: URL.createObjectURL(f) };
    attachBox.innerHTML = "";
    const box = document.createElement("div"); box.className = "cmt-attach-preview";
    box.innerHTML = `<img alt=""><span></span><button type="button">Remove</button>`;
    box.querySelector("img").src = pendingImage.url;
    box.querySelector("span").textContent = "Photo ready to post";
    box.querySelector("button").addEventListener("click", () => {
      URL.revokeObjectURL(pendingImage.url); pendingImage = null; attachBox.innerHTML = ""; paintPost(); });
    attachBox.appendChild(box); paintPost(); input().focus();
  });

  async function uploadCommentFile(file, kind) {
    const safe = (file.name || kind).replace(/[^\w.]+/g, "_").slice(-60);
    const path = authUser.id + "/comment-" + kind + "-" + Date.now() + "-" + safe;
    const up = await kwiktokSupabase.storage.from("videos").upload(path, file,
      { contentType: file.type || "application/octet-stream" });
    if (up.error) throw up.error;
    return kwiktokSupabase.storage.from("videos").getPublicUrl(path).data.publicUrl;
  }
  async function postComment({ text, imageFile = null, voiceBlob = null }) {
    const cid = clientUuid();
    const parentId = replyToComment?.id && isUuid(replyToComment.id) ? replyToComment.id : null;
    const c = { id: "local-" + cid, userId: authUser?.id || "", who: "@" + (user.username || "kwiktok"),
      name: user.name || user.username, avatarUrl: user.avatarUrl || "",
      text: text || (voiceBlob ? "🎤 Voice comment" : "📷 Photo"),
      image: imageFile ? URL.createObjectURL(imageFile) : null,
      voice: voiceBlob ? URL.createObjectURL(voiceBlob) : null,
      parentId, when: new Date().toISOString() };
    (comments[commentVideoId] = comments[commentVideoId] || []).push(c);
    if (parentId) expanded.add(parentId);
    store.set("comments", comments); renderComments();
    const list = $("#commentList"); list.scrollTop = list.scrollHeight;
    if (!(authUser && kwiktokSupabase && isUuid(commentVideoId))) {
      if (!isUuid(commentVideoId)) toast("Comment saved on this phone — online comments open on uploaded videos.");
      return;
    }
    try {
      let imageUrl = null, voiceUrl = null;
      if (imageFile) imageUrl = await uploadCommentFile(imageFile, "img");
      if (voiceBlob) voiceUrl = await uploadCommentFile(
        new File([voiceBlob], "voice." + ((voiceBlob.type.split("/")[1] || "webm").split(";")[0]),
          { type: voiceBlob.type }), "voice");
      const body = text || (voiceUrl ? "🎤 Voice comment" : "📷 Photo");
      let row = { user_id: authUser.id, video_id: commentVideoId, body,
        client_id: cid, parent_id: parentId, voice_url: voiceUrl, image_url: imageUrl };
      let { error } = await kwiktokSupabase.from("comments").insert(row);
      if (error && imageUrl) // image_url column not run yet: keep photo as link in body
        ({ error } = await kwiktokSupabase.from("comments").insert(
          { user_id: authUser.id, video_id: commentVideoId, body: (body + " " + imageUrl).slice(0, 300),
            client_id: cid, parent_id: parentId, voice_url: voiceUrl }));
      if (error) ({ error } = await kwiktokSupabase.from("comments").insert(
        { user_id: authUser.id, video_id: commentVideoId, body }));
      if (error) toast("Comment saved on this phone only: " + error.message);
      else loadRemoteComments(commentVideoId);
    } catch (e) { toast("Comment saved on this phone only: " + (e.message || e)); }
  }
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const text = input().value.trim();
    if (!text && !pendingImage) return;
    if (store.get("commentPermission", "everyone") === "none" && video()?.mine) {
      toast("Comments are off for your videos in Settings."); return; }
    requireSignIn(async () => {
      const img = pendingImage?.file || null;
      input().value = ""; pendingImage = null; attachBox.innerHTML = "";
      panel.hidden = true; paintPost();
      await postComment({ text, imageFile: img });
      replyToComment = null; updateReplyBanner();
    });
  });

  /* --- voice comment: mic record -> upload -> play --- */
  let rec = null, recChunks = [], recStream = null, recTimer = null, recStart = 0;
  function stopVoice(cancel) {
    if (rec && rec.state === "recording") { rec.dataset.cancel = cancel ? "1" : ""; rec.stop(); }
    clearInterval(recTimer); recBar.hidden = true;
    $("#voiceCommentBtn")?.classList.remove("rec");
  }
  $("#voiceCommentBtn").addEventListener("click", () => {
    if (rec && rec.state === "recording") { stopVoice(false); return; }
    requireSignIn(async () => {
      try {
        recStream = await navigator.mediaDevices.getUserMedia({ audio: true });
      } catch { toast("Allow microphone for voice comment."); return; }
      recChunks = []; rec = new MediaRecorder(recStream);
      rec.ondataavailable = (ev) => { if (ev.data.size) recChunks.push(ev.data); };
      rec.onstop = async () => {
        recStream?.getTracks().forEach((t) => t.stop()); recStream = null;
        clearInterval(recTimer); recBar.hidden = true;
        $("#voiceCommentBtn")?.classList.remove("rec");
        if (rec.dataset.cancel) return;
        const blob = new Blob(recChunks, { type: rec.mimeType || "audio/webm" });
        if (blob.size < 800) { toast("Voice comment too short — tap mic and speak."); return; }
        await postComment({ text: input().value.trim(), voiceBlob: blob });
        input().value = ""; paintPost();
        replyToComment = null; updateReplyBanner();
      };
      rec.start(); recStart = Date.now();
      $("#voiceCommentBtn").classList.add("rec");
      recBar.hidden = false;
      recBar.innerHTML = `<div class="cmt-recbar"><span class="dot"></span><span id="cmtRecTime">Recording 0:00</span>
        <button type="button" class="cancel" id="cmtRecCancel">Cancel</button>
        <button type="button" class="send" id="cmtRecSend">Send ➤</button></div>`;
      $("#cmtRecCancel").addEventListener("click", () => stopVoice(true));
      $("#cmtRecSend").addEventListener("click", () => stopVoice(false));
      recTimer = setInterval(() => {
        const s = Math.floor((Date.now() - recStart) / 1000);
        const el = $("#cmtRecTime");
        if (el) el.textContent = "Recording " + Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
        if (s >= 60) stopVoice(false);
      }, 250);
    });
  });
})();
console.info("KwikTok v67 — comments exact sheet: search related, N comments + sort, ring avatars, like/dislike, view replies, image/emoji/@/mic composer, voice comments record/upload/play.");

/* ===== v68 report flags =====
   For You rail (LEFT): flag icon under share, above music disc — report
   video. Each comment already gets its flag on the right side (v67 draw).
   Reports write to Supabase reports table; local/seed content is honest
   phone-only. One report per person per video/comment on this phone. */
(function v68() {
  const FLAG = '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 21V4" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/><path d="M5 4.5c4-2 7 2 12 0v8c-5 2-8-2-12 0" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>';
  let reportedVideos = new Set(store.get("reportedVideos", []));
  const renderFeedV67 = renderFeed;
  renderFeed = function() {
    renderFeedV67();
    document.querySelectorAll("#feed .card").forEach((card) => {
      const v = allVideos().find((x) => String(x.id) === String(card.dataset.id));
      const actions = card.querySelector(".actions");
      if (!v || !actions || actions.querySelector(".report-flag-btn")) return;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "action report-flag-btn" + (reportedVideos.has(v.id) ? " reported" : "");
      btn.setAttribute("aria-label", "Report video");
      btn.setAttribute("aria-pressed", String(reportedVideos.has(v.id)));
      btn.title = "Report video";
      btn.innerHTML = `<span class="icon">${FLAG}</span>`;
      btn.addEventListener("click", (e) => { e.stopPropagation(); requireSignIn(() => {
        if (reportedVideos.has(v.id)) { toast("Video already reported — our team will review."); return; }
        if (v.mine || (authUser && v.authorId && v.authorId === authUser.id)) {
          toast("This is your video."); return; }
        window.openKwikReportDialog({ title: "Report video", onSubmit: async (reason, details) => {
          const fullReason = "video report: " + reason + (details ? " — " + details : "");
          reportedVideos.add(v.id); store.set("reportedVideos", [...reportedVideos]);
          btn.classList.add("reported"); btn.setAttribute("aria-pressed", "true");
          reports.push({ videoId: v.id, at: new Date().toISOString(), reason: fullReason });
          store.set("reports", reports); if (typeof renderAdmin === "function") renderAdmin();
          if (authUser && kwiktokSupabase && isUuid(v.id)) {
            const { error } = await kwiktokSupabase.from("reports").insert({
              reporter_id: authUser.id, video_id: v.id, reason: fullReason });
            toast(error ? "Report saved on this phone only: " + error.message
                        : "Reported. Thank you — our team will review.");
          } else toast("Reported on this phone — online reporting opens on uploaded videos.");
        }});
      }); });
      const disc = actions.querySelector(".music-disc");
      if (disc) actions.insertBefore(btn, disc); else actions.appendChild(btn);
    });
  };
  if (!$("#feed").hidden) renderFeed();
})();
console.info("KwikTok v68 — report flag on For You rail (report video) + report flag right of every comment, backend reports table.");

/* ===== v69 report dialog (exact old layout) =====
   Flag + Report video/comment title, child-danger warning, reason list
   (Child Safety/CSAE, Sexual, Harassment, Violence, Hate, Spam, Illegal,
   Other), details box, Submit, confidential-moderators note. */
(function v69() {
  const REASONS = [
    ["🛡️", "Child Safety / CSAE"],
    ["🔞", "Sexual content"],
    ["😡", "Harassment"],
    ["⚠️", "Violence"],
    ["🚫", "Hate"],
    ["📩", "Spam"],
    ["⚖️", "Illegal content"],
    ["•••", "Other"]
  ];
  const FLAG = '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 21V4" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/><path d="M5 4.5c4-2 7 2 12 0v8c-5 2-8-2-12 0" fill="#fe2c55" stroke="#fe2c55" stroke-width="1.8" stroke-linejoin="round"/></svg>';
  const overlay = document.createElement("div");
  overlay.id = "reportDialog"; overlay.hidden = true;
  overlay.innerHTML = `
    <div class="report-card" role="dialog" aria-modal="true" aria-labelledby="reportTitle">
      <div class="report-head">
        <span class="report-flag">${FLAG}</span>
        <h2 id="reportTitle">Report video</h2>
        <button type="button" class="report-x" aria-label="Close">✕</button>
      </div>
      <div class="report-danger">⚠️ <strong>Child in danger?</strong> If a child is in
        immediate danger, call local emergency services (911 in the US) right away —
        then submit this report so moderators can act fast.</div>
      <p class="report-why">Why are you reporting this?</p>
      <div class="report-reasons" role="radiogroup" aria-label="Report reason"></div>
      <label class="report-details-label" for="reportDetails">Details (optional)</label>
      <textarea id="reportDetails" maxlength="500" rows="3"
        placeholder="Add details for the moderators…"></textarea>
      <p class="report-confidential">🔒 Confidential: only KwikTok moderators can see
        your report. The person you report will not be told who reported them.</p>
      <button type="button" class="report-submit" disabled>Submit</button>
      <button type="button" class="report-cancel">Cancel</button>
    </div>`;
  document.body.appendChild(overlay);
  const reasonsBox = overlay.querySelector(".report-reasons");
  const submitBtn = overlay.querySelector(".report-submit");
  const detailsEl = overlay.querySelector("#reportDetails");
  let selected = "", onSubmit = null;
  REASONS.forEach(([icon, label]) => {
    const b = document.createElement("button");
    b.type = "button"; b.className = "report-reason"; b.dataset.reason = label;
    b.setAttribute("role", "radio"); b.setAttribute("aria-checked", "false");
    b.innerHTML = `<span class="rr-ico"></span><span class="rr-label"></span><span class="rr-dot"></span>`;
    b.querySelector(".rr-ico").textContent = icon;
    b.querySelector(".rr-label").textContent = label;
    b.addEventListener("click", () => {
      selected = label;
      reasonsBox.querySelectorAll(".report-reason").forEach((x) => {
        const on = x === b; x.classList.toggle("on", on);
        x.setAttribute("aria-checked", String(on)); });
      submitBtn.disabled = false;
    });
    reasonsBox.appendChild(b);
  });
  function close() { overlay.hidden = true; onSubmit = null; }
  overlay.querySelector(".report-x").addEventListener("click", close);
  overlay.querySelector(".report-cancel").addEventListener("click", close);
  overlay.addEventListener("click", (e) => { if (e.target === overlay) close(); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !overlay.hidden) close(); });
  submitBtn.addEventListener("click", async () => {
    if (!selected || !onSubmit) return;
    submitBtn.disabled = true; submitBtn.textContent = "Submitting…";
    try { await onSubmit(selected, detailsEl.value.trim()); close(); }
    catch (e) { toast("Could not submit report: " + (e.message || e)); }
    submitBtn.textContent = "Submit"; submitBtn.disabled = !selected;
  });
  window.openKwikReportDialog = ({ title, onSubmit: cb }) => {
    overlay.querySelector("#reportTitle").textContent = title || "Report";
    selected = ""; onSubmit = cb; detailsEl.value = "";
    reasonsBox.querySelectorAll(".report-reason").forEach((x) => {
      x.classList.remove("on"); x.setAttribute("aria-checked", "false"); });
    submitBtn.disabled = true; submitBtn.textContent = "Submit";
    overlay.hidden = false;
    overlay.querySelector(".report-reason")?.focus();
  };
})();
console.info("KwikTok v69 — report dialog: flag Report video/comment, child-danger warning, Child Safety/CSAE Sexual Harassment Violence Hate Spam Illegal Other, details, Submit, confidential moderators.");

/* ===== v70 camera effects carousel/panel, CREATE screen, LIVE modes/tools ===== */
(function v70(){
 const view=$("#createView"); if(!view) return;
 const CATS=["Appearance","Trending","Funny","Music","Games","Christmas","Vibe","AI","Meme"];
 const CREATORS=["KwikTok","Billie House","Davincci","Maya Glow","Island Vibe","Kwik Creator","Dah-Master"];
 /* v85 full review: ONE copy of every effect in ONE category only (no Trending+Appearance
    duplicates), redundant glow clones and broken-name effects removed (Soft Skin, Beauty Clean,
    Clear Skin, Natural Face, Glow Up, Fresh Face, Studio Light, Film Grain, Duo Split, Poster Pop,
    Sky Dream, Sunset Vibe, Side Eye, Meme Face, Fire Head, Level Up, AI Dream, Chrome, Blush Pink).
    34 effects, each with a distinct filter + face-tracked look. */
 const SEED={
  Appearance:[["Beauty ♡","♡","brightness(1.15) contrast(1.05) saturate(1.32) hue-rotate(-5deg)"],["Blue Gloss","💙","brightness(1.14) saturate(1.25) hue-rotate(12deg)"],["Pretty","💗","brightness(1.15) saturate(1.3) hue-rotate(-6deg)"],["Dramatic","🖤","brightness(1.1) contrast(1.12) saturate(1.4)"],["Cutest","🧸","brightness(1.16) saturate(1.32) hue-rotate(-8deg)"],["Soft Aura","🤍","brightness(1.18) contrast(.92) saturate(1.05)"],["Beauty Boost","💎","brightness(1.17) saturate(1.35) hue-rotate(-4deg)"],["Soft Drop","💧","brightness(1.15) saturate(1.15) hue-rotate(8deg)"],["Soft Lyrics","🎵","brightness(1.13) saturate(1.25) hue-rotate(-6deg)"],["Star Gloss","⭐","brightness(1.16) saturate(1.3) hue-rotate(-3deg)"]],
  Trending:[["Clean Glow","✨","brightness(1.14) saturate(1.22)"],["Soft Blush","🌸","brightness(1.1) saturate(1.35) hue-rotate(-8deg)"],["Golden Hour","🌅","sepia(.4) saturate(1.45) brightness(1.08)"],["Island Vibe","🌺","saturate(1.65) contrast(1.08)"],["Neon Night","💜","hue-rotate(35deg) saturate(1.7) contrast(1.12)"]],
  Funny:[["Big Laugh","😂","saturate(1.6) contrast(1.15)"],["Clown Pop","🤡","hue-rotate(-25deg) saturate(1.9)"]],
  Music:[["Dancehall Fire","🔥","saturate(1.75) contrast(1.15) hue-rotate(-10deg)"],["Konpa Love","❤️","brightness(1.1) saturate(1.45) hue-rotate(-8deg)"],["Beat Drop","🎧","hue-rotate(45deg) saturate(1.8)"],["Stage Lights","🎤","contrast(1.25) saturate(1.6) brightness(1.08)"]],
  Games:[["Retro Arcade","🕹️","sepia(.3) saturate(1.8) contrast(1.2)"],["Winner Crown","👑","brightness(1.12) saturate(1.4)"]],
  Christmas:[["Christmas Tree","🎄","saturate(1.5) hue-rotate(-12deg) brightness(1.06)"],["Snow Glow","❄️","brightness(1.22) saturate(.85) hue-rotate(15deg)"],["Santa Hat","🎅","saturate(1.45) contrast(1.08)"],["Gift Sparkle","🎁","brightness(1.15) saturate(1.6)"]],
  Vibe:[["Ocean Vibe","🌊","hue-rotate(28deg) saturate(1.45) brightness(1.06)"]],
  AI:[["AI Self","🤖","brightness(1.16) contrast(1.06) saturate(1.28)"],["AI Neon","⚡","hue-rotate(90deg) saturate(1.9) contrast(1.2)"]],
  Meme:[["No Cap","🧢","saturate(1.5) contrast(1.12)"]]};
 const fxSlug=n=>n.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
 const FX=[]; CATS.forEach((cat,ci)=>SEED[cat].forEach((s,i)=>{
   if(FX.some(f=>f.name===s[0]))return; // v85: never a second copy, in any view
   FX.push({id:fxSlug(s[0]),cat,cats:[cat],name:s[0],icon:s[1],css:s[2],sticker:"",
   creator:ci===0?"KwikTok":((ci+i)%3===0?"KwikTok":CREATORS[(ci+i)%CREATORS.length]),hue:(ci*47+i*61)%360});}));
 const BEAUTY10=["Beauty ♡","Blue Gloss","Pretty","Dramatic","Cutest","Soft Aura","Beauty Boost","Soft Drop","Soft Lyrics","Star Gloss"];
 const FX_ALIAS={"Beauty ♡":"beauty heart glam makeup clean glow glasses","Blue Gloss":"blue gloss glossy lips makeup glam","Pretty":"pretty pink cute makeup glam","Dramatic":"dramatic dark bold makeup glam","Cutest":"cutest cute pink blush makeup","Soft Aura":"soft aura glow halo clean","Beauty Boost":"beauty boost glow clean skin makeup","Soft Drop":"soft drop dewy glow glossy","Soft Lyrics":"soft lyrics music notes song","Star Gloss":"star gloss gold glossy sparkle"};
 const fxNorm=s=>String(s||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g," ").trim();
 const FACES=["1494790108377-be9c29b29330", "1507003211169-0a1dd7228f2d", "1534528741775-53994a69daeb", "1506794778202-cad84cf45f1d", "1517841905240-472988babdf9", "1539571696357-5a69c17a67c6", "1524504388940-b1c1722653e1", "1488426862026-3ee34a7d66df", "1463453091185-61582044d556", "1544005313-94ddf0286df2", "1529626455594-4ff0802cfb7e", "1500648767791-00dcc994a43e"];
 const faceImg=(fx,sz)=>"https://images.unsplash.com/photo-"+FACES[(fx.hue+fx.name.length)%FACES.length]+"?w="+sz+"&q=60&auto=format&fit=crop";
 let saved=new Set(store.get("fxSaved",[]).map(id=>({ "Trending-10":"clean-glow","Trending-11":"soft-blush","Trending-12":"golden-hour","Trending-13":"island-vibe","Trending-15":"neon-night","Games-0":"pixel-quest","Games-1":"retro-arcade","Games-2":"winner-crown","Christmas-0":"christmas-tree","Christmas-1":"snow-glow","Christmas-2":"santa-hat","Christmas-3":"gift-sparkle","Funny-0":"big-laugh","Funny-1":"clown-pop","Funny-2":"cat-ears","Music-0":"dancehall-fire","Music-1":"konpa-love","Music-2":"beat-drop","Music-3":"stage-lights","Vibe-0":"good-vibe","Vibe-2":"ocean-vibe","AI-0":"ai-self","AI-2":"ai-neon","Meme-2":"no-cap" }[id]||id)).filter(id=>FX.some(f=>f.id===id))), current=null, cat="Trending", query="", labelT=null;
 const el=(tag,cls,html)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;return e;};
 const label=el("div","fx-label"); label.innerHTML='<div class="fx-label-icon"></div><strong></strong><button type="button"></button>'; view.appendChild(label);
 const savedChip=el("button","fx-saved-chip","🔖 Saved"); savedChip.type="button"; view.appendChild(savedChip);
 const glassesChip=el("button","fx-glasses-chip","👓 Black glasses: Off"); glassesChip.type="button"; glassesChip.hidden=true; view.appendChild(glassesChip);
 window.kwiktokBeautyGlasses=!!store.get("beautyGlasses",false);
 function syncGlassesChip(){const on=!!window.kwiktokBeautyGlasses;
   glassesChip.textContent="👓 Black glasses: "+(on?"On":"Off");glassesChip.classList.toggle("on",on);
   glassesChip.hidden=!(current&&current.name==="Beauty ♡")||!view.classList.contains("fx-browsing");}
 glassesChip.addEventListener("click",()=>{window.kwiktokBeautyGlasses=!window.kwiktokBeautyGlasses;
   store.set("beautyGlasses",window.kwiktokBeautyGlasses);syncGlassesChip();applyCameraLook();
   toast(window.kwiktokBeautyGlasses?"👓 Beauty ♡ + black glasses on.":"♡ Beauty ♡ — glasses off.");});
 const hint=el("div","fx-tap-hint",'<span class="fx-hand">☝️</span>Tap screen'); view.appendChild(hint);
 const carousel=el("div","fx-carousel"); carousel.setAttribute("aria-label","Effects carousel"); view.appendChild(carousel);
 const allBar=el("div","fx-allbar");
 allBar.innerHTML='<button type="button" class="fx-gallery" aria-label="Upload from gallery">🖼</button><button type="button" class="fx-all-main"><span class="fx-bookmark">🔖</span> All effects <span class="fx-expand">⛶</span></button><button type="button" class="fx-close" aria-label="Close effects">×</button>';
 view.appendChild(allBar);
 const panel=el("div","fx-panel"); panel.hidden=true;
 panel.innerHTML='<div class="fx-panel-top"><span class="fx-panel-title">✨ All Effects</span><button type="button" class="fx-panel-close" aria-label="Close effects panel">×</button></div><input class="fx-search" type="search" placeholder="🔍 Search: beauty, blue gloss, pretty, star…" aria-label="Search effects"><div class="fx-tabs"></div><div class="fx-grid"></div>';
 view.appendChild(panel);
 function syncSaved(){store.set("fxSaved",[...saved]);savedChip.hidden=!current||!view.classList.contains("fx-browsing");
   savedChip.classList.toggle("on",!!current&&saved.has(current.id));
   savedChip.textContent=current&&saved.has(current.id)?"🔖 Saved ✓":"🔖 Save";}
 function apply(fx,announce){
   /* v84: effect only — Smooth/Beauty stay exactly where the user set them */
   current=fx; currentFilter=fx.css; effectSticker=""; window.setKwikAR(fx);
   applyCameraLook();
   const li=label.querySelector(".fx-label-icon");li.textContent=fx.icon;li.style.display="none";
   label.querySelector("strong").textContent=fx.name;
   label.querySelector("button").textContent="Created by: "+fx.creator+" ›";
   savedChip.hidden=false; label.hidden=false; syncGlassesChip(); clearTimeout(labelT); labelT=setTimeout(()=>{label.hidden=true;},2000); syncSaved();
   carousel.querySelectorAll(".fx-circle").forEach(c=>c.classList.toggle("on",c.dataset.id===fx.id));
   panel.querySelectorAll(".fx-tile").forEach(c=>c.classList.toggle("on",c.dataset.id===fx.id));
   if(announce)toast(fx.name+" · Created by: "+fx.creator);
 }
 function clearFx(){current=null;currentFilter="none";effectSticker="";window.setKwikAR(null);
   applyCameraLook(); // v84: Off removes the effect only; user Smooth/Beauty untouched
   clearTimeout(labelT); label.hidden=true; savedChip.hidden=true; glassesChip.hidden=true; savedChip.textContent="🔖 Save";
   carousel.querySelectorAll(".fx-circle").forEach(c=>c.classList.toggle("on",c.dataset.id==="none"));
   panel.querySelectorAll(".on").forEach(c=>c.classList.remove("on"));toast("🚫 Effect off — your Smooth/Beauty stay as you set them.");}
 label.querySelector("button").addEventListener("click",()=>{if(!current)return;toast(current.creator==="KwikTok"?"✨ KwikTok effect":"Effect creator: "+current.creator);});
 savedChip.addEventListener("click",()=>{if(!current)return;saved.has(current.id)?saved.delete(current.id):saved.add(current.id);syncSaved();
   toast(saved.has(current.id)?"🔖 Saved to your effects.":"Removed from Saved."); if(cat==="Saved")renderGrid();});
 const offBtn=el("button","fx-circle fx-off on",'<span>⊘</span><small>Off</small>');offBtn.type="button";offBtn.dataset.id="none";
 offBtn.title="No effect — clean face";offBtn.style.background="rgba(20,20,24,.85)";
 offBtn.addEventListener("click",()=>{clearFx();offBtn.scrollIntoView({behavior:"smooth",inline:"center",block:"nearest"});});
 carousel.appendChild(offBtn);
 FX.forEach(fx=>{const isB=BEAUTY10.includes(fx.name);const b=el("button","fx-circle"+(isB?" fx-beauty":""),'<small>'+fx.name+'</small>');b.type="button";b.dataset.id=fx.id;
   b.style.backgroundImage='url('+faceImg(fx,200)+')';b.style.backgroundSize='cover';b.style.backgroundPosition='center';
   b.title=fx.name+" · Created by: "+fx.creator;
   b.addEventListener("click",()=>{apply(fx,true);b.scrollIntoView({behavior:"smooth",inline:"center",block:"nearest"});});
   carousel.appendChild(b);});
 let scrollT=null;
 carousel.addEventListener("scroll",()=>{clearTimeout(scrollT);scrollT=setTimeout(()=>{
   const mid=carousel.scrollLeft+carousel.clientWidth/2;let best=null,bd=1e9;
   carousel.querySelectorAll(".fx-circle").forEach(c=>{const d=Math.abs(c.offsetLeft+c.offsetWidth/2-mid);if(d<bd){bd=d;best=c;}});
   if(best?.dataset.id==="none"){if(current)clearFx();return;} const fx=FX.find(f=>f.id===best?.dataset.id); if(fx&&fx.id!==current?.id)apply(fx,false);
 },90);},{passive:true});
 /* v73: tap screen/icon hides ALL side icons + panels, tap again shows; X closes; auto-hide */
 let uiHidden=false, autoT=null;
 function setBrowsing(on){view.classList.toggle("fx-browsing",on);carousel.hidden=!on;allBar.hidden=!on;hint.hidden=!on;savedChip.hidden=!on||!current;if(!on)label.hidden=true;syncGlassesChip();
   if(!on){panel.hidden=true;view.classList.remove("fx-panel-open");}}
 function closeTrays(){["#captionTray","#filterTray","#beautyTray","#soundTray","#createTray"].forEach(id=>{const n=$(id);if(n)n.hidden=true;});
   const more=$("#camMoreTools"); if(more)more.hidden=true; $("#camExpandBtn")?.setAttribute("aria-expanded","false");}
 function hideAllUI(){uiHidden=true;setBrowsing(false);closeTrays();view.classList.add("cam-ui-hidden");}
 function showUI(browse){uiHidden=false;view.classList.remove("cam-ui-hidden");if(browse!==false)setBrowsing(true);
   carousel.querySelector(".fx-circle.on")?.scrollIntoView({behavior:"smooth",inline:"center",block:"nearest"});armAutoHide();}
 function armAutoHide(){clearTimeout(autoT);autoT=setTimeout(()=>{ // auto-hide after 6s idle, never while recording or a panel/tray is open
   if(view.hidden||uiHidden)return;
   if(!$("#recordControls")?.hidden)return;
   hideAllUI();},6000);}
 function openPanel(which){cat=which||"Trending";query="";const se=panel.querySelector(".fx-search");if(se)se.value="";showUI(false);setBrowsing(true);panel.hidden=false;view.classList.add("fx-panel-open");renderTabs();renderGrid();panel.querySelector(".fx-grid").scrollTop=0;}
 allBar.querySelector(".fx-all-main").addEventListener("click",()=>openPanel("Trending"));
 allBar.querySelector(".fx-gallery").addEventListener("click",()=>$("#uploadBtn")?.click());
 allBar.querySelector(".fx-close").addEventListener("click",()=>{showUI(false);setBrowsing(false);toast("Effects closed — tap ✨ or the screen to bring them back.");});
 panel.querySelector(".fx-panel-close").addEventListener("click",()=>{showUI(false);setBrowsing(false);toast("Effects closed — tap ✨ or the screen to bring them back.");});
 $("#effectsBtn")?.addEventListener("click",e=>{e.stopImmediatePropagation(); // icon toggles
   if(uiHidden||!view.classList.contains("fx-browsing"))showUI(true);else{setBrowsing(false);armAutoHide();}},true);
 $("#effectCycleBtn")?.addEventListener("click",e=>{e.stopImmediatePropagation();showUI(true);
   const i=(FX.indexOf(current)+1)%FX.length;apply(FX[i],true);
   carousel.children[i]?.scrollIntoView({behavior:"smooth",inline:"center",block:"nearest"});},true);
 view.addEventListener("pointerdown",()=>{if(!uiHidden)armAutoHide();},true);
 view.addEventListener("click",e=>{ // tap anywhere on the camera picture toggles everything
   if(e.target.closest("button,input,select,textarea,a,label,.fx-panel,.fx-carousel,.tray,.create-screen,.post-panel,.camera-fallback"))return;
   if(uiHidden)showUI(true);
   else{hideAllUI();toast("Camera icons hidden — tap screen to show. Effect stays on.");}});
 document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!view.hidden&&!uiHidden){showUI(false);setBrowsing(false);closeTrays();}});
 const tabsEl=panel.querySelector(".fx-tabs"),gridEl=panel.querySelector(".fx-grid"),searchEl=panel.querySelector(".fx-search");
 function renderTabs(){tabsEl.innerHTML="";
   const mk=(id,txt,title)=>{const b=el("button","fx-tab"+(cat===id?" on":""),txt);b.type="button";b.title=title||id;
     b.addEventListener("click",()=>{if(id==="none"){clearFx();return;}
       if(id==="search"){searchEl.focus();searchEl.scrollIntoView({block:"nearest"});return;}
       cat=id;renderTabs();renderGrid();});tabsEl.appendChild(b);};
   mk("none","⊘","No effect");mk("search","🔍","Search effects");mk("Saved","🔖","Saved effects");
   CATS.forEach(c=>mk(c,(c==="Christmas"?"🎄 ":"")+c));}
 searchEl.addEventListener("input",()=>{query=searchEl.value.trim().toLowerCase();renderGrid();});
 function renderGrid(){gridEl.innerHTML="";
   let list=[...new Map((cat==="Saved"?FX.filter(f=>saved.has(f.id)):FX.filter(f=>f.cat===cat)).map(f=>[f.id,f])).values()];
   if(query){const words=fxNorm(query).split(" ").filter(Boolean);
     list=FX.filter(f=>{const hay=fxNorm(f.name+" "+f.creator+" "+(f.cats||[f.cat]).join(" ")+" "+(FX_ALIAS[f.name]||""));
       return words.every(w=>hay.includes(w));});
     list.sort((x,y)=>((BEAUTY10.indexOf(x.name)+1)||99)-((BEAUTY10.indexOf(y.name)+1)||99));}
   if(!list.length){gridEl.appendChild(el("p","fx-empty",cat==="Saved"?"No saved effects yet — tap 🔖 Save on an effect.":"No effects found — try: beauty, gloss, pretty, star."));return;}
   const tile=fx=>{const isB=BEAUTY10.includes(fx.name);
     const t=el("div","fx-tile"+(isB?" fx-tile-beauty":"")+(fx.id===current?.id?" on":""));
     t.dataset.id=fx.id;
     t.innerHTML='<div class="fx-tile-photo" style="background-image:url('+faceImg(fx,400)+')"></div><strong>'+fx.name+'</strong><small>'+(fx.creator==="KwikTok"?"KwikTok":"by "+fx.creator)+'</small>';
     const bm=el("button","fx-tile-bookmark",saved.has(fx.id)?"🔖":"🤍");bm.type="button";bm.title="Save effect";
     bm.addEventListener("click",e=>{e.stopPropagation();saved.has(fx.id)?saved.delete(fx.id):saved.add(fx.id);syncSaved();renderGrid();});
     t.appendChild(bm);t.addEventListener("click",()=>apply(fx,true));return t;};
   if(!query&&cat==="Appearance"){
     gridEl.appendChild(el("div","fx-section","✨ New Beauty Collection — tap one, it applies on your face"));
     BEAUTY10.forEach(n=>{const fx=FX.find(f=>f.name===n);if(fx)gridEl.appendChild(tile(fx));});
     const rest=list.filter(f=>!BEAUTY10.includes(f.name));
     if(rest.length){gridEl.appendChild(el("div","fx-section","More effects"));rest.forEach(fx=>gridEl.appendChild(tile(fx)));}}
   else list.forEach(fx=>gridEl.appendChild(tile(fx)));}
 currentFilter="none";effectSticker="";window.setKwikAR(null);label.hidden=true;savedChip.hidden=true;setBrowsing(true);armAutoHide();

 /* CREATE screen exact */
 const tray=$("#createTray");
 const TPL={ "For You":[["Island Glow","🌺",3,"Clean Glow"],["Dancehall Fire","🔥",4,"Dancehall Fire"],["Clean Face","✨",2,"Beauty Boost"],["Golden Story","🌅",5,"Golden Hour"]],
  "Viral Song":[["Beat Drop","🎧",4,"Beat Drop"],["Konpa Love","❤️",3,"Konpa Love"],["Stage Star","🎤",6,"Stage Lights"]],
  "Trendy":[["Neon Night","💜",3,"Neon Night"],["Big Laugh","😂",2,"Big Laugh"],["Ocean Vibe","🌊",4,"Ocean Vibe"]],
  "AI":[["AI Self","🤖",3,"AI Self"],["Beauty Boost","💎",5,"Beauty Boost"],["AI Neon","⚡",4,"AI Neon"]],
  "Monthly Recap":[["My Month","📅",12,"Clean Glow"],["Best Moments","⭐",10,"Star Gloss"],["Photo Recap","🖼",15,"Soft Aura"]]};
 let tplCat="For You"; const tplUses=store.get("tplUses",{});
 function buildCreate(){ if(!tray)return; tray.className="create-screen"; tray.innerHTML="";
   const top=el("div","create-tools");
   [["🖼","Photo editor"],["✂️","AutoCut"],["🎨","AI Image"],["💬","Captions"],["🤖","AI Self"]].forEach(([ic,nm])=>{
     const b=el("button","create-tool",'<span>'+ic+'</span>'+nm);b.type="button";
     b.addEventListener("click",()=>{
       if(nm==="Photo editor"||nm==="AutoCut"){tray.hidden=true;$("#uploadBtn")?.click();
         toast(nm==="AutoCut"?"✂️ Pick a video — it opens ready to trim and post.":"🖼 Pick a photo or video to edit.");}
       else if(nm==="Captions"){tray.hidden=true;$("#captionsBtn")?.click();}
       else if(nm==="AI Self"){tray.hidden=true;setBrowsing(true);apply(FX.find(f=>f.name==="AI Self"),true);}
       else{const promptText=prompt("Describe your AI Image:","Island sunset, neon KwikTok vibe");if(!promptText)return;
         const c=document.createElement("canvas");c.width=1080;c.height=1920;const x=c.getContext("2d");
         const g=x.createLinearGradient(0,0,1080,1920);g.addColorStop(0,"#fe2c55");g.addColorStop(.55,"#7209b7");g.addColorStop(1,"#25f4ee");
         x.fillStyle=g;x.fillRect(0,0,1080,1920);x.fillStyle="#fff";x.textAlign="center";
         x.font="900 92px system-ui";x.fillText("KwikTok",540,760);x.font="600 54px system-ui";
         promptText.slice(0,60).split(" ").reduce((a,w)=>{if((a[a.length-1]+" "+w).length>18)a.push(w);else a[a.length-1]+=" "+w;return a;},[""])
           .forEach((line,i)=>x.fillText(line.trim(),540,900+i*76));
         const a=document.createElement("a");a.download="kwiktok-ai-image.png";a.href=c.toDataURL("image/png");a.click();
         toast("🎨 AI Image made on your phone and downloaded.");}});
     top.appendChild(b);});
   tray.appendChild(top);
   const row=el("div","create-main-row");
   const nv=el("button","create-main-card","<span>＋</span><strong>New video</strong>");nv.type="button";
   nv.addEventListener("click",()=>{tray.hidden=true;setBrowsing(true);});
   const dr=el("button","create-main-card","<span>🗂</span><strong>Drafts</strong>");dr.type="button";
   dr.addEventListener("click",()=>{tray.hidden=true;showView("profile");
     setTimeout(()=>document.querySelector('[data-ptab="drafts"]')?.click(),60);});
   row.append(nv,dr);tray.appendChild(row);
   tray.appendChild(el("h3","create-templates-title","Templates"));
   const tabs=el("div","create-template-tabs");
   Object.keys(TPL).forEach(c=>{const b=el("button","create-template-tab"+(c===tplCat?" on":""),c);b.type="button";
     b.addEventListener("click",()=>{tplCat=c;buildCreate();});tabs.appendChild(b);});
   tray.appendChild(tabs);
   const grid=el("div","create-template-grid");
   TPL[tplCat].forEach(([nm,ic,clips,fxName],i)=>{const uses=tplUses[nm]||0;
     const card=el("button","create-template-card",'<span class="tpl-icon">'+ic+'</span><strong>'+nm+'</strong><small>▶ '+uses.toLocaleString()+' uses · '+clips+' clips</small>');
     card.type="button";card.style.background='linear-gradient(150deg,hsl('+((i*83+tplCat.length*31)%360)+' 85% 55%),#161616)';
     card.addEventListener("click",()=>{tplUses[nm]=uses+1;store.set("tplUses",tplUses);tray.hidden=true;setBrowsing(true);
       const fx=FX.find(f=>f.name===fxName);if(fx)apply(fx,false);
       setCamCaption(nm+" ✨");toast("🎬 Template ready: "+nm+" — record your "+clips+" clips.");});
     grid.appendChild(card);});
   tray.appendChild(grid);
   const close=el("button","create-screen-close","×");close.type="button";close.setAttribute("aria-label","Close Create");
   close.addEventListener("click",()=>{tray.hidden=true;$("#camModeCamera")?.click();});tray.appendChild(close);
 }
 buildCreate();
 $("#camModeCreate")?.addEventListener("click",()=>setTimeout(buildCreate,0));

 /* LIVE modes + tools exact */
 const liveTitle=$("#liveTitle"); if(liveTitle)liveTitle.placeholder="Add a title #Home";
 const modeRow=document.querySelector(".live-mode-row");
 if(modeRow){modeRow.querySelector('[data-live-mode="voice"]')?.remove();
   const studio=el("button","","🖥 LIVE Studio");studio.type="button";studio.dataset.liveMode="studio";
   modeRow.appendChild(studio);
   studio.addEventListener("click",()=>{document.querySelectorAll("[data-live-mode]").forEach(x=>{
      x.classList.toggle("on",x===studio);x.setAttribute("aria-pressed",String(x===studio));});
     toast("🖥 LIVE Studio connects with the streaming backend — Device camera and Mobile gaming work now, no fake stream.");});}
 const grid=document.querySelector(".live-setup-grid");
 if(grid){
   const keep={};["liveEffectsBtn","liveFanClubBtn","liveShareSetupBtn","liveSettingsBtn","livePromoteBtn","liveFlipBtn"].forEach(id=>{const n=document.getElementById(id);if(n)keep[id]=n;});
   const panelEl=$("#liveSetupPanel");
   const openLivePanel=(title,build)=>{panelEl.innerHTML="";const head=el("div","drawer-head");
     head.innerHTML="<strong>"+title+"</strong>";const x=el("button","","×");x.type="button";
     x.addEventListener("click",()=>panelEl.hidden=true);head.appendChild(x);panelEl.appendChild(head);build(panelEl);
     $("#liveTray").hidden=true;panelEl.hidden=false;};
   const note=(p,t)=>p.appendChild(el("p","muted small",t));
   const act=(p,label,fn)=>{const b=el("button","primary",label);b.type="button";b.addEventListener("click",fn);p.appendChild(b);return b;};
   const copyInvite=async()=>{const url=location.href.split("#")[0]+"#live";
     try{await navigator.clipboard.writeText("Join my KwikTok LIVE 🔴 "+url);toast("🔗 LIVE invite copied.");}catch{toast(url);}};
   const tool=(icon,name,fn)=>{const b=el("button","live-setup-tool",'<span class="live-tool-emoji">'+icon+'</span><span>'+name+'</span>');
     b.type="button";b.addEventListener("click",fn);return b;};
   const relabel=(node,icon,name)=>{if(!node)return null;node.innerHTML='<span class="live-tool-emoji">'+icon+'</span><span>'+name+'</span>';return node;};
   grid.innerHTML="";
   grid.append(
     tool("🎮","Play Together",()=>openLivePanel("Play Together",p=>{note(p,"Invite friends to join your LIVE. Guest video connects with the streaming backend — send the invite now.");act(p,"Copy invite link",copyInvite);})),
     tool("📊","Poll",()=>openLivePanel("Poll",p=>{note(p,"Ask viewers a question during your LIVE.");
       const q=el("input","panel-input");q.placeholder="Poll question";q.value=store.get("livePollQ","");
       const a=el("input","panel-input");a.placeholder="Option 1";a.value=store.get("livePollA","");
       const b2=el("input","panel-input");b2.placeholder="Option 2";b2.value=store.get("livePollB","");
       p.append(q,a,b2);act(p,"Save Poll",()=>{store.set("livePollQ",q.value.trim());store.set("livePollA",a.value.trim());
         store.set("livePollB",b2.value.trim());panelEl.hidden=true;toast("📊 Poll saved for your LIVE.");});})),
     relabel(keep.liveFanClubBtn,"❤️","Fan Club"),
     tool("↔️","Landscape",async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();
       else await $("#liveSetupView").requestFullscreen();
       if(screen.orientation?.lock)await screen.orientation.lock("landscape").catch(()=>{});
       toast("↔️ Landscape LIVE preview.");}catch{toast("Landscape is not supported in this phone browser — turn your phone sideways.");}}),
     tool("📺","Camera Cast",async()=>{if(!navigator.mediaDevices?.getDisplayMedia){toast("Camera Cast screen share is not supported on this phone browser.");return;}
       try{const stream=await navigator.mediaDevices.getDisplayMedia({video:true,audio:true});
         stopCamera(true);camStream=stream;activeVideo=$("#liveSetupPreview");activeCanvas=$("#liveSetupCanvas");
         activeVideo.srcObject=stream;await activeVideo.play().catch(()=>{});
         sizeCanvas(activeVideo,activeCanvas);cancelAnimationFrame(rafId);rafId=requestAnimationFrame(frameLoop);
         toast("📺 Camera Cast — your screen is the LIVE preview.");}catch{toast("Camera Cast cancelled.");}}),
     relabel(keep.liveFlipBtn,"🔄","Share camera"),
     relabel(keep.liveShareSetupBtn,"↗️","Share"),
     relabel(keep.liveSettingsBtn,"⚙️","Settings"),
     relabel(keep.livePromoteBtn,"🔥","Promote"),
     relabel(keep.liveEffectsBtn,"✨","Effects"));
 }
 console.info("KwikTok v71 — REAL FaceMesh tracked AR effects, real face thumbnails; v70 carousel auto-apply face/clean/beauty, Saved bookmark, creator/KwikTok labels, All effects panel, CREATE templates, LIVE Studio/tools.");
})();

console.info("KwikTok v73 — camera tap screen/icon hides all side icons and panels, tap again shows; effects panel and bar X close for real; auto-hide after 6s idle (never while recording or panel open).");

console.info("KwikTok v74 — Camera tools panel (Filters/Effects/Backgrounds/Voice/Saved) tap-screen + auto-hide closes it too; effect label (Clean Glow) shows then hides after 2s, not permanent.");

console.info("KwikTok v75 — Off/no-effect circle first in carousel + panel ⊘ clears instantly: AR stars/mask, sticker, filter, beauty, Smooth all off, clean face; camera opens with NO effect until you choose one.");

/* ===== v76 camera clean glow 60fps + Connect PayPal/Facebook (honest OAuth) ===== */
(function v76(){
  const cfg = window.KWIKTOK_OAUTH || {};
  const redirect = location.origin + location.pathname;
  const PROVIDERS = {
    paypal: { icon:"💳", name:"PayPal", use:"Wallet payouts — receive your gift/withdraw money to PayPal.",
      id: cfg.paypalClientId, idName:"PayPal Client ID",
      dev:"https://developer.paypal.com/dashboard/applications",
      url: () => "https://www.paypal.com/connect?flowEntry=static&client_id=" + encodeURIComponent(cfg.paypalClientId) +
        "&response_type=code&scope=" + encodeURIComponent("openid profile email") +
        "&redirect_uri=" + encodeURIComponent(redirect) },
    facebook: { icon:"👍", name:"Facebook", use:"Share your KwikTok videos to Facebook and link your profile.",
      id: cfg.facebookAppId, idName:"Facebook App ID",
      dev:"https://developers.facebook.com/apps/",
      url: () => "https://www.facebook.com/v21.0/dialog/oauth?client_id=" + encodeURIComponent(cfg.facebookAppId) +
        "&redirect_uri=" + encodeURIComponent(redirect) + "&response_type=code&scope=" +
        encodeURIComponent("public_profile,email") }
  };
  let sheet = null;
  function close(){ if (sheet) sheet.hidden = true; }
  function openConnect(key){
    const p = PROVIDERS[key]; if (!p) return;
    if (!sheet) {
      sheet = document.createElement("div"); sheet.className = "connect-sheet"; sheet.hidden = true;
      sheet.innerHTML = '<div class="connect-card" role="dialog" aria-modal="true"></div>';
      sheet.addEventListener("click", (e) => { if (e.target === sheet) close(); });
      document.body.appendChild(sheet);
    }
    const card = sheet.querySelector(".connect-card");
    const ready = !!p.id;
    card.innerHTML =
      '<div class="connect-head"><strong>' + p.icon + ' Connect ' + p.name + '</strong>' +
      '<button type="button" class="connect-x" aria-label="Close">×</button></div>' +
      '<p class="muted">' + p.use + '</p>' +
      '<ul class="list"><li><span>Status</span><span class="muted">Not connected</span></li></ul>' +
      (ready
        ? '<p class="muted small">You will sign in on ' + p.name + '\'s own secure page. KwikTok never sees your password.</p>' +
          '<button type="button" class="primary big connect-go">Continue to ' + p.name + '</button>'
        : '<p class="muted small">⚠️ KwikTok still needs its own ' + p.idName + ' from the ' + p.name +
          ' developer account before this can connect for real. Nothing is linked yet — no fake connected.</p>' +
          '<a class="chip connect-dev" target="_blank" rel="noopener" href="' + p.dev + '">Open ' + p.name + ' developer apps ↗</a>') +
      '<button type="button" class="chip connect-cancel">Cancel</button>';
    card.querySelector(".connect-x").addEventListener("click", close);
    card.querySelector(".connect-cancel").addEventListener("click", close);
    card.querySelector(".connect-go")?.addEventListener("click", () => { location.href = p.url(); });
    sheet.hidden = false;
  }
  window.kwiktokOpenConnect = openConnect;
  [["connectPaypalBtn","paypal"],["walletConnectPaypalBtn","paypal"],
   ["connectFacebookBtn","facebook"],["connectPayoutBtn","paypal"]].forEach(([id,key]) => {
    document.getElementById(id)?.addEventListener("click", (e) => {
      e.stopImmediatePropagation(); e.preventDefault(); openConnect(key);
    }, true);
  });
  console.info("KwikTok v76 — camera opens clean professional glow, no effect default, 60fps ideal constraints + 60fps preview/capture; Connect PayPal + Connect Facebook orderly in Settings Connected accounts/Wallet, real OAuth when KwikTok client IDs are set, honest not-connected until then.");
})();

console.info("KwikTok v77 — Beauty ♡ glam effect first in carousel + Trending + Appearance: defined brows, glossy lips, blush, glow on real FaceMesh landmarks, optional black glasses toggle chip; original KwikTok effect, no copied assets.");

console.info("KwikTok v78 — beauty effects Blue Gloss, Pretty, Dramatic, Cutest, Soft Aura, Beauty Boost, Soft Drop, Soft Lyrics, Star Gloss after Beauty ♡ in carousel + Trending + Appearance: original KwikTok looks, instant apply while browsing, clean no-makeup glow on real FaceMesh landmarks, no copied assets.");

console.info("KwikTok v79 — All effects opens on labeled New Beauty Collection first row (Beauty ♡, Blue Gloss, Pretty, Dramatic, Cutest, Soft Aura, Beauty Boost, Soft Drop, Soft Lyrics, Star Gloss) with NEW badges + clear names, always-visible search with aliases, gradient tiles instead of confusing faces, forced SW update.");

console.info("KwikTok v80 — beauty collection clean real face only: no cartoon stickers/emoji/hearts/stars/notes/beard-style overlays on thumbnails or face, subtle makeup glow (soft blush, lips, shadow, natural brows) on real landmarks.");

console.info("KwikTok v81 — effect audit: Island Vibe = warm island glow (no flower sticker/crown), Golden Hour = golden glow (no sunglasses), Soft Blush renamed, every effect click applies a clean effect matching its name, no emoji/cartoon overlays on thumbnails or beauty faces.");

console.info("KwikTok v82 — effect names below thumbnails, clean face photo only, nothing written over faces.");
console.info("KwikTok v84 — effects never auto-change Smooth/Beauty: user controls Smooth only, default off (one-time reset of auto-set value), persists across effects; no blur. v83 — beauty realism: 10 beauty effects are professional color grades + feathered face smoothing preserving eyes/brows/lips + soft glow; no drawn lips/brows/blush, no stickers.");

console.info("KwikTok v85 — full effects review: 34 effects, one copy each in one orderly category (Appearance 10, Trending 5, Funny 3, Music 4, Games 3, Christmas 4, Vibe 2, AI 2, Meme 1); duplicates across carousel/panel/tabs removed, redundant glow clones and broken-name effects removed, every effect distinct.");

console.info("KwikTok v86 — fixed Soft Blush, Big Laugh, Clown Pop, Konpa Love, Stage Lights, Retro Arcade, Christmas Tree, Snow Glow, Santa Hat, Gift Sparkle, AI Neon: each clean, distinct, matching its name, nothing weird painted on. Removed only Cat Ears, Pixel Quest, Good Vibe (Davincci: dont need). Ocean Vibe kept. 31 effects.");

/* ===== v88 live coins/gifts purchase flow, orderly =====
   Coin packages in Wallet + LIVE gift tray. Buy = real PayPal Checkout
   (PayPal JS SDK) when KwikTok's public PayPal Client ID is set in
   supabase-config.js; until then an honest setup-needed sheet, no charge.
   NO fake coins: coins are credited only after the payment is verified by
   the backend ledger — a captured PayPal order is recorded as
   paid-pending-verification, never instantly minted on the phone.
   Gift split stays receiver 70% / KwikTok system 30%. */
(function v88(){
  const PACKAGES = [
    { coins: 70,   price: "0.99" },
    { coins: 350,  price: "4.99" },
    { coins: 700,  price: "9.99",  tag: "Popular" },
    { coins: 1750, price: "24.99" },
    { coins: 3500, price: "49.99", tag: "Best value" },
    { coins: 7000, price: "99.99" }
  ];
  const clientId = () => (window.KWIKTOK_OAUTH || {}).paypalClientId || "";
  const fmt = (n) => Number(n || 0).toLocaleString();
  window.kwiktokCoinPackages = PACKAGES;

  let sheet = null;
  function closeSheet(){ if (sheet) sheet.hidden = true; }
  function ensureSheet(){
    if (!sheet) {
      sheet = document.createElement("div"); sheet.className = "connect-sheet"; sheet.hidden = true;
      sheet.innerHTML = '<div class="connect-card" role="dialog" aria-modal="true"></div>';
      sheet.addEventListener("click", (e) => { if (e.target === sheet) closeSheet(); });
      document.body.appendChild(sheet);
    }
    return sheet.querySelector(".connect-card");
  }

  let sdkPromise = null;
  function loadPayPalSdk(){
    if (window.paypal && window.paypal.Buttons) return Promise.resolve(window.paypal);
    if (!sdkPromise) {
      sdkPromise = new Promise((resolve, reject) => {
        const s = document.createElement("script");
        s.src = "https://www.paypal.com/sdk/js?client-id=" + encodeURIComponent(clientId()) +
                "&currency=USD&intent=capture&enable-funding=venmo,card,applepay&disable-funding=paylater,credit";
        s.onload = () => (window.paypal && window.paypal.Buttons) ? resolve(window.paypal) : reject(new Error("sdk"));
        s.onerror = () => { sdkPromise = null; reject(new Error("sdk-load")); };
        document.head.appendChild(s);
      });
    }
    return sdkPromise;
  }

  function openBuyCoins(pkg, reason){
    const card = ensureSheet();
    const ready = !!clientId();
    card.innerHTML =
      '<div class="connect-head"><strong>🪙 Buy coins</strong>' +
      '<button type="button" class="connect-x" aria-label="Close">×</button></div>' +
      (reason ? '<p class="muted">' + reason + '</p>' : '') +
      '<div class="buy-summary">' +
        '<div class="row"><span>Package</span><strong>🪙 ' + fmt(pkg.coins) + ' coins</strong></div>' +
        '<div class="row"><span>Your balance now</span><span>🪙 ' + fmt(wallet.coins) + '</span></div>' +
        '<div class="row total"><span>Total</span><span>$' + pkg.price + ' USD</span></div>' +
      '</div>' +
      '<p class="muted small">Coins are credited to your wallet after your payment is verified — never fake coins. ' +
      'Card details go only on the provider\'s secure page, never in KwikTok.</p>' +
      '<div class="pay-methods">' +
        '<div class="pay-method"><span>💳 PayPal</span><span class="muted">' + (ready ? "Secure checkout" : "Setup needed") + '</span></div>' +
        '<div class="pay-method"><span>💳 Credit / debit card</span><span class="muted">' + (ready ? "Via PayPal secure page" : "Setup needed") + '</span></div>' +
        '<div class="pay-method"><span>🍎 Apple Pay</span><span class="muted">' + (ready ? "On supported devices" : "Setup needed") + '</span></div>' +
        '<div class="pay-method"><span>🅥 Venmo</span><span class="muted">' + (ready ? "On supported devices" : "Setup needed") + '</span></div>' +
        '<div class="pay-method"><span>💵 Cash App</span><span class="muted">Not connected yet</span></div>' +
      '</div>' +
      (ready
        ? '<div id="paypalButtons"></div>' +
          '<p class="muted small" id="buyStatus">Pay with PayPal, credit/debit card, Apple Pay or Venmo on PayPal\'s own secure checkout. KwikTok never sees your password or card.</p>'
        : '<p class="muted small">⚠️ PayPal setup needed: KwikTok still needs its own public PayPal Client ID ' +
          'from the PayPal developer account before coin purchases can open for real. ' +
          'Nothing is charged today and no coins are added — no fake checkout.</p>' +
          '<a class="chip connect-dev" target="_blank" rel="noopener" ' +
          'href="https://developer.paypal.com/dashboard/applications">Open PayPal developer apps ↗</a>') +
      '<button type="button" class="chip connect-cancel">Cancel</button>';
    card.querySelector(".connect-x").addEventListener("click", closeSheet);
    card.querySelector(".connect-cancel").addEventListener("click", closeSheet);
    const cashBtn = document.createElement("button");
    cashBtn.type = "button"; cashBtn.className = "chip connect-cancel";
    cashBtn.textContent = "💵 Cash App — not connected yet";
    cashBtn.addEventListener("click", () => toast("💵 Cash App needs its own provider connection — not connected yet. Use PayPal, card, Apple Pay or Venmo."));
    card.appendChild(cashBtn);
    sheet.hidden = false;
    if (!ready) return;
    const status = card.querySelector("#buyStatus");
    loadPayPalSdk().then((paypal) => {
      if (sheet.hidden) return;
      const makeButtons = (fundingSource) => paypal.Buttons({
        fundingSource,
        style: { layout: "vertical", shape: "pill", label: "paypal" },
        createOrder: (data, actions) => actions.order.create({
          purchase_units: [{
            description: "KwikTok " + pkg.coins + " coins",
            custom_id: (typeof authUser !== "undefined" && authUser && authUser.id) || "",
            amount: { currency_code: "USD", value: pkg.price }
          }]
        }),
        onApprove: async (data, actions) => {
          status.textContent = "Payment approved — confirming with PayPal…";
          try {
            const details = await actions.order.capture();
            const orderId = (details && details.id) || data.orderID || "";
            const pending = store.get("pendingCoinPurchases", []);
            pending.unshift({ orderId, coins: pkg.coins, price: pkg.price,
              at: new Date().toISOString(), status: "paid-pending-verification" });
            store.set("pendingCoinPurchases", pending.slice(0, 50));
            wallet.history.unshift("PayPal $" + pkg.price + " for " + fmt(pkg.coins) +
              " coins — paid, pending verification (order " + orderId + ")");
            saveWallet(); renderWallet();
            status.textContent = "✅ PayPal payment received ($" + pkg.price + "). Your " + fmt(pkg.coins) +
              " coins will be credited after payment verification. Order: " + orderId;
            toast("✅ PayPal payment received — coins credit after verification.");
          } catch {
            status.textContent = "⚠️ PayPal could not confirm this payment. No coins were added. Check PayPal before trying again.";
          }
        },
        onCancel: () => { status.textContent = "Checkout cancelled — nothing was charged, no coins added."; },
        onError: () => { status.textContent = "⚠️ Checkout error — nothing was charged by KwikTok. Try again."; }
      });
      const holder = card.querySelector("#paypalButtons");
      [paypal.FUNDING.PAYPAL, paypal.FUNDING.CARD, paypal.FUNDING.APPLEPAY, paypal.FUNDING.VENMO]
        .filter(Boolean).forEach((src) => {
          try {
            const btns = makeButtons(src);
            if (btns.isEligible()) {
              const slot = document.createElement("div"); slot.className = "pay-btn-slot";
              holder.appendChild(slot); btns.render(slot);
            }
          } catch {}
        });
    }).catch(() => {
      status.textContent = "⚠️ Could not load PayPal checkout (check your connection). Nothing was charged.";
    });
  }
  window.kwiktokOpenBuyCoins = (coins) =>
    openBuyCoins(PACKAGES.find((p) => p.coins === coins) || PACKAGES[2]);

  /* Wallet: orderly coin packages + honest balance note */
  const prevRenderWallet = renderWallet;
  renderWallet = function(){
    prevRenderWallet();
    const note = $("#walletPreviewNote");
    if (note) note.textContent = clientId()
      ? "Your coin balance is above. Buy coins below with PayPal — coins credit after payment verification. No fake coins."
      : "Your coin balance is above. Coin purchases open once KwikTok's PayPal Client ID is set — tap a package to see the setup step. No fake coins, no fake charges.";
    const packNote = $("#coinPackNote");
    if (packNote) packNote.textContent = clientId()
      ? "Choose a coin package. Pay with PayPal, credit/debit card, Apple Pay or Venmo on the provider secure page — KwikTok never sees your password or card."
      : "Choose a coin package. PayPal checkout opens once KwikTok's PayPal setup is finished — tap a package for the honest status.";
    const packs = $("#coinPacks"); if (!packs) return;
    packs.innerHTML = "";
    PACKAGES.forEach((pkg) => {
      const b = document.createElement("button");
      b.type = "button"; b.className = "coin-pack";
      b.innerHTML = (pkg.tag ? '<span class="coin-pack-tag">' + pkg.tag + '</span>' : '') +
        '<span class="coin-amt">🪙 ' + fmt(pkg.coins) + '</span>' +
        '<span class="coin-price">$' + pkg.price + '</span>' +
        '<span class="coin-per">' + Math.round(pkg.coins / parseFloat(pkg.price)) + ' coins / $1</span>';
      b.addEventListener("click", () => requireSignIn(() => openBuyCoins(pkg)));
      packs.appendChild(b);
    });
  };

  /* LIVE gift tray: balance, prices, receiver 70% / system 30%, buy coins */
  $("#giftBtn")?.addEventListener("click", (e) => {
    e.stopImmediatePropagation(); e.preventDefault();
    const tray = $("#giftTray");
    if (!tray.hidden) { tray.hidden = true; return; }
    tray.innerHTML = "";
    const head = document.createElement("div"); head.className = "gift-tray-head";
    head.innerHTML = "<strong>🎁 Send a gift</strong>" +
      '<span class="gift-balance">🪙 ' + fmt(wallet.coins) + '</span>';
    tray.appendChild(head);
    const splitNote = document.createElement("div"); splitNote.className = "gift-split-note";
    splitNote.textContent = "Tap a gift to send it · bigger gift, bigger animation";
    tray.appendChild(splitNote);
    /* v89 gift box: All / Exclusive / Interactive / Song tabs, priced grid */
    const giftCats = ["All", "Exclusive", "Interactive", "Song", "KwikTok GIF"];
    let giftCat = giftCats.includes(tray.dataset.cat) ? tray.dataset.cat : "All";
    const tabs = document.createElement("div"); tabs.className = "gift-tabs"; tabs.setAttribute("role", "tablist");
    const grid = document.createElement("div"); grid.className = "gift-grid";
    const renderGifts = () => {
      tray.dataset.cat = giftCat;
      tabs.innerHTML = "";
      giftCats.forEach((cat) => {
        const t = document.createElement("button"); t.type = "button";
        t.className = "gift-tab" + (cat === giftCat ? " active" : "");
        t.setAttribute("role", "tab"); t.setAttribute("aria-selected", cat === giftCat ? "true" : "false");
        const n = cat === "All" ? GIFTS.length : GIFTS.filter((g) => g[3] === cat).length;
        t.textContent = (cat === "Exclusive" ? "👑 " : cat === "Interactive" ? "🎆 " : cat === "Song" ? "🎵 " : cat === "KwikTok GIF" ? "🎞️ " : "🎁 ") + cat + " · " + n;
        t.addEventListener("click", () => { giftCat = cat; renderGifts(); });
        tabs.appendChild(t);
      });
      grid.innerHTML = "";
      GIFTS.filter((g) => giftCat === "All" || g[3] === giftCat)
        .slice().sort((a, b) => a[2] - b[2])
        .forEach(([emoji, name, coins, cat, value]) => {
          const b = document.createElement("button"); b.type = "button";
          b.className = "gift-item" + (cat === "KwikTok GIF" ? " gift-gif-item" : "") + (coins >= 1000 ? " gift-premium" : "") + (wallet.coins < coins ? " gift-locked" : "");
          b.title = name + " — " + fmt(coins) + " coins" + (value ? " · ≈ $" + value + " value" : "") + " · " + cat;
          const photo = window.kwiktokGiftImage ? window.kwiktokGiftImage(name) : "";
          b.innerHTML = (photo ? '<img class="gift-photo" alt="" loading="lazy" src="' + photo + '">'
                                : '<span class="gift-emoji">' + emoji + '</span>') +
            '<span class="gift-name">' + name + '</span>' +
            '<small>🪙 ' + fmt(coins) + '</small>' +
            (value ? '<span class="gift-value">≈ $' + value.toLocaleString() + ' value</span>' : '') +
            (giftCat === "All" ? '<span class="gift-cat">' + cat + '</span>' : '');
          const imgEl = b.querySelector(".gift-photo");
          if (imgEl) imgEl.addEventListener("error", () => {
            const s = document.createElement("span"); s.className = "gift-emoji"; s.textContent = emoji;
            imgEl.replaceWith(s);
          });
          b.addEventListener("click", () => requireSignIn(() => {
            if (wallet.coins < coins) {
              const pkg = PACKAGES.find((p) => p.coins >= coins - wallet.coins) || PACKAGES[PACKAGES.length - 1];
              tray.hidden = true;
              openBuyCoins(pkg, "You need 🪙 " + fmt(coins) + " for " + emoji + " " + name +
                " — your balance is 🪙 " + fmt(wallet.coins) + ". Buy coins first:" +
                (coins - wallet.coins > 7000 ? " This is a big gift — you may need more than one coin package." : ""));
              return;
            }
            sendGift(emoji, name, coins, cat);
          }));
          grid.appendChild(b);
        });
    };
    tray.append(tabs, grid);
    renderGifts();
    const foot = document.createElement("div"); foot.className = "gift-tray-foot";
    const buy = document.createElement("button"); buy.type = "button"; buy.className = "primary";
    buy.textContent = "🪙 Buy coins";
    buy.addEventListener("click", () => requireSignIn(() => { tray.hidden = true; showView("wallet"); }));
    const close = document.createElement("button"); close.type = "button"; close.className = "chip";
    close.textContent = "Close";
    close.addEventListener("click", () => { tray.hidden = true; });
    foot.append(buy, close); tray.appendChild(foot);
    tray.hidden = false;
  }, true);

  renderWallet();
  console.info("KwikTok v88 — live coins/gifts purchase flow orderly: 6 coin packages in Wallet, PayPal Checkout when KwikTok Client ID is set (honest setup-needed until then, no fake coins/charges), gift tray with balance + prices + receiver 70/system 30, insufficient balance opens buy-coins.");
})();

/* ===== v88 LIVE multi-guest (up to 10) + follow + animated gifts =====
   Host adds/removes up to 10 guests on the main screen grid, accepts or
   declines join requests, mutes/unmutes each guest or all guests, pins a
   guest to the main screen. Every avatar/name carries a pink + follow
   button (follow / follow back). Gifts animate big and real-looking with
   a visible live gift total. Honest limit: guest video/audio streaming
   connects with the LiveKit/WebRTC backend — tiles, requests, mute and
   follow state work now, no fake guest video is shown. */
(function v88live(){
  const MAXG = 10;
  let giftTotalCoins = 0, giftCount = 0, combo = { name:"", n:0, at:0 };

  /* visible live gift total chip in the LIVE room top bar */
  const top = document.querySelector(".live-top");
  let giftChip = document.querySelector("#liveGiftTotal");
  if (top && !giftChip) {
    giftChip = document.createElement("span");
    giftChip.id = "liveGiftTotal"; giftChip.className = "viewer-count gift-total-chip";
    giftChip.title = "Total gifts received in this LIVE";
    giftChip.textContent = "🎁 0";
    const end = document.querySelector("#endLiveBtn");
    top.insertBefore(giftChip, end || null);
  }
  function renderGiftTotal(){
    if (giftChip) giftChip.textContent = "🎁 " + giftTotalCoins.toLocaleString() +
      (giftCount ? " · " + giftCount + (giftCount === 1 ? " gift" : " gifts") : "");
  }
  renderGiftTotal();

  /* pink + follow button by host avatar/name */
  const hostBox = document.querySelector(".live-host");
  if (hostBox && !document.querySelector("#liveHostFollowPlus")) {
    const plus = document.createElement("button");
    plus.id = "liveHostFollowPlus"; plus.type = "button"; plus.className = "follow-plus";
    plus.textContent = "+"; plus.title = "Follow host"; plus.setAttribute("aria-label","Follow host");
    plus.addEventListener("click", () => toast("This is your LIVE — viewers tap this + by your picture to follow you."));
    hostBox.appendChild(plus);
  }

  function personKey(p){ return p.id || p.name; }
  function isFollowing(p){ return follows.has(personKey(p)) || (p.name && follows.has(p.name)); }
  function followLabel(p){
    if (isFollowing(p)) return "✓";
    if (followersSet.has(p.name) || (p.id && followersSet.has(p.id))) return "↩+";
    return "+";
  }
  function toggleFollow(p){
    requireSignIn(() => {
      const key = personKey(p);
      const now = !isFollowing(p);
      if (now) follows.add(key); else { follows.delete(key); follows.delete(p.name); }
      if (authUser && kwiktokSupabase && p.id && typeof sbWrite === "function")
        sbWrite("Follow", now
          ? kwiktokSupabase.from("follows").insert({ follower_id: authUser.id, following_id: p.id })
          : kwiktokSupabase.from("follows").delete().eq("follower_id", authUser.id).eq("following_id", p.id));
      store.set("follows", [...follows]);
      toast(now ? ("Following " + p.name + " ✓") : ("Unfollowed " + p.name));
      renderGuests(); renderRequests();
    });
  }

  function avatarHtml(p){
    if (p.avatarUrl) return '<div class="avatar" style="background-image:url(' + p.avatarUrl + ');background-size:cover"></div>';
    return '<div class="avatar">' + (p.name || "?")[0].toUpperCase() + "</div>";
  }

  guestBox = function(g){
    const box = document.createElement("div");
    box.className = "guest-box" + (g.muted ? " muted" : " speaking") + (g.main ? " guest-main" : "");
    box.innerHTML = avatarHtml(g) +
      '<div class="gname"></div>' +
      '<div class="ghandle">' + (g.handle || "") + (g.muted ? " 🔇 muted" : " 🎙️ live") + "</div>";
    box.querySelector(".gname").textContent = g.name;
    const plus = document.createElement("button");
    plus.type = "button"; plus.className = "follow-plus guest-follow-plus" + (isFollowing(g) ? " on" : "");
    plus.textContent = followLabel(g);
    plus.title = isFollowing(g) ? "Following — tap to unfollow" :
      (followLabel(g) === "↩+" ? "Follow back " + g.name : "Follow " + g.name);
    plus.setAttribute("aria-label", plus.title);
    plus.addEventListener("click", (e) => { e.stopPropagation(); toggleFollow(g); });
    box.appendChild(plus);
    const ctl = document.createElement("div"); ctl.className = "gcontrols";
    const mk = (label, title, fn) => { const b = document.createElement("button");
      b.type = "button"; b.textContent = label; b.title = title; b.setAttribute("aria-label", title);
      b.addEventListener("click", (e) => { e.stopPropagation(); fn(); }); ctl.appendChild(b); };
    mk(g.muted ? "🔊" : "🔇", g.muted ? "Unmute " + g.name : "Mute " + g.name, () => {
      g.muted = !g.muted; renderGuests(); renderRequests();
      addLiveComment("Host", (g.muted ? "muted 🔇 " : "unmuted 🔊 ") + g.name);
      toast(g.muted ? (g.name + " muted 🔇") : (g.name + " unmuted 🔊"));
    });
    mk(g.main ? "🗔" : "⛶", g.main ? "Move " + g.name + " back to grid" : "Put " + g.name + " on main screen", () => {
      const was = g.main; liveGuests.forEach((x) => x.main = false); g.main = !was; renderGuests();
    });
    mk("✕", "Remove " + g.name + " from guests", () => {
      liveGuests = liveGuests.filter((x) => x !== g); renderGuests(); renderRequests();
      addLiveComment("Host", "removed " + g.name + " from guests");
      toast(g.name + " removed from the screen");
    });
    box.appendChild(ctl);
    return box;
  };

  renderGuests = function(){
    const grid = $("#guestGrid"); if (!grid) return;
    grid.innerHTML = "";
    const n = liveGuests.length;
    grid.className = n ? "multi guests-" + Math.min(n, MAXG) : "";
    grid.hidden = !n;
    liveGuests.slice(0, MAXG).forEach((g) => grid.appendChild(guestBox(g)));
    if (n && n < MAXG) {
      const add = document.createElement("button");
      add.type = "button"; add.className = "guest-box guest-add";
      add.innerHTML = '<div class="guest-add-plus">+</div><div class="gname">Add guest</div>' +
        '<div class="ghandle">' + n + " / " + MAXG + " on screen</div>";
      add.addEventListener("click", () => { renderRequests(); $("#guestPanel").hidden = false; });
      grid.appendChild(add);
    }
    $("#liveHostVideo")?.classList.toggle("pip", liveGuests.some((g) => g.main));
    $("#liveHostCanvas")?.classList.toggle("pip", liveGuests.some((g) => g.main));
    const cnt = $("#guestCountNote");
    if (cnt) cnt.textContent = n + " / " + MAXG + " guests on screen";
  };

  addGuest = function(person){
    const p = typeof person === "string" ? { name: person } : person;
    if (!p || !p.name) return false;
    if (liveGuests.length >= MAXG) {
      toast("Guest screen full — " + MAXG + " max. Remove someone first.");
      addLiveComment("KwikTok", "Guest screen full (" + MAXG + " max)");
      return false;
    }
    if (liveGuests.some((g) => personKey(g) === personKey(p) || g.name === p.name)) {
      toast(p.name + " is already on screen"); return false;
    }
    liveGuests.push({ id: p.id || "", name: p.name, username: p.username || "",
      handle: p.handle || (p.username ? "@" + p.username : ""),
      avatarUrl: p.avatarUrl || "", muted: false, main: false });
    renderGuests(); renderRequests();
    addLiveComment("KwikTok", p.name + " joined the screen 🎙️ (" + liveGuests.length + "/" + MAXG + ")");
    return true;
  };

  function ensurePanelSections(){
    const panel = $("#guestPanel"); if (!panel || $("#guestAddSection")) return;
    const note = panel.querySelector("p.muted");
    if (note) note.textContent = "Host: add or remove up to " + MAXG + " guests on the main screen, " +
      "accept join requests, mute/unmute anyone. Guest video/audio connects with the streaming backend — " +
      "no fake guest video.";
    const sec = document.createElement("div"); sec.id = "guestAddSection";
    sec.innerHTML = '<h4>➕ Add people to the screen <span class="muted small" id="guestCountNote"></span></h4>' +
      '<div class="row"><input id="guestSearch" type="search" placeholder="Search name or @username…" ' +
      'style="flex:1;min-width:0" autocomplete="off"></div>' +
      '<ul id="guestAddList" class="list"></ul>' +
      '<h4>🎙️ On screen now</h4>' +
      '<div class="row wrap-row"><button id="muteAllBtn" class="mini ghost" type="button">🔇 Mute all guests</button>' +
      '<button id="unmuteAllBtn" class="mini ghost" type="button">🔊 Unmute all guests</button></div>' +
      '<ul id="guestOnScreen" class="list"></ul>';
    const reqHead = [...panel.querySelectorAll("h4")].find((h) => h.textContent.includes("Requests"));
    panel.insertBefore(sec, reqHead || null);
    $("#muteAllBtn").addEventListener("click", () => {
      if (!liveGuests.length) return toast("No guests on screen yet");
      liveGuests.forEach((g) => g.muted = true); renderGuests(); renderRequests();
      addLiveComment("Host", "muted all guests 🔇"); toast("All guests muted 🔇");
    });
    $("#unmuteAllBtn").addEventListener("click", () => {
      if (!liveGuests.length) return toast("No guests on screen yet");
      liveGuests.forEach((g) => g.muted = false); renderGuests(); renderRequests();
      addLiveComment("Host", "unmuted all guests 🔊"); toast("All guests unmuted 🔊");
    });
    let searchTimer = null;
    $("#guestSearch").addEventListener("input", (e) => {
      clearTimeout(searchTimer);
      searchTimer = setTimeout(() => renderAddList(e.target.value.trim()), 250);
    });
  }

  async function searchPeople(q){
    let rows = (typeof PEOPLE !== "undefined" ? PEOPLE : []).filter((p) =>
      !q || (p.name + " " + (p.handle || "")).toLowerCase().includes(q.toLowerCase().replace(/^@/, "")));
    if (q && kwiktokSupabase) {
      try {
        const term = q.replace(/^@/, "").replace(/[%_,]/g, "");
        const { data } = await kwiktokSupabase.from("profiles")
          .select("id,username,display_name,avatar_url")
          .or("username.ilike.%" + term + "%,display_name.ilike.%" + term + "%").limit(20);
        const seen = new Set(rows.map((p) => p.id));
        (data || []).forEach((r) => {
          if (r.id === authUser?.id || seen.has(r.id)) return;
          rows.push({ id: r.id, name: r.display_name || r.username, username: r.username,
            avatarUrl: r.avatar_url || "", handle: "@" + r.username });
        });
      } catch {}
    }
    return rows.slice(0, 20);
  }

  async function renderAddList(q){
    const ul = $("#guestAddList"); if (!ul) return;
    const rows = await searchPeople(q || "");
    ul.innerHTML = "";
    if (!rows.length) {
      ul.innerHTML = '<li class="muted">' + (q ? "No one found for that search." :
        "No other KwikTok accounts loaded yet — share your invite link, viewers can request to join below.") + "</li>";
      return;
    }
    rows.forEach((p) => {
      const li = document.createElement("li");
      const onScreen = liveGuests.some((g) => personKey(g) === personKey(p) || g.name === p.name);
      li.innerHTML = avatarHtml(p) + '<span class="grow"><span class="gperson-name"></span><br>' +
        '<span class="muted small">' + (p.handle || "") + "</span></span>";
      li.querySelector(".gperson-name").textContent = p.name;
      const plus = document.createElement("button"); plus.type = "button";
      plus.className = "follow-plus" + (isFollowing(p) ? " on" : "");
      plus.textContent = followLabel(p);
      plus.title = isFollowing(p) ? "Following" : "Follow " + p.name;
      plus.addEventListener("click", () => toggleFollow(p));
      const add = document.createElement("button"); add.type = "button"; add.className = "mini";
      add.textContent = onScreen ? "On screen ✓" : "➕ Add";
      add.disabled = onScreen;
      add.addEventListener("click", () => { if (addGuest(p)) renderAddList(q || ""); });
      li.append(plus, add); ul.appendChild(li);
    });
  }

  function renderOnScreen(){
    const ul = $("#guestOnScreen"); if (!ul) return;
    ul.innerHTML = liveGuests.length ? "" : '<li class="muted">Nobody on screen yet — add people above or accept a request.</li>';
    liveGuests.forEach((g) => {
      const li = document.createElement("li");
      li.innerHTML = avatarHtml(g) + '<span class="grow"><span class="gperson-name"></span> ' +
        '<span class="muted small">' + (g.handle || "") + (g.muted ? " 🔇" : " 🎙️") + "</span></span>";
      li.querySelector(".gperson-name").textContent = g.name;
      const mute = document.createElement("button"); mute.type = "button"; mute.className = "mini ghost";
      mute.textContent = g.muted ? "🔊 Unmute" : "🔇 Mute";
      mute.addEventListener("click", () => { g.muted = !g.muted; renderGuests(); renderRequests(); });
      const rm = document.createElement("button"); rm.type = "button"; rm.className = "mini ghost";
      rm.textContent = "✕ Remove";
      rm.addEventListener("click", () => {
        liveGuests = liveGuests.filter((x) => x !== g); renderGuests(); renderRequests();
        addLiveComment("Host", "removed " + g.name + " from guests");
      });
      li.append(mute, rm); ul.appendChild(li);
    });
  }

  renderRequests = function(){
    ensurePanelSections();
    const ul = $("#joinRequests"); if (!ul) return;
    ul.innerHTML = joinRequests.length ? "" : '<li class="muted">No requests yet — viewers tap 🙋 Request to join.</li>';
    joinRequests.forEach((name) => {
      const person = (typeof PEOPLE !== "undefined" ? PEOPLE : []).find((p) => p.name === name) || { name };
      const li = document.createElement("li");
      li.innerHTML = avatarHtml(person) + '<span class="grow"><span class="gperson-name"></span>' +
        '<br><span class="muted small">wants to join the screen 🙋</span></span>';
      li.querySelector(".gperson-name").textContent = name;
      const ok = document.createElement("button"); ok.type = "button"; ok.className = "mini"; ok.textContent = "Accept";
      ok.addEventListener("click", () => {
        if (addGuest(person)) { joinRequests = joinRequests.filter((n) => n !== name); renderRequests(); }
      });
      const no = document.createElement("button"); no.type = "button"; no.className = "mini ghost"; no.textContent = "Decline";
      no.addEventListener("click", () => { joinRequests = joinRequests.filter((n) => n !== name); renderRequests(); });
      li.append(ok, no); ul.appendChild(li);
    });
    const inv = $("#inviteList");
    if (inv) inv.innerHTML = '<li class="muted">Share your invite link — viewers who join can request a guest box (up to ' + MAXG + ').</li>';
    renderOnScreen();
    renderAddList(($("#guestSearch") || {}).value || "");
    const cnt = $("#guestCountNote");
    if (cnt) cnt.textContent = "· " + liveGuests.length + " / " + MAXG + " on screen";
  };

  const prevStart = startGuestDemo, prevStop = stopGuestDemo;
  startGuestDemo = function(){
    giftTotalCoins = 0; giftCount = 0; combo = { name:"", n:0, at:0 }; renderGiftTotal();
    prevStart(); ensurePanelSections(); renderGuests(); renderRequests();
  };
  stopGuestDemo = function(){ prevStop(); renderGuests(); };

  /* real-looking animated gifts + visible total + combo */
  sendGift = function(emoji, name, coins, cat){
    if (wallet.coins < coins) {
      addLiveComment("KwikTok", "Not enough coins. Buy coins in Wallet 🎁");
      showView("wallet"); return;
    }
    wallet.coins -= coins; playSound("gift");
    wallet.history.unshift("Gift " + emoji + " " + name + " −" + coins + " coins");
    saveWallet(); renderWallet();
    giftTotalCoins += coins; giftCount++; renderGiftTotal();
    const now = Date.now();
    combo = (combo.name === name && now - combo.at < 4000)
      ? { name, n: combo.n + 1, at: now } : { name, n: 1, at: now };
    addLiveComment(user.name, "sent " + emoji + " " + name + " · " + coins + " coins 🎁" +
      (combo.n > 1 ? " ×" + combo.n + " combo!" : ""));
    const fx = $("#giftFx"); if (!fx) return;
    const epic = coins >= 1000, big = coins >= 299, mid = coins >= 30;
    const stage = document.createElement("div");
    stage.className = "gift-stage" + (epic ? " gift-big gift-epic" : big ? " gift-big" : mid ? " gift-mid" : "");
    stage.innerHTML = '<div class="gift-rays"></div><div class="gift-hero">' + emoji + "</div>" +
      '<div class="gift-banner2"><span class="gift-sender"></span> sent ' + emoji + " " + name +
      (combo.n > 1 ? ' <strong class="gift-combo">×' + combo.n + "</strong>" : "") +
      '<br><small>🪙 ' + coins.toLocaleString() + " · LIVE total 🎁 " + giftTotalCoins.toLocaleString() + "</small></div>";
    stage.querySelector(".gift-sender").textContent = user.name;
    fx.appendChild(stage);
    const sparks = epic ? 40 : big ? 26 : mid ? 16 : 9;
    const sparkSet = cat === "Song" ? ["🎵","🎶","✨","⭐","🪙"] : cat === "KwikTok GIF" ? ["🎞️","✨","🌀","⭐","🪙"] : cat === "Interactive" ? ["🎆","🎉","💖","✨","🪙"] : ["✨","⭐","💖","🎉","🪙"];
    for (let i = 0; i < sparks; i++) {
      const s = document.createElement("span"); s.className = "gift-spark";
      s.textContent = sparkSet[i % sparkSet.length];
      s.style.left = (6 + Math.random() * 88) + "%";
      s.style.animationDelay = (Math.random() * 0.7) + "s";
      s.style.fontSize = (16 + Math.random() * (big ? 34 : 20)) + "px";
      fx.appendChild(s); setTimeout(() => s.remove(), 3600);
    }
    setTimeout(() => stage.remove(), epic ? 5200 : big ? 4200 : 3000);
    floatHeart(); floatHeart();
    $("#giftTray").hidden = true;
  };

  ensurePanelSections(); renderGuests();
  console.info("KwikTok v88 — LIVE multi-guest: host add/remove up to 10 guests on main screen grid, join requests accept/decline, mute/unmute each + all, pin to main, pink + follow/follow-back by avatar, animated gifts with visible live gift total. Guest streaming connects with LiveKit/WebRTC backend.");
})();

console.info("KwikTok v89 — gift box catalog: All/Exclusive/Interactive/Song tabs, 46 priced gifts (Rose 1 coin to Universe 30,000; Lion/Tiger/Crocodile/Lamborghini/Private Jet 20,000–25,000 coins ≈ $500–$600 value shown, biggest = highest price), flowers/cat/lion/galaxy/Mercedes-Benz/party/eagle/private jet/fireworks/mystic, receiver 70/system 30, animated hero + category sparks, epic tier 1,000+ coins.");

/* ===== v90 LIVE likes / viewers / shares / enter-leave / gift sounds =====
   Viewer count + enter/leave notices use real Supabase Realtime presence
   on the host's live channel (no fake viewers). Likes, shares and gifts
   broadcast to everyone in the room channel. Gift sounds differ by
   category/tier. KwikTok GIF gifts animate like GIFs. */
(function v90live(){
  const fmtK = (n) => n >= 1000000 ? (n/1000000).toFixed(1).replace(/\.0$/,"") + "M"
    : n >= 1000 ? (n/1000).toFixed(1).replace(/\.0$/,"") + "K" : String(n);
  let likes = 0, peakViewers = 0, channel = null, suppressGiftSound = false;

  /* likes chip in the LIVE top bar, beside viewers + shares */
  const top = document.querySelector(".live-top");
  let likeChip = document.querySelector("#liveLikeChip");
  if (top && !likeChip) {
    likeChip = document.createElement("span");
    likeChip.id = "liveLikeChip"; likeChip.className = "viewer-count like-chip";
    likeChip.title = "LIVE likes — tap the heart";
    likeChip.innerHTML = '❤️ <span id="liveLikeCount">0</span>';
    const end = document.querySelector("#endLiveBtn");
    top.insertBefore(likeChip, end || null);
  }
  const renderLikes = () => { const el = $("#liveLikeCount"); if (el) el.textContent = fmtK(likes); };
  const renderViewers = (n) => { viewers = n; peakViewers = Math.max(peakViewers, n);
    const el = $("#viewerCount"); if (el) el.textContent = fmtK(n); };
  const renderShares = () => { const el = $("#shareCount"); if (el) el.textContent = fmtK(shareCount); };

  function notice(text, cls){
    const t = $("#joinTicker"); if (!t) return;
    const chip = document.createElement("div");
    chip.className = "join-chip" + (cls ? " " + cls : "");
    chip.textContent = text;
    t.appendChild(chip);
    while (t.children.length > 3) t.firstChild.remove();
    setTimeout(() => chip.remove(), 4200);
  }
  window.kwiktokLiveNotice = notice;

  function broadcast(event, payload){
    try { channel && channel.send({ type: "broadcast", event, payload }); } catch {}
  }

  /* gift sounds by category / tier */
  const prevPlay = playSound;
  playSound = function(kind){
    if (kind === "gift" && suppressGiftSound) { suppressGiftSound = false; return; }
    if (kind === "giftEpic") { [523,659,784,1046,1318,1568].forEach((f,i)=>tone(f,i*.11,.34,"triangle",.15));
      [2093,2637].forEach((f,i)=>tone(f,.55+i*.12,.3,"sine",.09)); return; }
    if (kind === "giftSong") { [659,784,880,784,1046].forEach((f,i)=>tone(f,i*.13,.26,"sine",.14)); return; }
    if (kind === "giftGif") { [988,1318,988,1568].forEach((f,i)=>tone(f,i*.07,.16,"square",.06)); return; }
    if (kind === "giftPop") { tone(740,0,.1,"triangle",.13); tone(1108,.07,.18,"triangle",.12); return; }
    if (kind === "enter") { tone(880,0,.12,"sine",.07); tone(1175,.09,.16,"sine",.07); return; }
    if (kind === "leave") { tone(784,0,.12,"sine",.05); tone(587,.09,.16,"sine",.05); return; }
    return prevPlay(kind);
  };

  /* likes: heart tap + double-tap screen, milestones, broadcast */
  function addLikes(n, mine){
    const before = likes; likes += n; renderLikes();
    [10,50,100,500,1000,5000,10000].forEach((m) => {
      if (before < m && likes >= m) {
        notice("❤️ " + fmtK(m) + " LIVE likes!", "like-notice");
        addLiveComment("KwikTok", "❤️ " + fmtK(m) + " likes on this LIVE!");
      }
    });
    if (mine) broadcast("live-like", { n });
  }
  $("#liveHeartBtn")?.addEventListener("click", () => {
    addLikes(1, true); floatHeart(); floatHeart();
    likeChip && likeChip.classList.remove("like-pop"); void (likeChip && likeChip.offsetWidth);
    likeChip && likeChip.classList.add("like-pop");
  });
  let lastTap = 0;
  $("#liveRoomView")?.addEventListener("pointerdown", (e) => {
    if (e.target.closest("button,input,form,.tray,.drawer,.live-top,.live-bottom")) return;
    const now = Date.now();
    if (now - lastTap < 320) {
      addLikes(1, true);
      const h = document.createElement("span"); h.className = "tap-heart"; h.textContent = "❤️";
      h.style.left = e.clientX + "px"; h.style.top = e.clientY + "px";
      document.body.appendChild(h); setTimeout(() => h.remove(), 900);
      floatHeart();
    }
    lastTap = now;
  });

  /* shares: notice + broadcast (count itself is the existing handler) */
  $("#liveShareBtn")?.addEventListener("click", () => {
    setTimeout(renderShares, 0);
    notice("↗ LIVE shared · " + fmtK(shareCount) + " shares", "share-notice");
    broadcast("live-share", {});
  });

  /* gifts: category sound + GIF animation + broadcast to the room */
  const prevSend = sendGift;
  sendGift = function(emoji, name, coins, cat){
    const before = wallet.coins;
    suppressGiftSound = true;
    prevSend(emoji, name, coins, cat);
    if (wallet.coins === before) { suppressGiftSound = false; return; } /* not sent */
    playSound(coins >= 1000 ? "giftEpic" : cat === "Song" ? "giftSong"
      : cat === "KwikTok GIF" ? "giftGif" : "giftPop");
    const stages = document.querySelectorAll(".gift-stage");
    const stage = stages[stages.length - 1];
    if (stage && cat === "KwikTok GIF") stage.classList.add("gift-gif-stage");
    const photo = window.kwiktokGiftImage ? window.kwiktokGiftImage(name) : "";
    if (stage && photo) {
      const hero = stage.querySelector(".gift-hero");
      if (hero) { const im = document.createElement("img");
        im.className = "gift-hero-photo"; im.alt = name; im.src = photo;
        im.addEventListener("error", () => { hero.textContent = emoji; });
        hero.textContent = ""; hero.appendChild(im); }
    }
    broadcast("live-gift", { emoji, name, coins, cat, from: user ? user.name : "Guest" });
  };

  /* real presence: viewer count + enter/leave notices */
  function startPresence(){
    stopPresence();
    renderViewers(1); /* you, until presence syncs */
    if (!kwiktokSupabase || !authUser) return;
    try {
      channel = kwiktokSupabase.channel("kwiktok-live-" + authUser.id,
        { config: { presence: { key: authUser.id } } });
      channel
        .on("presence", { event: "sync" }, () => {
          renderViewers(Math.max(1, Object.keys(channel.presenceState()).length));
        })
        .on("presence", { event: "join" }, ({ newPresences }) => {
          (newPresences || []).forEach((p) => {
            const who = p.name || "Someone";
            notice("👋 " + who + " entered the LIVE", "enter-notice");
            addLiveComment("KwikTok", who + " entered the LIVE 👋");
            if (!p.host) playSound("enter");
          });
        })
        .on("presence", { event: "leave" }, ({ leftPresences }) => {
          (leftPresences || []).forEach((p) => {
            const who = p.name || "Someone";
            notice("👋 " + who + " left the LIVE", "leave-notice");
            addLiveComment("KwikTok", who + " left the LIVE");
            playSound("leave");
          });
        })
        .on("broadcast", { event: "live-like" }, ({ payload }) => {
          addLikes(Math.max(1, payload?.n || 1), false); floatHeart();
        })
        .on("broadcast", { event: "live-share" }, () => {
          shareCount++; renderShares();
          notice("↗ Someone shared the LIVE · " + fmtK(shareCount) + " shares", "share-notice");
        })
        .on("broadcast", { event: "live-gift" }, ({ payload }) => {
          if (!payload) return;
          playSound(payload.coins >= 1000 ? "giftEpic" : payload.cat === "Song" ? "giftSong"
            : payload.cat === "KwikTok GIF" ? "giftGif" : "giftPop");
          addLiveComment(payload.from || "Guest",
            "sent " + payload.emoji + " " + payload.name + " · " + payload.coins + " coins 🎁");
          const fx = $("#giftFx"); if (!fx) return;
          const stage = document.createElement("div");
          stage.className = "gift-stage" + (payload.coins >= 1000 ? " gift-big gift-epic" : payload.coins >= 299 ? " gift-big" : "")
            + (payload.cat === "KwikTok GIF" ? " gift-gif-stage" : "");
          stage.innerHTML = '<div class="gift-rays"></div><div class="gift-hero"></div>' +
            '<div class="gift-banner2"><span class="gift-sender"></span> sent ' + payload.emoji + " " +
            '<span class="gift-gname"></span><br><small>🪙 ' + Number(payload.coins).toLocaleString() + "</small></div>";
          const heroEl = stage.querySelector(".gift-hero");
          heroEl.textContent = payload.emoji;
          const bPhoto = window.kwiktokGiftImage ? window.kwiktokGiftImage(payload.name) : "";
          if (bPhoto) { const im = document.createElement("img");
            im.className = "gift-hero-photo"; im.alt = payload.name; im.src = bPhoto;
            im.addEventListener("error", () => { heroEl.textContent = payload.emoji; });
            heroEl.textContent = ""; heroEl.appendChild(im); }
          stage.querySelector(".gift-sender").textContent = payload.from || "Guest";
          stage.querySelector(".gift-gname").textContent = payload.name;
          fx.appendChild(stage);
          setTimeout(() => stage.remove(), payload.coins >= 1000 ? 5200 : 3600);
        })
        .subscribe(async (status) => {
          if (status === "SUBSCRIBED") {
            try { await channel.track({ name: user ? user.name : "Host", host: true, at: Date.now() }); } catch {}
          }
        });
    } catch { channel = null; }
  }
  function stopPresence(){
    if (channel && kwiktokSupabase) { try { kwiktokSupabase.removeChannel(channel); } catch {} }
    channel = null;
  }

  const prevStart90 = startGuestDemo, prevStop90 = stopGuestDemo;
  startGuestDemo = function(){
    likes = 0; peakViewers = 0; renderLikes(); renderShares();
    prevStart90();
    startPresence();
    notice("🔴 You entered the LIVE — share it so people can join", "enter-notice");
  };
  stopGuestDemo = function(){
    const summary = "LIVE ended · ❤️ " + fmtK(likes) + " likes · 👁 peak " +
      fmtK(Math.max(peakViewers, viewers || 0)) + " viewers · ↗ " + fmtK(shareCount) + " shares";
    stopPresence();
    prevStop90();
    if (likes || shareCount || peakViewers > 1) setTimeout(() => toast(summary), 700);
  };

  console.info("KwikTok v90 — LIVE likes chip + heart/double-tap likes with milestones, real presence viewer count, shares count, enter/leave notices, gift sounds by category/tier, KwikTok GIF gift category (8 animated GIF gifts, 46 total), likes/shares/gifts broadcast to the room.");
})();

console.info("KwikTok v91 — photoreal gift photos with emoji fallback, gift split hidden from all user-facing UI (internal only), buy coins with PayPal / credit-debit card / Apple Pay / Venmo on PayPal secure checkout, Cash App honestly not connected yet.");
/* v94 LIVE screenshot layout */
(function(){
 const room=$("#liveRoomView"); if(!room) return;
 const host=document.querySelector(".live-host");
 if(host&&!$("#liveFollowPill")){const b=document.createElement("button");b.id="liveFollowPill";b.textContent="+ Follow";b.onclick=()=>toast("Viewers tap + Follow to follow the host.");host.appendChild(b);
  const likes=document.createElement("div");likes.className="muted small";likes.innerHTML='🤍 <span id="liveHostLikes">0</span>';host.children[1]?.appendChild(likes);}
 if(!$("#liveSubrow")){const r=document.createElement("div");r.id="liveSubrow";r.className="live-subrow";
  r.innerHTML='<span class="live-pill">🧡 Popular LIVE</span><button class="live-pill" id="liveGallery">Gallery&nbsp;&nbsp;<span id="galleryCount">1/20</span></button>';
  room.appendChild(r);$("#liveGallery").onclick=()=>{$("#guestPanel").hidden=false;renderRequests&&renderRequests();};}
 if(!$("#liveTitleCenter")){const t=document.createElement("div");t.id="liveTitleCenter";room.appendChild(t);}
 const input=$("#liveCommentInput"); if(input) input.placeholder="Type...";
 const bottom=document.querySelector(".live-bottom");
 if(bottom&&!$("#liveEmojiBtn")){const e=document.createElement("button");e.id="liveEmojiBtn";e.textContent="😀";e.setAttribute("aria-label","Emoji");
  e.onclick=()=>{input.value+="😂";input.focus();};bottom.insertBefore(e,$("#guestsBtn"));
  const rose=document.createElement("button");rose.id="liveRoseBtn";rose.textContent="🌹";rose.setAttribute("aria-label","Send Rose gift");
  rose.onclick=()=>requireSignIn(()=>sendGift("🌹","Rose",1,"Interactive"));bottom.insertBefore(rose,$("#giftBtn"));
  $("#giftBtn").textContent="🎁";$("#guestsBtn").textContent="👥";$("#liveShareBtn").textContent="↗";
  const sw=document.createElement("span");sw.className="share-wrap";const _lsb=$("#liveShareBtn");if(_lsb){_lsb.replaceWith(sw);sw.appendChild(_lsb);}
  const badge=document.createElement("span");badge.className="share-badge";badge.id="shareBadge";badge.textContent="0";sw.appendChild(badge);}
 const fmt=n=>n>=1000?(n/1000).toFixed(2).replace(/0$/,"")+"K":String(n);
 const prevRender=renderGuests;
 renderGuests=function(){prevRender();
  const boxes=[...document.querySelectorAll("#guestGrid .guest-box:not(.guest-add)")];
  boxes.forEach((box,i)=>{const g=liveGuests[i];if(!g)return;g.joinedAt=g.joinedAt||Date.now();
   box.classList.toggle("pinned",g.main||(!liveGuests.some(x=>x.main)&&i===0));
   if(!box.querySelector(".diamond-chip")){const d=document.createElement("span");d.className="diamond-chip";box.appendChild(d);}
   box.querySelector(".diamond-chip").textContent="💎 "+fmt(g.diamonds||0);
   if(!box.querySelector(".guest-timer")){const t=document.createElement("span");t.className="guest-timer";box.appendChild(t);}
   const s=Math.floor((Date.now()-g.joinedAt)/1000);box.querySelector(".guest-timer").textContent=String(Math.floor(s/60)).padStart(2,"0")+":"+String(s%60).padStart(2,"0");});
  const gc=$("#galleryCount");if(gc)gc.textContent=(liveGuests.length+1)+"/20";
  const tc=$("#liveTitleCenter");if(tc)tc.textContent=$("#liveRoomTitle")?.textContent||"";
 };
 setInterval(()=>{if(!room.hidden){const h=$("#liveHostLikes");if(h)h.textContent=$("#liveLikeCount")?.textContent||"0";
  const sb=$("#shareBadge");if(sb)sb.textContent=$("#shareCount")?.textContent||"0";
  document.querySelectorAll("#liveComments li").forEach(li=>{if(/joined|entered/.test(li.textContent))li.classList.add("joined");});}},1000);
 const prevSend=sendGift;
 sendGift=function(emoji,name,coins,cat){const before=wallet.coins;prevSend(emoji,name,coins,cat);
  if(wallet.coins!==before){const target=liveGuests.find(g=>g.main)||liveGuests[0];
   if(target){target.diamonds=(target.diamonds||0)+coins;renderGuests();}}};
 console.info("KwikTok v94 — LIVE screenshot layout: host/Follow/likes, viewers, Popular LIVE, Gallery, centered title, pinned guest left, guest grid with diamond totals/timers/name/follow/mute, joined chat, Type/emoji/guests/rose/gift/share count.");
})();

console.info("KwikTok v96 — Share profile sheet fits/scrolls: whole QR, name, link and buttons visible on phone and desktop; profile link version follows the running build.");

console.info("KwikTok v97 — Edit button burgundy, labelled Edit only.");

console.info("KwikTok v98 — Profile Share button icon only ↗, no word.");

console.info("KwikTok v103 — Compact share card: logo, name, QR, link, premium brand icons only.");

/* ===== v100 premium realistic icons everywhere =====
   Davincci: everything premium/real, nothing basic cartoon. UI emoji icons
   are swapped for layered-gradient SVG. User content is NOT touched:
   emoji/sticker pickers, gift items/photos, DM/comment bubbles, captions,
   inputs and selects keep exactly what the person chose. */
(() => {
  const P = {
    mail:'<rect x="3" y="6" width="18" height="13" rx="3"/><path d="M4 8 L12 14 L20 8"/>',
    gear:'<circle cx="12" cy="12" r="3.4"/><path d="M12 3 L12 6 M12 18 L12 21 M3 12 L6 12 M18 12 L21 12 M5.6 5.6 L7.7 7.7 M16.3 16.3 L18.4 18.4 M18.4 5.6 L16.3 7.7 M7.7 16.3 L5.6 18.4"/>',
    bell:'<path d="M18 16 L18 11 a6 6 0 1 0 -12 0 L6 16 L4 19 L20 19 Z"/><path d="M10 21 a2.2 2.2 0 0 0 4 0"/>',
    heart:'<path d="M12 20.5 C7 16.5 3.5 13.3 3.5 9.6 C3.5 7 5.4 5 7.9 5 C9.6 5 11.1 5.9 12 7.3 C12.9 5.9 14.4 5 16.1 5 C18.6 5 20.5 7 20.5 9.6 C20.5 13.3 17 16.5 12 20.5 Z"/>',
    comment:'<path d="M21 12 a8 8 0 0 1 -8 8 L4 20 L6.3 17.1 A8 8 0 1 1 21 12 Z"/><path d="M8.5 11 L8.51 11 M12 11 L12.01 11 M15.5 11 L15.51 11"/>',
    bookmark:'<path d="M6 3 L18 3 L18 21 L12 16.5 L6 21 Z"/>',
    share:'<path d="M7 17 L17 7 M9 7 L17 7 L17 15"/>',
    flag:'<path d="M5 21 L5 4 M5 5 L19 5 L15.5 9.5 L19 14 L5 14"/>',
    eye:'<path d="M2.5 12 C5 6.5 8.5 4.5 12 4.5 C15.5 4.5 19 6.5 21.5 12 C19 17.5 15.5 19.5 12 19.5 C8.5 19.5 5 17.5 2.5 12 Z"/><circle cx="12" cy="12" r="3.2"/>',
    music:'<path d="M9 18 L9 5 L20 3 L20 16"/><circle cx="6.5" cy="18" r="2.8"/><circle cx="17.5" cy="16" r="2.8"/>',
    volume:'<path d="M4 10 L8 10 L14 5 L14 19 L8 14 L4 14 Z"/><path d="M17 9 a4.5 4.5 0 0 1 0 6 M19.5 6.5 a8 8 0 0 1 0 11"/>',
    mute:'<path d="M4 10 L8 10 L14 5 L14 19 L8 14 L4 14 Z"/><path d="M17 10 L22 15 M22 10 L17 15"/>',
    mic:'<rect x="9" y="2.5" width="6" height="12" rx="3"/><path d="M5 11 a7 7 0 0 0 14 0 M12 18 L12 21.5"/>',
    camera:'<path d="M4 8 L7 8 L9.5 5 L14.5 5 L17 8 L20 8 a1.5 1.5 0 0 1 1.5 1.5 L21.5 18 a1.5 1.5 0 0 1 -1.5 1.5 L4 19.5 A1.5 1.5 0 0 1 2.5 18 L2.5 9.5 A1.5 1.5 0 0 1 4 8 Z"/><circle cx="12" cy="13.5" r="3.6"/>',
    video:'<rect x="2.5" y="6" width="13" height="12" rx="3"/><path d="M15.5 10.5 L21.5 7 L21.5 17 L15.5 13.5"/>',
    image:'<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="10" r="2"/><path d="M4 18 L10 12.5 L14 16 L17 13.5 L20 16.5"/>',
    gift:'<rect x="3.5" y="8" width="17" height="4"/><path d="M5.5 12 L5.5 21 L18.5 21 L18.5 12 M12 8 L12 21"/><path d="M12 8 C9 8 6.5 6.8 6.5 4.8 C6.5 3 8.2 2.2 9.6 3 C11.2 3.9 12 6 12 8 C12 6 12.8 3.9 14.4 3 C15.8 2.2 17.5 3 17.5 4.8 C17.5 6.8 15 8 12 8 Z"/>',
    coin:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5.2"/><path d="M12 8.5 L12 15.5 M9.8 10.2 C10.4 9.4 13.6 9.4 14.2 10.4 C14.7 11.3 13.8 12 12 12 C10.2 12 9.3 12.7 9.8 13.6 C10.4 14.6 13.6 14.6 14.2 13.8"/>',
    diamond:'<path d="M7 3.5 L17 3.5 L21 9 L12 20.5 L3 9 Z"/><path d="M3 9 L21 9 M12 20.5 L8.5 9 L12 3.5 L15.5 9 L12 20.5"/>',
    crown:'<path d="M3.5 18.5 L4.5 8 L9.5 12.5 L12 5.5 L14.5 12.5 L19.5 8 L20.5 18.5 Z"/><path d="M4 21 L20 21"/>',
    shield:'<path d="M12 3 L19 5.5 L19 12 C19 16.5 16 19.5 12 21 C8 19.5 5 16.5 5 12 L5 5.5 Z"/><path d="M9 12 L11.2 14.2 L15.5 9.8"/>',
    lock:'<rect x="5" y="11" width="14" height="9.5" rx="2.5"/><path d="M8 11 L8 8 a4 4 0 0 1 8 0 L16 11"/><circle cx="12" cy="15.5" r="1.6"/>',
    key:'<circle cx="8" cy="15" r="4.5"/><path d="M11.2 11.8 L20 3 M16.5 6.5 L19.5 9.5 M13.8 9.2 L16 11.4"/>',
    people:'<circle cx="9" cy="8" r="3.5"/><path d="M3 20 C3.7 16.6 6 15 9 15 C12 15 14.3 16.6 15 20"/><circle cx="17.5" cy="9" r="2.8"/><path d="M16 15.2 C18.4 15.4 20.2 16.9 20.8 20"/>',
    user:'<circle cx="12" cy="8" r="4"/><path d="M4.5 21 C5.4 17 8.4 15 12 15 C15.6 15 18.6 17 19.5 21"/>',
    phone:'<path d="M5 3.5 L9 3.5 L11 8 L8.8 10 C10 12.4 11.6 14 14 15.2 L16 13 L20.5 15 L20.5 19 C20.5 20 19.7 20.7 18.7 20.6 C11 19.8 4.2 13 3.4 5.3 C3.3 4.3 4 3.5 5 3.5 Z"/>',
    search:'<circle cx="11" cy="11" r="7"/><path d="M20 20 L16.2 16.2"/>',
    fire:'<path d="M12 3 C13.5 6.5 17.5 8.8 17.5 13.5 a5.5 5.5 0 0 1 -11 0 C6.5 10.8 8 9.3 9.3 7.6 C9.6 9.3 10.4 10.3 11.5 10.8 C11 8.2 11.2 5.6 12 3 Z"/>',
    sparkles:'<path d="M11 4 L12.4 8.6 L17 10 L12.4 11.4 L11 16 L9.6 11.4 L5 10 L9.6 8.6 Z"/><path d="M18.5 14.5 L19.2 16.8 L21.5 17.5 L19.2 18.2 L18.5 20.5 L17.8 18.2 L15.5 17.5 L17.8 16.8 Z"/>',
    star:'<path d="M12 3.5 L14.7 9.2 L21 10 L16.4 14.3 L17.7 20.5 L12 17.4 L6.3 20.5 L7.6 14.3 L3 10 L9.3 9.2 Z"/>',
    check:'<path d="M4.5 12.5 L9.5 17.5 L19.5 6.5"/>',
    checkCircle:'<circle cx="12" cy="12" r="9"/><path d="M8 12.5 L11 15.5 L16.5 9"/>',
    x:'<path d="M5 5 L19 19 M19 5 L5 19"/>',
    plus:'<path d="M12 5 L12 19 M5 12 L19 12"/>',
    download:'<path d="M12 4 L12 15 M7 10.5 L12 15.5 L17 10.5"/><path d="M4 19.5 L20 19.5"/>',
    upload:'<path d="M12 15 L12 4 M7 8.5 L12 3.5 L17 8.5"/><path d="M4 19.5 L20 19.5"/>',
    link:'<path d="M10 14 a5 5 0 0 0 7.1 0 L19.5 11.6 a5 5 0 0 0 -7.1 -7.1 L11 5.9"/><path d="M14 10 a5 5 0 0 0 -7.1 0 L4.5 12.4 a5 5 0 0 0 7.1 7.1 L13 18.1"/>',
    wallet:'<path d="M3.5 7.5 a2 2 0 0 1 2 -2 L19 5.5 a1.5 1.5 0 0 1 1.5 1.5 L20.5 9 L18 9 a3 3 0 0 0 0 6 L20.5 15 L20.5 17 a1.5 1.5 0 0 1 -1.5 1.5 L5.5 18.5 a2 2 0 0 1 -2 -2 Z"/><circle cx="17.8" cy="12" r="1.3"/>',
    card:'<rect x="2.5" y="5.5" width="19" height="13" rx="3"/><path d="M2.5 10 L21.5 10 M6 15 L10 15"/>',
    bank:'<path d="M3 9.5 L12 4 L21 9.5 M5 9.5 L5 18 M10 9.5 L10 18 M14 9.5 L14 18 M19 9.5 L19 18 M3 21 L21 21"/>',
    shop:'<path d="M4.5 10 L5.8 4.5 L18.2 4.5 L19.5 10 C19.5 12 18 13.2 16.2 12.8 C15 12.6 14.4 11.8 14.2 11 C13.8 12.2 12.8 12.9 11.5 12.9 C10.2 12.9 9.2 12.2 8.8 11 C8.6 11.8 8 12.6 6.8 12.8 C5 13.2 3.5 12 4.5 10 Z"/><path d="M6 13.5 L6 20.5 L18 20.5 L18 13.5 M9.5 20.5 L9.5 16.5 L14.5 16.5 L14.5 20.5"/>',
    cart:'<path d="M3 4 L6 4 L8.5 16.5 L19 16.5 L21 8 L7 8"/><circle cx="9.5" cy="20" r="1.6"/><circle cx="17.5" cy="20" r="1.6"/>',
    box:'<path d="M12 3 L20 7.5 L20 16.5 L12 21 L4 16.5 L4 7.5 Z"/><path d="M4 7.5 L12 12 L20 7.5 M12 12 L12 21"/>',
    tag:'<path d="M3.5 12.5 L12.5 3.5 L20.5 3.5 L20.5 11.5 L11.5 20.5 a2 2 0 0 1 -2.8 0 L3.5 15.3 a2 2 0 0 1 0 -2.8 Z"/><circle cx="16.5" cy="7.5" r="1.5"/>',
    chart:'<path d="M4 4 L4 20 L20 20"/><path d="M8 16 L8 11 M12.5 16 L12.5 7.5 M17 16 L17 9.5"/>',
    rocket:'<path d="M12 2.8 C15.5 5.5 17 9.5 16.5 14 L12 16.5 L7.5 14 C7 9.5 8.5 5.5 12 2.8 Z"/><circle cx="12" cy="9" r="2.2"/><path d="M7.5 14 L4.5 19 L8.5 17.5 M16.5 14 L19.5 19 L15.5 17.5 M10.5 18.5 C11 20 13 20 13.5 18.5"/>',
    trophy:'<path d="M7 4 L17 4 L17 10 a5 5 0 0 1 -10 0 Z"/><path d="M7 6 L4 6 a3.5 3.5 0 0 0 3.6 5 M17 6 L20 6 a3.5 3.5 0 0 1 -3.6 5 M12 15 L12 18 M8.5 21 L15.5 21 M10 18 L14 18 L14.8 21 L9.2 21 Z"/>',
    megaphone:'<path d="M4 10.5 L18 5 L18 19 L4 13.5 Z"/><path d="M7 13.8 L8.2 20 L11.5 20 L10.3 14.8 M20.5 9.5 a4 4 0 0 1 0 5"/>',
    globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12 L21 12 M12 3 C14.5 6 15.8 9 15.8 12 C15.8 15 14.5 18 12 21 C9.5 18 8.2 15 8.2 12 C8.2 9 9.5 6 12 3 Z"/>',
    clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7 L12 12 L15.5 14"/>',
    trash:'<path d="M4.5 6.5 L19.5 6.5 M9.5 6.5 L10 4 L14 4 L14.5 6.5 M6.5 6.5 L7.3 20 L16.7 20 L17.5 6.5 M10 10.5 L10.3 16.5 M14 10.5 L13.7 16.5"/>',
    edit:'<path d="M16.8 4.2 a2.4 2.4 0 0 1 3.4 0 L20 5 a2.4 2.4 0 0 1 0 3.4 L8.5 20 L3.8 21.2 L5 16.5 Z"/><path d="M14.5 6.5 L17.5 9.5"/>',
    scissors:'<circle cx="6.5" cy="7" r="3"/><circle cx="6.5" cy="17" r="3"/><path d="M9 9.2 L20.5 19 M9 14.8 L20.5 5"/>',
    refresh:'<path d="M20.5 12 a8.5 8.5 0 1 1 -2.5 -6"/><path d="M21 3 L21 9 L15 9"/>',
    play:'<path d="M7 4.5 L19.5 12 L7 19.5 Z"/>',
    pause:'<path d="M7.5 5 L7.5 19 M16.5 5 L16.5 19"/>',
    live:'<circle cx="12" cy="12" r="4"/><path d="M5.5 5.5 a9.2 9.2 0 0 0 0 13 M18.5 5.5 a9.2 9.2 0 0 1 0 13 M8.2 8.2 a5.4 5.4 0 0 0 0 7.6 M15.8 8.2 a5.4 5.4 0 0 1 0 7.6"/>',
    home:'<path d="M4 11 L12 4 L20 11 L20 20 L15 20 L15 14 L9 14 L9 20 L4 20 Z"/>',
    tools:'<path d="M14.5 6.5 a4.5 4.5 0 0 1 6 -4.2 L17.5 5.3 L20 7.8 L23 4.8 a4.5 4.5 0 0 1 -5.8 5.4 L8 19.4 a2.1 2.1 0 0 1 -3 -3 Z" transform="scale(.92)"/>',
    support:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><path d="M6.2 6.2 L9.2 9.2 M17.8 6.2 L14.8 9.2 M6.2 17.8 L9.2 14.8 M17.8 17.8 L14.8 14.8"/>',
    ticket:'<path d="M3.5 8 a2 2 0 0 1 2 -2 L18.5 6 a2 2 0 0 1 2 2 L20.5 10 a2.5 2.5 0 0 0 0 5 L20.5 16 a2 2 0 0 1 -2 2 L5.5 18 a2 2 0 0 1 -2 -2 L3.5 15 a2.5 2.5 0 0 0 0 -5 Z"/><path d="M14.5 6 L14.5 18"/>',
    doc:'<path d="M6.5 3 L14 3 L18.5 7.5 L18.5 21 L6.5 21 Z"/><path d="M14 3 L14 7.5 L18.5 7.5 M9.5 13 L15.5 13 M9.5 16.8 L15.5 16.8"/>',
    save:'<path d="M5 3.5 L16.5 3.5 L20 7 L20 20.5 L5 20.5 Z"/><path d="M8 3.5 L8 9 L16 9 L16 3.5 M8 20.5 L8 14 L16.5 14 L16.5 20.5"/>',
    film:'<rect x="3" y="4.5" width="18" height="15" rx="2.5"/><path d="M7.5 4.5 L7.5 19.5 M16.5 4.5 L16.5 19.5 M3 9 L7.5 9 M3 15 L7.5 15 M16.5 9 L21 9 M16.5 15 L21 15"/>',
    palette:'<path d="M12 3.5 a8.5 8.5 0 1 0 0 17 C14 20.5 14.8 19.6 14.3 18.2 C13.9 17 14.7 15.8 16.2 15.8 L17.8 15.8 a3.4 3.4 0 0 0 2.7 -5.5 C18.3 6.2 15.4 3.5 12 3.5 Z"/><circle cx="8" cy="9.5" r="1.3"/><circle cx="12.5" cy="7.5" r="1.3"/><circle cx="16.5" cy="10.5" r="1.3"/>',
    headphones:'<path d="M4.5 15 L4.5 12 a7.5 7.5 0 0 1 15 0 L19.5 15"/><rect x="3" y="14" width="4.5" height="7" rx="2"/><rect x="16.5" y="14" width="4.5" height="7" rx="2"/>',
    tv:'<rect x="3" y="7.5" width="18" height="12.5" rx="2.5"/><path d="M8.5 3.5 L12 7.5 L15.5 3.5"/>',
    phoneDevice:'<rect x="7" y="2.8" width="10" height="18.4" rx="2.8"/><path d="M10.8 18.6 L13.2 18.6"/>',
    building:'<rect x="5" y="3.5" width="14" height="17.5" rx="1.5"/><path d="M9 8 L11 8 M13 8 L15 8 M9 12 L11 12 M13 12 L15 12 M10 21 L10 16.5 L14 16.5 L14 21"/>',
    target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5.4"/><circle cx="12" cy="12" r="1.8"/>',
    warn:'<path d="M12 3.8 L21.5 20 L2.5 20 Z"/><path d="M12 10 L12 14.8 M12 17.6 L12.01 17.6"/>',
    ban:'<circle cx="12" cy="12" r="9"/><path d="M5.8 5.8 L18.2 18.2"/>',
    repost:'<path d="M17 3 L21 7 L17 11"/><path d="M21 7 L9 7 a5 5 0 0 0 -5 5 L4 13"/><path d="M7 21 L3 17 L7 13"/><path d="M3 17 L15 17 a5 5 0 0 0 5 -5 L20 11"/>',
    reply:'<path d="M9.5 6 L4.5 11 L9.5 16"/><path d="M5 11 L13 11 a6 6 0 0 1 6 6 L19 19"/>',
    pin:'<path d="M12 21 C12 21 5 15.3 5 9.8 a7 7 0 0 1 14 0 C19 15.3 12 21 12 21 Z"/><circle cx="12" cy="9.8" r="2.8"/>',
    smile:'<circle cx="12" cy="12" r="9"/><circle cx="8.8" cy="10" r="1.15"/><circle cx="15.2" cy="10" r="1.15"/><path d="M8 14.8 C9.2 16.2 14.8 16.2 16 14.8"/>',
    flower:'<circle cx="12" cy="12" r="2.6"/><path d="M12 3.5 a3 3.6 0 0 1 0 7 a3 3.6 0 0 1 0 -7 M12 20.5 a3 3.6 0 0 1 0 -7 a3 3.6 0 0 1 0 7 M3.5 12 a3.6 3 0 0 1 7 0 a3.6 3 0 0 1 -7 0 M20.5 12 a3.6 3 0 0 1 -7 0 a3.6 3 0 0 1 7 0"/>',
    hand:'<path d="M8 12.5 L8 6 a1.8 1.8 0 0 1 3.6 0 L11.6 10 L11.6 4.8 a1.8 1.8 0 0 1 3.6 0 L15.2 10 L15.2 6.2 a1.8 1.8 0 0 1 3.6 0 L18.8 13 C18.8 17.5 16 21 12.2 21 C9 21 7 19.3 5.6 16.2 L4 12.6 C3.6 11.7 4.2 10.8 5.2 10.9 C6 11 6.6 11.6 7 12.4"/>',
    swords:'<path d="M5 4 L16.5 15.5 M19 4 L7.5 15.5 M14 18.5 L18.5 14 M10 18.5 L5.5 14 M16.8 20.2 L20.2 16.8 M7.2 20.2 L3.8 16.8"/>',
    receipt:'<path d="M6 3 L18 3 L18 21 L15.8 19.6 L13.6 21 L11.4 19.6 L9.2 21 L7 19.6 L6 20.4 Z"/><path d="M9 8 L15 8 M9 12 L15 12 M9 16 L13 16"/>',
    idcard:'<rect x="2.8" y="5" width="18.4" height="14" rx="2.8"/><circle cx="8.2" cy="10.6" r="2.2"/><path d="M5.2 16.8 C5.8 14.9 10.6 14.9 11.2 16.8 M14.5 9.5 L18.5 9.5 M14.5 13 L18.5 13"/>',
    ai:'<rect x="5" y="8" width="14" height="11" rx="3.5"/><path d="M12 8 L12 4.5 M8.5 4.5 L15.5 4.5"/><circle cx="9.3" cy="13" r="1.25"/><circle cx="14.7" cy="13" r="1.25"/><path d="M9.5 16.4 L14.5 16.4"/>'
  };
  const FILLED = new Set(["heart","star","live","play","crown","coin","diamond","flower"]);
  const MAP = {
    "✉️":"mail","✉":"mail","📧":"mail","📩":"mail","⚙️":"gear","⚙":"gear","🔔":"bell",
    "❤️":"heart","❤":"heart","🤍":"heart","💙":"heart","💜":"heart","🩷":"heart",
    "💬":"comment","🔖":"bookmark","↗":"share","➤":"share","⚑":"flag","🚩":"flag","👁️":"eye","👁":"eye",
    "🎵":"music","🎶":"music","♪":"music","🔊":"volume","🔇":"mute","🎤":"mic","🎙️":"mic","🎙":"mic",
    "📷":"camera","📸":"camera","🎥":"video","📹":"video","🖼️":"image","🖼":"image",
    "🎁":"gift","🪙":"coin","💰":"coin","💵":"coin","💎":"diamond","👑":"crown",
    "🛡️":"shield","🛡":"shield","🔒":"lock","🔐":"lock","🔑":"key","👥":"people","👤":"user",
    "📞":"phone","🔍":"search","🔥":"fire","✨":"sparkles","⭐":"star","🌟":"star",
    "✅":"checkCircle","✔️":"check","✔":"check","✓":"check","❌":"x","✕":"x","➕":"plus",
    "⬇️":"download","⬇":"download","⬆️":"upload","⬆":"upload","🔗":"link",
    "👛":"wallet","💳":"card","🏦":"bank","🛍️":"shop","🛍":"shop","🏪":"shop","🛒":"cart","📦":"box","🏷️":"tag","🏷":"tag",
    "📊":"chart","📈":"chart","🚀":"rocket","🏆":"trophy","📣":"megaphone","🌍":"globe","🌐":"globe",
    "🕐":"clock","⏰":"clock","🗑️":"trash","🗑":"trash","✏️":"edit","✏":"edit","✂️":"scissors","✂":"scissors",
    "🔄":"refresh","↻":"refresh","▶️":"play","▶":"play","⏸️":"pause","⏸":"pause","🔴":"live","🟢":"live",
    "🏠":"home","🛠️":"tools","🛠":"tools","🔧":"tools","🛟":"support","🎫":"ticket","📄":"doc","📝":"doc","📜":"doc",
    "💾":"save","🎬":"film","🎞️":"film","🎞":"film","🎨":"palette","🎧":"headphones","📺":"tv","📱":"phoneDevice",
    "🏢":"building","🎯":"target","⚠️":"warn","⚠":"warn","🚫":"ban","🔁":"repost","↩️":"reply","📌":"pin",
    "😀":"smile","🌺":"flower","🌹":"flower","👋":"hand","🙋":"hand","⚔️":"swords","⚔":"swords",
    "🧾":"receipt","🪪":"idcard","🤖":"ai","🧩":"sparkles","🎭":"sparkles","♿":"support","ℹ️":"support",
    "👨":"people","👩":"people","👧":"people","🧑":"user","🤝":"people","👍":"checkCircle","🎉":"sparkles",
    "🍎":"card","🧴":"sparkles","🎆":"sparkles","🌀":"refresh","😎":"smile","😂":"smile","☆":"star","♡":"heart"
  };
  const KEYS = Object.keys(MAP).sort((a,b)=>b.length-a.length);
  const RE = new RegExp("(" + KEYS.map(k=>k.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")).join("|") + ")", "g");
  const SKIP = "script,style,textarea,input,select,option,.meta p,.author-name,#profileName,#profileBio,#profileStatus,#profileHandle,.sp-name,.cap,.dm-emoji-panel,.dm-sticker-panel,.cmt-emoji-grid,.gift-item,.gift-emoji,.gift-fly,.gift-hero,.bubble,#commentList .cmt-text,.dm-sticker,#overlayPreview,.effect-sticker,canvas,video,.pk-ico";
  function svgFor(name){
    const filled = FILLED.has(name);
    return '<span class="pk-ico pk-' + name + '" aria-hidden="true"><svg viewBox="0 0 24 24" fill="' +
      (filled ? "currentColor" : "none") + '" stroke="currentColor" stroke-width="' + (filled ? "1.15" : "1.95") +
      '" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + P[name] +
      '<ellipse cx="8.6" cy="5.4" rx="5.2" ry="1.7" fill="#ffffff" stroke="none" opacity=".20" transform="rotate(-18 8.6 5.4)"/></svg></span>';
  }
  function convertText(node){
    const text = node.nodeValue;
    if (!text || !RE.test(text)) { RE.lastIndex = 0; return; }
    RE.lastIndex = 0;
    const parent = node.parentElement;
    if (!parent || parent.closest(SKIP)) return;
    /* Keep captions / user-written lines intact: only convert when the emoji
       leads the label or stands alone as an icon, not mid-sentence prose. */
    const trimmed = text.trim();
    const lead = KEYS.find(k => trimmed.startsWith(k));
    const alone = KEYS.includes(trimmed);
    const trail = KEYS.find(k => trimmed.endsWith(k));
    const shortUi = trimmed.length <= 42 && parent.closest("button,h2,h3,h4,li,.chip,.badge,#toast,.toast,.set-row,.drawer-head,strong,small,label");
    if (!lead && !alone && !trail && !shortUi) return;
    const tpl = document.createElement("template");
    tpl.innerHTML = text.replace(RE, m => svgFor(MAP[m]));
    node.replaceWith(tpl.content);
  }
  function scan(root){
    if (!root || root.nodeType !== 1) return;
    if (root.closest && root.closest(SKIP)) return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(convertText);
  }
  let queued = false;
  function queueScan(){
    if (queued) return; queued = true;
    requestAnimationFrame(() => { queued = false; scan(document.body); });
  }
  scan(document.body);
  new MutationObserver(muts => {
    for (const m of muts) {
      if (m.type === "characterData") { convertText(m.target); }
      else if (m.addedNodes.length) { queueScan(); break; }
    }
  }).observe(document.body, { childList:true, subtree:true, characterData:true });
  window.kwiktokPremiumIcon = svgFor;
  console.info("KwikTok v103 — premium realistic SVG icons everywhere: platinum settings gear, real envelope, no basic cartoon UI icons; user emoji/gifts untouched.");
})();

console.info("KwikTok v103 — premium interface: midnight, electric violet, neon cyan, hot pink/blue/orange, gold wallet, one identity everywhere.");

console.info("KwikTok v103 — wallet gold hero redesign, floating premium bottom dock, profile identity card, inbox gradient tabs, premium gift tray, LIVE upgrade.");
console.info("KwikTok v104 — premium masculine black-leather/gold/burgundy bifold wallet icon on profile Wallet button, wallet heading, Settings, Studio and Balance; no purse.");
console.info("KwikTok v105 — minimal wallet icon: gold credit card in black wallet, on profile button, wallet heading, Settings, Studio and Balance.");

console.info("KwikTok v106 — inbox DM premium consistent icons: phone, video camera, mic, gallery/photo, video, document, sticker, emoji, attach and send all one platinum filled family; no basic cartoon emoji icons.");

console.info("KwikTok v110 — Inbox Activity All truly everything, aggregated from source tables: conversations both ways incl. people you messaged (profile pictures), followers, likes, comments, replies, mentions, reposts, shares, LIVE now, system, announcements; specific chips narrow to only that type.");

console.info("KwikTok v110 — profile photo fix: avatar cover/center (v101 shorthand had reset background-size, big photos showed only a black corner), instant preview on upload, Save waits for upload, data/blob photos display.");

console.info("KwikTok v112 — single active feed video: scroll/tab/route/modal/re-render pauses and mutes every other video, late play() retries can never restart a video left behind (Local background-audio glitch fixed).");

console.info("KwikTok v112 — video Share sheet cleaned: WhatsApp and Messenger first with premium real brand icons + labels, Facebook/X/Copy link/More/Repost/Download only; scissors/Stitch/Duet/Report/Block removed from share.");


/* ===== v115 Delete own video: profile tile + video options, confirm, backend own-only ===== */
(function(){
  const trash = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16"/><path d="M9 7V5a1.5 1.5 0 0 1 1.5-1.5h3A1.5 1.5 0 0 1 15 5v2"/><path d="M6.5 7l.9 12.1A2 2 0 0 0 9.4 21h5.2a2 2 0 0 0 2-1.9L17.5 7"/><path d="M10 11v6M14 11v6"/></svg>';
  window.kwiktokTrashIcon = trash;
  window.isOwnVideo = function(v){
    if (!v) return false;
    if (authUser && v.authorId && v.authorId === authUser.id) return true;
    // Local/private phone-only videos created by this user (no backend row).
    if (v.mine && !isUuid(v.id)) return true;
    return false;
  };
  function storagePathFromUrl(src){
    try {
      const marker = "/storage/v1/object/public/videos/";
      const i = String(src||"").indexOf(marker);
      if (i < 0) return null;
      return decodeURIComponent(String(src).slice(i + marker.length).split("?")[0]);
    } catch { return null; }
  }
  function confirmDelete(v){
    return new Promise((resolve) => {
      const wrap = document.createElement("div");
      wrap.className = "del-confirm"; wrap.setAttribute("role","alertdialog"); wrap.setAttribute("aria-modal","true");
      wrap.innerHTML = '<div class="del-confirm-card"><span class="del-confirm-ic">' + trash + '</span>' +
        '<h3>Delete video</h3><p>Are you sure you want to delete this video? This action cannot be undone.</p>' +
        '<div class="del-confirm-actions"><button type="button" class="del-cancel">Cancel</button>' +
        '<button type="button" class="del-go">Delete</button></div></div>';
      document.body.appendChild(wrap);
      const done = (ok) => { wrap.remove(); resolve(ok); };
      wrap.querySelector(".del-cancel").addEventListener("click", () => done(false));
      wrap.querySelector(".del-go").addEventListener("click", () => done(true));
      wrap.addEventListener("click", (e) => { if (e.target === wrap) done(false); });
    });
  }
  window.deleteOwnVideo = async function(v){
    if (!window.isOwnVideo(v)) { toast("You can only delete your own videos."); return; }
    if (!(await confirmDelete(v))) return;
    try {
      if (isUuid(v.id)) {
        if (!authUser || !kwiktokSupabase) { toast("Sign in to delete this video."); return; }
        // Backend RLS: "own videos delete" using (auth.uid() = author_id).
        const { data, error } = await kwiktokSupabase.from("videos").delete()
          .eq("id", v.id).eq("author_id", authUser.id).select("id");
        if (error) throw error;
        if (!data || !data.length) { toast("Delete blocked — this is not your video."); return; }
        const path = storagePathFromUrl(v.src);
        if (path && path.split("/")[0] === authUser.id) {
          try { await kwiktokSupabase.storage.from("videos").remove([path]); } catch {}
        }
        remoteVideos = remoteVideos.filter((x) => x.id !== v.id);
      } else {
        localVideos = localVideos.filter((x) => x.id !== v.id);
        store.set("localVideos", localVideos.filter((x) => !String(x.src).startsWith("blob:")));
      }
      if (pinnedVideo === v.id) { pinnedVideo = null; store.set("pinnedVideo", null); }
      liked.delete(v.id); savedVideos.delete(v.id);
      store.set("liked", [...liked]); store.set("savedVideos", [...savedVideos]);
      const sheet = $("#shareSheet"); if (sheet) sheet.hidden = true;
      renderFeed(); renderProfileGrid();
      toast("Video deleted.");
    } catch (e) { toast("Delete failed: " + (e.message || e)); }
  };
  const btn = $("#shareDeleteBtn");
  if (btn) btn.addEventListener("click", () => { if (shareVideo) window.deleteOwnVideo(shareVideo); });
  console.info("KwikTok v115 — delete own video: premium trash icon on profile/private tiles and in video options (own videos only), confirm dialog, backend delete enforced by RLS own-videos-delete + storage file removal.");
})();

/* v116 profile privacy/layout: phone/email hidden on profile, handle+pill
   never break mid-word, name full width, Edit burgundy (styles.css). */
console.info("KwikTok v116 — profile privacy: phone/email never shown on profile card; phone kept in own Settings + profile_private; handle/Personal pill no mid-word wrap; Edit burgundy.");

/* v117 classic compact profile; phone/email/DOB only in Account information. */
console.info("KwikTok v117 — classic compact professional profile, small Personal badge, phone/email/DOB only inside Account information.");

/* v118 email deliverability: plain transactional templates; Primary/Not spam guidance. */
console.info("KwikTok v118 — simpler transactional email templates and Primary/Not spam code guidance.");

/* ===== v119 Premium Creator Profile — profile page only ===== */
(function(){
  const HL=[["updates","★","Updates","Official KwikTok announcements, new features, improvements and maintenance."],
    ["community","👥","Community","Community activities, creator spotlights, achievements and guidelines."],
    ["tips","💡","Tips","Tutorials, creation tips, account security and how to use KwikTok."],
    ["news","📰","News","Official KwikTok news, product announcements and upcoming features."],
    ["love","♥","Love KwikTok","Creator appreciation, positive experiences and community celebrations."]];
  const canManage=()=>!!(window.myStaff||myStaff||isFounder(user));
  // move message/settings into banner, back goes feed
  const acts=document.querySelector(".pk-banner-actions"), top=document.querySelector(".profile-top-actions");
  if(acts&&top){top.style.cssText="position:absolute;top:12px;right:12px;z-index:2;display:flex;gap:10px";acts.appendChild(top);}
  document.querySelector(".pk-banner-back")?.addEventListener("click",()=>showView("feed"));
  // highlights row before tabs
  const tabs=document.querySelector("#profileView .profile-tabs");
  if(tabs&&!$("#pkHighlights")){
    const row=document.createElement("div");row.id="pkHighlights";row.className="pk-highlights";
    HL.forEach(([key,icon,label])=>{const b=document.createElement("button");b.className="pk-highlight";b.type="button";
      b.innerHTML=`<i>${icon}</i>${label}`;b.addEventListener("click",()=>openHighlight(key));row.appendChild(b);});
    tabs.before(row);
    // tabs: All/Reposts/Saved/Liked visible; others preserved in sort menu
    const labels={videos:"All Videos",reposts:"Reposts",saved:"Saved",liked:"Liked"};
    document.querySelectorAll("#profileView .ptab").forEach(b=>{
      if(labels[b.dataset.ptab]) b.textContent=labels[b.dataset.ptab]; else b.hidden=true;});
    const menu=$("#profileSortMenu");
    [["filters","✨ Effects"],["sounds","🎵 Sounds"],["private","🔒 Private"]].forEach(([t,l])=>{
      const b=document.createElement("button");b.type="button";b.dataset.ptab=t;b.textContent=l;
      b.addEventListener("click",()=>{profileTab=t;renderProfileGrid();});menu?.appendChild(b);});
  }
  async function loadHL(key){
    if(!kwiktokSupabase) return [];
    const {data}=await kwiktokSupabase.from("announcements").select("id,body,created_at").eq("active",true).order("created_at",{ascending:false}).limit(100);
    return (data||[]).filter(a=>{const m=String(a.body).match(/^\[(\w+)\]\s*/);return m?m[1]===key:key==="updates";})
      .map(a=>({...a,text:String(a.body).replace(/^\[\w+\]\s*/,"")}));
  }
  window.openHighlight=async function(key){
    const [,icon,label,desc]=HL.find(h=>h[0]===key);
    document.querySelector(".pk-hl-view")?.remove();
    const view=document.createElement("section");view.className="pk-hl-view";
    view.innerHTML=`<button class="back-btn" type="button">←</button><h2>${icon} ${label}</h2><p class="muted">${desc}</p><div class="pk-hl-list"><p class="muted">Loading…</p></div>`;
    document.body.appendChild(view);pauseAllFeedVideos();
    view.querySelector(".back-btn").addEventListener("click",()=>view.remove());
    const render=async()=>{
      const items=await loadHL(key).catch(()=>[]);
      const list=view.querySelector(".pk-hl-list");list.innerHTML=items.length?"":'<p class="muted">Nothing published here yet.</p>';
      items.forEach(a=>{const d=document.createElement("article");d.className="pk-hl-item";
        d.innerHTML=`<small>${new Date(a.created_at).toLocaleDateString()}</small><div></div>`;d.querySelector("div").textContent=a.text;
        if(canManage()){
          const ed=document.createElement("button");ed.textContent="Edit";
          ed.addEventListener("click",async()=>{const t=prompt("Edit content",a.text);if(!t)return;
            const {error}=await kwiktokSupabase.from("announcements").update({body:`[${key}] ${t}`}).eq("id",a.id);
            toast(error?"Edit failed: "+error.message:"Updated ✓");render();});
          const del=document.createElement("button");del.textContent="Remove";
          del.addEventListener("click",async()=>{if(!confirm("Remove this content?"))return;
            const {error}=await kwiktokSupabase.from("announcements").delete().eq("id",a.id);
            toast(error?"Remove failed: "+error.message:"Removed ✓");render();});
          d.append(ed,del);}
        list.appendChild(d);});
      if(canManage()&&!view.querySelector(".pk-hl-admin")){
        const adm=document.createElement("div");adm.className="pk-hl-admin";
        adm.innerHTML=`<h3>Publish to ${label}</h3><textarea placeholder="Write official content…"></textarea>`;
        const pub=document.createElement("button");pub.textContent="Publish";
        pub.addEventListener("click",async()=>{const t=adm.querySelector("textarea").value.trim();if(!t)return toast("Write something first.");
          const {error}=await kwiktokSupabase.from("announcements").insert({body:`[${key}] ${t}`,active:true});
          toast(error?"Publish failed: "+error.message:"Published ✓");adm.querySelector("textarea").value="";render();});
        adm.appendChild(pub);view.appendChild(adm);}
    };
    render();
  };
  // Full-screen viewer reusing feed cards (like/comment/share/creator/counts)
  window.openProfileViewer=function(list,startId){
    document.querySelector(".pk-viewer")?.remove();
    const viewer=document.createElement("section");viewer.className="pk-viewer";
    const close=document.createElement("button");close.className="pk-viewer-close";close.textContent="✕";
    close.addEventListener("click",()=>{viewer.querySelectorAll("video").forEach(v=>v.pause());viewer.remove();});
    viewer.appendChild(close);document.body.appendChild(viewer);
    const prevTab=feedTab;feedTab="forYou";
    // render feed cards into viewer by temporarily using renderFeed on #feed then moving matching cards
    renderFeed();
    const feed=$("#feed");let moved=0;
    list.forEach(v=>{const card=feed.querySelector(`.card[data-id="${CSS.escape(String(v.id))}"]`);
      if(card){viewer.appendChild(card);moved++;}});
    if(!moved){viewer.remove();toast("Video unavailable.");return;}
    viewer.querySelector(`.card[data-id="${CSS.escape(String(startId))}"]`)?.scrollIntoView();
    const io=new IntersectionObserver(es=>es.forEach(e=>{const vid=e.target.querySelector("video");
      if(!vid)return;if(e.isIntersecting){vid.muted=false;vid.play().catch(()=>{});}else vid.pause();}),{root:viewer,threshold:.6});
    viewer.querySelectorAll(".card").forEach(c=>io.observe(c));
  };
  // tile: viewer + own 3-dot menu with exact delete confirmation
  const tileV118=tile;
  tile=function(v,opts={}){
    const b=tileV118(v,{...opts,del:false});
    b.onclick=null;
    b.addEventListener("click",()=>{
      const grid=b.closest(".grid");const ids=[...grid.querySelectorAll(".tile")].map(t=>t.dataset.vid);
      const list=allVideos().filter(x=>ids.includes(String(x.id)));
      openProfileViewer(list.length?list:[v],v.id);});
    b.dataset.vid=v.id;
    if(window.isOwnVideo&&window.isOwnVideo(v)){
      const dots=document.createElement("span");dots.className="pk-tile-menu";dots.textContent="⋯";
      dots.setAttribute("role","button");dots.setAttribute("aria-label","Video options");
      dots.addEventListener("click",e=>{e.stopPropagation();e.preventDefault();openOwnMenu(v);});
      b.appendChild(dots);}
    return b;
  };
  function openOwnMenu(v){
    const wrap=document.createElement("div");wrap.className="pk-sheet";
    wrap.innerHTML=`<div class="pk-sheet-card"><button data-a="edit">Edit video details</button><button data-a="del" class="danger">Delete</button><button data-a="cancel">Cancel</button></div>`;
    document.body.appendChild(wrap);
    wrap.addEventListener("click",async e=>{
      const a=e.target.dataset?.a;if(!a&&e.target!==wrap)return;wrap.remove();
      if(a==="edit"){const t=prompt("Video caption",v.caption||"");if(t===null)return;
        if(isUuid(v.id)&&kwiktokSupabase){const {error}=await kwiktokSupabase.from("videos").update({caption:t}).eq("id",v.id).eq("author_id",authUser.id);
          toast(error?"Edit failed: "+error.message:"Caption updated ✓");}
        v.caption=t;renderProfileGrid();}
      if(a==="del"){await window.deleteOwnVideo(v);
        const sv=$("#statVideos");if(sv)sv.textContent=myVideos().filter(x=>!x.private).length;}
    });
  }
  // stats videos count sync
  const refreshV118=refreshUser;
  refreshUser=function(){refreshV118();const sv=$("#statVideos");if(sv)sv.textContent=myVideos().filter(x=>!x.private).length;
    const b=$("#profileBadge");if(b)b.innerHTML=b.innerHTML.replace(/👑\s*/g,"");};
  // Visitor profile: premium header, Follow+, highlights, tabs
  const openCreatorV118=openCreatorProfile;
  openCreatorProfile=async function(v){
    openCreatorV118(v);
    const view=$("#creatorProfileView");if(!view)return;
    view.classList.add("pk-profile");
    const head=view.querySelector(".creator-profile-head");
    if(head&&!head.querySelector(".pk-banner")){
      const banner=document.createElement("div");banner.className="pk-banner";
      banner.innerHTML=`<div class="pk-banner-brand"><strong>Kwik<em>Tok</em></strong><span>Connect • Create • Share</span></div>`;
      head.prepend(banner);}
    // bio + private + following count from backend
    let prof=null;
    if(kwiktokSupabase&&isUuid(v.authorId)){
      const {data}=await kwiktokSupabase.from("profiles").select("bio,is_private,display_name,username,avatar_url").eq("id",v.authorId).maybeSingle();
      prof=data;
      const {count}=await kwiktokSupabase.from("follows").select("follower_id",{count:"exact",head:true}).eq("follower_id",v.authorId);
      const stats=head?.querySelector(".stats");
      if(stats)stats.innerHTML=`<div><strong>${followerCounts[v.authorId]||0}</strong><span>Followers</span></div><div><strong>${count||0}</strong><span>Following</span></div><div><strong>${allVideos().filter(x=>x.author===v.author&&!x.private).reduce((n,x)=>n+likeCount(x),0)}</strong><span>Likes</span></div><div><strong>${[...view.querySelectorAll(".tile")].length}</strong><span>Videos</span></div>`;
    }
    if(prof?.bio&&head){const bio=document.createElement("p");bio.id="profileBio";bio.textContent=prof.bio;head.appendChild(bio);}
    const btn=head?.querySelector("button.primary");
    if(btn){
      const isSelf=authUser&&v.authorId===authUser.id;
      if(isSelf){btn.textContent="✎ Edit Profile";btn.onclick=()=>{view.hidden=true;showView("profile");};}
      else{
        let requested=false;
        if(authUser&&kwiktokSupabase&&isUuid(v.authorId)){
          const {data}=await kwiktokSupabase.from("follow_requests").select("id").eq("requester_id",authUser.id).eq("target_id",v.authorId).eq("status","pending").maybeSingle().catch(()=>({data:null}));
          requested=!!data;}
        const sync=()=>{btn.className="pk-follow-btn"+(follows.has(v.author)?" following":"");
          btn.textContent=follows.has(v.author)?"Following":requested?"Requested":"+ Follow";};
        sync();
        btn.onclick=()=>requireSignIn(async()=>{
          if(follows.has(v.author)){follows.delete(v.author);
            if(kwiktokSupabase&&isUuid(v.authorId))await kwiktokSupabase.from("follows").delete().eq("follower_id",authUser.id).eq("following_id",v.authorId);
            followerCounts[v.authorId]=Math.max(0,(followerCounts[v.authorId]||1)-1);}
          else if(prof?.is_private&&!requested){
            const {error}=await kwiktokSupabase.from("follow_requests").insert({requester_id:authUser.id,target_id:v.authorId,status:"pending"});
            if(error)return toast("Request failed: "+error.message);requested=true;toast("Follow request sent ✓");}
          else if(requested){await kwiktokSupabase.from("follow_requests").delete().eq("requester_id",authUser.id).eq("target_id",v.authorId);requested=false;}
          else{follows.add(v.author);
            if(kwiktokSupabase&&isUuid(v.authorId)){const {error}=await kwiktokSupabase.from("follows").insert({follower_id:authUser.id,following_id:v.authorId});
              if(error){follows.delete(v.author);return toast("Follow failed: "+error.message);}}
            followerCounts[v.authorId]=(followerCounts[v.authorId]||0)+1;}
          store.set("follows",[...follows]);sync();loadMyStats&&loadMyStats();});
      }
    }
    // highlights + tabs on visitor profile
    if(head&&!view.querySelector(".pk-highlights")){
      const row=document.createElement("div");row.className="pk-highlights";
      HL.forEach(([key,icon,label])=>{const b=document.createElement("button");b.className="pk-highlight";b.type="button";
        b.innerHTML=`<i>${icon}</i>${label}`;b.addEventListener("click",()=>openHighlight(key));row.appendChild(b);});
      head.after(row);
      const grid=view.querySelector(".grid");
      const tabbar=document.createElement("div");tabbar.className="profile-tabs";
      [["videos","All Videos"],["reposts","Reposts"],["saved","Saved"],["liked","Liked"]].forEach(([t,l],i)=>{
        const b=document.createElement("button");b.className="ptab"+(i===0?" active":"");b.textContent=l;
        b.addEventListener("click",()=>{tabbar.querySelectorAll(".ptab").forEach(x=>x.classList.toggle("active",x===b));
          grid.innerHTML="";let list=allVideos().filter(x=>x.author===v.author&&!x.private);
          if(t==="reposts")list=list.filter(x=>repostedVideos.has(x.id));
          if(t==="saved")list=list.filter(x=>savedVideos.has(x.id));
          if(t==="liked")list=list.filter(x=>liked.has(x.id));
          if(!list.length)grid.innerHTML='<p class="muted">Nothing here yet.</p>';
          list.forEach(x=>grid.appendChild(tile(x)));});
        tabbar.appendChild(b);});
      row.after(tabbar);}
    // strip crowns
    view.innerHTML=view.innerHTML.replace(/👑\s*/g,"");
  };
  console.info("KwikTok v119 — Premium Creator Profile: neon banner, no crowns, Follow+, five functional highlights (staff publish/edit/remove), All/Reposts/Saved/Liked, fullscreen viewer, own-video 3-dot edit/delete.");
})();

/* ===== v120 profile exact to screenshot: city banner, avatar+stats row,
   icon tabs, 2-col grid, premium highlight icons, crowns + envelope removed ===== */
(function(){
  const $1=s=>document.querySelector(s);
  // envelope/message icon removed from profile entirely (Davincci)
  $1("#profileMessageBtn")?.remove();
  // white outline gear like screenshot
  const gear=$1("#settingsBtn");
  if(gear)gear.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3.2"/><path d="M19.4 15a1.7 1.7 0 0 0 .34 1.87l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06A1.7 1.7 0 0 0 15 19.4a1.7 1.7 0 0 0-1 1.55V21a2 2 0 1 1-4 0v-.09A1.7 1.7 0 0 0 9 19.4a1.7 1.7 0 0 0-1.87.34l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.7 1.7 0 0 0 4.6 15a1.7 1.7 0 0 0-1.55-1H3a2 2 0 1 1 0-4h.09A1.7 1.7 0 0 0 4.6 9a1.7 1.7 0 0 0-.34-1.87l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.7 1.7 0 0 0 9 4.6a1.7 1.7 0 0 0 1-1.55V3a2 2 0 1 1 4 0v.09a1.7 1.7 0 0 0 1 1.51 1.7 1.7 0 0 0 1.87-.34l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.7 1.7 0 0 0 19.4 9c.24.6.86 1 1.51 1H21a2 2 0 1 1 0 4h-.09a1.7 1.7 0 0 0-1.51 1z"/></svg>';
  // share + wallet white outline icons like screenshot
  const share=$1("#shareProfileBtn");
  if(share)share.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13 5.5 19.5 12 13 18.5"/><path d="M19 12H9a5 5 0 0 0-5 5v1.5"/></svg>';
  const wallet=$1("#walletBtn");
  if(wallet)wallet.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8.5A2.5 2.5 0 0 1 6.5 6h11A2.5 2.5 0 0 1 20 8.5v8A2.5 2.5 0 0 1 17.5 19h-11A2.5 2.5 0 0 1 4 16.5z"/><path d="M4 10h16"/><rect x="14.5" y="13" width="4" height="3" rx="1"/></svg><span hidden>Wallet</span>';
  // avatar + stats one row; name/handle/bio below (screenshot order)
  const view=$1("#profileView"), head=view?.querySelector(".profile-head"),
        stats=view?.querySelector(".profile-stats"), avatarWrap=view?.querySelector(".profile-avatar-wrap"),
        pid=view?.querySelector(".profile-id");
  if(view&&head&&stats&&avatarWrap&&pid&&!view.querySelector(".pk-row")){
    const row=document.createElement("div");row.className="pk-row";
    head.before(row);row.append(avatarWrap,stats);head.append(pid);
    // stats exactly screenshot: Followers / Likes / Views / Videos (real counts)
    const cells=[...stats.children];
    const byLabel={};cells.forEach(c=>byLabel[c.querySelector("span")?.textContent.trim()]=c);
    if(byLabel.Following){byLabel.Following.hidden=true;
      const v=document.createElement("div");v.innerHTML='<strong id="statViews">0</strong><span>Views</span>';
      stats.append(v);}
    ["Followers","Likes","Views","Videos"].forEach(l=>{const c=[...stats.children].find(x=>x.querySelector("span")?.textContent.trim()===l);if(c)stats.append(c);});
  }
  // premium gradient highlight icons (star/megaphone/people/globe/heart, no crown)
  const grad=(id,a,b)=>`<defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs>`;
  const ICONS={
    Updates:`<svg viewBox="0 0 24 24" aria-hidden="true">${grad("pkStar","#22d3ee","#ec4899")}<path fill="url(#pkStar)" d="m12 2.6 2.9 5.9 6.5.95-4.7 4.58 1.1 6.47L12 17.45l-5.8 3.05 1.1-6.47L2.6 9.45l6.5-.95z"/></svg>`,
    Community:`<svg viewBox="0 0 24 24" aria-hidden="true">${grad("pkMega","#e879f9","#7c3aed")}<path fill="url(#pkMega)" d="M3 10v4a1 1 0 0 0 1 1h2l4.5 4.5v-15L6 9H4a1 1 0 0 0-1 1z"/><path fill="#f472b6" d="M10.5 4.5 19 2v20l-8.5-2.5z"/><path stroke="#22d3ee" stroke-width="1.8" fill="none" stroke-linecap="round" d="M21.5 9a4.5 4.5 0 0 1 0 6"/></svg>`,
    Tips:`<svg viewBox="0 0 24 24" aria-hidden="true">${grad("pkPpl","#22d3ee","#a855f7")}<circle cx="9" cy="8" r="3.4" fill="url(#pkPpl)"/><path fill="url(#pkPpl)" d="M2.8 20c.7-3.4 3.1-5.2 6.2-5.2s5.5 1.8 6.2 5.2z"/><circle cx="17.2" cy="9" r="2.7" fill="#ec4899"/><path fill="#ec4899" d="M16.4 14.9c2.6.2 4.3 1.9 4.9 5.1h-4.4c-.3-2-.8-3.7-1.7-5.1z"/></svg>`,
    News:`<svg viewBox="0 0 24 24" aria-hidden="true">${grad("pkGlobe","#38bdf8","#a855f7")}<circle cx="12" cy="12" r="9" fill="none" stroke="url(#pkGlobe)" stroke-width="2"/><path fill="none" stroke="url(#pkGlobe)" stroke-width="1.7" d="M3 12h18M12 3c2.7 2.6 4 5.7 4 9s-1.3 6.4-4 9c-2.7-2.6-4-5.7-4-9s1.3-6.4 4-9z"/></svg>`,
    "Love KwikTok":`<svg viewBox="0 0 24 24" aria-hidden="true">${grad("pkHeart","#f472b6","#db2777")}<path fill="url(#pkHeart)" d="M12 20.7C6.4 16.9 3 13.6 3 9.9 3 7.2 5.1 5 7.8 5c1.7 0 3.3.9 4.2 2.3C12.9 5.9 14.5 5 16.2 5 18.9 5 21 7.2 21 9.9c0 3.7-3.4 7-9 10.8z"/></svg>`};
  const paintHighlights=root=>root.querySelectorAll(".pk-highlight").forEach(b=>{
    const label=b.textContent.trim(),i=b.querySelector("i");
    if(i&&ICONS[label])i.innerHTML=ICONS[label];});
  paintHighlights(document);
  // icon-only tabs like screenshot: grid / play / bookmark / heart
  const TABICONS={videos:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="4" y="4" width="4.6" height="4.6" rx="1"/><rect x="9.7" y="4" width="4.6" height="4.6" rx="1"/><rect x="15.4" y="4" width="4.6" height="4.6" rx="1"/><rect x="4" y="9.7" width="4.6" height="4.6" rx="1"/><rect x="9.7" y="9.7" width="4.6" height="4.6" rx="1"/><rect x="15.4" y="9.7" width="4.6" height="4.6" rx="1"/><rect x="4" y="15.4" width="4.6" height="4.6" rx="1"/><rect x="9.7" y="15.4" width="4.6" height="4.6" rx="1"/><rect x="15.4" y="15.4" width="4.6" height="4.6" rx="1"/></svg>',
    reposts:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M7 4.8v14.4L19 12z"/></svg>',
    saved:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M6.5 3.5h11V21L12 16.6 6.5 21z"/></svg>',
    liked:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M12 20.5C7 16.5 3.5 13.3 3.5 9.6 3.5 7 5.4 5 7.9 5c1.7 0 3.2.9 4.1 2.3C12.9 5.9 14.4 5 16.1 5c2.5 0 4.4 2 4.4 4.6 0 3.7-3.5 6.9-8.5 10.9z"/></svg>'};
  document.querySelectorAll("#profileView .ptab").forEach(b=>{
    if(TABICONS[b.dataset.ptab]){b.innerHTML=TABICONS[b.dataset.ptab];
      b.setAttribute("aria-label",{videos:"All Videos",reposts:"Reposts",saved:"Saved",liked:"Liked Videos"}[b.dataset.ptab]);}});
  // tile view count bottom-left like screenshot
  const tileV119=tile;
  tile=function(v,opts={}){const b=tileV119(v,opts);
    const s=b.querySelector(":scope > span:not(.tile-badge):not(.pk-tile-menu)");
    if(s)s.textContent="▶ "+formatCount(v.views||0);return b;};
  // real Views stat + strip crowns from bio/badge + verified check on avatar
  const refreshV119=refreshUser;
  refreshUser=function(){refreshV119();
    const sv=$1("#statViews");
    if(sv)sv.textContent=formatCount(myVideos().filter(x=>!x.private).reduce((n,x)=>n+(x.views||0),0));
    const bio=$1("#profileBio");if(bio)bio.textContent=bio.textContent.replace(/👑\s*/g,"");
    const plus=$1("#profileAddStatus"),badge=$1("#profileBadge");
    if(plus)plus.textContent=(badge&&/[✓✔]/.test(badge.textContent))?"✓":"+";};
  // visitor profile: same banner/highlights/icons, Views stat, no envelope
  const openV119=openCreatorProfile;
  openCreatorProfile=async function(v){await openV119(v);
    const cv=$1("#creatorProfileView");if(!cv)return;
    paintHighlights(cv);
    cv.querySelectorAll(".ptab").forEach(b=>{const m={"All Videos":"videos","Reposts":"reposts","Saved":"saved","Liked":"liked"};
      const k=m[b.textContent.trim()];if(k&&TABICONS[k]){b.innerHTML=TABICONS[k];b.setAttribute("aria-label",b.textContent.trim());}});
    const st=cv.querySelector(".stats");
    if(st){const cells=[...st.children];
      const fol=cells.find(c=>c.querySelector("span")?.textContent.trim()==="Following");
      if(fol){fol.querySelector("strong").textContent=formatCount(allVideos().filter(x=>x.author===v.author&&!x.private).reduce((n,x)=>n+(x.views||0),0));
        fol.querySelector("span").textContent="Views";}
      ["Followers","Likes","Views","Videos"].forEach(l=>{const c=[...st.children].find(x=>x.querySelector("span")?.textContent.trim()===l);if(c)st.append(c);});}
    cv.querySelectorAll("#profileBio").forEach(b=>b.textContent=b.textContent.replace(/👑\s*/g,""));};
  console.info("KwikTok v120 — profile exact to screenshot: neon city banner (crowns removed), avatar+stats row Followers/Likes/Views/Videos, gradient Edit Profile + share/wallet, premium highlights, icon tabs, 2-col grid, envelope removed, settings kept.");
})();

/* ===== v121 profile video viewer fix + private/public toggle + no search on profile ===== */
(function(){
  // Search stays Home/Discover only; profile has no topbar/search (screenshot)
  const showV120=showView;
  showView=function(name){showV120(name);
    const tb=document.querySelector("#topbar");
    if(tb&&name==="profile")tb.hidden=true;
    const sb=document.querySelector("#topSearchBtn");
    if(sb)sb.hidden=!["feed","discover"].includes(name);};
  // single-active guard covers viewer too
  const pauseAllV120=pauseAllFeedVideos;
  pauseAllFeedVideos=function(except=null){pauseAllV120(except);
    document.querySelectorAll(".pk-viewer video").forEach(v=>{if(v!==except){try{v.pause()}catch{} v.muted=true;}});};
  const canPlayV120=feedCanPlay;
  feedCanPlay=function(video){
    if(video&&video.closest&&video.closest(".pk-viewer"))
      return !!(video.isConnected&&!document.hidden&&!feedOverlayOpen());
    return canPlayV120(video);};
  const playVisibleV120=playVisible;
  playVisible=function(){
    const vv=document.querySelector(".pk-viewer .card.current video");
    if(vv){playOnly(vv);return;}
    playVisibleV120();};
  // Proper full-screen viewer: builds its own cards (feed untouched), works for
  // own/other/private/saved/liked/repost lists, like/comment/share/save real,
  // only the visible video plays with sound, rest pause+mute.
  window.openProfileViewer=function(list,startId){
    document.querySelector(".pk-viewer")?.remove();
    pauseAllFeedVideos();
    const viewer=document.createElement("section");viewer.className="pk-viewer";
    const close=document.createElement("button");close.className="pk-viewer-close";close.textContent="✕";
    close.setAttribute("aria-label","Close");
    close.addEventListener("click",()=>{viewer.querySelectorAll("video").forEach(v=>{v.pause();v.muted=true;});
      viewer.remove();});
    viewer.appendChild(close);document.body.appendChild(viewer);
    list.forEach(v=>{
      const card=document.createElement("article");card.className="card";card.dataset.id=v.id;
      card.innerHTML=`<video loop playsinline preload="metadata"></video>
        <div class="meta"><div class="author"><span class="author-name"></span> <span class="author-badge"></span></div>
        <p></p><div class="video-meta-line"><span class="view-count">👁 ${formatCount(v.views||0)}</span>
        <span class="sound-line">🎵 ${escapeHtml(v.soundName||"Original sound · @"+v.author)}</span></div></div>
        <div class="actions">
        <button class="action like-btn ${liked.has(v.id)?"liked":""}" aria-label="Like"><span class="icon">❤️</span><span class="count">${likeCount(v)}</span></button>
        <button class="action comment-btn" aria-label="Comments"><span class="icon">💬</span><span class="count">${(comments[v.id]||[]).length}</span></button>
        <button class="action save-btn ${savedVideos.has(v.id)?"liked":""}" aria-label="Save"><span class="icon">🔖</span><span>${savedVideos.has(v.id)?"Saved":"Save"}</span></button>
        <button class="action share-btn" aria-label="Share"><span class="icon">↗</span><span>Share</span></button>
        <button class="action report-btn" aria-label="Report"><span class="icon">⚑</span><span>Report</span></button></div>`;
      card.querySelector(".meta p").textContent=cleanVideoCaption(v.caption);
      card.querySelector(".author-name").textContent="@"+v.author;
      card.querySelector(".author-badge").innerHTML=badgeHtml(v);
      const video=card.querySelector("video");video.src=v.src;
      let lastTap=0;
      video.addEventListener("click",()=>{const now=Date.now();
        if(now-lastTap<320){heartPop(card);if(!liked.has(v.id))toggleLike(v,card);}
        else if(video.paused)playOnly(video);else{video.pause();video.muted=true;}
        lastTap=now;});
      card.querySelector(".like-btn").addEventListener("click",()=>{heartPop(card);toggleLike(v,card);});
      card.querySelector(".comment-btn").addEventListener("click",()=>openComments(v.id));
      card.querySelector(".share-btn").addEventListener("click",()=>openShare(v));
      card.querySelector(".report-btn").addEventListener("click",()=>requireSignIn(()=>{
        reports.push({videoId:v.id,at:new Date().toISOString(),reason:"user report"});
        store.set("reports",reports);
        if(authUser&&kwiktokSupabase&&isUuid(v.id))sbWrite("Report",kwiktokSupabase.from("reports").insert({reporter_id:authUser.id,video_id:v.id,reason:"user report"}));
        toast("Reported. Thank you — our team will review.");}));
      card.querySelector(".save-btn").addEventListener("click",e=>requireSignIn(()=>{
        const on=!savedVideos.has(v.id);
        if(on)savedVideos.add(v.id);else savedVideos.delete(v.id);
        store.set("savedVideos",[...savedVideos]);
        e.currentTarget.classList.toggle("liked",on);
        e.currentTarget.querySelector("span:last-child").textContent=on?"Saved":"Save";
        toast(on?"Saved 🔖 Find it in Profile → Saved.":"Removed from Saved.");
        if(authUser&&kwiktokSupabase&&isUuid(v.id)){
          const q=on?kwiktokSupabase.from("saved_videos").insert({user_id:authUser.id,video_id:v.id})
            :kwiktokSupabase.from("saved_videos").delete().eq("user_id",authUser.id).eq("video_id",v.id);
          q.then(()=>{},()=>{});}}));
      card.querySelector(".author-name").addEventListener("click",()=>{
        viewer.querySelectorAll("video").forEach(x=>{x.pause();x.muted=true;});viewer.remove();
        if(window.isOwnVideo&&window.isOwnVideo(v))showView("profile");else openCreatorProfile(v);});
      viewer.appendChild(card);});
    const start=viewer.querySelector(`.card[data-id="${CSS.escape(String(startId))}"]`)||viewer.querySelector(".card");
    if(start){start.classList.add("current");start.scrollIntoView();}
    const io=new IntersectionObserver(es=>{
      let best=null;
      es.forEach(e=>{const vid=e.target.querySelector("video");if(!vid)return;
        if(e.intersectionRatio>=0.6){if(!best||e.intersectionRatio>best.r)best={e,vid,r:e.intersectionRatio};}
        else{vid.pause();vid.muted=true;e.target.classList.remove("current");}});
      if(best){viewer.querySelectorAll(".card").forEach(c=>c.classList.toggle("current",c===best.e.target));
        currentVideoId=best.e.target.dataset.id;playOnly(best.vid);}
    },{root:viewer,threshold:[0,0.25,0.5,0.6,0.75,1]});
    viewer.querySelectorAll(".card").forEach(c=>io.observe(c));
    if(start)playOnly(start.querySelector("video"));
  };
  // Own-video menu: Edit / Make private|public / Delete / Cancel
  async function setVisibility(v,makePrivate){
    if(!window.isOwnVideo||!window.isOwnVideo(v))return toast("You can only change your own videos.");
    if(isUuid(v.id)){
      if(!authUser||!kwiktokSupabase)return toast("Sign in to change this video.");
      const {data,error}=await kwiktokSupabase.from("videos")
        .update({visibility:makePrivate?"private":"public"})
        .eq("id",v.id).eq("author_id",authUser.id).select("id");
      if(error)return toast("Could not update: "+error.message);
      if(!data||!data.length)return toast("Could not update — video not found on your account.");}
    v.private=makePrivate;
    localVideos.forEach(x=>{if(x.id===v.id)x.private=makePrivate;});
    store.set("localVideos",localVideos.filter(x=>!String(x.src).startsWith("blob:")));
    toast(makePrivate?"Video is private 🔒 Only you can see it in Profile → Private."
                     :"Video is public 🌍 Everyone can see it.");
    renderProfileGrid();renderFeed();refreshUser();}
  function openOwnMenuV121(v){
    const wrap=document.createElement("div");wrap.className="pk-sheet";
    wrap.innerHTML=`<div class="pk-sheet-card">
      <button data-a="edit">Edit video details</button>
      <button data-a="vis">${v.private?"Make public":"Hide / Make private"}</button>
      <button data-a="del" class="danger">Delete</button>
      <button data-a="cancel">Cancel</button></div>`;
    document.body.appendChild(wrap);
    wrap.addEventListener("click",async e=>{
      const a=e.target.dataset?.a;if(!a&&e.target!==wrap)return;wrap.remove();
      if(a==="vis")await setVisibility(v,!v.private);
      if(a==="edit"){const t=prompt("Video caption",v.caption||"");if(t===null)return;
        if(isUuid(v.id)&&kwiktokSupabase&&authUser){
          const {error}=await kwiktokSupabase.from("videos").update({caption:t,title:t})
            .eq("id",v.id).eq("author_id",authUser.id);
          toast(error?"Edit failed: "+error.message:"Caption updated ✓");}
        v.caption=t;renderProfileGrid();}
      if(a==="del"){await window.deleteOwnVideo(v);renderProfileGrid();refreshUser();}});}
  const tileV120=tile;
  tile=function(v,opts={}){const b=tileV120(v,opts);
    const dots=b.querySelector(".pk-tile-menu");
    if(dots&&window.isOwnVideo&&window.isOwnVideo(v)){
      const fresh=dots.cloneNode(true);dots.replaceWith(fresh);
      fresh.addEventListener("click",e=>{e.stopPropagation();e.preventDefault();openOwnMenuV121(v);});}
    return b;};
  // Private tab reachable: long-press All Videos menu already has Private;
  // also add Private to sort menu if missing (owner only screen)
  console.info("KwikTok v121 — profile video tap opens full-screen viewer that plays with sound (only visible), like/comment/share/save work; own-video menu Make private/public backend-enforced, private hidden from feed/others, owner Private tab; search removed from profile (Home/Discover only).");
})();

console.info("KwikTok v122 — auto-update on open for every user (SW network-first, version check, one safe reload); Android WebView remote-load ready for next bundle.");

/* ===== v123 role badges everywhere + profile tile tap/thumbnail fix =====
   Badges are backend role-driven: profiles.role (public read) is loaded
   into a cache keyed by id + username, plus the signed-in user's own
   staff_members role (myStaff). Official-account fallback only covers
   the three seeded accounts whose profiles.role lagged staff_members
   (kwiktokstaff was 'user' while staff_members says manager); the v123
   schema section syncs profiles.role from staff_members so the backend
   row becomes authoritative. No crowns anywhere. */
(function(){
  const $1=s=>document.querySelector(s);
  const roleById={}, roleByName={};
  // username -> [badgeRole, expected display name fragment]
  const OFFICIAL={kwiktokfounder:["founder","founder"],
    kwiktokstaff:["manager","manager"],
    kwiktokmanagement:["assistant_manager","assistant"]};
  const BADGES={
    founder:{label:"Founder",cls:"role-founder",icon:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2 21 9l-9 13L3 9z"/><path fill="rgba(0,0,0,.35)" d="M12 5.2 17.8 9 12 17.6 6.2 9z"/></svg>'},
    manager:{label:"Staff Manager",cls:"role-manager",icon:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2.5 20 5v6c0 5-3.4 8.7-8 10.5C7.4 19.7 4 16 4 11V5z"/><path fill="#fff" d="m12 6.2 1.5 3.1 3.4.5-2.5 2.4.6 3.4-3-1.6-3 1.6.6-3.4-2.5-2.4 3.4-.5z"/></svg>'},
    assistant_manager:{label:"Assistant Manager",cls:"role-assistant",icon:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2.5 20 5v6c0 5-3.4 8.7-8 10.5C7.4 19.7 4 16 4 11V5z"/><path fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" d="m8.2 12.2 2.6 2.6 5-5.4"/></svg>'},
    staff:{label:"Staff",cls:"role-staff",icon:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2.5 20 5v6c0 5-3.4 8.7-8 10.5C7.4 19.7 4 16 4 11V5z"/><path fill="#fff" d="M11 7h2v3h3v2h-3v3h-2v-3H8v-2h3z"/></svg>'}};
  BADGES.admin=BADGES.staff;
  function badgeRoleOf(u){
    if(!u)return "";
    const uname=String(u.username||u.author||u.handle||"").toLowerCase().replace(/^@/,"");
    let role=u.role||u.authorRole||"";
    const cached=(u.id&&roleById[u.id])||(u.authorId&&roleById[u.authorId])||
      (uname&&roleByName[uname])||null;
    if(cached&&cached.role&&cached.role!=="user")role=cached.role;
    // own signed-in staff role from staff_members
    if(typeof myStaff!=="undefined"&&myStaff&&user&&
       (u===user||(uname&&uname===(user.username||"").toLowerCase())||
        (authUser&&(u.id===authUser.id||u.authorId===authUser.id))))
      role=myStaff.role==="manager"&&uname==="kwiktokmanagement"?"assistant_manager":myStaff.role;
    if(role==="manager"&&uname==="kwiktokmanagement")role="assistant_manager";
    if(BADGES[role])return role;
    // seeded official fallback (display name must also match backend row)
    const off=OFFICIAL[uname];
    if(off&&cached&&String(cached.name||"").toLowerCase().includes(off[1]))return off[0];
    if(off&&!cached&&(u.name||"").toLowerCase().includes(off[1]))return off[0];
    return "";
  }
  window.kwiktokBadgeRole=badgeRoleOf;
  const badgeHtmlV122=badgeHtml;
  badgeHtml=function(u,followerCount){
    const role=badgeRoleOf(u);
    if(role){const b=BADGES[role];
      return `<span class="role-badge ${b.cls}" title="KwikTok ${b.label}">${b.icon}${b.label}</span>`;}
    // verified Blue-K only (never a crown)
    const n=followerCount??(u?.authorId?followerCounts[u.authorId]:u?.id?followerCounts[u.id]:0)??0;
    return n>=VERIFIED_MIN_FOLLOWERS?'<span class="k-badge small" title="Verified — 5,000+ followers">K</span>':"";
  };
  async function loadRoleCache(){
    if(!kwiktokSupabase)return;
    try{
      const {data,error}=await kwiktokSupabase.from("profiles")
        .select("id,username,display_name,role").limit(1000);
      if(error||!data)return;
      data.forEach(p=>{const rec={role:p.role||"user",name:p.display_name||"",
        username:(p.username||"").toLowerCase()};
        if(p.id)roleById[p.id]=rec;
        if(rec.username)roleByName[rec.username]=rec;
        if(p.display_name)roleByName["name:"+p.display_name.toLowerCase()]=rec;});
      // repaint surfaces that render names from badgeHtml
      if(typeof refreshUser==="function")refreshUser();
      document.querySelectorAll("#feed .card").forEach(card=>{
        const v=allVideos().find(x=>String(x.id)===String(card.dataset.id));
        const slot=card.querySelector(".author-badge");
        if(v&&slot)slot.innerHTML=badgeHtml(v);});
      if(typeof renderComments==="function"&&commentVideoId)renderComments();
      decorateNames(document);
    }catch{}
  }
  // Inbox / chat / people-search names are rendered inside closures that
  // never call badgeHtml; decorate those name nodes from the same cache.
  function decorateNames(root){
    const sel=".inbox-card-line strong,#chatName,.gperson-name,.who-name";
    root.querySelectorAll(sel).forEach(el=>{
      if(el.dataset.roleBadged)return;
      const text=(el.textContent||"").trim();
      if(!text)return;
      const rec=text.startsWith("@")?roleByName[text.slice(1).toLowerCase()]
        :roleByName["name:"+text.toLowerCase()];
      const uname=text.startsWith("@")?text.slice(1).toLowerCase():(rec?.username||"");
      const role=badgeRoleOf({username:uname,name:text,role:rec?.role});
      el.dataset.roleBadged="1";
      if(!role)return;
      const span=document.createElement("span");
      span.innerHTML=" "+badgeHtml({username:uname,name:text,role});
      el.after(span);
    });
  }
  let decoTimer=null;
  new MutationObserver(()=>{clearTimeout(decoTimer);
    decoTimer=setTimeout(()=>decorateNames(document),120);})
    .observe(document.body,{childList:true,subtree:true});
  // Profile header exact to screenshot: blue check beside name for role
  // accounts, role pill beside @handle (replaces Personal/Business pill).
  const refreshV122=refreshUser;
  refreshUser=function(){refreshV122();
    const role=user?badgeRoleOf(user):"";
    const badge=$1("#profileBadge"),pill=$1("#profileAccountPill");
    if(role){
      if(badge)badge.innerHTML='<span class="pk-verified" title="Verified KwikTok account">✓</span>';
      if(pill){pill.outerHTML=badgeHtml(user).replace('class="role-badge',
        'id="profileAccountPill" class="role-badge pk-role-pill');}
    }else if(pill&&pill.classList.contains("pk-role-pill")){
      pill.outerHTML='<span class="biz-pill" id="profileAccountPill">Personal</span>';
    }
    const plus=$1("#profileAddStatus");
    if(plus)plus.textContent=role?"✓":"+";
  };
  loadRoleCache();setInterval(loadRoleCache,120000);
  document.addEventListener("visibilitychange",()=>{if(!document.hidden)loadRoleCache();});

  /* --- Profile tile fix (root cause) ---
     Old tile carried a .pin-btn span; profile CSS (.pk-profile .tile>span
     bottom/left) combined with .pin-btn top/right so the pin overlay
     stretched over the WHOLE tile — every tap hit Pin, never the video.
     Tiles also stacked three click listeners and iOS showed black
     because preload=metadata paints no frame. New tile: one handler,
     overlays pointer-events:none, pin only inside the ⋯ menu, video
     seeks to a real frame for the thumbnail. */
  function ownMenuV123(v){
    const own=window.isOwnVideo&&window.isOwnVideo(v);
    const wrap=document.createElement("div");wrap.className="pk-sheet";
    wrap.innerHTML=`<div class="pk-sheet-card">
      ${own?`<button data-a="pin">${pinnedVideo===v.id?"Unpin from profile":"Pin to profile"}</button>
      <button data-a="edit">Edit video details</button>
      <button data-a="vis">${v.private?"Make public":"Hide / Make private"}</button>
      <button data-a="del" class="danger">Delete</button>`:""}
      <button data-a="cancel">Cancel</button></div>`;
    document.body.appendChild(wrap);
    wrap.addEventListener("click",async e=>{
      const a=e.target.dataset?.a;if(!a&&e.target!==wrap)return;wrap.remove();
      if(a==="pin"){pinnedVideo=pinnedVideo===v.id?null:v.id;
        store.set("pinnedVideo",pinnedVideo);
        toast(pinnedVideo?"Pinned to your profile":"Unpinned.");renderProfileGrid();}
      if(a==="vis"){const makePrivate=!v.private;
        if(isUuid(v.id)){
          if(!authUser||!kwiktokSupabase)return toast("Sign in to change this video.");
          const {data,error}=await kwiktokSupabase.from("videos")
            .update({visibility:makePrivate?"private":"public"})
            .eq("id",v.id).eq("author_id",authUser.id).select("id");
          if(error)return toast("Could not update: "+error.message);
          if(!data||!data.length)return toast("Could not update — video not found on your account.");}
        v.private=makePrivate;
        toast(makePrivate?"Video is private 🔒 Only you can see it in Profile → Private."
                         :"Video is public 🌍 Everyone can see it.");
        renderProfileGrid();renderFeed();refreshUser();}
      if(a==="edit"){const t=prompt("Video caption",v.caption||"");if(t===null)return;
        if(isUuid(v.id)&&kwiktokSupabase&&authUser){
          const {error}=await kwiktokSupabase.from("videos").update({caption:t,title:t})
            .eq("id",v.id).eq("author_id",authUser.id);
          toast(error?"Edit failed: "+error.message:"Caption updated ✓");}
        v.caption=t;renderProfileGrid();}
      if(a==="del"){await window.deleteOwnVideo(v);renderProfileGrid();refreshUser();}});
  }
  tile=function(v,opts={}){
    const b=document.createElement("button");b.type="button";
    b.className="tile pk-tile";b.dataset.vid=v.id;
    b.setAttribute("aria-label","Play video"+(cleanVideoCaption(v.caption)?": "+cleanVideoCaption(v.caption):""));
    const vid=document.createElement("video");
    vid.muted=true;vid.playsInline=true;vid.preload="metadata";
    vid.setAttribute("playsinline","");vid.setAttribute("muted","");
    if(v.poster)vid.poster=v.poster;
    vid.src=v.src;
    // paint a real frame as thumbnail (iOS shows black otherwise)
    const paint=()=>{try{if(vid.duration&&isFinite(vid.duration))
      vid.currentTime=Math.min(0.1,vid.duration/10);}catch{}};
    vid.addEventListener("loadedmetadata",paint,{once:true});
    vid.addEventListener("loadeddata",()=>{b.classList.add("has-frame");},{once:true});
    const shade=document.createElement("span");shade.className="pk-tile-shade";
    const play=document.createElement("span");play.className="pk-tile-play";
    play.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#fff" d="M8 5.5v13l11-6.5z"/></svg>';
    const views=document.createElement("span");views.className="pk-tile-views";
    views.textContent="▶ "+formatCount(v.views||0);
    b.append(vid,shade,play,views);
    if(pinnedVideo===v.id){const p=document.createElement("span");
      p.className="pk-tile-pinned";p.textContent="Pinned";b.appendChild(p);}
    if(v.private){const p=document.createElement("span");
      p.className="pk-tile-pinned";p.textContent="🔒 Private";b.appendChild(p);}
    b.addEventListener("click",()=>{
      const grid=b.closest(".grid");
      const ids=grid?[...grid.querySelectorAll(".tile")].map(t=>t.dataset.vid):[];
      const list=allVideos().filter(x=>ids.includes(String(x.id)));
      if(window.openProfileViewer)openProfileViewer(list.length?list:[v],v.id);
    });
    if(window.isOwnVideo&&window.isOwnVideo(v)){
      const dots=document.createElement("span");dots.className="pk-tile-menu";
      dots.textContent="⋯";dots.setAttribute("role","button");
      dots.setAttribute("aria-label","Video options");
      dots.addEventListener("click",e=>{e.stopPropagation();e.preventDefault();ownMenuV123(v);});
      b.appendChild(dots);}
    return b;
  };
  console.info("KwikTok v123 — distinct premium badges Founder/Staff Manager/Assistant Manager/Staff on profile, feed, comments, inbox, chat and people (backend profiles.role + staff role, no crowns); profile tiles fixed: real frame thumbnail, tap opens full-screen and plays, pin only in ⋯ menu.");
})();

/* ===== v124 Followers / Following clickable real lists =====
   Screenshot stats stay Followers/Likes/Views/Videos; Followers cell is
   clickable and a compact Following count sits in the handle row, also
   clickable. Lists are real backend follows rows; tap a person opens
   their profile; Follow/Following buttons write the follows table. */
(function(){
  const $1=s=>document.querySelector(s);
  async function fetchList(targetId,kind){
    if(!kwiktokSupabase||!isUuid(targetId))return null;
    const col=kind==="followers"?"following_id":"follower_id";
    const other=kind==="followers"?"follower_id":"following_id";
    const {data,error}=await kwiktokSupabase.from("follows")
      .select(other+",created_at").eq(col,targetId)
      .order("created_at",{ascending:false}).limit(500);
    if(error)throw error;
    let ids=[...new Set((data||[]).map(r=>r[other]).filter(Boolean))];
    /* v126: count 1 but list empty — the 1 was a local-only follow
       (localStorage set, no backend row; backend follows was empty).
       Merge local follows into own Following list, resolve usernames
       to real profiles, and write them to backend so count==list. */
    if(kind==="following"&&authUser&&targetId===authUser.id&&follows.size){
      const local=[...follows].filter(x=>x&&x!==authUser.id);
      const localIds=local.filter(x=>isUuid(x));
      const localNames=local.filter(x=>!isUuid(x)).map(x=>String(x).toLowerCase());
      let resolved=[...localIds];
      if(localNames.length){
        const {data:lp}=await kwiktokSupabase.from("profiles")
          .select("id,username").in("username",localNames);
        (lp||[]).forEach(pr=>{resolved.push(pr.id);
          follows.add(pr.id);store.set("follows",[...follows]);});}
      const missing=resolved.filter(id=>!ids.includes(id)&&id!==authUser.id);
      for(const id of missing){
        try{await kwiktokSupabase.from("follows")
          .insert({follower_id:authUser.id,following_id:id});}catch{}}
      ids=[...new Set([...ids,...resolved])].filter(id=>id!==authUser.id);
      if(missing.length&&typeof loadMyStats==="function")loadMyStats();
    }
    if(!ids.length)return [];
    const {data:profs,error:e2}=await kwiktokSupabase.from("profiles")
      .select("id,username,display_name,avatar_url,role").in("id",ids);
    if(e2)throw e2;
    const byId=Object.fromEntries((profs||[]).map(p=>[p.id,p]));
    const people=ids.map(id=>byId[id]).filter(Boolean).map(p=>({
      id:p.id,username:p.username,name:p.display_name||p.username,
      avatarUrl:p.avatar_url||"",role:p.role||"user",handle:"@"+p.username}));
    /* unresolved local names = seed/demo creators: show exact person */
    if(kind==="following"&&authUser&&targetId===authUser.id){
      const shown=new Set(people.map(p=>p.username.toLowerCase()));
      [...follows].filter(x=>x&&!isUuid(x)).forEach(name=>{
        const un=String(name).toLowerCase();
        if(shown.has(un)||un===(user?.username||"").toLowerCase())return;
        const vid=allVideos().find(v=>String(v.author).toLowerCase()===un);
        people.push({id:un,username:un,name:vid?.name||un,
          avatarUrl:vid?.avatarUrl||"",role:"user",handle:"@"+un});});}
    return people;
  }
  const isFollowingPerson=p=>follows.has(p.id)||follows.has(p.username);
  async function toggleFollowPerson(p,btn){
    const on=isFollowingPerson(p);
    if(!isUuid(p.id)){ /* seed/demo person: local follow state */
      if(on){follows.delete(p.id);follows.delete(p.username);}
      else{follows.add(p.username);}
      store.set("follows",[...follows]);
      btn.textContent=on?"Follow":"Following";
      btn.classList.toggle("following",!on);syncFollowingChip();return;}
    if(!authUser||!kwiktokSupabase)return requireSignIn(()=>{});
    btn.disabled=true;
    try{
      const q=on?kwiktokSupabase.from("follows").delete()
          .eq("follower_id",authUser.id).eq("following_id",p.id)
        :kwiktokSupabase.from("follows").insert(
          {follower_id:authUser.id,following_id:p.id});
      const {error}=await q;if(error)throw error;
      if(on){follows.delete(p.id);follows.delete(p.username);}
      else{follows.add(p.id);follows.add(p.username);}
      store.set("follows",[...follows]);
      btn.textContent=on?"Follow":"Following";
      btn.classList.toggle("following",!on);
      if(typeof loadMyStats==="function")loadMyStats();
      syncFollowingChip();
    }catch(e){toast("Follow failed: "+(e.message||e));}
    finally{btn.disabled=false;}
  }
  function openPerson(p,sheet){
    sheet?.remove();
    if(authUser&&p.id===authUser.id){showView("profile");return;}
    openCreatorProfile({author:p.username,name:p.name,authorId:p.id,
      avatarUrl:p.avatarUrl,role:p.role});
  }
  async function openFollowList(target,kind){
    document.querySelector(".pk-follow-sheet")?.remove();
    const sheet=document.createElement("section");
    sheet.className="pk-follow-sheet";
    sheet.setAttribute("role","dialog");
    sheet.setAttribute("aria-label",kind==="followers"?"Followers":"Following");
    sheet.innerHTML=`<header><button class="pk-fs-back" type="button" aria-label="Back">←</button>
      <div><strong>${kind==="followers"?"Followers":"Following"}</strong>
      <span class="pk-fs-sub"></span></div></header>
      <div class="pk-fs-list"><p class="muted pk-fs-empty">Loading…</p></div>`;
    sheet.querySelector(".pk-fs-sub").textContent=
      target.handle||("@"+(target.username||"kwiktok"));
    sheet.querySelector(".pk-fs-back").addEventListener("click",()=>sheet.remove());
    document.body.appendChild(sheet);
    const list=sheet.querySelector(".pk-fs-list");
    let people=null;
    try{people=await fetchList(target.id,kind);}catch(e){
      list.innerHTML='<p class="muted pk-fs-empty">Could not load this list. Check connection and try again.</p>';return;}
    if(people===null){
      list.innerHTML='<p class="muted pk-fs-empty">Sign in to see real followers and following.</p>';return;}
    if(!people.length){
      list.innerHTML=`<p class="muted pk-fs-empty">${kind==="followers"
        ?"No followers yet.":"Not following anyone yet."}</p>`;return;}
    list.innerHTML="";
    people.forEach(p=>{
      const row=document.createElement("div");row.className="pk-fs-row";
      const left=document.createElement("button");left.type="button";left.className="pk-fs-person";
      const av=document.createElement("span");av.className="avatar pk-fs-av";
      setAvatar(av,p);
      const tx=document.createElement("span");tx.className="pk-fs-text";
      const nm=document.createElement("span");nm.className="pk-fs-name";
      nm.textContent=p.name;
      const bd=document.createElement("span");bd.innerHTML=" "+badgeHtml(p);
      const hd=document.createElement("span");hd.className="muted small";
      hd.textContent=p.handle;
      tx.append(nm,bd,document.createElement("br"),hd);
      left.append(av,tx);
      left.addEventListener("click",()=>openPerson(p,sheet));
      row.appendChild(left);
      if(!authUser||p.id!==authUser.id){
        const btn=document.createElement("button");btn.type="button";
        btn.className="pk-fs-follow"+(isFollowingPerson(p)?" following":"");
        btn.textContent=isFollowingPerson(p)?"Following":"Follow";
        btn.addEventListener("click",()=>toggleFollowPerson(p,btn));
        row.appendChild(btn);}
      list.appendChild(row);});
  }
  window.openFollowList=openFollowList;
  function syncFollowingChip(){
    const chip=$1("#profileFollowingChip");if(!chip)return;
    const n=myStats.following||0;
    chip.innerHTML=`<strong>${formatCount(n)}</strong> Following`;
  }
  function wireOwnStats(){
    const stats=$1("#profileView .profile-stats");if(!stats)return;
    [...stats.children].forEach(cell=>{
      const label=cell.querySelector("span")?.textContent.trim();
      if(label!=="Followers"||cell.dataset.followWired)return;
      cell.dataset.followWired="1";cell.classList.add("pk-stat-click");
      cell.setAttribute("role","button");cell.setAttribute("tabindex","0");
      cell.setAttribute("aria-label","See followers");
      const open=()=>{if(!authUser)return requireSignIn(()=>{});
        openFollowList({id:authUser.id,username:user?.username,
          handle:"@"+(user?.username||"kwiktok")},"followers");};
      cell.addEventListener("click",open);
      cell.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();open();}});
    });
    const row=$1("#profileView .profile-handle-row");
    if(row&&!$1("#profileFollowingChip")){
      const chip=document.createElement("button");chip.type="button";
      chip.id="profileFollowingChip";chip.className="pk-following-chip";
      chip.setAttribute("aria-label","See who you follow");
      chip.addEventListener("click",()=>{if(!authUser)return requireSignIn(()=>{});
        (window.openFollowList||openFollowList)({id:authUser.id,username:user?.username,
          handle:"@"+(user?.username||"kwiktok")},"following");});
      row.appendChild(chip);}
    syncFollowingChip();
  }
  const refreshV123=refreshUser;
  refreshUser=function(){refreshV123();wireOwnStats();};
  const statsV123=updateStats;
  updateStats=function(){statsV123();syncFollowingChip();};
  wireOwnStats();
  // Visitor profile: Followers stat + Following chip clickable too
  const openV123=openCreatorProfile;
  openCreatorProfile=async function(v){await openV123(v);
    const cv=$1("#creatorProfileView");if(!cv||!isUuid(v.authorId))return;
    const target={id:v.authorId,username:v.author,handle:"@"+v.author};
    cv.querySelectorAll(".stats > div").forEach(cell=>{
      const label=cell.querySelector("span")?.textContent.trim();
      if(label!=="Followers")return;
      cell.classList.add("pk-stat-click");cell.setAttribute("role","button");
      cell.setAttribute("aria-label","See followers");
      cell.addEventListener("click",()=>openFollowList(target,"followers"));});
    const head=cv.querySelector(".creator-profile-head");
    const handleP=head?.querySelector("p.muted");
    if(head&&handleP&&!head.querySelector(".pk-following-chip")){
      let count=0;
      if(kwiktokSupabase){try{const {count:c}=await kwiktokSupabase.from("follows")
        .select("follower_id",{count:"exact",head:true}).eq("follower_id",v.authorId);
        count=c||0;}catch{}}
      const chip=document.createElement("button");chip.type="button";
      chip.className="pk-following-chip";
      chip.innerHTML=`<strong>${formatCount(count)}</strong> Following`;
      chip.setAttribute("aria-label","See who they follow");
      chip.addEventListener("click",()=>openFollowList(target,"following"));
      handleP.after(chip);}
  };
  console.info("KwikTok v124 — Followers stat and Following chip open real backend lists on own and visitor profiles; tap person opens profile; Follow/Following buttons write follows table.");
})();

/* ===== v125 visible own-video ⋯ (tile + viewer) =====
   Root cause Davincci could not see delete: myVideos() shows videos
   matched by username handle, but isOwnVideo() only matched authorId,
   so those own-profile tiles got no ⋯. Broaden own check to handle
   (backend delete/visibility still author_id-guarded), make ⋯ big
   and bright top-right, and add ⋯ in the full-screen viewer. */
(function(){
  const prevOwn=window.isOwnVideo;
  window.isOwnVideo=function(v){
    if(prevOwn&&prevOwn(v))return true;
    if(!v)return false;
    const handle=(user?.username||"").toLowerCase();
    return !!(handle&&v.author&&String(v.author).toLowerCase()===handle);
  };
  function menu(v){
    const wrap=document.createElement("div");wrap.className="pk-sheet";
    wrap.innerHTML=`<div class="pk-sheet-card">
      <button data-a="pin">${pinnedVideo===v.id?"Unpin from profile":"Pin to profile"}</button>
      <button data-a="edit">Edit video details</button>
      <button data-a="vis">${v.private?"Make public":"Hide / Make private"}</button>
      <button data-a="del" class="danger">Delete</button>
      <button data-a="cancel">Cancel</button></div>`;
    document.body.appendChild(wrap);
    wrap.addEventListener("click",async e=>{
      const a=e.target.dataset?.a;if(!a&&e.target!==wrap)return;wrap.remove();
      if(a==="pin"){pinnedVideo=pinnedVideo===v.id?null:v.id;store.set("pinnedVideo",pinnedVideo);
        toast(pinnedVideo?"Pinned to your profile":"Unpinned.");renderProfileGrid();}
      if(a==="vis"){const makePrivate=!v.private;
        if(isUuid(v.id)){if(!authUser||!kwiktokSupabase)return toast("Sign in to change this video.");
          const {data,error}=await kwiktokSupabase.from("videos")
            .update({visibility:makePrivate?"private":"public"})
            .eq("id",v.id).eq("author_id",authUser.id).select("id");
          if(error)return toast("Could not update: "+error.message);
          if(!data||!data.length)return toast("Could not update — video not found on your account.");}
        v.private=makePrivate;
        toast(makePrivate?"Video is private 🔒 Only you can see it in Profile → Private.":"Video is public 🌍 Everyone can see it.");
        document.querySelector(".pk-viewer")?.remove();
        renderProfileGrid();renderFeed();refreshUser();}
      if(a==="edit"){const t=prompt("Video caption",v.caption||"");if(t===null)return;
        if(isUuid(v.id)&&kwiktokSupabase&&authUser){
          const {error}=await kwiktokSupabase.from("videos").update({caption:t,title:t})
            .eq("id",v.id).eq("author_id",authUser.id);
          toast(error?"Edit failed: "+error.message:"Caption updated ✓");}
        v.caption=t;renderProfileGrid();}
      if(a==="del"){await window.deleteOwnVideo(v);
        document.querySelector(".pk-viewer")?.remove();
        renderProfileGrid();refreshUser();}});
  }
  window.openOwnVideoMenu=menu;
  // Tile: guarantee a big visible ⋯ on every own tile (in case tile
  // was built before sign-in state settled), without blocking tap.
  const tileV124=tile;
  tile=function(v,opts={}){const b=tileV124(v,opts);
    if(window.isOwnVideo(v)&&!b.querySelector(".pk-tile-menu")){
      const dots=document.createElement("span");dots.className="pk-tile-menu";
      dots.textContent="⋯";dots.setAttribute("role","button");
      dots.setAttribute("aria-label","Video options: pin, edit, private, delete");
      dots.addEventListener("click",e=>{e.stopPropagation();e.preventDefault();menu(v);});
      b.appendChild(dots);}
    else{const d=b.querySelector(".pk-tile-menu");
      if(d){const fresh=d.cloneNode(true);d.replaceWith(fresh);
        fresh.addEventListener("click",e=>{e.stopPropagation();e.preventDefault();menu(v);});}}
    return b;};
  // Viewer: own-video ⋯ top-right of each card
  const viewerV124=window.openProfileViewer;
  if(viewerV124)window.openProfileViewer=function(list,startId){
    viewerV124(list,startId);
    const viewer=document.querySelector(".pk-viewer");if(!viewer)return;
    viewer.querySelectorAll(".card").forEach(card=>{
      const v=(list||[]).find(x=>String(x.id)===String(card.dataset.id));
      if(!v||!window.isOwnVideo(v)||card.querySelector(".pk-viewer-menu"))return;
      const dots=document.createElement("button");dots.type="button";
      dots.className="pk-viewer-menu";dots.textContent="⋯";
      dots.setAttribute("aria-label","Video options: pin, edit, private, delete");
      dots.addEventListener("click",e=>{e.stopPropagation();e.preventDefault();menu(v);});
      card.appendChild(dots);});};
  console.info("KwikTok v125 — own-video ⋯ clearly visible top-right on every own profile tile and in viewer (Pin/Edit/Hide-private/Delete/Cancel); handle-matched own videos fixed; tile tap still opens video.");
})();

console.info("KwikTok v126 — Following list fixed: local-only follows merged, resolved to real profiles and written to backend follows, so count and list match; follow-back works.");

/* ===== v127 KwikTok Shop Showcase (TikTok Shop-style affiliate) =====
   Founder showcase seeded with Davincci's eBay Ambassador picks
   (2026-12-25, campid in links). #ad on every card/share, refurbished
   labelled, Buy opens the retailer checkout directly. Users apply via
   existing verification (Founder/Staff review); approved users (and
   Founder/Staff) add products to their profile showcase. Attach a
   product to a video in the Share sheet / Promote; shares then carry
   the direct buy link. Custom showcase items + video attachments save
   on-device and sync when showcase tables exist (schema.sql v127). */
(function(){
  const CATALOG=[
   {id:"ebay-adidas-galaxy7",title:"adidas men Galaxy 7 Running Shoes",price:22,sold:19708,cat:"Fashion",icon:"👟",grad:"linear-gradient(135deg,#0ea5e9,#7c3aed)",img:"assets/products/adidas-galaxy7.svg?v=135",cond:"New",store:"eBay",url:"https://www.ebay.com/itm/158370557168?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339213193&toolid=80003&mkevt=1"},
   {id:"ebay-crocs-cozzzy",title:"Crocs Adult Classic Cozzzy Slippers",price:39.99,sold:11372,cat:"Fashion",icon:"🩴",grad:"linear-gradient(135deg,#ec4899,#f59e0b)",img:"assets/products/crocs-cozzzy.svg?v=135",cond:"New · Free shipping",store:"eBay",url:"https://www.ebay.com/itm/168833152573?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339213193&toolid=80003&mkevt=1"},
   {id:"ebay-airpods-pro3",title:"Apple AirPods Pro 3 Wireless Noise Cancelling Earbuds",price:136.99,sold:3671,cat:"Electronics",icon:"🎧",grad:"linear-gradient(135deg,#334155,#0ea5e9)",img:"assets/products/airpods-pro3.svg?v=135",cond:"Refurbished · Free shipping",store:"eBay",url:"https://www.ebay.com/itm/366736231992?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339213193&toolid=80003&mkevt=1"},
   {id:"ebay-watch-se3",title:"Apple Watch SE 3 40MM GPS + Cellular Aluminum",price:188.23,sold:3063,cat:"Electronics",icon:"⌚",grad:"linear-gradient(135deg,#7c3aed,#ec4899)",img:"assets/products/apple-watch-se3.svg?v=135",cond:"Refurbished · Free shipping",store:"eBay",url:"https://www.ebay.com/itm/157695402900?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339213193&toolid=80003&mkevt=1"},
   {id:"ebay-uzzle",title:"The Uzzle 3.0 Family Block Puzzle Game",price:29.99,sold:2655,cat:"Other",icon:"🧩",grad:"linear-gradient(135deg,#22c55e,#0ea5e9)",img:"assets/products/uzzle.svg?v=135",cond:"New · Free shipping",store:"eBay",url:"https://www.ebay.com/itm/318874525835?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339213193&toolid=80003&mkevt=1"},
   {id:"ebay-needoh",title:"Schylling NeeDoh Sensory Squishy Fidget Toy",price:16.11,sold:1259,cat:"Other",icon:"🫧",grad:"linear-gradient(135deg,#a855f7,#22d3ee)",img:"assets/products/needoh.svg?v=135",cond:"New · Free shipping",store:"eBay",url:"https://www.ebay.com/itm/960247420588?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339213193&toolid=80003&mkevt=1"},
   {id:"temu-translator-earbuds",title:"AI Translator Earbuds \u2014 Real-Time Translation in 150 Languages",price:7.25,sold:64000,cat:"Electronics",icon:"🛍️",grad:"linear-gradient(135deg,#f97316,#ec4899)",img:"assets/products/temu-translator-earbuds.svg?v=135",cond:"New",store:"Temu",url:"https://temu.to/k/p1ugbex5dvd"},
   {id:"temu-lifebee-earbuds",title:"LIFEBEE True Wireless Earbuds \u2014 HiFi Stereo, Bluetooth 5.3",price:13.88,sold:76000,cat:"Electronics",icon:"🛍️",grad:"linear-gradient(135deg,#f97316,#ec4899)",img:"assets/products/temu-lifebee-earbuds.svg?v=135",cond:"New",store:"Temu",url:"https://temu.to/k/p5y0byw6fxv"},
   {id:"temu-ai-glasses-camera",title:"AI Smart Glasses with HD Camera \u2014 Bluetooth Calling",price:26.18,sold:14000,cat:"Electronics",icon:"🛍️",grad:"linear-gradient(135deg,#f97316,#ec4899)",img:"assets/products/temu-ai-glasses-camera.svg?v=135",cond:"New",store:"Temu",url:"https://temu.to/k/pdqkyimbhrk"},
   {id:"temu-ai-glasses-translation",title:"AI Smart Glasses \u2014 Camera, Real-Time Translation, Bluetooth Calling",price:11.25,sold:7900,cat:"Electronics",icon:"🛍️",grad:"linear-gradient(135deg,#f97316,#ec4899)",img:"assets/products/temu-ai-glasses-translation.svg?v=135",cond:"New",store:"Temu",url:"https://temu.to/k/pz30z8vq3ug"},
   {id:"temu-women-vneck-dress",title:"Women's Casual V-Neck Summer Dress with Side Pockets",price:6.08,sold:100000,cat:"Fashion",icon:"🛍️",grad:"linear-gradient(135deg,#f97316,#ec4899)",img:"assets/products/temu-women-vneck-dress.svg?v=135",cond:"New",store:"Temu",url:"https://temu.to/k/pbgn2k3dp25"},
   {id:"temu-women-shirt-dress",title:"Elegant Women's Shirt Dress with Belt",price:10.75,sold:56000,cat:"Fashion",icon:"🛍️",grad:"linear-gradient(135deg,#f97316,#ec4899)",img:"assets/products/temu-women-shirt-dress.svg?v=135",cond:"New",store:"Temu",url:"https://temu.to/k/pgkwb3z4jft"},
   {id:"temu-baby-girl-dress",title:"Floral Print Baby Girl Dress \u2014 Ruffle Sleeve Toddler Dress",price:6.42,sold:42000,cat:"Fashion",icon:"🛍️",grad:"linear-gradient(135deg,#f97316,#ec4899)",img:"assets/products/temu-baby-girl-dress.svg?v=135",cond:"New",store:"Temu",url:"https://temu.to/k/psbdwj1vtrj"},
   {id:"temu-girls-butterfly-set",title:"Girls Butterfly Print Top & Flared Pants Set \u2014 2pcs",price:16.18,sold:8600,cat:"Fashion",icon:"🛍️",grad:"linear-gradient(135deg,#f97316,#ec4899)",img:"assets/products/temu-girls-butterfly-set.svg?v=135",cond:"New",store:"Temu",url:"https://temu.to/k/pwwm9a05nlc"},
   {id:"temu-android-tablet",title:"Android 15 Tablet 10.1\" \u2014 128GB Storage, 8GB RAM",price:40.79,sold:29000,cat:"Electronics",icon:"🛍️",grad:"linear-gradient(135deg,#f97316,#ec4899)",img:"assets/products/temu-android-tablet.svg?v=135",cond:"New",store:"Temu",url:"https://temu.to/k/prr6nfiw2vv"},
   {id:"temu-floor-tripod",title:"Adjustable Floor Tripod with Rotating Arm & Phone Holder",price:15.1,sold:20000,cat:"Electronics",icon:"🛍️",grad:"linear-gradient(135deg,#f97316,#ec4899)",img:"assets/products/temu-floor-tripod.svg?v=135",cond:"New",store:"Temu",url:"https://temu.to/k/pcljv0diae1"},
   {id:"amazon-color-wow-dream-coat",title:"COLOR WOW Dream Coat 1.7 fl oz",price:14.0,sold:0,cat:"Beauty",icon:"🛍️",grad:"linear-gradient(135deg,#f59e0b,#ec4899)",img:"assets/products/amazon-color-wow-dream-coat.svg?v=138",cond:"New",store:"Amazon",url:"https://www.amazon.com/dp/B07FJ783ZG?tag=kwiktokshop-20"},
   {id:"amazon-kitsch-heatless-curls",title:"Kitsch Satin Heatless Curls Overnight Set Charcoal",price:15.98,sold:0,cat:"Beauty",icon:"🛍️",grad:"linear-gradient(135deg,#f59e0b,#ec4899)",img:"assets/products/amazon-kitsch-heatless-curls.svg?v=138",cond:"New",store:"Amazon",url:"https://www.amazon.com/dp/B0BNLWJ6QJ?tag=kwiktokshop-20"},
   {id:"amazon-trendy-queen-y2k-top",title:"Trendy Queen Womens Long Sleeve T Shirts Y2K Tops",price:5.99,sold:0,cat:"Fashion",icon:"🛍️",grad:"linear-gradient(135deg,#f59e0b,#ec4899)",img:"assets/products/amazon-trendy-queen-y2k-top.svg?v=138",cond:"New",store:"Amazon",url:"https://www.amazon.com/dp/B0BW8ZFMDJ?tag=kwiktokshop-20"},
   {id:"amazon-anrabess-ribbed-top",title:"ANRABESS Women Long Sleeve Ribbed Fitted Tops",price:9.99,sold:0,cat:"Fashion",icon:"🛍️",grad:"linear-gradient(135deg,#f59e0b,#ec4899)",img:"assets/products/amazon-anrabess-ribbed-top.svg?v=138",cond:"New",store:"Amazon",url:"https://www.amazon.com/dp/B0CYZM5RSM?tag=kwiktokshop-20"},
   {id:"amazon-sinophant-leggings",title:"SINOPHANT High Waisted Leggings with Pockets",price:7.99,sold:0,cat:"Fashion",icon:"🛍️",grad:"linear-gradient(135deg,#f59e0b,#ec4899)",img:"assets/products/amazon-sinophant-leggings.svg?v=138",cond:"New",store:"Amazon",url:"https://www.amazon.com/dp/B0CKZ4ZWYG?tag=kwiktokshop-20"},
   {id:"amazon-crz-yoga-leggings",title:"CRZ YOGA Butterluxe Leggings 25 inch",price:32.0,sold:0,cat:"Fashion",icon:"🛍️",grad:"linear-gradient(135deg,#f59e0b,#ec4899)",img:"assets/products/amazon-crz-yoga-leggings.svg?v=138",cond:"New",store:"Amazon",url:"https://www.amazon.com/dp/B09P1GB319?tag=kwiktokshop-20"},
   {id:"amazon-trendy-queen-lounge-set",title:"Trendy Queen Womens 2 Piece Lounge Set with Pockets",price:32.99,sold:0,cat:"Fashion",icon:"🛍️",grad:"linear-gradient(135deg,#f59e0b,#ec4899)",img:"assets/products/amazon-trendy-queen-lounge-set.svg?v=138",cond:"New",store:"Amazon",url:"https://www.amazon.com/dp/B0F9SW7V12?tag=kwiktokshop-20"},
   {id:"amazon-ny-threads-robe",title:"NY Threads Premium Soft Hooded Plush Robe Women",price:23.99,sold:0,cat:"Fashion",icon:"🛍️",grad:"linear-gradient(135deg,#f59e0b,#ec4899)",img:"assets/products/amazon-ny-threads-robe.svg?v=138",cond:"New",store:"Amazon",url:"https://www.amazon.com/dp/B0FPXH8Y17?tag=kwiktokshop-20"},
   {id:"amazon-prettygarden-bell-sleeve-top",title:"PRETTYGARDEN Womens Bell Long Sleeve Ribbed Knit Tops",price:9.99,sold:0,cat:"Fashion",icon:"🛍️",grad:"linear-gradient(135deg,#f59e0b,#ec4899)",img:"assets/products/amazon-prettygarden-bell-sleeve-top.svg?v=138",cond:"New",store:"Amazon",url:"https://www.amazon.com/dp/B0F599HNQS?tag=kwiktokshop-20"},
   {id:"amazon-columbia-benton-springs",title:"Columbia Womens Benton Springs Full Zip",price:32.5,sold:0,cat:"Fashion",icon:"🛍️",grad:"linear-gradient(135deg,#f59e0b,#ec4899)",img:"assets/products/amazon-columbia-benton-springs.svg?v=138",cond:"New",store:"Amazon",url:"https://www.amazon.com/dp/B003NX8CKG?tag=kwiktokshop-20"},
   {id:"ebay-anker-power-bank",title:"Anker Power Bank 10000mAh 30W with USB-C Portable Charger",price:29.99,sold:0,cat:"Electronics",icon:"🛍️",grad:"linear-gradient(135deg,#f59e0b,#ec4899)",img:"assets/products/ebay-anker-power-bank.svg?v=138",cond:"New \u00b7 Free shipping",store:"eBay",url:"https://www.ebay.com/itm/335217149605?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339213193&toolid=80003&mkevt=1"},
   {id:"ebay-beats-solo-buds",title:"Beats Solo Buds Matte Black Wireless Earbuds",price:64.0,sold:1416,cat:"Electronics",icon:"🛍️",grad:"linear-gradient(135deg,#f59e0b,#ec4899)",img:"assets/products/ebay-beats-solo-buds.svg?v=138",cond:"Open box \u00b7 Free shipping",store:"eBay",url:"https://www.ebay.com/itm/127367486591?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339213193&toolid=80003&mkevt=1"},
   {id:"ebay-jbl-flip5",title:"JBL Flip 5 Portable Bluetooth Speaker Black",price:62.97,sold:721,cat:"Electronics",icon:"🛍️",grad:"linear-gradient(135deg,#f59e0b,#ec4899)",img:"assets/products/ebay-jbl-flip5.svg?v=138",cond:"Open box \u00b7 Free shipping",store:"eBay",url:"https://www.ebay.com/itm/155593075801?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339213193&toolid=80003&mkevt=1"},
   {id:"ebay-magsafe-case-iphone18",title:"Liquid Silicone MagSafe Case for iPhone 18 Pro Max / 18 Pro",price:20.99,sold:23,cat:"Electronics",icon:"🛍️",grad:"linear-gradient(135deg,#f59e0b,#ec4899)",img:"assets/products/ebay-magsafe-case-iphone18.svg?v=138",cond:"New",store:"eBay",url:"https://www.ebay.com/itm/800732037364?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339213193&toolid=80003&mkevt=1"}];
  const custom=()=>store.get("showcaseCustom",[]);
  const all=()=>[...custom(),...CATALOG];
  const byId=id=>all().find(p=>p.id===id)||null;
  const myIds=()=>store.get("showcaseIds",null);
  const isFounderMe=()=>isFounder(user)||(typeof myStaff!=="undefined"&&myStaff?.role==="founder");
  let approvedCache=null;
  async function isApproved(){
    if(isFounderMe())return true;
    if(approvedCache!==null)return approvedCache;
    if(!authUser||!kwiktokSupabase)return false;
    try{const {data}=await kwiktokSupabase.from("verification_applications")
      .select("status").eq("user_id",authUser.id).order("created_at",{ascending:false}).limit(1).maybeSingle();
      approvedCache=data?.status==="approved";}catch{approvedCache=false;}
    return approvedCache;
  }
  function showcaseProducts(ownerIsFounder){
    const ids=myIds();
    if(ownerIsFounder&&!ids)return CATALOG;
    return (ids||[]).map(byId).filter(Boolean);
  }
  function card(p,opts={}){
    const el=document.createElement("article");el.className="ks-card"+(opts.wide?" ks-wide":"");
    el.innerHTML=`<div class="ks-photo" style="background:${p.grad||"linear-gradient(135deg,#7c3aed,#ec4899)"}">${p.img?`<img src="${p.img}" alt="" loading="lazy">`:`<span>${p.icon||"🛍️"}</span>`}<em>#ad</em></div>
      <strong></strong><div class="ks-price">$${Number(p.price).toFixed(2)}</div>
      <div class="ks-meta">${p.sold?Number(p.sold).toLocaleString()+" sold · ":""}${escapeHtml(p.cond||"New")}</div>
      <div class="ks-meta">${escapeHtml(p.store||"Shop")}</div>`;
    el.querySelector("strong").textContent=p.title;
    const row=document.createElement("div");row.className="ks-row";
    const buy=document.createElement("a");buy.className="ks-buy";buy.textContent="Buy now";
    buy.href=p.url;buy.target="_blank";buy.rel="noopener sponsored";
    const share=document.createElement("button");share.type="button";share.textContent="↗ Share";
    share.addEventListener("click",async()=>{
      const text=`🛍️ ${p.title} · $${Number(p.price).toFixed(2)} · ${Number(p.sold||0).toLocaleString()} sold #ad Buy: ${p.url}`;
      if(navigator.share){try{await navigator.share({title:p.title,text,url:p.url});return;}catch{}}
      try{await navigator.clipboard.writeText(text);toast("Product buy link copied ↗");}catch{toast(p.url);}});
    const addCart=document.createElement("button");addCart.type="button";addCart.textContent="🛒 Add to cart";
    addCart.dataset.ksAdd=p.id;addCart.addEventListener("click",()=>window.ksAddCart&&window.ksAddCart(p));
    const detail=document.createElement("button");detail.type="button";detail.textContent="Details";
    detail.addEventListener("click",()=>window.ksDetail&&window.ksDetail(p));
    el.querySelector(".ks-photo").addEventListener("click",()=>window.ksDetail&&window.ksDetail(p));
    el.querySelector("strong").addEventListener("click",()=>window.ksDetail&&window.ksDetail(p));
    row.append(buy,addCart,detail,share);
    if(opts.promote){
      const pr=document.createElement("button");pr.type="button";pr.textContent="🎥 Promote";
      pr.addEventListener("click",()=>requireSignIn(()=>{
        store.set("pendingProduct",p.id);showView("create");
        if(typeof startCamera==="function")startCamera();
        const cap=$("#postCaption");if(cap)cap.value=`🛍️ ${p.title} · $${Number(p.price).toFixed(2)} #ad Buy: ${p.url} #kwiktokshop `;
        toast("🎥 Record your promo — product buy link attached.");}));
      row.appendChild(pr);}
    if(opts.add){
      const ids=myIds()||(isFounderMe()?CATALOG.map(x=>x.id):[]);
      const inMine=ids.includes(p.id);
      const add=document.createElement("button");add.type="button";
      add.textContent=inMine?"✓ In my showcase":"+ Showcase";
      add.addEventListener("click",async()=>{
        if(!(await isApproved())){toast("Apply for affiliate showcase first — Founder/Staff verify you.");return applyFlow();}
        let cur=myIds()||(isFounderMe()?CATALOG.map(x=>x.id):[]);
        cur=cur.includes(p.id)?cur.filter(x=>x!==p.id):[...cur,p.id];
        store.set("showcaseIds",cur);toast(cur.includes(p.id)?"Added to your profile showcase 🛍️":"Removed from showcase.");
        renderShop();renderProfileShowcase();});
      row.appendChild(add);}
    el.appendChild(row);return el;
  }
  function applyFlow(){
    requireSignIn(()=>{showView("settings");
      setTimeout(()=>{const b=$("#applyVerificationBtn");
        if(b){b.scrollIntoView({behavior:"smooth",block:"center"});b.click();}
        toast("Apply for verification — approved = affiliate showcase opens.");},350);});
  }
  /* --- Shop tab: affiliate catalog first --- */
  const renderShopV126=renderShop;
  renderShop=function(){
    renderShopV126();
    if(shopTab!=="shop")return;
    const grid=$("#productGrid");if(!grid)return;
    const hits=all().filter(p=>(shopCategory==="All"||p.cat===shopCategory||p.category===shopCategory)&&
      (!shopQuery||(p.title+" "+(p.cat||"")).toLowerCase().includes(shopQuery)));
    if(!document.querySelector("#ksStaticTrending"))hits.slice().reverse().forEach(p=>grid.prepend(card(p,{wide:true,promote:true,add:true})));
    const empty=$("#shopEmpty");if(empty)empty.hidden=hits.length>0||grid.children.length>0;
    const head=$("#shopView .muted");if(head&&!head.dataset.ks){
      head.dataset.ks="1";head.innerHTML="🔥 Trending deals &amp; Shop Showcase — buy directly. <strong>#ad</strong>";}
    // Affiliate apply banner
    let banner=$("#ksApplyBanner");
    if(!banner){banner=document.createElement("div");banner.id="ksApplyBanner";banner.className="ks-banner";
      banner.innerHTML=`<div><strong>🛍️ KwikTok Affiliate Showcase</strong><p>Apply, get verified by Founder/Staff, add products to your profile showcase and earn when people buy.</p></div>`;
      const b=document.createElement("button");b.type="button";b.className="primary";b.textContent="Apply for showcase";
      b.addEventListener("click",applyFlow);banner.appendChild(b);
      $("#shopPanel-shop")?.prepend(banner);}
  };
  /* --- Profile showcase (own) --- */
  function renderProfileShowcase(){
    const view=$("#profileView");if(!view)return;
    let sec=$("#ksProfileShowcase");
    if(!sec){sec=document.createElement("section");sec.id="ksProfileShowcase";sec.className="ks-showcase";
      const anchor=view.querySelector(".highlights-row")||view.querySelector(".profile-tabs");
      if(anchor)anchor.before(sec);else view.appendChild(sec);}
    const mine=showcaseProducts(isFounderMe());
    sec.innerHTML=`<div class="ks-head"><strong>🛍️ Shop Showcase</strong><span class="ks-ad">#ad · affiliate</span></div>`;
    if(mine.length){const row=document.createElement("div");row.className="ks-scroll";
      mine.forEach(p=>row.appendChild(card(p,{promote:true})));sec.appendChild(row);}
    else sec.insertAdjacentHTML("beforeend",'<p class="muted small">No products yet. Apply for affiliate showcase, get verified, then add trending products people can buy from your profile.</p>');
    const actions=document.createElement("div");actions.className="ks-row";
    const shop=document.createElement("button");shop.type="button";shop.className="primary";shop.textContent="Open KwikTok Shop";
    shop.addEventListener("click",()=>showView("shop"));
    const apply=document.createElement("button");apply.type="button";apply.textContent="Apply / Add products";
    apply.addEventListener("click",async()=>{if(await isApproved()){showView("shop");toast("Tap + Showcase on any product to add it to your profile.");}else applyFlow();});
    const customBtn=document.createElement("button");customBtn.type="button";customBtn.textContent="+ My product link";
    customBtn.addEventListener("click",async()=>{
      if(!(await isApproved())){toast("Verified affiliate creators only.");return applyFlow();}
      const title=prompt("Product name");if(!title)return;
      const price=Number(prompt("Price (USD)"));if(!(price>0))return toast("Set a real price.");
      const url=prompt("Your affiliate buy link (https://…)");if(!/^https:\/\//.test(url||""))return toast("Paste a valid https affiliate link.");
      const sold=Number(prompt("Sold count (0 if unknown)")||0);
      const cond=prompt("Condition (New / Refurbished)")||"New";
      let cat=(prompt("Category: Beauty, Fashion, Electronics, Home, Music, Food, Other")||"Other").trim();cat=["Beauty","Fashion","Electronics","Home","Music","Food","Other"].find(c=>c.toLowerCase()===cat.toLowerCase())||"Other";const p={id:"custom-"+Date.now(),title,price,sold,cat,category:cat,icon:"🛍️",cond,store:"Affiliate",url};
      store.set("showcaseCustom",[p,...custom()]);
      store.set("showcaseIds",[...(myIds()||[]),p.id]);
      renderProfileShowcase();toast("Product added to your showcase 🛍️ #ad");});
    actions.append(shop,apply,customBtn);sec.appendChild(actions);
  }
  window.renderProfileShowcase=renderProfileShowcase;
  const showViewV126=showView;
  showView=function(name){showViewV126(name);if(name==="profile")renderProfileShowcase();if(name==="shop")renderShop();};
  const refreshV126=refreshUser;
  refreshUser=function(){refreshV126();approvedCache=null;renderProfileShowcase();};
  /* --- Visitor profile showcase (founder/official + shop entry) --- */
  const openCreatorV126=openCreatorProfile;
  openCreatorProfile=async function(v){
    await openCreatorV126(v);
    const view=$("#creatorProfileView");if(!view)return;
    view.querySelector("#ksVisitorShowcase")?.remove();
    const official=/kwiktok|davincci|founder/i.test(v.author||"");
    const sec=document.createElement("section");sec.id="ksVisitorShowcase";sec.className="ks-showcase";
    sec.innerHTML=`<div class="ks-head"><strong>🛍️ Shop Showcase</strong><span class="ks-ad">#ad · affiliate</span></div>`;
    if(official){const row=document.createElement("div");row.className="ks-scroll";
      CATALOG.forEach(p=>row.appendChild(card(p,{})));sec.appendChild(row);}
    else sec.insertAdjacentHTML("beforeend",'<p class="muted small">Trending deals from KwikTok Shop — buy directly, #ad.</p>');
    const b=document.createElement("button");b.type="button";b.className="primary";b.textContent="Open KwikTok Shop";
    b.addEventListener("click",()=>{view.hidden=true;showView("shop");});
    sec.appendChild(b);
    const grid=view.querySelector(".grid");if(grid)grid.before(sec);else view.appendChild(sec);
  };
  /* --- Attach product to video + share carries buy link --- */
  const videoProducts=()=>store.get("videoProducts",{});
  function productForVideo(v){
    if(!v)return null;
    const map=videoProducts();if(map[v.id])return byId(map[v.id]);
    const cap=String(v.caption||v.title||"");
    return all().find(p=>cap.includes(p.url)||cap.toLowerCase().includes(p.title.toLowerCase().slice(0,24)))||null;
  }
  const openShareV126=openShare;
  openShare=function(v){
    openShareV126(v);
    const sheet=$("#shareSheet");if(!sheet)return;
    sheet.querySelector("#ksShareProduct")?.remove();
    const box=document.createElement("div");box.id="ksShareProduct";box.className="ks-share-product";
    const render=()=>{
      const p=productForVideo(v);
      box.innerHTML=p?`<strong>🛍️ ${escapeHtml(p.title)} · $${Number(p.price).toFixed(2)} #ad</strong>
        <p class="muted small">Sharing this video includes the direct buy link.</p>`
        :`<strong>🛍️ Attach a product</strong><p class="muted small">Shares will include the direct buy link (#ad).</p>`;
      const row=document.createElement("div");row.className="ks-row";
      if(p){const buy=document.createElement("a");buy.className="ks-buy";buy.textContent="Buy now";
        buy.href=p.url;buy.target="_blank";buy.rel="noopener sponsored";row.appendChild(buy);}
      const sel=document.createElement("select");sel.setAttribute("aria-label","Attach product to video");
      sel.innerHTML='<option value="">Choose product…</option>'+all().map(x=>
        `<option value="${x.id}"${p&&p.id===x.id?" selected":""}>${escapeHtml(x.title)} — $${Number(x.price).toFixed(2)}</option>`).join("");
      sel.addEventListener("change",()=>{
        const map=videoProducts();
        if(sel.value)map[v.id]=sel.value;else delete map[v.id];
        store.set("videoProducts",map);render();
        toast(sel.value?"Product attached — shares include buy link 🛍️":"Product removed from video.");});
      row.appendChild(sel);box.appendChild(row);};
    render();
    sheet.querySelector(".share-grid")?.before(box);
  };
  document.querySelectorAll("[data-share]").forEach(b=>{
    b.addEventListener("click",async e=>{
      const kind=b.dataset.share;
      if(!["copy","whatsapp","messenger","x","facebook","more"].includes(kind)||!shareVideo)return;
      const p=productForVideo(shareVideo);if(!p)return;
      e.stopImmediatePropagation();e.preventDefault();
      const vurl=location.href.split("#")[0]+"#video="+shareVideo.id;
      const text=`Watch @${shareVideo.author||"kwiktok"} on KwikTok ${vurl}\n🛍️ ${p.title} · $${Number(p.price).toFixed(2)} · ${Number(p.sold||0).toLocaleString()} sold #ad Buy directly: ${p.url}`;
      const st=$("#shareStatus");
      if(kind==="copy"){try{await navigator.clipboard.writeText(text);st.textContent="Video + product buy link copied.";}catch{st.textContent=text;}}
      else if(kind==="whatsapp")window.open("https://wa.me/?text="+encodeURIComponent(text),"_blank");
      else if(kind==="x")window.open("https://twitter.com/intent/tweet?text="+encodeURIComponent(text),"_blank");
      else if(kind==="facebook")window.open("https://www.facebook.com/sharer/sharer.php?u="+encodeURIComponent(vurl)+"&quote="+encodeURIComponent(text),"_blank");
      else if(kind==="messenger"){try{await navigator.clipboard.writeText(text);}catch{}
        st.textContent="Opening Messenger — video + buy link copied, paste it in your chat.";
        window.open("https://www.messenger.com/","_blank");}
      else if(kind==="more"){
        if(navigator.share){try{await navigator.share({title:"KwikTok",text,url:vurl});}catch{}}
        else{try{await navigator.clipboard.writeText(text);st.textContent="Video + product buy link copied.";}catch{st.textContent=text;}}}
    },true);
  });
  renderProfileShowcase();
  if(!$("#shopView")?.hidden)renderShop();
  console.info("KwikTok v127 — Shop Showcase: eBay affiliate catalog in Shop + Founder profile showcase, #ad/refurbished labels, direct Buy, apply via verification, approved add/custom products, attach product to video so shares carry buy link.");
})();

/* ===== v129 Shop products prominent + cart/detail/checkout ===== */
(function(){
  const ksCart=()=>store.get("ksCart",[]);
  const save=c=>store.set("ksCart",c);
  window.ksAddCart=function(p){
    const c=ksCart();const line=c.find(x=>x.id===p.id);
    if(line)line.qty++;else c.push({id:p.id,title:p.title,price:Number(p.price),url:p.url,cond:p.cond||"",sold:p.sold||0,icon:p.icon||"🛍️",img:p.img||"",qty:1});
    save(c);toast("🛒 Added to cart: "+p.title);renderShop();
  };
  window.ksDetail=function(p){
    document.querySelector("#ksDetail")?.remove();
    const o=document.createElement("div");o.id="ksDetail";o.className="ks-detail-overlay";
    o.innerHTML=`<div class="ks-detail"><button class="ks-detail-x" type="button" aria-label="Close">✕</button>
      <div class="ks-photo" style="background:#fff">${p.img?`<img src="${p.img}" alt="">`:`<span>${p.icon||"🛍️"}</span>`}<em>#ad</em></div>
      <h3></h3><div class="ks-price">$${Number(p.price).toFixed(2)}</div>
      <div class="ks-meta">${Number(p.sold||0).toLocaleString()} sold · ${escapeHtml(p.cond||"New")} · ${escapeHtml(p.cat||p.category||"")}</div>
      <p class="muted small">Trending deal on ${escapeHtml(p.store||"eBay")} — tap Buy now or Checkout and finish with your address &amp; payment on ${escapeHtml(p.store||"eBay")}. #ad. </p>
      <div class="ks-row"></div></div>`;
    o.querySelector("h3").textContent=p.title;
    const row=o.querySelector(".ks-row");
    const buy=document.createElement("a");buy.className="ks-buy";buy.textContent="Buy now";
    buy.href=p.url;buy.target="_blank";buy.rel="noopener sponsored";
    const add=document.createElement("button");add.type="button";add.textContent="🛒 Add to cart";
    add.dataset.ksAdd=p.id;add.addEventListener("click",()=>{window.ksAddCart(p);o.remove();shopTab="cart";renderShop();});
    row.append(buy,add);
    o.querySelector(".ks-detail-x").addEventListener("click",()=>o.remove());
    o.addEventListener("click",e=>{if(e.target===o)o.remove();});
    document.body.appendChild(o);
  };
  const renderShopV128=renderShop;
  renderShop=function(){
    renderShopV128();
    const c=ksCart();const count=c.reduce((n,x)=>n+x.qty,0);
    const sellerCount=(typeof cart!=="undefined"?cart:[]).reduce((n,x)=>n+x.qty,0);
    const label=$("#cartTabLabel");
    if(label)label.textContent="🛒 Cart"+((count+sellerCount)?" ("+(count+sellerCount)+")":"");
    if(shopTab==="shop"){
      const grid=$("#productGrid");
      if(grid&&!$("#ksTrendingHead")){
        const h=document.createElement("h3");h.id="ksTrendingHead";h.className="ks-trending-head";
        h.textContent="🔥 Trending now — tap a product, add to cart, buy directly";
        grid.before(h);
      }
      const empty=$("#shopEmpty");if(empty&&grid&&grid.children.length)empty.hidden=true;
    }
    if(shopTab==="cart"){
      const box=$("#cartList");if(!box)return;
      box.querySelector("#ksCartBox")?.remove();
      if(c.length){
        if(box.textContent.includes("Your cart is empty"))box.innerHTML="";
        const wrap=document.createElement("div");wrap.id="ksCartBox";
        let total=0;
        c.forEach(line=>{
          total+=line.price*line.qty;
          const r=document.createElement("div");r.className="cart-row ks-cart-row";
          const lab=document.createElement("span");
          lab.innerHTML=(line.img?`<img class="ks-cart-img" src="${line.img}" alt=""> `:"")+escapeHtml(`${line.title} · $${line.price.toFixed(2)} · ${line.cond} #ad`);
          const minus=document.createElement("button");minus.textContent="−";
          minus.addEventListener("click",()=>{line.qty--;save(c.filter(x=>x.qty>0));renderShop();});
          const qty=document.createElement("strong");qty.textContent=line.qty;
          const plus=document.createElement("button");plus.textContent="+";
          plus.addEventListener("click",()=>{line.qty++;save(c);renderShop();});
          const rem=document.createElement("button");rem.textContent="🗑";
          rem.addEventListener("click",()=>{save(c.filter(x=>x!==line));renderShop();});
          const buy=document.createElement("a");buy.className="ks-buy";buy.textContent="Checkout";
          buy.href=line.url;buy.target="_blank";buy.rel="noopener sponsored";
          r.append(lab,minus,qty,plus,rem,buy);wrap.appendChild(r);
        });
        box.prepend(wrap);
        const totals=$("#cartTotals");
        if(totals)totals.textContent="Trending deals total $"+total.toFixed(2)+" — checkout on Temu / eBay with your address & payment. #ad";
      }
      const btn=$("#shopPanel-cart button.primary");
      if(btn){
        btn.disabled=!c.length;
        btn.textContent=c.length?"Checkout 🛍️":"Checkout";
        btn.onclick=()=>{if(c.length)window.open(c[0].url,"_blank","noopener");};
      }
    }
  };
  if(!$("#shopView")?.hidden)renderShop();
  console.info("KwikTok v129 — Shop: 6 eBay affiliate products prominent at top without login, detail view, Add to Cart in-app, cart Checkout/Buy Now open direct eBay affiliate link; internal payment-provider wording removed from Shop.");
})();

/* ===== v130 Shop cache-bust fix =====
   Root cause: kwiktokVersion() read ?v= from the URL, so a phone with a
   stale cached build opening ?v=129 thought it WAS v129 and auto-update
   never fired -> Shop had no products. Version now comes only from the
   running app.js script tag. Static trending cards are also in
   index.html so products show even before/if JS catalog renders. */
(function(){
  const bind=()=>{
    document.querySelectorAll("[data-ks-add]").forEach(b=>{
      if(b.dataset.ksBound)return;b.dataset.ksBound="1";
      b.addEventListener("click",()=>{
        const card=b.closest("[data-ks-static]");
        const a=card?.querySelector(".ks-buy");
        window.ksAddCart&&window.ksAddCart({id:b.dataset.ksAdd,
          title:card?.querySelector("strong")?.textContent||"Product",
          price:Number((card?.querySelector(".ks-price")?.textContent||"0").replace(/[^0-9.]/g,"")),
          url:a?a.href:"",cond:"",sold:0,icon:"🛍️",img:card?.querySelector(".ks-photo img")?.getAttribute("src")||""});
      });});
    const empty=document.querySelector("#shopEmpty");
    if(empty&&document.querySelector("#ksStaticTrending"))empty.hidden=true;
  };
  bind();
  const prev=renderShop;
  renderShop=function(){prev();bind();};
  console.info("KwikTok v130 — Shop products static in HTML + cache-bust fix: version from script tag only, stale phones auto-update, Trending renders logged in/out.");
})();

console.info("KwikTok v131 — Shop/showcase/detail/cart use real natural product photos for 6 eBay picks, no cartoon/icon tiles.");

/* ===== v132 Add to Cart fix =====
   Root cause: static-card Add buttons relied on a one-time bind at the
   very end of app.js (dataset.ksBound); if that bind was missed/stale
   on the phone, taps did nothing while Buy (plain link) worked.
   Fix: one capture-phase delegated handler for every [data-ks-add]
   (static trending, showcase, detail), standalone cart render that
   does not depend on the renderShop chain, badge+toast, persistence. */
(function(){
  const CATALOG={
   "ebay-adidas-galaxy7":{title:"adidas men Galaxy 7 Running Shoes",price:22,cond:"New",sold:19708,img:"assets/products/adidas-galaxy7.svg?v=135",url:"https://www.ebay.com/itm/158370557168?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339213193&toolid=80003&mkevt=1"},
   "ebay-crocs-cozzzy":{title:"Crocs Adult Classic Cozzzy Slippers",price:39.99,cond:"New · Free shipping",sold:11372,img:"assets/products/crocs-cozzzy.svg?v=135",url:"https://www.ebay.com/itm/168833152573?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339213193&toolid=80003&mkevt=1"},
   "ebay-airpods-pro3":{title:"Apple AirPods Pro 3 Wireless Noise Cancelling Earbuds",price:136.99,cond:"Refurbished · Free shipping",sold:3671,img:"assets/products/airpods-pro3.svg?v=135",url:"https://www.ebay.com/itm/366736231992?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339213193&toolid=80003&mkevt=1"},
   "ebay-watch-se3":{title:"Apple Watch SE 3 40MM GPS + Cellular Aluminum",price:188.23,cond:"Refurbished · Free shipping",sold:3063,img:"assets/products/apple-watch-se3.svg?v=135",url:"https://www.ebay.com/itm/157695402900?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339213193&toolid=80003&mkevt=1"},
   "ebay-uzzle":{title:"The Uzzle 3.0 Family Block Puzzle Game",price:29.99,cond:"New · Free shipping",sold:2655,img:"assets/products/uzzle.svg?v=135",url:"https://www.ebay.com/itm/318874525835?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339213193&toolid=80003&mkevt=1"},
   "ebay-needoh":{title:"Schylling NeeDoh Sensory Squishy Fidget Toy",price:16.11,cond:"New · Free shipping",sold:1259,img:"assets/products/needoh.svg?v=135",url:"https://www.ebay.com/itm/960247420588?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339213193&toolid=80003&mkevt=1"},
   "temu-translator-earbuds":{title:"AI Translator Earbuds \u2014 Real-Time Translation in 150 Languages",price:7.25,cond:"New",sold:64000,img:"assets/products/temu-translator-earbuds.svg?v=135",url:"https://temu.to/k/p1ugbex5dvd"},
   "temu-lifebee-earbuds":{title:"LIFEBEE True Wireless Earbuds \u2014 HiFi Stereo, Bluetooth 5.3",price:13.88,cond:"New",sold:76000,img:"assets/products/temu-lifebee-earbuds.svg?v=135",url:"https://temu.to/k/p5y0byw6fxv"},
   "temu-ai-glasses-camera":{title:"AI Smart Glasses with HD Camera \u2014 Bluetooth Calling",price:26.18,cond:"New",sold:14000,img:"assets/products/temu-ai-glasses-camera.svg?v=135",url:"https://temu.to/k/pdqkyimbhrk"},
   "temu-ai-glasses-translation":{title:"AI Smart Glasses \u2014 Camera, Real-Time Translation, Bluetooth Calling",price:11.25,cond:"New",sold:7900,img:"assets/products/temu-ai-glasses-translation.svg?v=135",url:"https://temu.to/k/pz30z8vq3ug"},
   "temu-women-vneck-dress":{title:"Women's Casual V-Neck Summer Dress with Side Pockets",price:6.08,cond:"New",sold:100000,img:"assets/products/temu-women-vneck-dress.svg?v=135",url:"https://temu.to/k/pbgn2k3dp25"},
   "temu-women-shirt-dress":{title:"Elegant Women's Shirt Dress with Belt",price:10.75,cond:"New",sold:56000,img:"assets/products/temu-women-shirt-dress.svg?v=135",url:"https://temu.to/k/pgkwb3z4jft"},
   "temu-baby-girl-dress":{title:"Floral Print Baby Girl Dress \u2014 Ruffle Sleeve Toddler Dress",price:6.42,cond:"New",sold:42000,img:"assets/products/temu-baby-girl-dress.svg?v=135",url:"https://temu.to/k/psbdwj1vtrj"},
   "temu-girls-butterfly-set":{title:"Girls Butterfly Print Top & Flared Pants Set \u2014 2pcs",price:16.18,cond:"New",sold:8600,img:"assets/products/temu-girls-butterfly-set.svg?v=135",url:"https://temu.to/k/pwwm9a05nlc"},
   "temu-android-tablet":{title:"Android 15 Tablet 10.1\" \u2014 128GB Storage, 8GB RAM",price:40.79,cond:"New",sold:29000,img:"assets/products/temu-android-tablet.svg?v=135",url:"https://temu.to/k/prr6nfiw2vv"},
   "temu-floor-tripod":{title:"Adjustable Floor Tripod with Rotating Arm & Phone Holder",price:15.1,cond:"New",sold:20000,img:"assets/products/temu-floor-tripod.svg?v=135",url:"https://temu.to/k/pcljv0diae1"},
   "amazon-color-wow-dream-coat":{title:"COLOR WOW Dream Coat 1.7 fl oz",price:14.0,cond:"New",sold:0,img:"assets/products/amazon-color-wow-dream-coat.svg?v=138",url:"https://www.amazon.com/dp/B07FJ783ZG?tag=kwiktokshop-20"},
   "amazon-kitsch-heatless-curls":{title:"Kitsch Satin Heatless Curls Overnight Set Charcoal",price:15.98,cond:"New",sold:0,img:"assets/products/amazon-kitsch-heatless-curls.svg?v=138",url:"https://www.amazon.com/dp/B0BNLWJ6QJ?tag=kwiktokshop-20"},
   "amazon-trendy-queen-y2k-top":{title:"Trendy Queen Womens Long Sleeve T Shirts Y2K Tops",price:5.99,cond:"New",sold:0,img:"assets/products/amazon-trendy-queen-y2k-top.svg?v=138",url:"https://www.amazon.com/dp/B0BW8ZFMDJ?tag=kwiktokshop-20"},
   "amazon-anrabess-ribbed-top":{title:"ANRABESS Women Long Sleeve Ribbed Fitted Tops",price:9.99,cond:"New",sold:0,img:"assets/products/amazon-anrabess-ribbed-top.svg?v=138",url:"https://www.amazon.com/dp/B0CYZM5RSM?tag=kwiktokshop-20"},
   "amazon-sinophant-leggings":{title:"SINOPHANT High Waisted Leggings with Pockets",price:7.99,cond:"New",sold:0,img:"assets/products/amazon-sinophant-leggings.svg?v=138",url:"https://www.amazon.com/dp/B0CKZ4ZWYG?tag=kwiktokshop-20"},
   "amazon-crz-yoga-leggings":{title:"CRZ YOGA Butterluxe Leggings 25 inch",price:32.0,cond:"New",sold:0,img:"assets/products/amazon-crz-yoga-leggings.svg?v=138",url:"https://www.amazon.com/dp/B09P1GB319?tag=kwiktokshop-20"},
   "amazon-trendy-queen-lounge-set":{title:"Trendy Queen Womens 2 Piece Lounge Set with Pockets",price:32.99,cond:"New",sold:0,img:"assets/products/amazon-trendy-queen-lounge-set.svg?v=138",url:"https://www.amazon.com/dp/B0F9SW7V12?tag=kwiktokshop-20"},
   "amazon-ny-threads-robe":{title:"NY Threads Premium Soft Hooded Plush Robe Women",price:23.99,cond:"New",sold:0,img:"assets/products/amazon-ny-threads-robe.svg?v=138",url:"https://www.amazon.com/dp/B0FPXH8Y17?tag=kwiktokshop-20"},
   "amazon-prettygarden-bell-sleeve-top":{title:"PRETTYGARDEN Womens Bell Long Sleeve Ribbed Knit Tops",price:9.99,cond:"New",sold:0,img:"assets/products/amazon-prettygarden-bell-sleeve-top.svg?v=138",url:"https://www.amazon.com/dp/B0F599HNQS?tag=kwiktokshop-20"},
   "amazon-columbia-benton-springs":{title:"Columbia Womens Benton Springs Full Zip",price:32.5,cond:"New",sold:0,img:"assets/products/amazon-columbia-benton-springs.svg?v=138",url:"https://www.amazon.com/dp/B003NX8CKG?tag=kwiktokshop-20"},
   "ebay-anker-power-bank":{title:"Anker Power Bank 10000mAh 30W with USB-C Portable Charger",price:29.99,cond:"New \u00b7 Free shipping",sold:0,img:"assets/products/ebay-anker-power-bank.svg?v=138",url:"https://www.ebay.com/itm/335217149605?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339213193&toolid=80003&mkevt=1"},
   "ebay-beats-solo-buds":{title:"Beats Solo Buds Matte Black Wireless Earbuds",price:64.0,cond:"Open box \u00b7 Free shipping",sold:1416,img:"assets/products/ebay-beats-solo-buds.svg?v=138",url:"https://www.ebay.com/itm/127367486591?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339213193&toolid=80003&mkevt=1"},
   "ebay-jbl-flip5":{title:"JBL Flip 5 Portable Bluetooth Speaker Black",price:62.97,cond:"Open box \u00b7 Free shipping",sold:721,img:"assets/products/ebay-jbl-flip5.svg?v=138",url:"https://www.ebay.com/itm/155593075801?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339213193&toolid=80003&mkevt=1"},
   "ebay-magsafe-case-iphone18":{title:"Liquid Silicone MagSafe Case for iPhone 18 Pro Max / 18 Pro",price:20.99,cond:"New",sold:23,img:"assets/products/ebay-magsafe-case-iphone18.svg?v=138",url:"https://www.ebay.com/itm/800732037364?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339213193&toolid=80003&mkevt=1"}};
  const get=()=>store.get("ksCart",[]);
  const save=c=>store.set("ksCart",c);
  function badge(){const n=get().reduce((a,x)=>a+(x.qty||1),0);
    const l=document.querySelector("#cartTabLabel");
    if(l)l.textContent="🛒 Cart"+(n?" ("+n+")":"");return n;}
  function renderCart(){
    badge();
    const box=document.querySelector("#cartList");if(!box)return;
    const c=get();box.innerHTML="";
    if(!c.length){box.innerHTML='<p class="muted">Your cart is empty.</p>';}
    let total=0;
    c.forEach(line=>{
      total+=Number(line.price)*line.qty;
      const r=document.createElement("div");r.className="cart-row ks-cart-row";
      const lab=document.createElement("span");
      lab.innerHTML=(line.img?`<img class="ks-cart-img" src="${line.img}" alt=""> `:"")+
        escapeHtml(`${line.title} · $${Number(line.price).toFixed(2)} · ${line.cond||""} #ad`);
      const minus=document.createElement("button");minus.type="button";minus.textContent="−";
      minus.onclick=()=>{line.qty--;save(get().map(x=>x.id===line.id?line:x).filter(x=>x.qty>0));renderCart();};
      const qty=document.createElement("strong");qty.textContent=line.qty;
      const plus=document.createElement("button");plus.type="button";plus.textContent="+";
      plus.onclick=()=>{line.qty++;save(get().map(x=>x.id===line.id?line:x));renderCart();};
      const rem=document.createElement("button");rem.type="button";rem.textContent="🗑 Remove";
      rem.onclick=()=>{save(get().filter(x=>x.id!==line.id));renderCart();toast("Removed from cart.");};
      const buy=document.createElement("a");buy.className="ks-buy";buy.textContent="Checkout";
      buy.href=line.url;buy.target="_blank";buy.rel="noopener sponsored";
      r.append(lab,minus,qty,plus,rem,buy);box.appendChild(r);});
    const totals=document.querySelector("#cartTotals");
    if(totals)totals.textContent=c.length?("Total $"+total.toFixed(2)+" — checkout on Temu / eBay with your address & payment. #ad"):"";
    const btn=document.querySelector("#shopPanel-cart button.primary");
    if(btn){btn.disabled=!c.length;btn.textContent=c.length?"Checkout 🛍️":"Checkout";
      btn.onclick=()=>{if(c.length)window.open(c[0].url,"_blank","noopener");};}
  }
  window.ksRenderCart=renderCart;
  window.ksAddCart=function(p){
    if(!p||!p.id)return;
    const base=CATALOG[p.id]||{};
    const c=get();const line=c.find(x=>x.id===p.id);
    if(line){line.qty=(line.qty||1)+1;Object.assign(line,{img:line.img||base.img||p.img||"",url:line.url||base.url||p.url||"",cond:line.cond||base.cond||p.cond||""});}
    else c.push({id:p.id,title:p.title||base.title||"Product",price:Number(p.price||base.price||0),
      url:p.url||base.url||"",cond:p.cond||base.cond||"",sold:p.sold||base.sold||0,
      img:p.img||base.img||"",icon:p.icon||"🛍️",qty:1});
    save(c);badge();renderCart();
    toast("🛒 Added to cart: "+(p.title||base.title||"Product")+" — tap Cart ("+badge()+")");
    const b=document.querySelector(`[data-ks-add="${p.id}"]`);
    if(b){const old=b.textContent;b.textContent="✓ Added to cart";setTimeout(()=>{b.textContent=old;},1600);}
  };
  document.addEventListener("click",e=>{
    const add=e.target.closest&&e.target.closest("[data-ks-add]");
    if(add){e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
      const id=add.dataset.ksAdd;const card=add.closest("[data-ks-static],.ks-card,#ksDetail");
      const base=CATALOG[id]||{};
      window.ksAddCart({id,title:card?.querySelector("strong,h3")?.textContent||base.title,
        price:Number((card?.querySelector(".ks-price")?.textContent||"").replace(/[^0-9.]/g,""))||base.price,
        url:card?.querySelector(".ks-buy")?.href||base.url,
        img:card?.querySelector(".ks-photo img")?.getAttribute("src")||base.img,cond:base.cond,sold:base.sold});
      document.querySelector("#ksDetail")?.remove();
      return;}
    const tab=e.target.closest&&e.target.closest('[data-shop-tab="cart"]');
    if(tab)setTimeout(renderCart,0);
  },true);
  badge();renderCart();
  console.info("KwikTok v132 — Add to Cart fixed: delegated handler for static/showcase/detail, badge+toast, cart photo/price/qty/remove/total, persists, checkout eBay.");
})();


/* ===== v133 Shop search + exact category filters =====
   Beauty only beauty, Fashion only fashion, Electronics/Home/Music/
   Food/Other exact, All = everything. Static trending cards carry
   data-category/data-search; custom affiliate products carry cat;
   seller products carry category (sellerCategory select). Empty
   category/search shows clean "No products yet", never wrong items. */
(function(){
  const prev=renderShop;
  renderShop=function(){
    prev();
    if(shopTab!=="shop")return;
    // custom affiliate products (not in static HTML) matching filter
    const grid=$("#productGrid");
    if(grid){
      grid.querySelectorAll("[data-ks-custom]").forEach(n=>n.remove());
      const customs=store.get("showcaseCustom",[]).filter(p=>{
        const cat=p.cat||p.category||"Other";
        return (shopCategory==="All"||cat===shopCategory)&&
          (!shopQuery||(p.title+" "+cat+" "+(p.store||"")).toLowerCase().includes(shopQuery));});
      customs.forEach(p=>{
        const el=document.createElement("article");el.className="ks-card ks-wide";el.dataset.ksCustom=p.id;
        el.dataset.category=p.cat||p.category||"Other";
        el.innerHTML=`<div class="ks-photo">${p.img?`<img src="${p.img}" alt="" loading="lazy">`:`<span>${p.icon||"🛍️"}</span>`}<em>#ad</em></div><strong></strong><div class="ks-price">$${Number(p.price).toFixed(2)}</div><div class="ks-meta">${p.sold?Number(p.sold).toLocaleString()+" sold · ":""}${escapeHtml(p.cond||"New")} · ${escapeHtml(el.dataset.category)}</div><div class="ks-meta">${escapeHtml(p.store||"Shop")}</div>`;
        el.querySelector("strong").textContent=p.title;
        const row=document.createElement("div");row.className="ks-row";
        const buy=document.createElement("a");buy.className="ks-buy";buy.textContent="Buy now";buy.href=p.url;buy.target="_blank";buy.rel="noopener sponsored";
        const add=document.createElement("button");add.type="button";add.textContent="🛒 Add to cart";add.dataset.ksAdd=p.id;
        row.append(buy,add);el.appendChild(row);grid.prepend(el);});
    }
    if(window.ksApplyShopFilter)window.ksApplyShopFilter(shopCategory,shopQuery);
  };
  if(!$("#shopView")?.hidden)renderShop();
  console.info("KwikTok v133 — Shop search live + exact category filters (All/Beauty/Fashion/Electronics/Home/Music/Food/Other), empty category shows No products yet.");
})();

/* ===== v134 own-product checkout inside KwikTok =====
   Seller/own products: in-app checkout, shipping+billing address,
   PayPal/card via PayPal secure checkout (never raw card in app),
   order saved paid-pending-verification until backend webhook.
   Affiliate (eBay/Amazon) items stay separate, direct retailer checkout. */
(function(){
  const sellerLines=()=>cart.map(l=>({line:l,p:allProducts().find(x=>x.id===l.productId)})).filter(x=>x.p);
  const affLines=()=>{try{return JSON.parse(localStorage.getItem("kwiktok:ksCart")||"[]")}catch(e){return[]}};
  const storeName=u=>/temu\./i.test(u||"")?"Temu":/amazon\./i.test(u||"")?"Amazon":/ebay\./i.test(u||"")?"eBay":"retailer";
  function totals(){let sub=0,ship=0;sellerLines().forEach(({line,p})=>{sub+=p.price*line.qty;ship+=(p.shippingCost||0)});return{sub,ship,total:sub+ship}}
  function renderMixed(){
    const box=$("#cartList");if(!box)return;
    const s=sellerLines(),a=affLines();
    // remove affiliate box injected by earlier renders, rebuild clean sections
    box.querySelector("#ksCartBox")?.remove();
    if(a.length){
      const wrap=document.createElement("div");wrap.id="ksAffCart";
      wrap.innerHTML="<h4>🛍️ Affiliate deals #ad — checkout on the retailer</h4><p class='muted small'>You pay the retailer, they ship it.</p>";
      a.forEach(line=>{
        const row=document.createElement("div");row.className="cart-row";
        const lab=document.createElement("span");lab.textContent=`${line.title} · ${money(line.price)} × ${line.qty||1} ${line.cond?"· "+line.cond:""}`;
        const buy=document.createElement("a");buy.className="ks-buy";buy.textContent="Checkout on "+storeName(line.url);buy.href=line.url;buy.target="_blank";buy.rel="noopener sponsored";
        const rem=document.createElement("button");rem.type="button";rem.textContent="🗑";rem.title="Remove";
        rem.onclick=()=>{const c=affLines().filter(x=>x.id!==line.id);localStorage.setItem("kwiktok:ksCart",JSON.stringify(c));renderShop();};
        row.append(lab,buy,rem);wrap.appendChild(row);});
      box.appendChild(wrap);
    }
    if(s.length){
      const head=document.createElement("h4");head.textContent="🏪 KwikTok seller products — checkout inside KwikTok";
      box.prepend(head);
    }
    const t=totals();
    const tot=$("#cartTotals");
    if(tot)tot.textContent=(s.length?`KwikTok products: Subtotal ${money(t.sub)} · Shipping ${money(t.ship)} · Total ${money(t.total)}`:"")+(a.length?(s.length?"  ·  ":"")+`Affiliate items paid on ${storeName(a[0].url)}`:"");
    const btn=$("#shopPanel-cart button.primary");
    if(btn){btn.disabled=!(s.length||a.length);
      btn.textContent=s.length?"🔒 Checkout inside KwikTok":(a.length?"Checkout on "+storeName(a[0].url)+" 🛍️":"Checkout");
      btn.onclick=()=>{if(s.length)openCheckout();else if(a.length)window.open(a[0].url,"_blank","noopener")};}
    const count=cart.reduce((n,c)=>n+c.qty,0)+a.reduce((n,c)=>n+(c.qty||1),0);
    const tab=$("#cartTabLabel");if(tab)tab.textContent="🛒 Cart"+(count?" ("+count+")":"");
  }
  function field(id,label,type,ph,req){return `<label>${label}${req?" *":""}<input id="${id}" type="${type||"text"}" placeholder="${ph||""}" autocomplete="on"></label>`}
  function addrFields(p){
    return field(p+"Name","Full name","text","Your name",1)+field(p+"Address","Street address","text","123 Main St",1)+
    field(p+"City","City","text","Miami",1)+field(p+"State","State / region","text","FL",1)+
    field(p+"Zip","ZIP / postal code","text","33101",1)+field(p+"Country","Country","text","United States",1);}
  function readAddr(p){const g=id=>($("#"+p+id)?.value||"").trim();
    return{name:g("Name"),address:g("Address"),city:g("City"),state:g("State"),zip:g("Zip"),country:g("Country")};}
  function validAddr(a){return a.name.length>1&&a.address.length>3&&a.city&&a.state&&a.zip.length>=3&&a.country}
  function openCheckout(){
    document.querySelector("#ksCheckout")?.remove();
    const s=sellerLines();if(!s.length){toast("Your KwikTok cart is empty.");return}
    const t=totals();
    const o=document.createElement("div");o.id="ksCheckout";o.className="ks-detail-overlay";
    o.innerHTML=`<div class="ks-detail-card" role="dialog" aria-label="KwikTok checkout">
      <button type="button" class="ks-close" aria-label="Close">✕</button>
      <h3>🔒 KwikTok Checkout</h3>
      <p class="muted small">Seller products only. Pay securely with PayPal or card on PayPal's secure checkout — KwikTok never sees or stores your card.</p>
      <h4>Order summary</h4>
      ${s.map(({line,p})=>`<div class="cart-row"><span>${escapeHtml(p.title)} × ${line.qty}</span><strong>${money(p.price*line.qty)}</strong></div>`).join("")}
      <p>Subtotal ${money(t.sub)} · Shipping ${money(t.ship)} · <strong>Total ${money(t.total)}</strong></p>
      <h4>📦 Shipping address</h4>
      ${field("coEmail","Email","email","you@email.com",1)}${field("coPhone","Phone","tel","+1 555 000 1234",1)}
      ${addrFields("ship")}
      <label class="muted small"><input type="checkbox" id="billSame" checked> Billing address same as shipping</label>
      <div id="billFields" hidden><h4>🧾 Billing address</h4>${addrFields("bill")}</div>
      <p class="muted small" id="coStatus"></p>
      <div id="coPayPal"></div>
      <button type="button" id="coValidate" class="primary big">Continue to secure payment</button>
      </div>`;
    document.body.appendChild(o);
    o.querySelector(".ks-close").onclick=()=>o.remove();
    o.addEventListener("click",e=>{if(e.target===o)o.remove()});
    o.querySelector("#billSame").onchange=e=>{o.querySelector("#billFields").hidden=e.target.checked};
    const status=o.querySelector("#coStatus");
    function validate(){
      const email=$("#coEmail").value.trim(),phone=$("#coPhone").value.trim();
      const ship=readAddr("ship");
      const bill=$("#billSame").checked?ship:readAddr("bill");
      if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)){status.textContent="⚠️ Enter a valid email.";$("#coEmail").focus();return null}
      if(phone.replace(/\D/g,"").length<7){status.textContent="⚠️ Enter a valid phone.";$("#coPhone").focus();return null}
      if(!validAddr(ship)){status.textContent="⚠️ Complete every shipping address field.";return null}
      if(!validAddr(bill)){status.textContent="⚠️ Complete every billing address field.";return null}
      status.textContent="✅ Address complete — pay securely below.";
      return{email,phone,ship,bill};
    }
    o.querySelector("#coValidate").onclick=()=>{
      const v=validate();if(!v)return;
      const clientId=(window.KWIKTOK_OAUTH||{}).paypalClientId||"";
      if(!clientId){status.textContent="⚠️ PayPal setup needed before payment can open. Nothing charged.";return}
      status.textContent="Loading secure PayPal / card checkout…";
      const load=window.paypal&&window.paypal.Buttons?Promise.resolve(window.paypal):new Promise((res,rej)=>{
        const sc=document.createElement("script");
        sc.src="https://www.paypal.com/sdk/js?client-id="+encodeURIComponent(clientId)+"&currency=USD&intent=capture";
        sc.onload=()=>res(window.paypal);sc.onerror=rej;document.head.appendChild(sc);});
      load.then(paypal=>{
        const holder=o.querySelector("#coPayPal");holder.innerHTML="";
        paypal.Buttons({
          style:{layout:"vertical",shape:"pill",label:"paypal"},
          onClick:(data,actions)=>validate()?actions.resolve():actions.reject(),
          createOrder:(data,actions)=>{const vv=validate();const tt=totals();
            return actions.order.create({purchase_units:[{amount:{value:tt.total.toFixed(2),currency_code:"USD"},
              description:"KwikTok Shop order",
              shipping:{name:{full_name:vv.ship.name},address:{address_line_1:vv.ship.address,admin_area_2:vv.ship.city,admin_area_1:vv.ship.state,postal_code:vv.ship.zip,country_code:"US"}}}]});},
          onApprove:async(data,actions)=>{
            status.textContent="Payment approved — confirming with PayPal…";
            try{
              const details=await actions.order.capture();
              const vv=validate();const tt=totals();
              const order={id:"KT-"+Date.now().toString(36).toUpperCase(),
                items:sellerLines().map(({line,p})=>({productId:p.id,title:p.title,price:p.price,qty:line.qty,sellerId:p.sellerId||null})),
                subtotal:tt.sub,shippingCost:tt.ship,total:tt.total,
                email:vv.email,phone:vv.phone,shippingAddress:vv.ship,billingAddress:vv.bill,
                paypalOrderId:details.id||data.orderID,status:"paid-pending-verification",createdAt:new Date().toISOString()};
              const orders=store.get("orders",[]);orders.unshift(order);store.set("orders",orders);
              if(window.kwiktokSupabase){try{await kwiktokSupabase.from("shop_orders").insert({id:order.id,items:order.items,total:order.total,email:order.email,phone:order.phone,shipping_address:order.shippingAddress,billing_address:order.billingAddress,paypal_order_id:order.paypalOrderId,status:order.status})}catch(e){}}
              cart=[];store.set("cart",cart);
              status.textContent="✅ Payment received. Order "+order.id+" saved — pending payment verification. Seller will ship to your address after verification.";
              toast("✅ Order "+order.id+" received — pending verification.");
              renderShop();renderOrders();
            }catch(e){status.textContent="⚠️ PayPal could not confirm this payment. No order saved. Check PayPal before trying again."}
          },
          onCancel:()=>{status.textContent="Checkout cancelled — nothing was charged."},
          onError:()=>{status.textContent="⚠️ Checkout error — nothing was charged by KwikTok. Try again."}
        }).render(holder);
        o.querySelector("#coValidate").hidden=true;
      }).catch(()=>{status.textContent="⚠️ Could not load PayPal checkout. Nothing was charged."});
    };
  }
  function renderOrders(){
    const panel=$("#shopPanel-orders");if(!panel)return;
    const orders=store.get("orders",[]);
    const mine=orders.filter(o=>o.items.some(i=>!i.sellerId||(window.authUser&&i.sellerId===authUser.id)||allProducts().some(p=>p.id===i.productId&&(p.mine||(authUser&&p.sellerId===authUser.id)))));
    panel.innerHTML="<h3>📦 Your orders</h3>"+(orders.length?orders.map(o=>
      `<div class="cart-row"><span><strong>${escapeHtml(o.id)}</strong> · ${o.items.map(i=>escapeHtml(i.title)+" × "+i.qty).join(", ")}<br><span class="muted small">${escapeHtml(o.status)} · Ship to ${escapeHtml(o.shippingAddress.name)}, ${escapeHtml(o.shippingAddress.address)}, ${escapeHtml(o.shippingAddress.city)} ${escapeHtml(o.shippingAddress.zip)}</span></span><strong>${money(o.total)}</strong></div>`).join("")
      :'<p class="muted">No orders yet — your purchases will appear here. Happy shopping! 🛍️</p>')
      +(mine.length?'<h3>🏪 Orders to ship (seller)</h3>'+mine.map(o=>
      `<div class="cart-row"><span><strong>${escapeHtml(o.id)}</strong> · ${o.items.map(i=>escapeHtml(i.title)+" × "+i.qty).join(", ")}<br><span class="muted small">Ship to ${escapeHtml(o.shippingAddress.name)}, ${escapeHtml(o.shippingAddress.address)}, ${escapeHtml(o.shippingAddress.city)}, ${escapeHtml(o.shippingAddress.state)} ${escapeHtml(o.shippingAddress.zip)}, ${escapeHtml(o.shippingAddress.country)} · ${escapeHtml(o.phone)} · ${escapeHtml(o.email)} · ${escapeHtml(o.status)}</span></span></div>`).join(""):"");
  }
  const prev=renderShop;
  renderShop=function(){prev();renderMixed();renderOrders();};
  window.ksOpenCheckout=openCheckout;
  if(!$("#shopView")?.hidden)renderShop();
  console.info("KwikTok v135 — own-product in-app checkout (shipping/billing, PayPal/card secure, order pending verification, seller ship list); affiliate eBay/Amazon separate direct checkout; mixed cart sections.");
})();

console.info("KwikTok v135 — Shop adds 10 Temu products with real photos, exact categories/search, direct Temu checkout, small #ad.");

/* ===== v136 Davincci fixes: inbox read-all, Discover people visible,
   profile clicks everywhere, own gallery large ⋯ menu ===== */
(function(){
  const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  /* --- 1+3 Inbox: opening/refreshing marks ALL read, badges clear --- */
  let marking=false;
  async function markAllRead(){
    if(marking)return; marking=true;
    try{
      try{localNotifs.forEach(n=>n.read=true);store.set("notifications",localNotifs);}catch{}
      try{announcementNotifs.forEach(n=>n.read=true);store.set("announcementInbox",announcementNotifs);}catch{}
      try{remoteNotifs.forEach(n=>n.read=true);}catch{}
      store.set("chatUnread",{});
      if(kwiktokSupabase&&authUser){
        try{await kwiktokSupabase.from("notifications").update({is_read:true}).eq("user_id",authUser.id).eq("is_read",false);}catch{}
        try{await kwiktokSupabase.from("messages").update({read_at:new Date().toISOString()}).eq("receiver_id",authUser.id).is("read_at",null);}catch{}
      }
    }finally{marking=false;try{updateInboxBadge();}catch{}
      document.querySelectorAll("#inboxBadge,#notifBadge").forEach(b=>{b.textContent="0";b.hidden=true;});
      document.querySelectorAll("#inboxView .unread").forEach(el=>el.classList.remove("unread"));
      document.querySelectorAll("#inboxView .unread-dot").forEach(el=>el.remove());}
  }
  window.kwiktokMarkAllRead=markAllRead;
  const renderInbox136=renderInbox;
  renderInbox=async function(){
    await markAllRead();
    const r=await renderInbox136();
    await markAllRead();
    const mb=$("#notifMarkRead"); if(mb)mb.hidden=false;
    return r;
  };
  $("#notifMarkRead")?.addEventListener("click",async()=>{await markAllRead();renderInbox();toast("All messages marked read ✓");});
  document.addEventListener("visibilitychange",()=>{if(!document.hidden&&!$("#inboxView")?.hidden)renderInbox();});
  /* inbox buttons: delegated fallback so tabs/chips always respond */
  $("#inboxView")?.addEventListener("click",e=>{
    const b=e.target.closest("[data-inbox-main],[data-inbox-chip]"); if(!b)return;
    setTimeout(()=>{const mb=$("#notifMarkRead");if(mb)mb.hidden=false;},0);
  },true);
  /* --- 4 Profile click anywhere --- */
  window.openPersonProfile=function(p){
    if(!p)return;
    if(authUser&&p.id===authUser.id){showView("profile");return;}
    openCreatorProfile({author:p.username||String(p.handle||"").replace(/^@/,""),name:p.name,authorId:p.id,avatarUrl:p.avatarUrl||"",role:p.role});
  };
  /* conversation rows: avatar/name opens profile, rest opens chat */
  document.addEventListener("click",e=>{
    const av=e.target.closest("#conversationList .avatar, #conversationList strong, .inbox-card .inbox-avatar-wrap, .people-row .avatar, .people-row .who-name, #searchPeople .avatar, #searchPeople strong");
    if(!av)return;
    const row=av.closest("li"); const name=(row?.querySelector("strong")?.textContent||"").trim();
    const p=PEOPLE.find(x=>x.name===name||name.startsWith(x.name));
    if(p){e.preventDefault();e.stopPropagation();window.openPersonProfile(p);}
  },true);
  const chatHead=$("#chatAvatar"),chatNameEl=$("#chatName");
  [chatHead,chatNameEl].forEach(el=>{if(el){el.style.cursor="pointer";el.addEventListener("click",()=>{if(chatPeer)window.openPersonProfile(chatPeer);});}});
  /* --- 2 Discover people --- */
  function followBtn(p){
    const b=document.createElement("button");b.type="button";b.className="follow-back discover-follow";
    const sync=()=>{const on=follows.has(p.id)||follows.has(p.username);
      b.textContent=on?"Following":(followersSet.has(p.id)?"Follow back":"Follow");
      b.classList.toggle("following",on);};
    sync();
    b.addEventListener("click",e=>{e.stopPropagation();requireSignIn(async()=>{
      const on=follows.has(p.id)||follows.has(p.username); b.disabled=true;
      try{
        if(kwiktokSupabase&&authUser&&isUuid(p.id)){
          const q=on?kwiktokSupabase.from("follows").delete().eq("follower_id",authUser.id).eq("following_id",p.id)
                    :kwiktokSupabase.from("follows").insert({follower_id:authUser.id,following_id:p.id});
          const {error}=await q; if(error)throw error;
        }
        if(on){follows.delete(p.id);follows.delete(p.username);}else{follows.add(p.id);follows.add(p.username);}
        store.set("follows",[...follows]); sync();
        toast(on?("Unfollowed "+p.name):("Following "+p.name+" ✓"));
      }catch(err){toast("Follow failed: "+(err.message||err));}
      finally{b.disabled=false;}
    });});
    return b;
  }
  function personRow(p){
    const li=document.createElement("li");li.className="people-row discover-person";
    const left=document.createElement("button");left.type="button";left.className="discover-person-main";
    left.innerHTML=`<span class="avatar" style="display:inline-flex;width:46px;height:46px;${p.avatarUrl?`background-image:url(${esc(p.avatarUrl)});background-size:cover`:""}">${p.avatarUrl?"":esc((p.name||"?")[0])}</span><span class="discover-person-txt"><strong></strong><span class="muted small"></span></span>`;
    left.querySelector("strong").textContent=p.name;
    left.querySelector(".muted").textContent=p.handle||("@"+p.username);
    left.addEventListener("click",()=>window.openPersonProfile(p));
    li.append(left,followBtn(p)); return li;
  }
  async function renderDiscoverPeople(){
    const box=$("#searchPeople"); if(!box||$("#discoverView")?.hidden)return;
    const q=($("#searchInput")?.value||"").trim().toLowerCase();
    await loadPeople();
    let rows=PEOPLE.filter(p=>!q||(p.name+" "+p.username).toLowerCase().includes(q.replace(/^#/,"")));
    if(q.length>=2&&kwiktokSupabase){
      try{const {data}=await kwiktokSupabase.from("profiles").select("id,username,display_name,avatar_url")
        .or(`username.ilike.%${q.replace(/[%_,()\\]/g,"")}%,display_name.ilike.%${q.replace(/[%_,()\\]/g,"")}%`).limit(30);
        (data||[]).filter(x=>x.id!==authUser?.id).forEach(x=>{if(!rows.some(p=>p.id===x.id))
          rows.push({id:x.id,name:x.display_name||x.username,username:x.username,avatarUrl:x.avatar_url||"",handle:"@"+x.username});});
      }catch{}
    }
    box.innerHTML=`<li class="discover-people-head"><strong>Discover people</strong><span class="muted small">Tap a person to see their profile</span></li>`;
    if(!rows.length){box.insertAdjacentHTML("beforeend",'<li class="muted">No people found. Try another name.</li>');return;}
    rows.slice(0,50).forEach(p=>box.appendChild(personRow(p)));
  }
  const renderDiscover136=renderDiscover;
  renderDiscover=function(){renderDiscover136();renderDiscoverPeople();};
  /* People screen: Discover tab first */
  const peopleTabs=document.querySelector("#peopleView .profile-tabs");
  if(peopleTabs&&!peopleTabs.querySelector('[data-people="discover"]')){
    const b=document.createElement("button");b.className="ptab";b.dataset.people="discover";b.textContent="Discover";
    peopleTabs.prepend(b);
    b.addEventListener("click",()=>renderPeople("discover"));
    const h=document.querySelector("#peopleView h2"); if(h)h.textContent="Discover people";
    if(!$("#discoverPeopleSearch")){
      const inp=document.createElement("input");inp.type="search";inp.id="discoverPeopleSearch";
      inp.placeholder="Search people";inp.setAttribute("aria-label","Search people");
      peopleTabs.before(inp);
      inp.addEventListener("input",()=>{if(peopleTab==="discover")renderPeople("discover");});
    }
  }
  const renderPeople136=renderPeople;
  renderPeople=async function(tab){
    if(tab!=="discover")return renderPeople136(tab);
    peopleTab="discover";
    document.querySelectorAll("[data-people]").forEach(b=>b.classList.toggle("active",b.dataset.people==="discover"));
    const list=$("#peopleList"); list.innerHTML='<li class="muted">Loading people…</li>';
    await loadPeople();
    const q=($("#discoverPeopleSearch")?.value||"").trim().toLowerCase();
    let rows=PEOPLE.filter(p=>!q||(p.name+" "+p.username).toLowerCase().includes(q));
    if(q.length>=2&&kwiktokSupabase){
      try{const {data}=await kwiktokSupabase.from("profiles").select("id,username,display_name,avatar_url")
        .or(`username.ilike.%${q.replace(/[%_,()\\]/g,"")}%,display_name.ilike.%${q.replace(/[%_,()\\]/g,"")}%`).limit(30);
        (data||[]).filter(x=>x.id!==authUser?.id).forEach(x=>{if(!rows.some(p=>p.id===x.id))
          rows.push({id:x.id,name:x.display_name||x.username,username:x.username,avatarUrl:x.avatar_url||"",handle:"@"+x.username});});
      }catch{}
    }
    list.innerHTML=rows.length?"":'<li class="muted">No people found.</li>';
    rows.slice(0,50).forEach(p=>list.appendChild(personRow(p)));
  };
  /* bottom Friends -> Discover people (Friends list still inside) */
  const friendsBtn=document.querySelector('#bottomNav button[data-view="people"]');
  if(friendsBtn){const s=friendsBtn.querySelector("span:last-child");if(s)s.textContent="Discover";
    friendsBtn.addEventListener("click",()=>setTimeout(()=>renderPeople("discover"),0));}
  /* top Discover tab visible: move after Community */
  const discTab=$("#tabDiscoverTop"),commTab=$("#tabCommunity");
  if(discTab&&commTab)commTab.after(discTab);
  /* --- 5 Own gallery large ⋯ on every own video --- */
  function ownMenu(v){
    document.querySelector(".pk-sheet")?.remove();
    const wrap=document.createElement("div");wrap.className="pk-sheet";
    wrap.innerHTML=`<div class="pk-sheet-card">
      <button data-a="pin">${pinnedVideo===v.id?"Unpin from profile":"Pin to profile"}</button>
      <button data-a="vis">${v.private?"Make public":"Hide / Make private"}</button>
      <button data-a="edit">Edit video details</button>
      <button data-a="del" class="danger">Delete</button>
      <button data-a="cancel">Cancel</button></div>`;
    document.body.appendChild(wrap);
    wrap.addEventListener("click",async e=>{
      const a=e.target.dataset?.a; if(!a&&e.target!==wrap)return; wrap.remove();
      if(a==="pin"){pinnedVideo=pinnedVideo===v.id?null:v.id;store.set("pinnedVideo",pinnedVideo);
        toast(pinnedVideo?"Pinned to your profile":"Unpinned.");renderProfileGrid();}
      if(a==="vis"){
        const makePrivate=!v.private;
        if(isUuid(v.id)){
          if(!authUser||!kwiktokSupabase)return toast("Sign in to change this video.");
          const {data,error}=await kwiktokSupabase.from("videos").update({visibility:makePrivate?"private":"public"})
            .eq("id",v.id).eq("author_id",authUser.id).select("id");
          if(error)return toast("Could not update: "+error.message);
          if(!data?.length)return toast("Could not update — video not found on your account.");
        }
        v.private=makePrivate;
        try{localVideos.forEach(x=>{if(x.id===v.id)x.private=makePrivate;});
          store.set("localVideos",localVideos.filter(x=>!String(x.src).startsWith("blob:")));}catch{}
        toast(makePrivate?"Video is private 🔒 Only you can see it.":"Video is public 🌍");
        renderProfileGrid();renderFeed();refreshUser();
      }
      if(a==="edit"){const t=prompt("Video caption",v.caption||"");if(t===null)return;
        if(isUuid(v.id)&&kwiktokSupabase&&authUser){
          const {error}=await kwiktokSupabase.from("videos").update({caption:t,title:t}).eq("id",v.id).eq("author_id",authUser.id);
          toast(error?"Edit failed: "+error.message:"Caption updated ✓");}
        v.caption=t;renderProfileGrid();}
      if(a==="del"){await window.deleteOwnVideo(v);renderProfileGrid();refreshUser();}
    });
  }
  const tile136=tile;
  tile=function(v,opts={}){
    const b=tile136(v,opts);
    b.querySelectorAll(".pk-tile-menu").forEach(d=>d.remove());
    if(window.isOwnVideo&&window.isOwnVideo(v)){
      const dots=document.createElement("span");dots.className="pk-tile-menu pk-tile-menu-lg";dots.textContent="⋯";
      dots.setAttribute("role","button");dots.setAttribute("aria-label","Video options: pin, private, edit, delete");
      dots.addEventListener("click",e=>{e.stopPropagation();e.preventDefault();ownMenu(v);});
      b.appendChild(dots);
    }
    return b;
  };
  console.info("KwikTok v136 — inbox opening/refresh marks all read + badges clear, Discover people visible (top tab + bottom Discover + People Discover tab, search, follow/follow back backend), profile tap opens profile everywhere, own gallery large ⋯ Pin/Private/Edit/Delete owner-only.");
})();

/* ===== v137 bright video covers + guaranteed own-gallery ⋯ =====
   Root causes: tiles sought to 0.1s (often black/fade) under a dark
   shade with no cover image; ⋯ depended on auth state at render time,
   so tiles built before sign-in settled never got one. Fix: capture a
   real bright frame (try 25/50/75%, skip dark frames) as an <img>
   cover cached on-device, readable title+views, and a decorator that
   re-checks profile tiles whenever they appear / auth settles. */
(function(){
  const coverCache=new Map();
  function brightness(ctx,w,h){try{const d=ctx.getImageData(0,0,w,h).data;let s=0,n=0;
    for(let i=0;i<d.length;i+=40){s+=d[i]*.3+d[i+1]*.59+d[i+2]*.11;n++;}return n?s/n:0;}catch{return 999;}}
  function captureCover(v,img,tileEl){
    const key="kt-cover-"+v.id;
    const cached=coverCache.get(v.id)||(()=>{try{return localStorage.getItem(key);}catch{return null;}})();
    if(cached){img.src=cached;tileEl.classList.add("has-cover");return;}
    if(v.poster||v.thumbnail||v.cover){img.src=v.poster||v.thumbnail||v.cover;tileEl.classList.add("has-cover");return;}
    if(!v.src)return;
    const vid=document.createElement("video");
    vid.muted=true;vid.playsInline=true;vid.preload="auto";vid.crossOrigin="anonymous";
    let tries=0;const fracs=[.25,.5,.75,.12];
    const seek=()=>{try{const d=vid.duration||0;
      vid.currentTime=d&&isFinite(d)?Math.max(.4,Math.min(d*fracs[tries],d-.1)):1.2;}catch{}};
    vid.addEventListener("loadedmetadata",seek);
    vid.addEventListener("seeked",()=>{
      try{
        const w=360,h=Math.max(200,Math.round(360*(vid.videoHeight||640)/(vid.videoWidth||360)));
        const c=document.createElement("canvas");c.width=w;c.height=h;
        const ctx=c.getContext("2d");ctx.filter="brightness(1.12) saturate(1.08)";
        ctx.drawImage(vid,0,0,w,h);
        if(brightness(ctx,w,h)<28&&tries<fracs.length-1){tries++;seek();return;}
        const url=c.toDataURL("image/jpeg",.72);
        coverCache.set(v.id,url);img.src=url;tileEl.classList.add("has-cover");
        try{localStorage.setItem(key,url);}catch{}
      }catch{
        // CORS-tainted: fall back to the tile's own <video> brightened, seeked past black intro
        const tv=tileEl.querySelector("video");
        if(tv){tv.style.filter="brightness(1.18) saturate(1.1)";
          const go=()=>{try{tv.currentTime=Math.min(1.5,(tv.duration||3)/3);}catch{}};
          if(tv.readyState>=1)go();else tv.addEventListener("loadedmetadata",go,{once:true});}
        tileEl.classList.add("has-cover");
      }
      vid.removeAttribute("src");vid.load();
    });
    vid.addEventListener("error",()=>{tileEl.classList.remove("has-cover");
      const tv=tileEl.querySelector("video");
      if(tv){tv.style.opacity="1";tv.style.filter="brightness(1.18) saturate(1.1)";
        const go=()=>{try{tv.currentTime=Math.min(1.5,(tv.duration||3)/3);}catch{}};
        if(tv.readyState>=1)go();else tv.addEventListener("loadedmetadata",go,{once:true});}},{once:true});
    vid.src=v.src;
  }
  function menu137(v){
    if(window.openOwnVideoMenu)return window.openOwnVideoMenu(v);
  }
  function decorateTile(b,v,forceOwn){
    if(!b||!v)return;
    b.classList.add("pk-tile137");
    if(!b.querySelector(".pk-tile-cover")){
      const img=document.createElement("img");img.className="pk-tile-cover";img.alt="";
      img.loading="lazy";b.prepend(img);captureCover(v,img,b);
    }
    const realTitle=cleanVideoCaption(v.caption||v.title);
    let t=b.querySelector(".pk-tile-title");
    if(realTitle){ if(!t){t=document.createElement("span");t.className="pk-tile-title";b.appendChild(t);}
      t.textContent=realTitle.slice(0,60); }
    else if(t)t.remove();
    const own=forceOwn||(window.isOwnVideo&&window.isOwnVideo(v));
    let dots=b.querySelector(".pk-tile-menu");
    if(own&&!dots){
      dots=document.createElement("span");dots.className="pk-tile-menu pk-tile-menu-lg pk-tile-menu137";
      dots.textContent="⋯";dots.setAttribute("role","button");
      dots.setAttribute("aria-label","Video options: pin, private, edit, delete");
      dots.addEventListener("click",e=>{e.stopPropagation();e.preventDefault();menu137(v);});
      b.appendChild(dots);
    }else if(dots){dots.classList.add("pk-tile-menu137");}
  }
  const tilePrev=tile;
  tile=function(v,opts={}){const b=tilePrev(v,opts);decorateTile(b,v,false);return b;};
  function decorateProfile(){
    const grid=document.querySelector("#profileGrid");if(!grid)return;
    const ownTab=(typeof profileTab==="undefined")||profileTab==="videos"||profileTab==="private";
    let mine=[];try{mine=myVideos();}catch{}
    let all=[];try{all=allVideos();}catch{}
    grid.querySelectorAll(".tile").forEach(b=>{
      const id=b.dataset.vid;
      const v=mine.find(x=>String(x.id)===String(id))||all.find(x=>String(x.id)===String(id));
      if(v)decorateTile(b,v,ownTab&&mine.some(x=>String(x.id)===String(id)));
    });
  }
  const grid=document.querySelector("#profileGrid");
  if(grid)new MutationObserver(()=>decorateProfile()).observe(grid,{childList:true});
  [300,1000,2500,5000].forEach(ms=>setTimeout(decorateProfile,ms));
  document.addEventListener("click",e=>{
    if(e.target.closest&&e.target.closest('[data-view="profile"],#tabProfile,.ptab'))setTimeout(decorateProfile,350);
  },true);
  window.kwiktokDecorateProfileTiles=decorateProfile;
  console.info("KwikTok v137 — bright captured video covers + title/views on gallery tiles, guaranteed large ⋯ on every own gallery video (delete/private/pin/edit), link preview = premium K logo.");
})();

console.info("KwikTok v138 — Shop complete 30 products: Amazon 10 + eBay 10 + Temu 10, real product photos, #ad, direct checkout links, no duplicates.");

/* ===== v139 delete-owner fix + KwikTok watermark + highlights =====
   Root cause: gallery/menu ownership used handle + stale local "mine"
   flags (kept across account switches on the same phone), while the
   backend delete correctly requires author_id = signed-in auth uid.
   A video uploaded under Davincci's Manager account could show in his
   Founder gallery with a Delete menu, then backend returned 0 rows and
   the app said "not your video". Also the live DB may lack the
   own-videos-delete RLS policy (see schema.sql v139 block).
   Fix: strict ownership everywhere, fresh session + fresh row check
   before delete, true account message, RPC fallback, no fake success.
   Three-dot ONLY inside opened own video, never on gallery tiles.
   KwikTok logo watermark on tiles + playback. Highlights rebound. */
(function(){
  const norm=s=>String(s||"").trim().toLowerCase().replace(/^@/,"");
  function strictOwn(v){
    if(!v)return false;
    if(isUuid(v.id))return !!(authUser&&v.authorId&&String(v.authorId)===String(authUser.id));
    if(!v.mine)return false;
    if(v.authorId)return !!(authUser&&String(v.authorId)===String(authUser.id));
    const h=norm(user?.username);
    return !v.author||!h||norm(v.author)===h;
  }
  window.isOwnVideo=strictOwn;
  window.kwiktokStrictOwn=strictOwn;
  try{ myVideos=function(){return allVideos().filter(strictOwn);}; }catch{}
  function storagePath(src){try{const m="/storage/v1/object/public/videos/";const i=String(src||"").indexOf(m);
    return i<0?null:decodeURIComponent(String(src).slice(i+m.length).split("?")[0]);}catch{return null;}}
  function confirmDel(){return new Promise(res=>{
    const w=document.createElement("div");w.className="del-confirm";w.setAttribute("role","alertdialog");w.setAttribute("aria-modal","true");
    w.innerHTML='<div class="del-confirm-card"><h3>Delete video</h3><p>Are you sure you want to delete this video? This action cannot be undone.</p><div class="del-confirm-actions"><button type="button" class="del-cancel">Cancel</button><button type="button" class="del-go">Delete</button></div></div>';
    document.body.appendChild(w);const done=ok=>{w.remove();res(ok);};
    w.querySelector(".del-cancel").onclick=()=>done(false);
    w.querySelector(".del-go").onclick=()=>done(true);
    w.onclick=e=>{if(e.target===w)done(false);};});}
  window.deleteOwnVideo=async function(v){
    if(!v)return;
    if(!isUuid(v.id)){
      if(!strictOwn(v)){toast("You can only delete your own videos.");return;}
      if(!(await confirmDel()))return;
      localVideos=localVideos.filter(x=>x.id!==v.id);
      store.set("localVideos",localVideos.filter(x=>!String(x.src).startsWith("blob:")));
      remoteVideos=remoteVideos.filter(x=>x.id!==v.id);
      if(pinnedVideo===v.id){pinnedVideo=null;store.set("pinnedVideo",null);}
      liked.delete(v.id);savedVideos.delete(v.id);
      document.querySelector(".pk-viewer")?.remove();
      renderFeed();renderProfileGrid();refreshUser();toast("Video deleted.");return;
    }
    if(!kwiktokSupabase){toast("Sign in to delete this video.");return;}
    // Fresh session: a stale/expired token makes RLS return 0 rows.
    try{const {data}=await kwiktokSupabase.auth.getSession();
      if(data?.session?.user)authUser=data.session.user;}catch{}
    if(!authUser){toast("Sign in again to delete this video.");return;}
    // Fresh row: verify true owner from backend, not stale gallery data.
    let row=null;
    try{const {data,error}=await kwiktokSupabase.from("videos")
      .select("id,author_id,video_url").eq("id",v.id).maybeSingle();
      if(error)throw error;row=data;}catch(e){toast("Delete failed: "+(e.message||e));return;}
    if(!row){ // already gone backend: clean local copy only
      remoteVideos=remoteVideos.filter(x=>x.id!==v.id);localVideos=localVideos.filter(x=>x.id!==v.id);
      document.querySelector(".pk-viewer")?.remove();renderFeed();renderProfileGrid();refreshUser();
      toast("Video deleted.");return;}
    if(String(row.author_id)!==String(authUser.id)){
      let who=v.author||"another account";
      try{const {data:p}=await kwiktokSupabase.from("profiles").select("username").eq("id",row.author_id).maybeSingle();
        if(p?.username)who=p.username;}catch{}
      toast("This video is on @"+who+". Sign in to that account to delete it.");return;}
    if(!(await confirmDel()))return;
    try{
      let {data,error}=await kwiktokSupabase.from("videos").delete()
        .eq("id",v.id).eq("author_id",authUser.id).select("id");
      if(error)throw error;
      if(!data||!data.length){
        const rpc=await kwiktokSupabase.rpc("delete_own_video",{p_video_id:v.id});
        if(rpc.error)throw new Error("backend delete policy missing — run the v139 SQL in Supabase ("+(rpc.error.message||rpc.error)+")");
        if(!rpc.data)throw new Error("backend did not delete the video");
      }
      const path=storagePath(row.video_url||v.src);
      if(path&&path.split("/")[0]===String(authUser.id)){
        try{await kwiktokSupabase.storage.from("videos").remove([path]);}catch{}}
      remoteVideos=remoteVideos.filter(x=>x.id!==v.id);
      localVideos=localVideos.filter(x=>x.id!==v.id);
      store.set("localVideos",localVideos.filter(x=>!String(x.src).startsWith("blob:")));
      if(pinnedVideo===v.id){pinnedVideo=null;store.set("pinnedVideo",null);}
      liked.delete(v.id);savedVideos.delete(v.id);
      store.set("liked",[...liked]);store.set("savedVideos",[...savedVideos]);
      document.querySelector(".pk-viewer")?.remove();
      const sheet=$("#shareSheet");if(sheet)sheet.hidden=true;
      renderFeed();renderProfileGrid();refreshUser();toast("Video deleted.");
    }catch(e){toast("Delete failed: "+(e.message||e));}
  };
  /* --- own-video menu, opened video only --- */
  function ownMenu139(v){
    document.querySelector(".pk-sheet")?.remove();
    const wrap=document.createElement("div");wrap.className="pk-sheet";
    wrap.innerHTML=`<div class="pk-sheet-card">
      <button data-a="pin">${pinnedVideo===v.id?"Unpin from profile":"Pin to profile"}</button>
      <button data-a="edit">Edit video details</button>
      <button data-a="vis">${v.private?"Make public":"Hide / Make private"}</button>
      <button data-a="del" class="danger">Delete</button>
      <button data-a="cancel">Cancel</button></div>`;
    document.body.appendChild(wrap);
    wrap.addEventListener("click",async e=>{
      const a=e.target.dataset?.a;if(!a&&e.target!==wrap)return;wrap.remove();
      if(a==="pin"){pinnedVideo=pinnedVideo===v.id?null:v.id;store.set("pinnedVideo",pinnedVideo);
        toast(pinnedVideo?"Pinned to your profile":"Unpinned.");renderProfileGrid();}
      if(a==="vis"){const makePrivate=!v.private;
        if(isUuid(v.id)){if(!authUser||!kwiktokSupabase)return toast("Sign in to change this video.");
          const {data,error}=await kwiktokSupabase.from("videos")
            .update({visibility:makePrivate?"private":"public"})
            .eq("id",v.id).eq("author_id",authUser.id).select("id");
          if(error)return toast("Could not update: "+error.message);
          if(!data?.length)return toast("Could not update — this video is on another account.");}
        v.private=makePrivate;toast(makePrivate?"Video is private 🔒":"Video is public 🌍");
        renderProfileGrid();renderFeed();refreshUser();}
      if(a==="edit"){const t=prompt("Video caption",v.caption||"");if(t===null)return;
        if(isUuid(v.id)&&kwiktokSupabase&&authUser){
          const {data,error}=await kwiktokSupabase.from("videos").update({caption:t,title:t})
            .eq("id",v.id).eq("author_id",authUser.id).select("id");
          if(error)return toast("Edit failed: "+error.message);
          if(!data?.length)return toast("Edit failed — this video is on another account.");}
        v.caption=t;renderProfileGrid();toast("Caption updated ✓");}
      if(a==="del")await window.deleteOwnVideo(v);
    });
  }
  window.openOwnVideoMenu=ownMenu139;
  /* --- KwikTok watermark + tile/viewer decoration --- */
  function watermark(el){ /* v145: no KwikTok watermark on videos */
    if(el)el.querySelectorAll(".kt-watermark").forEach(w=>w.remove()); }
  function decorate139(root){
    (root||document).querySelectorAll?.(".tile").forEach(b=>{
      b.querySelectorAll(".pk-tile-menu,.del-btn").forEach(d=>d.remove());
      watermark(b,"kt-wm-tile");});
    (root||document).querySelectorAll?.(".pk-viewer .card").forEach(card=>{
      watermark(card,"kt-wm-play");
      const v=allVideos().find(x=>String(x.id)===String(card.dataset.id));
      let dots=card.querySelector(".pk-viewer-menu139");
      if(card.querySelector(".pk-viewer-menu140")){if(dots)dots.remove();return;}
      if(v&&strictOwn(v)){
        if(!dots){dots=document.createElement("button");dots.type="button";
          dots.className="pk-viewer-menu pk-viewer-menu139";dots.textContent="⋯";
          dots.setAttribute("aria-label","Video options: pin, edit, private, delete");
          dots.addEventListener("click",e=>{e.stopPropagation();e.preventDefault();ownMenu139(v);});
          card.appendChild(dots);}
      }else if(dots)dots.remove();
    });
    (root||document).querySelectorAll?.("#feed .card").forEach(card=>watermark(card,"kt-wm-play"));
  }
  new MutationObserver(()=>decorate139(document)).observe(document.body,{childList:true,subtree:true});
  [200,800,2000,4500].forEach(ms=>setTimeout(()=>decorate139(document),ms));
  /* --- Highlights: rebind all five, real content, admin controls --- */
  const HL139=[["updates","Updates","Official KwikTok announcements, new features, improvements and maintenance.",
      "Welcome to KwikTok — Snap it, Kwik it, Chat it. New features and improvements land here first."],
    ["community","Community","Community activities, creator spotlights, achievements and guidelines.",
      "Be kind, create original videos, and lift other creators up. That is the KwikTok community."],
    ["tips","Tips","Tutorials, creation tips, account security and how to use KwikTok.",
      "Tip: good light, a strong first second, and your real face on camera help your videos travel."],
    ["news","News","Official KwikTok news, product announcements and upcoming features.",
      "KwikTok is growing every day — Shop, LIVE, gifts and creator tools are rolling out step by step."],
    ["love","Love KwikTok","Creator appreciation, positive experiences and community celebrations.",
      "Love KwikTok? Post your best video today and tag it so the community can celebrate you."]];
  const canManage139=()=>!!(myStaff||(authUser?.email||"").toLowerCase()===String(typeof FOUNDER_EMAIL!=="undefined"?FOUNDER_EMAIL:"kwiktokapp@gmail.com").toLowerCase());
  async function openHL139(key){
    const h=HL139.find(x=>x[0]===key)||HL139[0];
    document.querySelector(".pk-hl-view")?.remove();
    const view=document.createElement("section");view.className="pk-hl-view pk-hl-view139";
    view.innerHTML=`<button class="back-btn pk-hl-back" type="button" aria-label="Back">←</button>
      <h2>${h[1]}</h2><p class="muted">${h[2]}</p><div class="pk-hl-list"><p class="muted">Loading…</p></div>`;
    document.body.appendChild(view);try{pauseAllFeedVideos();}catch{}
    view.querySelector(".pk-hl-back").addEventListener("click",()=>view.remove());
    const render=async()=>{
      let items=[];
      if(kwiktokSupabase){try{const {data}=await kwiktokSupabase.from("announcements")
        .select("id,body,created_at").eq("active",true).order("created_at",{ascending:false}).limit(100);
        items=(data||[]).filter(a=>{const m=String(a.body).match(/^\[(\w+)\]\s*/);
          return m?m[1]===key:key==="updates";})
          .map(a=>({...a,text:String(a.body).replace(/^\[\w+\]\s*/,"")}));}catch{}}
      const list=view.querySelector(".pk-hl-list");if(!list)return;
      list.innerHTML="";
      if(!items.length){const d=document.createElement("article");d.className="pk-hl-item";
        d.textContent=h[3];list.appendChild(d);}
      items.forEach(a=>{const d=document.createElement("article");d.className="pk-hl-item";
        d.innerHTML=`<small>${new Date(a.created_at).toLocaleDateString()}</small><div></div>`;
        d.querySelector("div").textContent=a.text;
        if(canManage139()){
          const ed=document.createElement("button");ed.type="button";ed.textContent="Edit";
          ed.onclick=async()=>{const t=prompt("Edit content",a.text);if(!t)return;
            const {error}=await kwiktokSupabase.from("announcements").update({body:`[${key}] ${t}`}).eq("id",a.id);
            toast(error?"Edit failed: "+error.message:"Updated ✓");render();};
          const del=document.createElement("button");del.type="button";del.textContent="Remove";
          del.onclick=async()=>{if(!confirm("Remove this content?"))return;
            const {error}=await kwiktokSupabase.from("announcements").delete().eq("id",a.id);
            toast(error?"Remove failed: "+error.message:"Removed ✓");render();};
          d.append(ed,del);}
        list.appendChild(d);});
      if(canManage139()&&!view.querySelector(".pk-hl-admin")){
        const adm=document.createElement("div");adm.className="pk-hl-admin";
        adm.innerHTML=`<h3>Publish to ${h[1]}</h3><textarea placeholder="Write official content…"></textarea>`;
        const pub=document.createElement("button");pub.type="button";pub.textContent="Publish";
        pub.onclick=async()=>{const t=adm.querySelector("textarea").value.trim();
          if(!t)return toast("Write something first.");
          const {error}=await kwiktokSupabase.from("announcements").insert({body:`[${key}] ${t}`,active:true});
          toast(error?"Publish failed: "+error.message:"Published ✓");
          adm.querySelector("textarea").value="";render();};
        adm.appendChild(pub);view.appendChild(adm);}
    };
    render();
  }
  window.openHighlight=openHL139;
  document.addEventListener("click",e=>{
    const b=e.target.closest?.(".pk-highlight");if(!b)return;
    const label=(b.textContent||"").trim();
    const h=HL139.find(x=>label.includes(x[1]));if(!h)return;
    e.preventDefault();e.stopPropagation();openHL139(h[0]);
  },true);
  console.info("KwikTok v139 — own-video delete strict owner + fresh session/row check, three-dot only inside opened own video, KwikTok watermark on tiles/playback, five highlights working.");
})();

/* v139b Followers/Following lists: live follows table has NO
   created_at column; v124 fetchList selected it, so every list
   errored/empty for all accounts incl. Manager. Query real columns
   only, wire BOTH stat cells, real people, follow-back refresh. */
(function(){
  async function fetchPeople139(targetId,kind){
    if(!kwiktokSupabase||!isUuid(targetId))return null;
    const col=kind==="followers"?"following_id":"follower_id";
    const other=kind==="followers"?"follower_id":"following_id";
    const {data,error}=await kwiktokSupabase.from("follows")
      .select(other).eq(col,targetId).limit(500);
    if(error)throw error;
    let ids=[...new Set((data||[]).map(r=>r[other]).filter(Boolean))];
    if(kind==="following"&&authUser&&String(targetId)===String(authUser.id)&&follows.size){
      const names=[...follows].filter(x=>x&&!isUuid(x)).map(x=>String(x).toLowerCase());
      const localIds=[...follows].filter(x=>isUuid(x));
      let resolved=[...localIds];
      if(names.length){const {data:lp}=await kwiktokSupabase.from("profiles")
        .select("id,username").in("username",names);
        (lp||[]).forEach(p=>{resolved.push(p.id);follows.add(p.id);});}
      const missing=resolved.filter(id=>!ids.includes(id)&&String(id)!==String(authUser.id));
      for(const id of missing){try{await kwiktokSupabase.from("follows")
        .insert({follower_id:authUser.id,following_id:id});}catch{}}
      ids=[...new Set([...ids,...resolved])].filter(id=>String(id)!==String(authUser.id));
      store.set("follows",[...follows]);
      if(missing.length&&typeof loadMyStats==="function")loadMyStats();
    }
    if(!ids.length)return [];
    let profs=null;
    let r=await kwiktokSupabase.from("profiles")
      .select("id,username,display_name,avatar_url,role").in("id",ids);
    if(r.error)r=await kwiktokSupabase.from("profiles")
      .select("id,username,display_name,avatar_url").in("id",ids);
    if(r.error)throw r.error;profs=r.data;
    const byId=Object.fromEntries((profs||[]).map(p=>[p.id,p]));
    return ids.map(id=>byId[id]).filter(Boolean).map(p=>({
      id:p.id,username:p.username,name:p.display_name||p.username,
      avatarUrl:p.avatar_url||"",role:p.role||"user",handle:"@"+p.username}));
  }
  const isFollowing139=p=>follows.has(p.id)||follows.has(p.username);
  async function toggle139(p,btn,sheet,target,kind){
    if(!authUser||!kwiktokSupabase)return requireSignIn(()=>{});
    const on=isFollowing139(p);btn.disabled=true;
    try{
      const q=on?kwiktokSupabase.from("follows").delete()
          .eq("follower_id",authUser.id).eq("following_id",p.id)
        :kwiktokSupabase.from("follows").insert({follower_id:authUser.id,following_id:p.id});
      const {error}=await q;
      if(error&&!/duplicate|already exists|unique/i.test(error.message||""))throw error;
      if(on){follows.delete(p.id);follows.delete(p.username);}
      else{follows.add(p.id);follows.add(p.username);}
      store.set("follows",[...follows]);
      btn.textContent=on?"Follow":"Following";
      btn.classList.toggle("following",!on);
      if(typeof loadMyStats==="function")await loadMyStats();
      refreshUser();
      if(kind==="following"&&String(target.id)===String(authUser.id))
        setTimeout(()=>openList139(target,kind),250);
    }catch(e){toast("Follow failed: "+(e.message||e));}
    finally{btn.disabled=false;}
  }
  async function openList139(target,kind){
    document.querySelector(".pk-follow-sheet")?.remove();
    const sheet=document.createElement("section");sheet.className="pk-follow-sheet pk-follow-sheet139";
    sheet.setAttribute("role","dialog");
    sheet.innerHTML=`<header><button class="pk-fs-back" type="button" aria-label="Back">←</button>
      <div><strong>${kind==="followers"?"Followers":"Following"}</strong>
      <span class="pk-fs-sub"></span></div></header>
      <div class="pk-fs-list"><p class="muted pk-fs-empty">Loading…</p></div>`;
    sheet.querySelector(".pk-fs-sub").textContent=target.handle||("@"+(target.username||"kwiktok"));
    sheet.querySelector(".pk-fs-back").onclick=()=>sheet.remove();
    document.body.appendChild(sheet);
    const list=sheet.querySelector(".pk-fs-list");
    let people;
    try{people=await fetchPeople139(target.id,kind);}
    catch(e){list.innerHTML='<p class="muted pk-fs-empty">Could not load this list: '+
      String(e.message||e).replace(/[<>&]/g,"")+'</p>';return;}
    if(people===null){list.innerHTML='<p class="muted pk-fs-empty">Sign in to see real followers and following.</p>';return;}
    if(!people.length){list.innerHTML=`<p class="muted pk-fs-empty">${kind==="followers"?"No followers yet.":"Not following anyone yet."}</p>`;return;}
    list.innerHTML="";
    people.forEach(p=>{
      const row=document.createElement("div");row.className="pk-fs-row";
      const left=document.createElement("button");left.type="button";left.className="pk-fs-person";
      const av=document.createElement("span");av.className="avatar pk-fs-av";
      try{setAvatar(av,p);}catch{av.textContent=(p.name||"?").slice(0,1);}
      const tx=document.createElement("span");tx.className="pk-fs-text";
      const nm=document.createElement("span");nm.className="pk-fs-name";nm.textContent=p.name;
      const hd=document.createElement("span");hd.className="muted small";hd.textContent=p.handle;
      tx.append(nm,document.createElement("br"),hd);left.append(av,tx);
      left.onclick=()=>{sheet.remove();
        if(authUser&&String(p.id)===String(authUser.id))showView("profile");
        else openCreatorProfile({author:p.username,name:p.name,authorId:p.id,avatarUrl:p.avatarUrl,role:p.role});};
      row.appendChild(left);
      if(!authUser||String(p.id)!==String(authUser.id)){
        const btn=document.createElement("button");btn.type="button";
        btn.className="pk-fs-follow"+(isFollowing139(p)?" following":"");
        btn.textContent=isFollowing139(p)?"Following":(kind==="followers"?"Follow back":"Follow");
        btn.onclick=()=>toggle139(p,btn,sheet,target,kind);
        row.appendChild(btn);}
      list.appendChild(row);});
  }
  window.openFollowList=openList139;
  document.addEventListener("click",e=>{
    const cell=e.target.closest?.("#profileView .profile-stats > div, #creatorProfileView .stats > div");
    if(!cell)return;
    const label=cell.querySelector("span")?.textContent.trim();
    if(label!=="Followers"&&label!=="Following")return;
    e.preventDefault();e.stopPropagation();
    const kind=label.toLowerCase();
    if(cell.closest("#profileView")){
      if(!authUser)return requireSignIn(()=>{});
      openList139({id:authUser.id,username:user?.username,handle:"@"+(user?.username||"kwiktok")},kind);
    }
  },true);
  console.info("KwikTok v139b — Followers/Following lists fixed (no created_at), both stat cells tappable, real people, follow-back refresh.");
})();

/* ===== v140 same premium profile for all + staff moderation + badges ===== */
(function(){
  const norm=s=>String(s||"").trim().toLowerCase().replace(/^@/,"");
  const OFFICIAL140={kwiktokfounder:"founder",kwiktokstaff:"manager",kwiktokmanagement:"assistant_manager"};
  const NAMES140={"kwiktok founder":"founder","kwiktok manager":"manager","kwiktok assistant manager":"assistant_manager","kwiktok staff":"staff"};
  const LABEL140={founder:"Founder",manager:"Staff Manager",assistant_manager:"Assistant Manager",staff:"Staff",admin:"Staff"};
  function role140(u){
    if(!u)return "";
    const uname=norm(u.username||u.author||u.handle);
    if(OFFICIAL140[uname])return OFFICIAL140[uname];
    let r=String(u.role||u.authorRole||"").toLowerCase();
    if(r==="manager"&&uname==="kwiktokmanagement")r="assistant_manager";
    if(LABEL140[r])return r;
    if(typeof myStaff!=="undefined"&&myStaff&&authUser&&(u.id===authUser.id||u.authorId===authUser.id||uname===norm(user?.username)))
      return myStaff.role==="manager"&&uname==="kwiktokmanagement"?"assistant_manager":(LABEL140[myStaff.role]?myStaff.role:"staff");
    return "";
  }
  const prevBadge=badgeHtml;
  badgeHtml=function(u,fc){
    const r=role140(u);
    if(r)return `<span class="role-badge role-${r==="assistant_manager"?"assistant":r}" title="KwikTok ${LABEL140[r]}">${LABEL140[r]}</span>`;
    return prevBadge?prevBadge(u,fc):"";
  };
  window.kwiktokBadgeRole=role140;
  function paintBadges140(root){
    (root||document).querySelectorAll?.("#feed .card,.pk-viewer .card").forEach(card=>{
      const v=allVideos().find(x=>String(x.id)===String(card.dataset.id));
      const slot=card.querySelector(".author-badge");if(v&&slot){const bh=badgeHtml(v);if(slot.innerHTML!==bh)slot.innerHTML=bh;}});
    (root||document).querySelectorAll?.(".who-name,.gperson-name,.inbox-card-line strong,#chatName,.pk-fs-name,.cmt-name").forEach(el=>{
      if(el.querySelector(".role-badge"))return;
      const text=(el.textContent||"").trim();if(!text)return;
      const r=role140({name:text,username:text});
      if(r){const s=document.createElement("span");s.innerHTML=" "+badgeHtml({name:text,username:text});el.appendChild(s);}
    });
    const pb=document.querySelector("#profileBadge");
    if(pb&&user){const bh=badgeHtml(user,myStats?.followers);if(pb.innerHTML!==bh)pb.innerHTML=bh;}
  }
  new MutationObserver(()=>paintBadges140(document)).observe(document.body,{childList:true,subtree:true});
  [300,1200,3000].forEach(ms=>setTimeout(()=>paintBadges140(document),ms));
  /* staff moderation */
  const isStaff140=()=>!!((typeof myStaff!=="undefined"&&myStaff)||
    (authUser?.email||"").toLowerCase()===String(typeof FOUNDER_EMAIL!=="undefined"?FOUNDER_EMAIL:"kwiktokapp@gmail.com").toLowerCase()||
    ["founder","manager","assistant_manager","staff","admin"].includes(role140(user||{})));
  window.kwiktokIsStaff=isStaff140;
  async function staffDelete140(v){
    if(!isStaff140()){toast("Staff only.");return;}
    if(!confirm("Delete this video for guideline violation? This action cannot be undone."))return;
    try{
      if(isUuid(v.id)){
        let {data,error}=await kwiktokSupabase.from("videos").delete().eq("id",v.id).select("id");
        if(error)throw error;
        if(!data?.length){
          const rpc=await kwiktokSupabase.rpc("staff_delete_video",{p_video_id:v.id});
          if(rpc.error)throw new Error("backend staff-delete policy missing — run v140 SQL in Supabase ("+(rpc.error.message||rpc.error)+")");
          if(!rpc.data)throw new Error("backend did not delete the video");
        }
      }
      remoteVideos=remoteVideos.filter(x=>x.id!==v.id);
      localVideos=localVideos.filter(x=>x.id!==v.id);
      document.querySelector(".pk-viewer")?.remove();
      renderFeed();renderProfileGrid();refreshUser();toast("Video removed for guideline violation.");
    }catch(e){toast("Delete failed: "+(e.message||e));}
  }
  function decorateViewer140(){
    document.querySelectorAll(".pk-viewer .card").forEach(card=>{
      const v=allVideos().find(x=>String(x.id)===String(card.dataset.id));if(!v)return;
      const own=window.isOwnVideo&&window.isOwnVideo(v);
      let dots=card.querySelector(".pk-viewer-menu140");
      if(own||isStaff140()){
        if(!dots){dots=document.createElement("button");dots.type="button";
          dots.className="pk-viewer-menu pk-viewer-menu140";dots.textContent="⋯";
          dots.setAttribute("aria-label",own?"Video options":"Moderation options");
          dots.onclick=e=>{e.stopPropagation();e.preventDefault();
            if(own&&window.openOwnVideoMenu)window.openOwnVideoMenu(v);
            else{const w=document.createElement("div");w.className="pk-sheet";
              w.innerHTML='<div class="pk-sheet-card"><button data-a="del" class="danger">Delete — guideline violation</button><button data-a="cancel">Cancel</button></div>';
              document.body.appendChild(w);
              w.onclick=ev=>{const a=ev.target.dataset?.a;if(!a&&ev.target!==w)return;w.remove();
                if(a==="del")staffDelete140(v);};}};
          card.appendChild(dots);}
      }else if(dots)dots.remove();
    });
  }
  new MutationObserver(()=>decorateViewer140()).observe(document.body,{childList:true,subtree:true});
  /* same premium visitor profile for every user */
  openCreatorProfile=async function(v){
    if(!v)return;
    const authorId=v.authorId||v.id||"";
    if(authUser&&String(authorId)===String(authUser.id)){showView("profile");return;}
    let view=document.querySelector("#creatorProfileView");
    if(!view){view=document.createElement("section");view.id="creatorProfileView";document.body.appendChild(view);}
    view.className="view pk-profile pk-visitor140";
    try{pauseAllFeedVideos();}catch{}
    ["#feed","#discoverView","#soundsView","#inboxView","#profileView","#settingsView","#peopleView","#walletView"]
      .forEach(s=>{const el=document.querySelector(s);if(el)el.hidden=true;});
    let prof=null,followers=0,following=0;
    if(kwiktokSupabase&&isUuid(authorId)){
      try{const {data}=await kwiktokSupabase.from("profiles")
        .select("id,username,display_name,avatar_url,bio,role,is_private").eq("id",authorId).maybeSingle();prof=data;}catch{}
      try{const a=await kwiktokSupabase.from("follows").select("follower_id",{count:"exact",head:true}).eq("following_id",authorId);
        const b=await kwiktokSupabase.from("follows").select("following_id",{count:"exact",head:true}).eq("follower_id",authorId);
        followers=a.count||0;following=b.count||0;}catch{}
    }
    const username=prof?.username||v.author||v.username||"kwiktok";
    const name=prof?.display_name||v.name||username;
    const person={id:authorId,username,name,avatarUrl:prof?.avatar_url||v.avatarUrl||"",role:prof?.role||v.role||""};
    const theirVideos=()=>allVideos().filter(x=>!x.private&&
      ((authorId&&String(x.authorId)===String(authorId))||norm(x.author)===norm(username)));
    const mine=theirVideos();
    const likes=mine.reduce((n,x)=>n+likeCount(x),0);
    view.hidden=false;view.innerHTML="";
    const back=document.createElement("button");back.className="back-btn pk-visitor-back";back.type="button";back.textContent="←";
    back.setAttribute("aria-label","Back to For You");
    back.onclick=()=>{view.hidden=true;showView("feed");renderFeed();};
    const head=document.createElement("div");head.className="creator-profile-head";
    const banner=document.createElement("div");banner.className="pk-banner";
    banner.innerHTML='<div class="pk-banner-brand"><strong>Kwik<em>Tok</em></strong><span>Connect • Create • Share</span></div>';
    const av=document.createElement("div");av.className="avatar big";av.style.margin="0 auto";
    try{setAvatar(av,person);}catch{av.textContent=name.slice(0,1);}
    const h=document.createElement("h2");h.textContent=name+" ";
    const bd=document.createElement("span");bd.innerHTML=badgeHtml(person);h.appendChild(bd);
    const handle=document.createElement("p");handle.className="muted";handle.textContent="@"+username;
    const bio=document.createElement("p");bio.className="pk-visitor-bio";bio.textContent=prof?.bio||"";
    const stats=document.createElement("div");stats.className="stats profile-stats";
    stats.innerHTML=`<div data-k="followers"><strong>${formatCount(followers)}</strong><span>Followers</span></div>
      <div data-k="following"><strong>${formatCount(following)}</strong><span>Following</span></div>
      <div><strong>${formatCount(likes)}</strong><span>Likes</span></div>
      <div><strong>${mine.length}</strong><span>Videos</span></div>`;
    stats.querySelectorAll("[data-k]").forEach(cell=>{
      cell.classList.add("pk-stat-click");cell.setAttribute("role","button");
      cell.onclick=()=>window.openFollowList&&window.openFollowList(
        {id:authorId,username,handle:"@"+username},cell.dataset.k);});
    const followBtn=document.createElement("button");followBtn.type="button";
    const isFollowing=()=>follows.has(authorId)||follows.has(username);
    const sync=()=>{followBtn.className="primary pk-follow-btn"+(isFollowing()?" following":"");
      followBtn.textContent=isFollowing()?"Following":"+ Follow";};
    sync();
    followBtn.onclick=()=>requireSignIn(async()=>{
      if(!authUser||!kwiktokSupabase||!isUuid(authorId))return toast("Sign in to follow.");
      const on=isFollowing();followBtn.disabled=true;
      try{const q=on?kwiktokSupabase.from("follows").delete()
          .eq("follower_id",authUser.id).eq("following_id",authorId)
        :kwiktokSupabase.from("follows").insert({follower_id:authUser.id,following_id:authorId});
        const {error}=await q;
        if(error&&!/duplicate|unique/i.test(error.message||""))throw error;
        if(on){follows.delete(authorId);follows.delete(username);followers=Math.max(0,followers-1);}
        else{follows.add(authorId);follows.add(username);followers++;}
        store.set("follows",[...follows]);
        stats.querySelector('[data-k="followers"] strong').textContent=formatCount(followers);
        sync();if(typeof loadMyStats==="function")loadMyStats();
      }catch(e){toast("Follow failed: "+(e.message||e));}
      finally{followBtn.disabled=false;}});
    head.append(banner,av,h,handle,bio,stats,followBtn);
    const hl=document.createElement("div");hl.className="pk-highlights";
    [["updates","Updates"],["community","Community"],["tips","Tips"],["news","News"],["love","Love KwikTok"]]
      .forEach(([key,label])=>{const b=document.createElement("button");b.type="button";b.className="pk-highlight";
        b.innerHTML=`<i>${label.slice(0,1)}</i>${label}`;
        b.onclick=()=>window.openHighlight&&window.openHighlight(key);hl.appendChild(b);});
    const tabs=document.createElement("div");tabs.className="profile-tabs";
    const grid=document.createElement("div");grid.className="grid";
    const draw=tab=>{
      let list=theirVideos();
      if(tab==="reposts")list=list.filter(x=>repostedVideos.has(x.id));
      if(tab==="saved")list=list.filter(x=>savedVideos.has(x.id));
      if(tab==="liked")list=list.filter(x=>liked.has(x.id));
      grid.innerHTML=list.length?"":'<p class="muted">Nothing here yet.</p>';
      list.forEach(x=>grid.appendChild(tile(x)));};
    [["videos","All Videos"],["reposts","Reposts"],["saved","Saved"],["liked","Liked"]].forEach(([t,l],i)=>{
      const b=document.createElement("button");b.type="button";b.className="ptab"+(i===0?" active":"");b.textContent=l;
      b.onclick=()=>{tabs.querySelectorAll(".ptab").forEach(x=>x.classList.toggle("active",x===b));draw(t);};
      tabs.appendChild(b);});
    const staffProfile=/^(kwiktokfounder|kwiktokstaff|kwiktokmanagement)$/i.test(username)||/founder|manager|staff|admin/i.test(person.role||"");
    if(staffProfile)view.append(back,head,hl,tabs,grid);else view.append(back,head,tabs,grid);
    draw("videos");
    window.scrollTo(0,0);paintBadges140(view);
  };
  console.info("KwikTok v140 — same premium visitor profile for all users, staff moderation delete in opened video, Founder/Manager/Assistant Manager/Staff badges everywhere.");
})();

/* ===== v141 full-function audit fixes ===== */
(function(){
  const $1=s=>document.querySelector(s);
  /* Money honesty: no coin capture / seller checkout / gift spend until server webhook+ledger */
  document.addEventListener("click",e=>{
    const coin=e.target.closest("#coinPacks button,.coin-pack,[data-coins]");
    if(coin){e.preventDefault();e.stopImmediatePropagation();toast("Coin purchases are coming soon. No charge today.");return;}
    const gift=e.target.closest("[data-gift],.gift-item,.gift-btn");
    if(gift&&gift.closest("#giftSheet,.gift-sheet,#liveGiftSheet")){e.preventDefault();e.stopImmediatePropagation();toast("Gifts are coming soon. No coins spent.");return;}
  },true);
  /* Cart: no combined first-item checkout; per-item retailer checkout only */
  function cartFix(){document.querySelectorAll("#shopPanel-cart button.primary").forEach(b=>{
    if(/checkout/i.test(b.textContent)&&!b.dataset.line){b.hidden=true;}});
    document.querySelectorAll("[data-ks-cat],.ks-cat,.shop-cat").forEach(c=>{
      if(/^(home|music|food)$/i.test(c.textContent.trim()))c.hidden=true;});}
  /* LIVE honest label + hide duplicate stale highlights + share-sheet delete */
  function chromeFix(){
    document.querySelectorAll("button").forEach(b=>{
      if(b.textContent.trim()==="Go LIVE"&&!b.dataset.v141){b.dataset.v141="1";b.title="Preview LIVE — broadcasting to viewers is coming soon.";}});
    const hl=$1("#highlightsRow"); if(hl)hl.hidden=true;
    const sd=$1("#shareDeleteBtn"); if(sd)sd.hidden=true;
    const about=[...document.querySelectorAll("li,p,span")].find(el=>/KwikTok v130/.test(el.textContent)&&el.children.length<3);
    if(about)about.textContent=about.textContent.replace("v130","v141");
    cartFix();
  }
  /* Forgot password in sign-in modal */
  function forgotFix(){
    const prompt=$1("#signInPrompt"); if(!prompt||$1("#forgotPasswordBtn"))return;
    const b=document.createElement("button");b.type="button";b.id="forgotPasswordBtn";
    b.className="chip";b.textContent="Forgot password?";
    b.onclick=async()=>{const email=($1("#signInEmail")?.value||"").trim();
      const st=$1("#signInStatus");
      if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)){if(st)st.textContent="Enter your email above, then tap Forgot password.";return;}
      if(!kwiktokSupabase){if(st)st.textContent="KwikTok is unreachable right now. Try again.";return;}
      const {error}=await kwiktokSupabase.auth.resetPasswordForEmail(email,{redirectTo:location.origin+location.pathname});
      if(st)st.textContent=error?("Reset failed: "+error.message):"Password reset email sent. Check your inbox.";};
    ($1("#signInConfirm")?.parentElement||prompt).appendChild(b);
  }
  /* Staff moderation dot on feed cards (opened/playing surface), staff only */
  function feedDots(){
    if(!(window.kwiktokIsStaff&&window.kwiktokIsStaff()))return;
    document.querySelectorAll("#feed .card").forEach(card=>{
      if(card.querySelector(".pk-feed-menu141"))return;
      const v=allVideos().find(x=>String(x.id)===String(card.dataset.id));if(!v)return;
      if(window.isOwnVideo&&window.isOwnVideo(v))return;
      const d=document.createElement("button");d.type="button";d.className="pk-viewer-menu pk-feed-menu141";
      d.textContent="⋯";d.setAttribute("aria-label","Moderation options");
      d.onclick=e=>{e.stopPropagation();e.preventDefault();
        const w=document.createElement("div");w.className="pk-sheet";
        w.innerHTML='<div class="pk-sheet-card"><button data-a="del" class="danger">Delete — guideline violation</button><button data-a="cancel">Cancel</button></div>';
        document.body.appendChild(w);
        w.onclick=async ev=>{const a=ev.target.dataset?.a;if(!a&&ev.target!==w)return;w.remove();
          if(a!=="del")return;
          if(!confirm("Delete this video for guideline violation? This action cannot be undone."))return;
          try{if(!isUuid(v.id))throw new Error("This video is not on the server yet.");
            let {data,error}=await kwiktokSupabase.from("videos").delete().eq("id",v.id).select("id");
            if(error)throw error;
            if(!data?.length){const rpc=await kwiktokSupabase.rpc("staff_delete_video",{p_video_id:v.id});
              if(rpc.error)throw new Error("Staff delete needs the v140 SQL in Supabase.");
              if(!rpc.data)throw new Error("Backend did not delete the video.");}
            remoteVideos=remoteVideos.filter(x=>x.id!==v.id);renderFeed();toast("Video removed for guideline violation.");
          }catch(err){toast("Delete failed: "+(err.message||err));}};};
      card.appendChild(d);});
  }
  /* Follow keys: add usernames for backend follows so Following feed works cross-device */
  async function followKeys(){
    if(!kwiktokSupabase||!authUser)return;
    try{const {data}=await kwiktokSupabase.from("follows").select("following_id").eq("follower_id",authUser.id);
      const ids=(data||[]).map(r=>r.following_id);if(!ids.length)return;
      const {data:profs}=await kwiktokSupabase.from("profiles").select("id,username").in("id",ids);
      (profs||[]).forEach(p=>{follows.add(p.id);if(p.username)follows.add(p.username);});
      store.set("follows",[...follows]);}catch{}
  }
  /* Upload validation + reselect same file */
  document.addEventListener("change",e=>{
    if(e.target.id!=="uploadInput")return;
    const f=e.target.files?.[0];
    if(f&&!/^video\//.test(f.type)){toast("Choose a video file.");e.target.value="";e.stopImmediatePropagation();return;}
    if(f&&f.size>200*1024*1024){toast("Video is too large (200 MB max).");e.target.value="";e.stopImmediatePropagation();return;}
    setTimeout(()=>{e.target.value="";},500);
  },true);
  let scheduled=false;
  new MutationObserver(()=>{if(scheduled)return;scheduled=true;
    requestAnimationFrame(()=>{scheduled=false;chromeFix();forgotFix();feedDots();});})
    .observe(document.body,{childList:true,subtree:true});
  [300,1500,4000].forEach(ms=>setTimeout(()=>{chromeFix();forgotFix();feedDots();followKeys();},ms));
  console.info("KwikTok v141 — full-function audit: observer loops killed, staff role spoof removed, Following/Discover search fixed, honest money/LIVE gates, forgot password, feed moderation for staff.");
})();

/* ===== v142 visitor profile backend-true for every user =====
   Backend check Dec 27: @its_davincci avatar_url/bio null, 0 videos,
   0 follows, 0 likes (3 backend videos: Founder 1, Manager 2).
   Fix: resolve profile by id OR username variants, fetch videos/likes/
   follows directly from backend (not only feed cache), premium highlight
   icons (not U/C/T/N/L letters), clean empty state above bottom nav. */
(function(){
  const HL_ICONS={
    updates:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#22d3ee" d="m12 2.6 2.9 5.9 6.5.95-4.7 4.58 1.1 6.47L12 17.45l-5.8 3.05 1.1-6.47L2.6 9.45l6.5-.95z"/></svg>',
    community:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="8" r="3.4" fill="#22d3ee"/><path fill="#a855f7" d="M2.8 20c.7-3.4 3.1-5.2 6.2-5.2s5.5 1.8 6.2 5.2z"/><circle cx="17.2" cy="9" r="2.7" fill="#ec4899"/><path fill="#ec4899" d="M16.4 14.9c2.6.2 4.3 1.9 4.9 5.1h-4.4c-.3-2-.8-3.7-1.7-5.1z"/></svg>',
    tips:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#e879f9" d="M3 10v4a1 1 0 0 0 1 1h2l4.5 4.5v-15L6 9H4a1 1 0 0 0-1 1z"/><path fill="#f472b6" d="M10.5 4.5 19 2v20l-8.5-2.5z"/></svg>',
    news:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="#38bdf8" stroke-width="2"/><path fill="none" stroke="#a855f7" stroke-width="1.7" d="M3 12h18M12 3c2.7 2.6 4 5.7 4 9s-1.3 6.4-4 9c-2.7-2.6-4-5.7-4-9s1.3-6.4 4-9z"/></svg>',
    love:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#ec4899" d="M12 20.7C6.4 16.9 3 13.6 3 9.9 3 7.2 5.1 5 7.8 5c1.7 0 3.3.9 4.2 2.3C12.9 5.9 14.5 5 16.2 5 18.9 5 21 7.2 21 9.9c0 3.7-3.4 7-9 10.8z"/></svg>'};
  const variants=u=>{u=String(u||"").replace(/^@/,"").trim().toLowerCase();
    return [...new Set([u,u.replace(/-/g,"_"),u.replace(/_/g,"-"),u.replace(/[^a-z0-9]/g,"")].filter(Boolean))];};
  openCreatorProfile=async function(v){
    if(!v)return;
    let authorId=v.authorId||"",prof=null;
    const uname0=v.author||v.username||String(v.handle||"").replace(/^@/,"");
    if(kwiktokSupabase){
      try{
        if(isUuid(authorId)){const {data}=await kwiktokSupabase.from("profiles")
          .select("id,username,display_name,avatar_url,bio,role,is_private,is_verified").eq("id",authorId).maybeSingle();prof=data;}
        if(!prof){for(const u of variants(uname0)){
          const {data}=await kwiktokSupabase.from("profiles")
            .select("id,username,display_name,avatar_url,bio,role,is_private,is_verified").ilike("username",u).maybeSingle();
          if(data){prof=data;break;}}}
        if(!prof&&v.name){const {data}=await kwiktokSupabase.from("profiles")
          .select("id,username,display_name,avatar_url,bio,role,is_private,is_verified").ilike("display_name",v.name).maybeSingle();prof=data;}
      }catch{}
    }
    if(prof)authorId=prof.id;
    if(authUser&&String(authorId)===String(authUser.id)){showView("profile");return;}
    const username=prof?.username||uname0||"kwiktok";
    const name=prof?.display_name||v.name||username;
    const person={id:authorId,username,name,avatarUrl:prof?.avatar_url||v.avatarUrl||"",role:prof?.role||v.role||""};
    let followers=0,following=0,likes=0,backendVideos=[];
    if(kwiktokSupabase&&isUuid(authorId)){
      try{
        const [a,b,vv]=await Promise.all([
          kwiktokSupabase.from("follows").select("follower_id",{count:"exact",head:true}).eq("following_id",authorId),
          kwiktokSupabase.from("follows").select("following_id",{count:"exact",head:true}).eq("follower_id",authorId),
          kwiktokSupabase.from("videos").select("*").eq("author_id",authorId).order("created_at",{ascending:false})]);
        followers=a.count||0;following=b.count||0;
        backendVideos=(vv.data||[]).filter(x=>(x.visibility||"public")==="public");
        if(backendVideos.length){
          const lk=await kwiktokSupabase.from("likes").select("video_id",{count:"exact",head:true})
            .in("video_id",backendVideos.map(x=>x.id));
          likes=lk.count||0;}
      }catch{}
    }
    const cached=allVideos().filter(x=>!x.private&&
      ((authorId&&String(x.authorId)===String(authorId))||variants(x.author).includes(username.toLowerCase())));
    const byId=new Map();
    backendVideos.forEach(r=>{const c=cached.find(x=>String(x.id)===String(r.id));
      byId.set(String(r.id),c||{id:r.id,authorId:r.author_id,author:username,name,
        title:r.title||"",src:r.video_url,cover:r.cover_url||"",views:0,likes:0});});
    cached.forEach(x=>{if(!byId.has(String(x.id)))byId.set(String(x.id),x);});
    const mine=[...byId.values()];
    if(!likes)likes=mine.reduce((n,x)=>n+(typeof likeCount==="function"?likeCount(x):(x.likes||0)),0);
    let view=document.querySelector("#creatorProfileView");
    if(!view){view=document.createElement("section");view.id="creatorProfileView";document.body.appendChild(view);}
    view.className="view pk-profile pk-visitor140 pk-visitor142";
    try{pauseAllFeedVideos();}catch{}
    ["#feed","#discoverView","#soundsView","#inboxView","#profileView","#settingsView","#peopleView","#walletView"]
      .forEach(s=>{const el=document.querySelector(s);if(el)el.hidden=true;});
    view.hidden=false;view.innerHTML="";view.style.paddingBottom="120px";
    const back=document.createElement("button");back.className="back-btn pk-visitor-back";back.type="button";back.textContent="←";
    back.setAttribute("aria-label","Back");
    back.onclick=()=>{view.hidden=true;showView("feed");renderFeed();};
    const head=document.createElement("div");head.className="creator-profile-head";
    const banner=document.createElement("div");banner.className="pk-banner";
    banner.innerHTML='<div class="pk-banner-brand"><strong>Kwik<em>Tok</em></strong><span>Connect • Create • Share</span></div>';
    const av=document.createElement("div");av.className="avatar big";av.style.margin="0 auto";
    if(person.avatarUrl){const img=document.createElement("img");img.src=person.avatarUrl;img.alt=name;
      img.style.cssText="width:100%;height:100%;object-fit:cover;border-radius:50%";
      img.onerror=()=>{av.textContent=name.slice(0,1).toUpperCase();};av.appendChild(img);}
    else av.textContent=name.slice(0,1).toUpperCase();
    const h=document.createElement("h2");h.textContent=name+" ";
    const bd=document.createElement("span");
    try{bd.innerHTML=typeof badgeHtml==="function"?badgeHtml(person):"";}catch{}
    h.appendChild(bd);
    const handle=document.createElement("p");handle.className="muted";handle.textContent="@"+username;
    head.append(banner,av,h,handle);
    if(prof?.bio){const bio=document.createElement("p");bio.className="pk-visitor-bio";bio.textContent=prof.bio;head.appendChild(bio);}
    const stats=document.createElement("div");stats.className="stats profile-stats";
    stats.innerHTML=`<div data-k="followers"><strong>${formatCount(followers)}</strong><span>Followers</span></div>
      <div data-k="following"><strong>${formatCount(following)}</strong><span>Following</span></div>
      <div><strong>${formatCount(likes)}</strong><span>Likes</span></div>
      <div><strong>${mine.length}</strong><span>Videos</span></div>`;
    stats.querySelectorAll("[data-k]").forEach(cell=>{cell.classList.add("pk-stat-click");
      cell.setAttribute("role","button");
      cell.onclick=()=>window.openFollowList&&window.openFollowList({id:authorId,username,handle:"@"+username},cell.dataset.k);});
    const followBtn=document.createElement("button");followBtn.type="button";
    let followingNow=follows.has(authorId)||follows.has(username);
    if(kwiktokSupabase&&authUser&&isUuid(authorId)){
      try{const {data}=await kwiktokSupabase.from("follows").select("follower_id")
        .eq("follower_id",authUser.id).eq("following_id",authorId).maybeSingle();
        followingNow=!!data;}catch{}}
    const sync=()=>{followBtn.className="primary pk-follow-btn"+(followingNow?" following":"");
      followBtn.textContent=followingNow?"Following":"+ Follow";};
    sync();
    followBtn.onclick=()=>requireSignIn(async()=>{
      if(!authUser||!kwiktokSupabase||!isUuid(authorId))return toast("Sign in to follow.");
      followBtn.disabled=true;
      try{const q=followingNow?kwiktokSupabase.from("follows").delete()
          .eq("follower_id",authUser.id).eq("following_id",authorId)
        :kwiktokSupabase.from("follows").insert({follower_id:authUser.id,following_id:authorId});
        const {error}=await q;
        if(error&&!/duplicate|unique/i.test(error.message||""))throw error;
        followingNow=!followingNow;
        if(followingNow){follows.add(authorId);follows.add(username);followers++;}
        else{follows.delete(authorId);follows.delete(username);followers=Math.max(0,followers-1);}
        store.set("follows",[...follows]);
        stats.querySelector('[data-k="followers"] strong').textContent=formatCount(followers);
        sync();if(typeof loadMyStats==="function")loadMyStats();
      }catch(e){toast("Follow failed: "+(e.message||e));}
      finally{followBtn.disabled=false;}});
    head.append(stats,followBtn);
    const hl=document.createElement("div");hl.className="pk-highlights";
    [["updates","Updates"],["community","Community"],["tips","Tips"],["news","News"],["love","Love KwikTok"]]
      .forEach(([key,label])=>{const b=document.createElement("button");b.type="button";b.className="pk-highlight";
        b.innerHTML=`<i>${HL_ICONS[key]}</i>${label}`;
        b.onclick=()=>window.openHighlight&&window.openHighlight(key);hl.appendChild(b);});
    const tabs=document.createElement("div");tabs.className="profile-tabs";
    const grid=document.createElement("div");grid.className="grid";
    const draw=tab=>{let list=mine;
      if(tab==="reposts")list=list.filter(x=>repostedVideos.has(x.id));
      if(tab==="saved")list=list.filter(x=>savedVideos.has(x.id));
      if(tab==="liked")list=list.filter(x=>liked.has(x.id));
      grid.innerHTML="";
      if(!list.length){const e=document.createElement("p");e.className="muted pk-empty142";
        e.style.cssText="grid-column:1/-1;text-align:center;padding:36px 16px 90px";
        e.textContent=tab==="videos"?"No videos yet.":"Nothing here yet.";grid.appendChild(e);return;}
      list.forEach(x=>grid.appendChild(tile(x)));};
    [["videos","All Videos"],["reposts","Reposts"],["saved","Saved"],["liked","Liked"]].forEach(([t,l],i)=>{
      const b=document.createElement("button");b.type="button";b.className="ptab"+(i===0?" active":"");b.textContent=l;
      b.onclick=()=>{tabs.querySelectorAll(".ptab").forEach(x=>x.classList.toggle("active",x===b));draw(t);};
      tabs.appendChild(b);});
    const staffProfile=/^(kwiktokfounder|kwiktokstaff|kwiktokmanagement)$/i.test(username)||/founder|manager|staff|admin/i.test(person.role||"");
    if(staffProfile)view.append(back,head,hl,tabs,grid);else view.append(back,head,tabs,grid);
    draw("videos");
    window.scrollTo(0,0);
  };
  console.info("KwikTok v142 — visitor profile backend-true: resolve by id/username variants, direct videos/likes/follows, premium highlight icons, clean empty state.");
})();

/* ===== v143 highlights staff-only + compact actions ===== */
(function(){
  function enforce(){
    const staff=window.kwiktokIsStaff&&window.kwiktokIsStaff();
    document.querySelectorAll("#profileView .pk-highlights,#profileView #highlightsRow,#profileView .highlights-row")
      .forEach(el=>el.classList.toggle("pk-regular-hidden",!staff));
  }
  new MutationObserver(enforce).observe(document.body,{childList:true,subtree:true});
  enforce();
  console.info("KwikTok v143 — highlights only Founder/Manager/Assistant Manager/Staff, compact Follow/Following/Edit Profile pill.");
})();

/* ===== v144 profile stats: owner-only taps, Likes inert, clean header =====
   Davincci Dec 27 screenshot: Followers/Likes/Views/Videos, avatar left.
   Correct order Following/Followers/Likes/Videos (Views removed, Following
   restored). Own profile: Following/Followers open real lists, Videos
   scrolls to gallery, Likes NOT clickable. Visitor profile: no stat is
   clickable (only Follow button + gallery videos). */
(function(){
  const $1=s=>document.querySelector(s);
  const ORDER=["Following","Followers","Likes","Videos"];
  const labelOf=c=>c?.querySelector("span")?.textContent.trim();
  function normalizeStats(stats){
    if(!stats)return;
    const labels=[...stats.children].map(labelOf);
    if(labels.join("|")===ORDER.join("|")&&
       [...stats.children].every(c=>!c.hidden))return;
    [...stats.children].forEach(c=>{
      if(labelOf(c)==="Views")c.remove();
    });
    ORDER.forEach(l=>{
      const c=[...stats.children].find(x=>labelOf(x)===l);
      if(c){c.hidden=false;if(c.style.display)c.style.display="";stats.append(c);}
    });
  }
  function stripClick(cell){
    cell.classList.remove("pk-stat-click");
    cell.removeAttribute("role");cell.removeAttribute("tabindex");
    if(cell.hasAttribute("aria-label"))cell.removeAttribute("aria-label");
    cell.onclick=null;
    if(cell.style.cursor!=="default")cell.style.cursor="default";
  }
  function ownStats(){
    const stats=$1("#profileView .profile-stats");if(!stats)return;
    normalizeStats(stats);
    $1("#profileFollowingChip")?.remove();
    [...stats.children].forEach(cell=>{
      const label=labelOf(cell);
      if(label==="Likes"){stripClick(cell);cell.dataset.stat144="likes";return;}
      if(!ORDER.includes(label))return;
      cell.classList.add("pk-stat-click");
      cell.setAttribute("role","button");cell.setAttribute("tabindex","0");
      cell.setAttribute("aria-label",label==="Videos"?"See your videos":"See "+label.toLowerCase());
      cell.dataset.stat144=label.toLowerCase();
      if(cell.style.cursor!=="pointer")cell.style.cursor="pointer";
    });
    const fol=$1("#statFollowing");
    if(fol&&typeof myStats!=="undefined"){
      const n=formatCount(myStats.following||follows.size||0);
      if(fol.textContent!==n)fol.textContent=n;}
  }
  function visitorStats(){
    const view=$1("#creatorProfileView");if(!view||view.hidden)return;
    const stats=view.querySelector(".profile-stats");if(!stats)return;
    normalizeStats(stats);
    [...stats.children].forEach(cell=>{
      stripClick(cell);cell.removeAttribute("data-k");
      cell.dataset.stat144="visitor";
    });
    view.querySelectorAll(".pk-following-chip").forEach(el=>el.remove());
    /* avatar left + stats row, name/handle/bio below (same as own) */
    const head=view.querySelector(".creator-profile-head");
    const av=head?.querySelector(":scope > .avatar.big");
    if(head&&av&&!head.querySelector(".pk-row")){
      const row=document.createElement("div");row.className="pk-row pk-visitor-row144";
      const wrap=document.createElement("div");wrap.className="profile-avatar-wrap";
      av.style.margin="";wrap.appendChild(av);row.append(wrap,stats);
      const banner=head.querySelector(".pk-banner");
      if(banner)banner.after(row);else head.prepend(row);
    }
  }
  function actOwn(label){
    if(label==="following"||label==="followers"){
      if(!authUser)return requireSignIn(()=>{});
      if(window.openFollowList)window.openFollowList(
        {id:authUser.id,username:user?.username,handle:"@"+(user?.username||"kwiktok")},label);
    }else if(label==="videos"){
      const tab=$1('#profileView .ptab[data-ptab="videos"]');
      if(tab&&!tab.classList.contains("active"))tab.click();
      const grid=$1("#profileGrid");
      if(grid)setTimeout(()=>grid.scrollIntoView({behavior:"smooth",block:"start"}),60);
    }
  }
  document.addEventListener("click",e=>{
    const own=e.target.closest?.("#profileView .profile-stats > div");
    if(own){
      const label=(labelOf(own)||"").toLowerCase();
      e.preventDefault();e.stopImmediatePropagation();
      if(label!=="likes")actOwn(label);
      return;
    }
    const vis=e.target.closest?.("#creatorProfileView .profile-stats > div");
    if(vis){e.preventDefault();e.stopImmediatePropagation();}
  },true);
  document.addEventListener("keydown",e=>{
    const own=e.target.closest?.("#profileView .profile-stats > div");
    if(!own||(e.key!=="Enter"&&e.key!==" "))return;
    e.preventDefault();e.stopImmediatePropagation();
    const label=(labelOf(own)||"").toLowerCase();
    if(label!=="likes")actOwn(label);
  },true);
  const open144=openCreatorProfile;
  openCreatorProfile=async function(v){await open144(v);visitorStats();};
  const refresh144=refreshUser;
  refreshUser=function(){refresh144();ownStats();};
  let scheduled=false;
  new MutationObserver(()=>{if(scheduled)return;scheduled=true;
    requestAnimationFrame(()=>{scheduled=false;ownStats();visitorStats();});})
    .observe(document.body,{childList:true,subtree:true});
  ownStats();
  console.info("KwikTok v144 — profile stats Following/Followers/Likes/Videos; own Following/Followers/Videos clickable, Likes inert; visitor stats inert; avatar+stats header aligned.");
})();


/* ===== v145 clean videos: no KwikTok watermark/title overlay =====
   Davincci reversed the v139 watermark: published/watching videos must
   show the video itself — no K logo, no "KwikTok", no invented
   "New KwikTok video" title, no giant oval/play covering the face.
   Only the creator's real caption (small, bottom) + small views. */
(function(){
  const clean=window.cleanVideoCaption||(x=>String(x||"").trim());
  function cleanRoot(root){
    (root||document).querySelectorAll?.(".kt-watermark").forEach(w=>w.remove());
    (root||document).querySelectorAll?.(".pk-tile-title,.card .meta p").forEach(el=>{
      const c=clean(el.textContent);
      if(el.textContent!==c)el.textContent=c;
      if(!c&&el.classList.contains("pk-tile-title"))el.remove();
    });
    /* black tile rescue: cover img blank/broken -> show bright video frame */
    (root||document).querySelectorAll?.(".tile").forEach(tile=>{
      const img=tile.querySelector(".pk-tile-cover");
      const vid=tile.querySelector("video");
      if(img&&(!img.src||(img.complete&&img.naturalWidth===0))){
        tile.classList.remove("has-cover");img.remove();
        if(vid){vid.style.opacity="1";vid.style.filter="brightness(1.18) saturate(1.1)";
          const go=()=>{try{if(vid.duration)vid.currentTime=Math.min(1.5,vid.duration/3);}catch{}};
          if(vid.readyState>=1)go();else vid.addEventListener("loadedmetadata",go,{once:true});}
      }
    });
  }
  let queued=false;
  new MutationObserver(()=>{if(queued)return;queued=true;
    requestAnimationFrame(()=>{queued=false;cleanRoot(document);});})
    .observe(document.body,{childList:true,subtree:true});
  [100,600,1500,3500].forEach(ms=>setTimeout(()=>cleanRoot(document),ms));
  window.kwiktokCleanVideoOverlays=cleanRoot;
  console.info("KwikTok v145 — no watermark/logo/default title on gallery, feed or opened videos; real caption + small views only; bright cover fallback.");
})();

/* ===== v148 back arrows fixed app-wide =====
   Root cause: the v49 document-capture handler intercepted EVERY
   .back-btn and stopImmediatePropagation()ed it, so overlay backs
   (highlight Updates/Community/Tips/News/Love, visitor profile) never
   ran their own close handler — the view underneath changed while the
   overlay stayed on top, so the arrow looked dead. This window-capture
   handler runs first and is the single authority:
   overlay/sheet back closes that overlay; creator-profile back hides it
   and re-shows the screen underneath; every main-view back pops the
   navigation stack to the screen the user came from (fallback parent
   only when the stack is empty). Settings folder levels and Minis keep
   their own handlers (folder step / game cleanup). */
(function(){
  const FALLBACK={chatBack:"inbox",soundProfileBack:"sounds",supportBack:"profile",
    camClose:"feed",editProfileClose:"profile"};
  addEventListener("click",function(e){
    const back=e.target.closest&&e.target.closest(
      ".back-btn,[data-back],.pk-fs-back,.pk-banner-back,#editProfileClose,#camClose");
    if(!back)return;
    /* Settings folder step (level 1/2) is handled by v49 — do not steal it */
    const sView=document.querySelector("#settingsView");
    if(back.closest("#settingsView")&&sView&&!sView.hidden&&
       typeof window.kwiktokSettingsLevel==="function"&&window.kwiktokSettingsLevel()>0)return;
    e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
    /* 1. Overlay / sheet: close only the overlay, screen underneath stays */
    const overlay=back.closest(".pk-hl-view,.pk-follow-sheet");
    if(overlay){overlay.remove();return;}
    /* 2. Creator / visitor profile: hide it, re-show screen underneath */
    const creator=document.querySelector("#creatorProfileView");
    if(creator&&!creator.hidden&&back.closest("#creatorProfileView")){
      creator.hidden=true;
      const cur=(window.kwiktokNavStack&&window.kwiktokNavStack().current)||"feed";
      showView(cur==="chat"?"inbox":cur);
      return;
    }
    /* 3. Main views: pop nav stack to previous screen, else parent */
    const fallback=back.dataset?.back||FALLBACK[back.id]||
      (back.classList.contains("pk-banner-back")?"feed":undefined)||
      (back.classList.contains("profile-return-btn")?"settings":undefined);
    if(typeof window.kwiktokGoBack==="function")window.kwiktokGoBack(fallback);
    else showView(fallback||"feed");
  },true);
  console.info("KwikTok v148 — back arrows fixed app-wide: overlay backs close the overlay (Updates highlight included), creator profile returns underneath, main views pop the nav stack to the previous screen.");
})();

/* ===== v149 Following/Followers tappable everywhere, counts match =====
   @kwiktokstaff screenshot: 5 Following tap did nothing, followers
   list unseen. Backend follows is readable but empty; count 5 came
   from local follows set (id+username double entries). Window-capture
   handler runs before v144 inert-visitor handler; list resolves local
   follows to real profiles, backfills backend rows, dedupes, and syncs
   the displayed count to the real list length. Visitor profiles too. */
(function(){
  async function people149(targetId,kind,isOwn){
    if(!kwiktokSupabase||!isUuid(targetId))return null;
    const col=kind==="followers"?"following_id":"follower_id";
    const other=kind==="followers"?"follower_id":"following_id";
    const {data,error}=await kwiktokSupabase.from("follows").select(other).eq(col,targetId).limit(500);
    if(error)throw error;
    let ids=[...new Set((data||[]).map(r=>r[other]).filter(Boolean))];
    if(kind==="following"&&isOwn&&follows.size){
      const names=[...follows].filter(x=>x&&!isUuid(x)).map(x=>String(x).toLowerCase().replace(/^@/,""));
      let resolved=[...follows].filter(x=>isUuid(x));
      if(names.length){
        const {data:lp}=await kwiktokSupabase.from("profiles").select("id,username").in("username",names);
        (lp||[]).forEach(p=>resolved.push(p.id));
      }
      resolved=[...new Set(resolved)].filter(id=>String(id)!==String(targetId));
      const missing=resolved.filter(id=>!ids.includes(id));
      for(const id of missing){
        const {error:e2}=await kwiktokSupabase.from("follows").insert({follower_id:targetId,following_id:id});
        if(e2&&!/duplicate|unique|already/i.test(e2.message||""))console.warn("follow backfill",e2.message);
      }
      ids=[...new Set([...ids,...resolved])];
      /* dedupe local set to ids only so counts stop double-counting */
      follows.clear();ids.forEach(id=>follows.add(id));store.set("follows",[...follows]);
    }
    if(!ids.length)return [];
    let r=await kwiktokSupabase.from("profiles").select("id,username,display_name,avatar_url,role").in("id",ids);
    if(r.error)r=await kwiktokSupabase.from("profiles").select("id,username,display_name,avatar_url").in("id",ids);
    if(r.error)throw r.error;
    const byId=Object.fromEntries((r.data||[]).map(p=>[p.id,p]));
    return ids.map(id=>byId[id]).filter(Boolean).map(p=>({id:p.id,username:p.username,
      name:p.display_name||p.username,avatarUrl:p.avatar_url||"",role:p.role||"user",handle:"@"+p.username}));
  }
  const isFol149=p=>follows.has(p.id)||follows.has(p.username);
  async function open149(target,kind){
    document.querySelector(".pk-follow-sheet")?.remove();
    const sheet=document.createElement("section");
    sheet.className="pk-follow-sheet pk-follow-sheet149";
    sheet.style.zIndex="9999";
    sheet.setAttribute("role","dialog");
    sheet.innerHTML=`<header><button class="pk-fs-back" type="button" aria-label="Back">←</button>
      <div><strong>${kind==="followers"?"Followers":"Following"}</strong>
      <span class="pk-fs-sub"></span></div></header>
      <div class="pk-fs-list"><p class="muted pk-fs-empty">Loading…</p></div>`;
    sheet.querySelector(".pk-fs-sub").textContent=target.handle||("@"+(target.username||"kwiktok"));
    sheet.querySelector(".pk-fs-back").onclick=()=>sheet.remove();
    document.body.appendChild(sheet);
    const list=sheet.querySelector(".pk-fs-list");
    const isOwn=!!(authUser&&String(target.id)===String(authUser.id));
    let people;
    try{people=await people149(target.id,kind,isOwn);}
    catch(e){list.innerHTML='<p class="muted pk-fs-empty">Could not load this list: '+
      String(e.message||e).replace(/[<>&]/g,"")+'</p>';return;}
    if(people===null){list.innerHTML='<p class="muted pk-fs-empty">Sign in to see real followers and following.</p>';return;}
    /* count on profile = real list length */
    if(isOwn){
      if(kind==="following"){myStats.following=people.length;
        const el=document.querySelector("#statFollowing");if(el)el.textContent=formatCount(people.length);}
      else{myStats.followers=people.length;
        const el=document.querySelector("#statFollowers");if(el)el.textContent=formatCount(people.length);}
    }
    if(!people.length){list.innerHTML=`<p class="muted pk-fs-empty">${kind==="followers"?"No followers yet.":"Not following anyone yet."}</p>`;return;}
    list.innerHTML="";
    people.forEach(p=>{
      const row=document.createElement("div");row.className="pk-fs-row";
      const left=document.createElement("button");left.type="button";left.className="pk-fs-person";
      const av=document.createElement("span");av.className="avatar pk-fs-av";
      try{setAvatar(av,p);}catch{av.textContent=(p.name||"?").slice(0,1);}
      const tx=document.createElement("span");tx.className="pk-fs-text";
      const nm=document.createElement("span");nm.className="pk-fs-name";nm.textContent=p.name;
      const hd=document.createElement("span");hd.className="muted small";hd.textContent=p.handle;
      tx.append(nm,document.createElement("br"),hd);left.append(av,tx);
      left.onclick=()=>{sheet.remove();
        if(authUser&&String(p.id)===String(authUser.id))showView("profile");
        else openCreatorProfile({author:p.username,name:p.name,authorId:p.id,avatarUrl:p.avatarUrl,role:p.role});};
      row.appendChild(left);
      if(!authUser||String(p.id)!==String(authUser.id)){
        const btn=document.createElement("button");btn.type="button";
        btn.className="pk-fs-follow"+(isFol149(p)?" following":"");
        btn.textContent=isFol149(p)?"Following":(kind==="followers"?"Follow back":"Follow");
        btn.onclick=async()=>{
          if(!authUser||!kwiktokSupabase)return requireSignIn(()=>{});
          const on=isFol149(p);btn.disabled=true;
          try{
            const q=on?kwiktokSupabase.from("follows").delete().eq("follower_id",authUser.id).eq("following_id",p.id)
              :kwiktokSupabase.from("follows").insert({follower_id:authUser.id,following_id:p.id});
            const {error}=await q;
            if(error&&!/duplicate|unique|already/i.test(error.message||""))throw error;
            if(on){follows.delete(p.id);follows.delete(p.username);}else follows.add(p.id);
            store.set("follows",[...follows]);
            btn.textContent=on?"Follow":"Following";btn.classList.toggle("following",!on);
            if(typeof loadMyStats==="function")loadMyStats();
            if(kind==="following"&&isOwn)setTimeout(()=>open149(target,kind),250);
          }catch(e){toast("Follow failed: "+(e.message||e));}
          finally{btn.disabled=false;}
        };
        row.appendChild(btn);}
      list.appendChild(row);});
  }
  window.openFollowList=open149;
  /* window capture: runs before v144 document handler (visitor inert) */
  addEventListener("click",function(e){
    const cell=e.target.closest&&e.target.closest(
      "#profileView .profile-stats > div, #creatorProfileView .profile-stats > div");
    if(!cell)return;
    const label=(cell.querySelector("span")?.textContent||"").trim().toLowerCase();
    if(label!=="following"&&label!=="followers")return;
    e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
    if(cell.closest("#profileView")){
      if(!authUser)return requireSignIn(()=>{});
      open149({id:authUser.id,username:user?.username,handle:"@"+(user?.username||"kwiktok")},label);
    }else{
      const view=cell.closest("#creatorProfileView");
      const handle=(view.querySelector(".creator-profile-head .muted")?.textContent||"").trim();
      const username=handle.replace(/^@/,"");
      /* resolve id by username, then open */
      (async()=>{
        let id=view.dataset.userId||"";
        if(!isUuid(id)&&kwiktokSupabase&&username){
          const {data}=await kwiktokSupabase.from("profiles").select("id").eq("username",username).maybeSingle();
          id=data?.id||"";
        }
        if(isUuid(id))open149({id,username,handle:"@"+username},label);
        else toast("Could not load this profile list.");
      })();
    }
  },true);
  /* make both cells visibly tappable on every profile */
  function paint149(){
    document.querySelectorAll("#profileView .profile-stats > div, #creatorProfileView .profile-stats > div")
      .forEach(cell=>{
        const label=(cell.querySelector("span")?.textContent||"").trim().toLowerCase();
        if(label==="following"||label==="followers"){
          cell.classList.add("pk-stat-click");cell.setAttribute("role","button");
          cell.style.cursor="pointer";cell.style.pointerEvents="auto";
        }});
  }
  let q149=false;
  new MutationObserver(()=>{if(q149)return;q149=true;
    requestAnimationFrame(()=>{q149=false;paint149();});})
    .observe(document.body,{childList:true,subtree:true});
  paint149();
  console.info("KwikTok v149 — Following/Followers tappable on own + visitor profiles, real deduped lists, count matches list, tap person opens profile, back closes list.");
})();
