// 中央ロビー（index.html）と、ゲームのページ（fishing.html）で同じ物を使う。無い部品は飛ばす
const $ = (id) => document.getElementById(id);

// アドレス
if (ADDRESS && $("addr")) {
  $("addr").textContent = ADDRESS;
  $("copy").hidden = false;
  $("copy").addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(ADDRESS); $("copy").textContent = "コピーしました"; }
    catch { getSelection().selectAllChildren($("addr")); $("copy").textContent = "選んだので、コピーしてください"; }
    setTimeout(() => ($("copy").textContent = "アドレスをコピー"), 2500);
  });
}

// 報告と更新情報
if (REPORT_URL && $("report")) { $("report").hidden = false; $("report").firstElementChild.href = REPORT_URL; }
for (const [day, text] of $("news") ? NEWS : []) {
  const li = document.createElement("li"), t = document.createElement("time");
  t.textContent = day; li.append(t, text); $("news").append(li);
}

// 図鑑の影
for (let n = 0; $("kage") && n < 93; n++) {
  const i = document.createElement("i");
  i.style.setProperty("--n", n); $("kage").append(i);
}

// 釣り糸と、今いる所
const links = [...document.querySelectorAll('.top nav a')], parts = links.map((a) => document.querySelector(a.getAttribute("href")));
let waiting = false, now = null;
function draw() {
  waiting = false;
  const p = Math.min(1, scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight));
  document.documentElement.style.setProperty("--p", p.toFixed(4)); if ($("depth")) $("depth").textContent = Math.round(p * 3000);
  const at = parts.filter((s) => s.getBoundingClientRect().top < innerHeight * 0.4).pop(), a = links[parts.indexOf(at)] || null;
  if (a !== now) {
    now?.classList.remove("on"); a?.classList.add("on"); now = a;
    if (a) a.parentElement.scrollLeft = a.offsetLeft - a.parentElement.offsetLeft - 40;
  }
}
addEventListener("scroll", () => { if (!waiting) { waiting = true; requestAnimationFrame(draw); } }, { passive: true });
addEventListener("resize", draw);
draw();
