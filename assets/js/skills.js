// Skills page: category filter
(() => {
  const bar = document.querySelector(".flt");
  if (!bar) return;
  const tiles = [...document.querySelectorAll(".tool")],
    fc = bar.querySelector(".fc");
  const apply = (k) => {
    let n = 0;
    tiles.forEach((t) => {
      const show = k === "all" || t.dataset.c === k;
      t.classList.toggle("hide", !show);
      if (show) {
        n++;
        t.classList.add("in");
        t.classList.remove("pop");
        void t.offsetWidth;
        t.classList.add("pop");
      }
    });
    bar
      .querySelectorAll("button")
      .forEach((b) => b.setAttribute("aria-pressed", b.dataset.f === k));
    fc.textContent = n + (n === 1 ? " skill" : " skills");
  };
  bar.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (b) apply(b.dataset.f);
  });
  apply("all");
})();
