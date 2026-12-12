// Background effects: aurora, particle network, count-up, tilt
(() => {
  const calm = matchMedia("(prefers-reduced-motion:reduce)").matches;
  const au = document.createElement("div");
  au.className = "aurora";
  au.setAttribute("aria-hidden", "true");
  au.innerHTML = "<i></i><i></i><i></i>";
  document.body.prepend(au);
  if (!calm) {
    const c = document.createElement("canvas");
    c.className = "fx";
    c.setAttribute("aria-hidden", "true");
    document.body.prepend(c);
    const x = c.getContext("2d");
    let w,
      h,
      d = Math.min(devicePixelRatio || 1, 2),
      P = [],
      mx = -999,
      my = -999,
      run = true;
    const N = () => (innerWidth < 700 ? 32 : 70);
    const size = () => {
      w = innerWidth;
      h = innerHeight;
      c.width = w * d;
      c.height = h * d;
      x.setTransform(d, 0, 0, d, 0, 0);
      P = Array.from({ length: N() }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
      }));
    };
    size();
    addEventListener("resize", size);
    addEventListener(
      "mousemove",
      (e) => {
        mx = e.clientX;
        my = e.clientY;
      },
      { passive: true },
    );
    document.addEventListener("visibilitychange", () => {
      run = !document.hidden;
      if (run) tick();
    });
    const tick = () => {
      if (!run) return;
      x.clearRect(0, 0, w, h);
      for (const p of P) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
        x.fillStyle = "rgba(200,210,255,.45)";
        x.beginPath();
        x.arc(p.x, p.y, 1.2, 0, 6.283);
        x.fill();
      }
      for (let i = 0; i < P.length; i++) {
        for (let j = i + 1; j < P.length; j++) {
          const a = P[i],
            b = P[j],
            dx = a.x - b.x,
            dy = a.y - b.y,
            q = dx * dx + dy * dy;
          if (q < 14400) {
            x.strokeStyle = `rgba(150,170,255,${0.16 * (1 - q / 14400)})`;
            x.lineWidth = 1;
            x.beginPath();
            x.moveTo(a.x, a.y);
            x.lineTo(b.x, b.y);
            x.stroke();
          }
        }
        const a = P[i],
          dx = a.x - mx,
          dy = a.y - my,
          q = dx * dx + dy * dy;
        if (q < 22500) {
          x.strokeStyle = `rgba(200,215,255,${0.35 * (1 - q / 22500)})`;
          x.beginPath();
          x.moveTo(a.x, a.y);
          x.lineTo(mx, my);
          x.stroke();
        }
      }
      requestAnimationFrame(tick);
    };
    tick();
  }
  const cn = [...document.querySelectorAll(".stat b[data-n]")];
  if (cn.length) {
    const go = (el) => {
      const t = +el.dataset.n;
      if (calm) {
        el.textContent = t;
        return;
      }
      let s = null;
      const st = (n) => {
        s = s || n;
        const p = Math.min((n - s) / 1100, 1);
        el.textContent = Math.round(t * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(st);
      };
      requestAnimationFrame(st);
    };
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting) {
            go(e.target);
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.6 },
    );
    cn.forEach((e) => io.observe(e));
  }
  if (matchMedia("(hover:hover)").matches && !calm)
    document.querySelectorAll(".tool,.stat,.fw").forEach((c) => {
      c.addEventListener("mousemove", (e) => {
        const r = c.getBoundingClientRect(),
          px = (e.clientX - r.left) / r.width - 0.5,
          py = (e.clientY - r.top) / r.height - 0.5;
        c.style.transition = "transform .1s";
        c.style.transform = `perspective(700px) rotateX(${-py * 8}deg) rotateY(${px * 10}deg) translateY(-4px)`;
      });
      c.addEventListener("mouseleave", () => {
        c.style.transition = "";
        c.style.transform = "";
      });
    });
})();

// Per-page accent, watermark, drifting shapes, marquee, typed role, timeline
(() => {
  const calm = matchMedia("(prefers-reduced-motion:reduce)").matches;
  const de = document.documentElement;
  const f = location.pathname.split("/").pop().replace(".html", "") || "index";
  const key = f.replace("project-", "");
  de.dataset.p = key;
  const main = document.querySelector("main");
  const WM = {
    index: "ILB",
    about: "ABOUT",
    skills: "SKILLS",
    work: "WORK",
    pwd: "01",
    vetiwell: "02",
    claushop: "03",
  };
  if (main && WM[key]) {
    const w = document.createElement("div");
    w.className = "wm";
    w.setAttribute("aria-hidden", "true");
    w.textContent = WM[key];
    main.prepend(w);
  }
  document
    .querySelectorAll(".cs")
    .forEach((c, i) => c.setAttribute("data-n", "0" + (i + 1)));
  // marquee before the footer
  const ft = document.querySelector("footer.ft");
  if (ft) {
    const m = document.createElement("div");
    m.className = "mq2";
    m.setAttribute("aria-hidden", "true");
    const a = [
      "Let\u2019s build something",
      "Design",
      "Build",
      "Laravel",
      "Tailwind",
      "MySQL",
      "Figma",
    ];
    const row = (n) =>
      '<div class="r">' +
      [...a, ...a].map((t) => `<span>${t}</span><i>\u2726</i>`).join("") +
      "</div>";
    m.innerHTML = row() + row();
    ft.before(m);
  }
  // drifting shapes that move at different speeds as you scroll
  if (!calm) {
    const d = document.createElement("div");
    d.className = "deco";
    d.setAttribute("aria-hidden", "true");
    const shapes = ["ring", "cross", "square", "triangle", "dots", "arc"];
    const items = shapes.concat(shapes).map((name, i) => {
      const e = document.createElement("span");
      const z = 34 + (i % 4) * 16;
      e.style.width = e.style.height = z + "px";
      e.style.setProperty("--g", `url(../assets/icons/shapes/${name}.svg)`);
      const left = i % 2 ? 4 + Math.random() * 7 : 88 + Math.random() * 7;
      e.style.left = left + "%";
      e.style.top = "0";
      d.append(e);
      return { e, sp: 0.04 + (i % 5) * 0.045, off: Math.random() * 1200 };
    });
    document.body.prepend(d);
    let tk = false;
    const upd = () => {
      tk = false;
      const H = innerHeight + 200,
        y = scrollY;
      items.forEach((o) => {
        const t = ((((o.off - y * o.sp) % H) + H) % H) - 100;
        o.e.style.transform = `translateY(${t}px)`;
      });
    };
    addEventListener(
      "scroll",
      () => {
        if (!tk) {
          tk = true;
          requestAnimationFrame(upd);
        }
      },
      { passive: true },
    );
    upd();
  }
  // typed role line
  const ty = document.querySelector(".typed");
  if (ty && !calm) {
    const w = ty.dataset.w.split("|");
    let i = 0,
      j = 0,
      del = false;
    const step = () => {
      const t = w[i];
      ty.textContent = t.slice(0, j);
      if (!del && j < t.length) {
        j++;
        setTimeout(step, 70);
      } else if (!del) {
        del = true;
        setTimeout(step, 1400);
      } else if (j > 0) {
        j--;
        setTimeout(step, 35);
      } else {
        del = false;
        i = (i + 1) % w.length;
        setTimeout(step, 300);
      }
    };
    step();
  }
  // timeline progress line and dots
  const tl = document.querySelector(".tlw ol");
  if (tl) {
    const li = [...tl.children];
    const up = () => {
      const r = tl.getBoundingClientRect(),
        p = Math.max(0, Math.min(1, (innerHeight * 0.65 - r.top) / r.height));
      tl.style.setProperty("--tp", p);
      li.forEach((l) => {
        const q = l.getBoundingClientRect();
        l.classList.toggle("on", q.top < innerHeight * 0.65);
      });
    };
    addEventListener("scroll", up, { passive: true });
    addEventListener("resize", up);
    up();
  }
})();
