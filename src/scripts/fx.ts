// Button feedback: a tiny burst of pixels from the click point, in the button's colour.
// Also closes the mobile menu when tapping outside it or pressing Escape.
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const SEL =
  ".links-row a, .btn, .theme-btn, #info-btn, .pager a, #rail a, .menu-mobile summary, .menu-mobile nav a, .menu-theme";

function burst(x: number, y: number, color: string) {
  const host = document.createElement("div");
  host.setAttribute("aria-hidden", "true");
  host.className = "px-burst";
  host.style.left = `${x}px`;
  host.style.top = `${y}px`;
  host.style.color = color;
  const n = 8;
  const frag = document.createDocumentFragment();
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 + (Math.random() - 0.5) * 0.5;
    const r = 16 + Math.random() * 14;
    const p = document.createElement("i");
    p.style.setProperty("--dx", `${Math.round(Math.cos(a) * r)}px`);
    p.style.setProperty("--dy", `${Math.round(Math.sin(a) * r)}px`);
    frag.appendChild(p);
  }
  host.appendChild(frag);
  document.body.appendChild(host);
  host.addEventListener("animationend", () => host.remove(), { once: true });
  setTimeout(() => host.remove(), 700);
}

if (!reduce) {
  document.addEventListener(
    "pointerdown",
    (e) => {
      const el = (e.target as Element).closest?.(SEL) as HTMLElement | null;
      if (!el) return;
      const cs = getComputedStyle(el);
      const c =
        cs.getPropertyValue("--c").trim() || cs.getPropertyValue("--accent").trim() || "orange";
      burst(
        e.clientX,
        e.clientY,
        c.startsWith("var(")
          ? getComputedStyle(document.documentElement).getPropertyValue("--accent")
          : c,
      );
    },
    { passive: true },
  );
}

const menu = document.querySelector<HTMLDetailsElement>(".menu-mobile");
if (menu) {
  document.addEventListener("click", (e) => {
    if (menu.open && !menu.contains(e.target as Node)) menu.open = false;
  });
  addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu.open) {
      menu.open = false;
      menu.querySelector("summary")?.focus();
    }
  });
}

export {};
