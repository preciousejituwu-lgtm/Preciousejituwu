(function () {
  var css =
    ".ach .acct{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin:34px 0 14px}" +
    ".ach .acct b{font-size:1.25rem}" +
    ".ach .acct small{display:block;color:var(--mut);font-size:.85rem;font-weight:400}" +
    ".ach .acct a{color:var(--acc);font-size:.9rem}" +
    ".reels{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:16px}" +
    ".reel{background:var(--card);border:1px solid var(--line);border-radius:18px;padding:12px;overflow:hidden}" +
    ".reel .v{display:inline-block;background:var(--acc);color:#000;font-weight:700;font-size:.85rem;border-radius:99px;padding:5px 14px;margin:2px 0 10px}" +
    ".reel iframe{display:block;width:100%;height:560px;border:0;border-radius:12px;background:#fff}";

  var style = document.createElement("style");
  style.textContent = css;
  document.head.appendChild(style);

  function reel(code, views, who) {
    return (
      '<div class="reel"><span class="v">\u25B6 ' + views + " views</span>" +
      '<iframe src="https://www.instagram.com/reel/' + code + '/embed/" loading="lazy" scrolling="no" allowfullscreen title="' +
      who + " reel, " + views + ' views"></iframe></div>'
    );
  }

  var html =
    "<h2>Major achievements</h2>" +
    '<div class="acct"><div><b>@saleeim19</b><small>Grew from 1,000 to 154,000+ followers</small></div>' +
    '<a href="https://instagram.com/saleeim19" target="_blank" rel="noopener">View account \u2197</a></div>' +
    '<div class="reels">' +
    reel("CqMPdEVoADJ", "1.1M", "saleeim19") +
    reel("Cp_Xmkbo3RO", "600K+", "saleeim19") +
    reel("DUAUYvbCAwV", "280K+", "saleeim19") +
    reel("DLzirQtI1PB", "39K+", "saleeim19") +
    "</div>" +
    '<div class="acct"><div><b>@eds.designs_</b><small>Scheduled posting, content calendars and engagement</small></div>' +
    '<a href="https://instagram.com/eds.designs_" target="_blank" rel="noopener">View account \u2197</a></div>' +
    '<div class="reels">' +
    reel("DSRtaGUDd2M", "49.5K", "eds.designs_") +
    reel("DRl_Q4kjVbf", "16K+", "eds.designs_") +
    "</div>";

  var sec = document.createElement("section");
  sec.className = "ach";
  sec.id = "achievements";
  sec.innerHTML = html;

  var work = document.getElementById("work");
  if (work && work.parentNode) {
    work.parentNode.insertBefore(sec, work);
  }
})();
