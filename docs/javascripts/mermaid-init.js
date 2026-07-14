/* Render de diagramas Mermaid auto-alojado (sin CDN). */
mermaid.initialize({
  startOnLoad: false,
  theme: "neutral",
  themeVariables: {
    fontFamily: '"Myriad Pro", -apple-system, sans-serif'
  },
  flowchart: { htmlLabels: true, curve: "basis" }
});

/* Renderiza solo los diagramas visibles: mermaid falla si el nodo está
   oculto (p. ej., dentro de una pestaña inactiva, display:none). */
function ogdRenderMermaid() {
  var nodes = document.querySelectorAll(".mermaid-ogd:not([data-processed])");
  var visibles = Array.prototype.filter.call(nodes, function (n) {
    return n.offsetParent !== null;
  });
  if (visibles.length) {
    mermaid.run({ nodes: visibles });
  }
}

/* document$ es el observable de Material para navegación instantánea. */
if (typeof document$ !== "undefined") {
  document$.subscribe(ogdRenderMermaid);
} else {
  document.addEventListener("DOMContentLoaded", ogdRenderMermaid);
}

/* Al cambiar de pestaña (pymdownx.tabbed usa inputs radio), renderiza
   los diagramas que recién se hicieron visibles. */
document.addEventListener("change", function (e) {
  if (e.target && e.target.matches && e.target.matches(".tabbed-set input")) {
    setTimeout(ogdRenderMermaid, 0);
  }
});
