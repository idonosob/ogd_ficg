/* Render de diagramas Mermaid auto-alojado (sin CDN). */
mermaid.initialize({
  startOnLoad: false,
  theme: "neutral",
  themeVariables: {
    fontFamily: '"Myriad Pro", -apple-system, sans-serif'
  },
  flowchart: { htmlLabels: true, curve: "basis" }
});

function ogdRenderMermaid() {
  var nodes = document.querySelectorAll(".mermaid-ogd:not([data-processed])");
  if (nodes.length) {
    mermaid.run({ nodes: nodes });
  }
}

/* document$ es el observable de Material para navegación instantánea. */
if (typeof document$ !== "undefined") {
  document$.subscribe(ogdRenderMermaid);
} else {
  document.addEventListener("DOMContentLoaded", ogdRenderMermaid);
}
