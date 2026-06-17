export function splitLines(container) {
  container.querySelectorAll("[data-text]").forEach((line) => {
    const text = line.dataset.text;
    line.innerHTML = "";
    [...text].forEach((ch) => {
      const span = document.createElement("span");
      span.className = "char";
      span.textContent = ch === " " ? "\u00a0" : ch;
      line.appendChild(span);
    });
  });
}