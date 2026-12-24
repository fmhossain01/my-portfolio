/* Lightweight client-side filter for the insights grid (?q=term). */
(function () {
  "use strict";
  var grid = document.getElementById("insights-grid");
  var status = document.getElementById("search-status");
  if (!grid || !status) return;

  var params = new URLSearchParams(window.location.search);
  var query = (params.get("q") || "").trim();
  if (!query) return;

  var terms = query.toLowerCase().split(/\s+/).filter(Boolean);
  var cards = Array.prototype.slice.call(grid.querySelectorAll(".blog-card"));
  var matches = 0;

  cards.forEach(function (card) {
    var text = (card.textContent || "").toLowerCase();
    var match = terms.every(function (t) { return text.indexOf(t) !== -1; });
    var col = card.closest('[class*="col-"]') || card;
    col.hidden = !match;
    col.style.display = match ? "" : "none";
    if (match) matches += 1;
  });

  status.hidden = false;
  status.textContent = "";

  var summary = document.createElement("span");
  summary.textContent = matches > 0
    ? matches + (matches === 1 ? " result" : " results") + ' for "' + query + '". '
    : 'No results found for "' + query + '". ';

  var reset = document.createElement("a");
  reset.href = "blog-col-4.html";
  reset.textContent = matches > 0 ? "Clear search" : "View all insights";

  status.appendChild(summary);
  status.appendChild(reset);
})();
