// 本文中の用語に、用語集の説明をホバーで出す。
// 用語集（glossary/terms.yml）が唯一の定義元。ページごとに初出だけ印を付ける。
(function () {
  var SKIP = { CODE: 1, PRE: 1, A: 1, ABBR: 1, H1: 1, H2: 1, H3: 1, H4: 1, SCRIPT: 1, STYLE: 1, SVG: 1 };

  function annotate() {
    var root = document.querySelector(".md-content article");
    if (!root || !window.GLOSSARY || root.dataset.glossaryDone) return;
    if (location.pathname.replace(/\/$/, "").endsWith("/glossary")) return;
    root.dataset.glossaryDone = "1";

    var terms = window.GLOSSARY.slice().sort(function (a, b) { return b.term.length - a.term.length; });
    var used = {};

    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: function (node) {
        for (var p = node.parentNode; p && p !== root; p = p.parentNode) {
          if (SKIP[p.nodeName] || (p.classList && (p.classList.contains("mermaid") || p.classList.contains("glossary-term")))) {
            return NodeFilter.FILTER_REJECT;
          }
        }
        return node.nodeValue.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
      }
    });
    var nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);

    nodes.forEach(function (node) {
      var text = node.nodeValue;
      // このテキストの中で、まだ使っていない用語の最初の出現位置を探す
      var best = null;
      terms.forEach(function (t) {
        if (used[t.term]) return;
        var i = text.indexOf(t.term);
        if (i >= 0 && (best === null || i < best.i || (i === best.i && t.term.length > best.t.term.length))) {
          best = { i: i, t: t };
        }
      });
      if (!best) return;
      used[best.t.term] = true;
      var after = node.splitText(best.i);
      after.splitText(best.t.term.length);
      var abbr = document.createElement("abbr");
      abbr.className = "glossary-term";
      abbr.title = best.t.def;
      abbr.textContent = best.t.term;
      after.parentNode.replaceChild(abbr, after);
    });
  }

  if (window.document$ && window.document$.subscribe) {
    window.document$.subscribe(annotate);
  } else {
    document.addEventListener("DOMContentLoaded", annotate);
  }
})();
