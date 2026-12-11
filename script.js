// ===== ここを書き換えると内容が変わります =====
const REPORT_URL = ""; // 報告フォーム(Googleフォームなど)のURL
const NEWS = [["2026/12/12", "サイトを作りました。"]];

const $ = (id) => document.getElementById(id);
if ($("newsList")) $("newsList").innerHTML = NEWS.map(([d, t]) => `<li>${d} ${t}</li>`).join("");
if ($("report")) {
  if (REPORT_URL) $("report").href = REPORT_URL;
  else $("report").addEventListener("click", (e) => { e.preventDefault(); e.target.textContent = "報告フォームは準備中です"; });
}
