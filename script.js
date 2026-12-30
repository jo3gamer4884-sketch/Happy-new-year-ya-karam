/* ========== EDIT EVERYTHING HERE ========== */
const CONFIG = {
  password: "بحبككككككككككككككك",              // <-- WEBSITE PASSWORD
  herName: "Koktyyyy", nickname: "Karomtsy", myName: "Koktk",
  anniversary: "December 4, 2026]",
  countdownTarget: "2027-01-01T00:00:00",   // visitor's local time
  song: "music/song.mp3", songName: "We malo",
  gateTitle: "a little something", countTitle: "countdown ’til new year",
  countSub: "miles apart, but counting down together", countButton: "open your new year surprise ♡",
  greeting: "Happy New Year,\nMy Love! ♡",
  // {nickname} {herName} {myName} {anniversary} are filled in automatically
  letter: [
    "happy new year, ya 7yaty ♡",
    "happy new year, {nickname}! مش قادر اقولك أو اوصفلك انا قد ايه مبسوط وفرحان اني هختم السنه دي وادخل السنه الجديده وانا معاكي.",
    "لما ارجع وابص للحاجات الي حصلتلي السنه دي بعرف قد ايه انك أهم واحسن حاجة حصلتلي السنه دي اه عرفنا بعض متأخر بس مش مهم عملنا ذكريات اه مش كتيره بس عملنا وإن شاءالله الذكريات الجاية والسنين الجاية كتيييييير اوي كل ذكره بسيطه بينا عمرها ما اختفت بفضل افكر فيهم كل يوم وضحكتك الي مبتفارقش ودني وصوت الي دايما وصورتك الي مرسومه في عنيه وكل الكلام الي قولناه وكلامك الحلو ليا ووقفتك جنبي في أيام صعبه بتعدي عليا اه انتي ممكن متبقيش عارفه ده بس اوقات لما بيعدي عليا وقت صعب لو مش هنتكلم حتى أو من مجرد ماسدچ صغيرة منك كل حاجه بتفرق جامد في يومي عايزك تعرفي اني دايما جنبك وهفضل طول عمري اختارك من بين كل الناس",
    "عارف انك بتكرهي الكلمه دي بس بجد شكرا انك بقيتي جزء من يومي ولا مش جزء عادي انتي اهم جزء في يومي ده لو مكنتيش يومي كله حتى لو مش بنتكلم بفضل دايما افكر فيكي شكرا انك بتسمعيني ودايما بتعرفي تحسني مودي لو يومي مكانش احسن حاجه شكرا على صبرك عليا وحبك ليا والمجهود الي بتقدميه في علاقتنا",
    "السنه دي مش عندي غير امنيه واحده مش عايز اكتر من اني اشوفك مبسوطه ونفضل دايما لبعض وبنحب بعض واشوفك ناجحه ومبسوطه  وتحققي كل الي نفسك فيه وانك عمرك ما تنسي قد ايه انك شاطره وجميلةةةة اويييييي وانتي دايما جنبك وهفضل ادعمك لحد اخر نفس ❤️",
    "وبالنسبة لينا اتمنى أننا نعمل ذكريات كتييييير اوي نفضل نحكي ونتحاكه بيها كول عمرنا، نفهم بعض اكتر و نحب بعض اكتر وبالطرق الي تخلينا نحس اننا امان لبعض ومقدرين بعض",
    "بحبك اويييي وافتكري اني هفضل طول عمري جنبك وفي ضهرك وبحبك ❤️",
    "since {anniversary}, yours, {myName}"
  ],
  momentsTitle: "our little moments of 2026", momentsSub: "some of my favorite memories with you",
  momentsText: "ملناش صور أو فديوهات كتير مع بعض بس كل لحظه بينا هي كنز بالنسبة ليا وكل ذكرى من دول هي سبب في أن 2026 كانت سنه مميزة عليا كل لحظه معاكي ولو بسيطه بتبقى عبارة عن حاجه كبيرةةة اوي وتستحق اني احتفظ بيها، ولو رجع بيا الزمن هفضل اعيد كل لحظه معاكي ❤️",
  moreTitle: "more memories i wish to fill with u", moreSub: "our story won't end here",
  moreText: "if 2026 gave me so many reasons to smile because of you, i can’t wait to see what 2027 has in store for us. more pictures, more laughter, more dates, more late-night talks. this is just another chapter of our story. ♡",
  wishTitle: "حاجات بتمناها لينا السنه دي",
  wishes: [ // alternates left, right
    "كلام اكتر في مواضيع اغرب واغرب 😂", "نفضل دايما نختار بعض حتى لو المواضيع بقت اصعب واصعب",
    "ذكريات اكتر علشان نفضل نفتكرها ونبتسم", "ضحك اكتر ومفاجآت اكتر ولحظات حلوة مابينا",
    "مستني اليوم اللي أشوفك فيه وأفضل جنبك شوية حبتين عن كل مرة واخدك في حضني جامد واعوضك عن كل مره وحشتيني فيها", "نكبر سوا ونبقى احسن وانسب لبعض",
    "نصبر ونفهم على بعض اكتر حتى في الأوقات الصعبه", "سنين تانيه كتير نبداها سوااا لحد ما نبقى بنقدي كل الليل سوا"],
  songTitle: "we malo", ending: "",
  photos: {
    greet: "images/photo1.jpg", letter0: "images/photo2.jpg", letter1: "images/photo3.jpg",
    song: "images/photo11.jpg", final: "images/photo12.jpg",
    moments: [["videos/video1.mp4",""],["videos/video2.mp4",""],["videos/video3.mp4",""]],   // [file, caption]
    more: [["images/photo7.jpg",""],["images/photo8.jpg",""],["images/photo9.jpg",""],["images/photo10.jpg",""]]
  }
};
/* ========== END OF SETTINGS ========== */
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const fill = s => s.replace(/\{(\w+)\}/g, (m, k) => CONFIG[k] ?? m);
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };
const img = (src, alt) => Object.assign(el("img"), { src, alt: alt || "our photo" });
function video(src) {
  const v = Object.assign(el("video"), { controls: true, playsInline: true, preload: "metadata" });
  v.onerror = () => v.replaceWith(el("div", "novid", "add " + src));
  v.onplay = () => { $("#audio").pause(); $$("video").forEach(o => o !== v && o.pause()); };
  v.src = src + "#t=0.1";
  return v;
}
$$("[data-t]").forEach(e => e.textContent = fill(CONFIG[e.dataset.t]));
$$("[data-img]").forEach(e => e.append(img(CONFIG.photos[e.dataset.img])));
$("[data-bg]").style.backgroundImage = `url("${CONFIG.photos.greet}")`;
$$("[data-row]").forEach(row => CONFIG.photos[row.dataset.row].forEach(([src, cap], i) => {
  const f = el("figure", "r " + (row.classList.contains("pols") ? "pol" : ""));
  f.style.setProperty("--r", [-5, 2, -2, 4][i % 4] + "deg"); f.style.animationDelay = -i * 1.3 + "s";
  f.append(/\.(mp4|webm|mov)$/i.test(src) ? video(src) : img(src, cap), el("figcaption", "", cap)); row.append(f);
}));
$$(".pair figure").forEach((f, i) => f.style.setProperty("--r", (i ? 8 : -8) + "deg"));
CONFIG.letter.forEach(t => $("#text").append(el("p", "r", fill(t))));
CONFIG.wishes.forEach((t, i) => { const p = el("p", "wish r " + (i % 2 ? "R" : "L")); p.append(el("span", "", t)); $(".grid").append(p); });
$$("[data-t], .wish").forEach(e => { if (/[\u0600-\u06FF]/.test(e.textContent)) e.dir = "rtl"; }); // Arabic reads right to left
$("#bouquet").innerHTML = [[100,45],[62,70],[138,68],[80,105],[122,108],[45,120],[155,118]].map(([x,y]) =>
  `<path d="M${x} ${y}L100 225" stroke="#58743c" stroke-width="4"/><path d="M${x-20} ${y-22}l10 12 10-18 10 18 10-12q8 50-20 50t-20-50" fill="#d8343a" stroke="#f58a80"/>`).join("") +
  '<path d="M30 135L100 205 170 135 122 310H78Z" fill="#f3e6cf"/><path d="M30 135L105 230 78 310Z" fill="#e4d0ae"/><path d="M100 225q-50-30-35 10zq50-30 35 10zl-20 50m20-50l20 50" fill="#c9a77c" stroke="#a8845a" stroke-width="3"/>';

// decorations: stars and fireworks
const rays = Array.from({length: 18}, (_, i) => { const a = i * Math.PI / 9, l = i % 2 ? 32 : 48; return `M50 50L${50 + l*Math.cos(a)} ${50 + l*Math.sin(a)}`; }).join("");
[["#more",3,30,1],["#more",82,62,1],["#song",72,12,1],["#more",90,25],["#end",14,18],["#end",20,55],["#end",82,55],["#end",76,82],["#end",24,85]].forEach(([s,x,y,fw], i) => {
  const d = el("span", "deco", fw ? "" : "☆"); if (fw) d.innerHTML = `<svg class="fw" viewBox="0 0 100 100"><path d="${rays}"/></svg>`;
  d.style.cssText = `left:${x}%;top:${y}%;animation-delay:${-i*.7}s`; $(s).append(d);
});
for (let i = 0; i < 22; i++) { const s = el("i", "spark"); s.style.cssText = `left:${Math.random()*100}%;top:${Math.random()*100}%;animation-delay:${-Math.random()*4}s`; document.body.append(s); }

// password
$("#gate form").onsubmit = e => { e.preventDefault();
  if ($("#pw").value.trim() !== CONFIG.password) return $("#err").textContent = "That password didn’t match. Try again.";
  $("#gate").classList.add("gone"); document.body.classList.remove("locked"); };

// countdown
function tick() {
  let s = Math.max(0, Math.floor((new Date(CONFIG.countdownTarget) - Date.now()) / 1000));
  const v = [s / 86400 | 0, (s / 3600 | 0) % 24, (s / 60 | 0) % 60, s % 60];
  $("#timer").innerHTML = ["DAYS","HOURS","MINUTES","SECONDS"].map((l, i) => `<div>${i ? String(v[i]).padStart(2,"0") : v[i]}<small>${l}</small></div>`).join("<span>:</span>");
}
tick(); setInterval(tick, 1000);

// navigation and scroll effects
$(".open").onclick = () => { $("#count").classList.add("fade"); setTimeout(() => {
  document.body.classList.add("open-all"); $("#greet").scrollIntoView({behavior: "instant"});
  setTimeout(() => $("#count").classList.remove("fade"), 300); }, 900); };
$$(".next").forEach(b => b.onclick = () => b.closest("section").nextElementSibling.scrollIntoView({behavior: "smooth"}));
const io = new IntersectionObserver(es => es.forEach(x => x.isIntersecting && x.target.classList.add("in")), {threshold: .15});
$$(".r").forEach(e => io.observe(e));
addEventListener("scroll", () => $$(".deco").forEach(d => d.style.translate = `0 ${d.parentElement.getBoundingClientRect().top * .08}px`), {passive: true});

// music (never autoplays)
const a = $("#audio"), time = t => isFinite(t) ? `${t/60|0}:${String(t%60|0).padStart(2,"0")}` : "0:00";
let missing = false, timer;
function warn() { const m = "No song found. Add your file as music/song.mp3, then reload."; $("#msg").textContent = $("#toast").textContent = m; clearTimeout(timer); timer = setTimeout(() => $("#toast").textContent = "", 5000); }
a.addEventListener("error", () => { missing = true; $("#msg").textContent = "No song found. Add your file as music/song.mp3, then reload."; });
a.src = CONFIG.song; a.loop = true; a.volume = .8;
$$(".play").forEach(b => b.onclick = () => missing ? warn() : a.paused ? a.play().catch(warn) : a.pause());
const sync = () => { $$(".play").forEach(b => b.textContent = a.paused ? "▶" : "❚❚"); $("#song").classList.toggle("on", !a.paused); };
a.onplay = () => { $$("video").forEach(v => v.pause()); sync(); };
a.onpause = sync;
a.onloadedmetadata = () => $("#dur").textContent = time(a.duration);
a.ontimeupdate = () => { $("#now").textContent = time(a.currentTime); $("#seek").value = a.currentTime / a.duration * 100 || 0; };
$("#seek").oninput = e => { if (a.duration) a.currentTime = e.target.value / 100 * a.duration; };
$("#vol").oninput = e => { a.volume = e.target.value; a.muted = false; };
$("#mute").onclick = () => a.muted = !a.muted;
a.onvolumechange = () => $("#mute").textContent = a.muted || !a.volume ? "🔇" : "🔊";
