(() => {
  const hov = matchMedia("(hover:hover)").matches,
    calm = matchMedia("(prefers-reduced-motion:reduce)").matches;
  const $ = (s, r = document) => [...r.querySelectorAll(s)];
  // scroll progress, header size, back to top
  const bar = document.createElement("div");
  bar.className = "bar";
  const up = document.createElement("button");
  up.className = "top";
  up.setAttribute("aria-label", "Back to top");
  up.textContent = "\u2191";
  document.body.append(bar, up);
  const hd = document.querySelector("header");
  const onScroll = () => {
    const y = scrollY,
      m = document.documentElement.scrollHeight - innerHeight;
    bar.style.width = (m > 0 ? (y / m) * 100 : 0) + "%";
    hd.classList.toggle("sm", y > 20);
    document.documentElement.style.setProperty("--sy", y);
    up.classList.toggle("on", y > 600);
  };
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  up.onclick = () => scrollTo({ top: 0, behavior: "smooth" });
  // reveal on scroll
  if (!calm && "IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.12 },
    );
    $(
      ".tool,.stat,.fw,.cr,.sh,.gal2 figure,main .g2>*,main .sk>*,.card,.cr,.logo-note>*,.ft>*,.cs>*,.trio>*,.tlw li,.lead2",
    ).forEach((el, i) => {
      el.classList.add("rv");
      el.style.transitionDelay = (i % 4) * 70 + "ms";
      io.observe(el);
    });
  }
  // hero parallax
  const hero = document.querySelector(".hero");
  if (hero && hov && !calm) {
    const [s1, s2, m] = $("img", hero);
    hero.addEventListener("mousemove", (e) => {
      const r = hero.getBoundingClientRect(),
        x = (e.clientX - r.left) / r.width - 0.5,
        y = (e.clientY - r.top) / r.height - 0.5;
      s1.style.transform = `translate(${46 + x * 40}px,${10 + y * 20}px)`;
      s2.style.transform = `translate(${-44 + x * -40}px,${6 + y * -16}px)`;
      m.style.transform = `translate(${x * -10}px,${y * -6}px)`;
      $(".tl", hero).forEach((t, i) => {
        const d = 10 + (i % 3) * 8;
        t.style.translate = `${x * d}px ${y * d}px`;
      });
    });
    hero.addEventListener("mouseleave", () => {
      [s1, s2, m].forEach((i) => (i.style.transform = ""));
      $(".tl", hero).forEach((t) => (t.style.translate = ""));
    });
  }
  // card tilt
  if (hov && !calm)
    $(".card:not(.soon),.pl").forEach((c) => {
      c.addEventListener("mousemove", (e) => {
        const r = c.getBoundingClientRect(),
          x = (e.clientX - r.left) / r.width - 0.5,
          y = (e.clientY - r.top) / r.height - 0.5;
        c.style.transition = "transform .1s";
        c.style.transform = `perspective(800px) rotateX(${-y * 6}deg) rotateY(${x * 8}deg) translateY(-6px)`;
      });
      c.addEventListener("mouseleave", () => {
        c.style.transition = "";
        c.style.transform = "";
      });
    });
  // lightbox
  const lb = document.createElement("div");
  lb.className = "lb";
  lb.innerHTML = '<img alt="">';
  document.body.append(lb);
  const li = lb.firstChild;
  const close = () => lb.classList.remove("on");
  lb.onclick = close;
  addEventListener("keydown", (e) => e.key === "Escape" && close());
  $(".card img,.logo-note img,.csi img,.pimg img,.gal2 img").forEach((i) => {
    i.classList.add("zoom");
    i.addEventListener("click", () => {
      li.src = i.src;
      li.alt = i.alt;
      lb.classList.add("on");
    });
  });
  // page transition
  $("a[href]").forEach((a) => {
    const u = new URL(a.href, location.href);
    if (
      u.origin !== location.origin ||
      a.target ||
      u.pathname === location.pathname ||
      /\.pdf$/.test(u.pathname)
    )
      return;
    a.addEventListener("click", (e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault();
      document.body.classList.add("leaving");
      setTimeout(() => (location.href = u.href), 200);
    });
  });
  addEventListener("pageshow", () => document.body.classList.remove("leaving"));

  // headline word reveal
  if (!calm)
    $("main h1").forEach((h) => {
      const t = h.textContent.trim();
      h.setAttribute("aria-label", t);
      h.innerHTML = t
        .split(/\s+/)
        .map(
          (w, i) => `<span class="w" aria-hidden="true"><span style="--i:${i}">${w}</span></span>`,
        )
        .join(" ");
    });
  // spotlight (mouse and touch)
  if (!calm) {
    const sp = document.createElement("div");
    sp.className = "spot";
    document.body.append(sp);
    const mv = (x, y) => {
      const s = document.documentElement.style;
      s.setProperty("--mx", x + "px");
      s.setProperty("--my", y + "px");
    };
    addEventListener("mousemove", (e) => mv(e.clientX, e.clientY), { passive: true });
    ["touchstart", "touchmove"].forEach((k) =>
      addEventListener(k, (e) => mv(e.touches[0].clientX, e.touches[0].clientY), { passive: true }),
    );
  }
  // desktop: magnetic buttons, card glow
  if (hov && !calm) {
    $(".btn").forEach((b) => {
      b.addEventListener("mousemove", (e) => {
        const r = b.getBoundingClientRect();
        b.style.translate = `${(e.clientX - r.left - r.width / 2) * 0.25}px ${(e.clientY - r.top - r.height / 2) * 0.35}px`;
      });
      b.addEventListener("mouseleave", () => (b.style.translate = ""));
    });
    $(".card").forEach((c) =>
      c.addEventListener("mousemove", (e) => {
        const r = c.getBoundingClientRect();
        c.style.setProperty("--x", e.clientX - r.left + "px");
        c.style.setProperty("--y", e.clientY - r.top + "px");
      }),
    );
  }
  // touch: drag on the hero, tap the tool tiles and cards
  if (!hov && !calm) {
    if (hero) {
      const [a1, a2, a3] = $("img", hero),
        tl = $(".tl", hero);
      const rs = () => {
        [a1, a2, a3].forEach((i) => (i.style.transform = ""));
        tl.forEach((t) => (t.style.translate = ""));
      };
      hero.addEventListener(
        "touchmove",
        (e) => {
          const t = e.touches[0],
            r = hero.getBoundingClientRect(),
            x = (t.clientX - r.left) / r.width - 0.5,
            y = (t.clientY - r.top) / r.height - 0.5;
          a1.style.transform = `translate(${20 + x * 30}px,${6 + y * 14}px)`;
          a2.style.transform = `translate(${-20 + x * -30}px,${4 + y * -12}px)`;
          a3.style.transform = `translate(${x * -8}px,${y * -4}px)`;
          tl.forEach((t2, i) => {
            const d = 8 + (i % 3) * 6;
            t2.style.translate = `${x * d}px ${y * d}px`;
          });
        },
        { passive: true },
      );
      hero.addEventListener("touchend", rs);
    }
    $(".tl").forEach((t) =>
      t.addEventListener("click", () => {
        t.classList.add("pop");
        setTimeout(() => t.classList.remove("pop"), 1500);
      }),
    );
    $(".card:not(.soon)").forEach((c) =>
      c.addEventListener(
        "touchstart",
        (e) => {
          const t = e.touches[0],
            r = c.getBoundingClientRect();
          c.style.setProperty("--x", t.clientX - r.left + "px");
          c.style.setProperty("--y", t.clientY - r.top + "px");
          c.classList.add("tap");
          setTimeout(() => c.classList.remove("tap"), 700);
        },
        { passive: true },
      ),
    );
  }

  // project pages: process steps light up, hero image follows the mouse
  if ("IntersectionObserver" in window && !calm) {
    const po = new IntersectionObserver(
      (es) => es.forEach((e) => e.target.classList.toggle("on", e.isIntersecting)),
      { threshold: 0.9, rootMargin: "0px 0px -25% 0px" },
    );
    $(".proc li").forEach((l) => po.observe(l));
  } else $(".proc li").forEach((l) => l.classList.add("on"));
  const pi = document.querySelector(".pimg img");
  if (pi && hov && !calm) {
    const bx = pi.parentElement;
    bx.addEventListener("mousemove", (e) => {
      const r = bx.getBoundingClientRect(),
        x = (e.clientX - r.left) / r.width - 0.5,
        y = (e.clientY - r.top) / r.height - 0.5;
      pi.style.transform = `scale(1.06) translate(${x * -16}px,${y * -10}px)`;
    });
    bx.addEventListener("mouseleave", () => (pi.style.transform = ""));
  }
})();
