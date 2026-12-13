import { steps } from "./content";
const num = (i: number) => String(i + 1).padStart(2, "0");
const lim = (n: number) => Math.max(0, Math.min(1, n));
const ease = (t: number) => 1 - (1 - lim(t)) ** 3;
const last = steps.length - 1;
// One drawing loop per mounted stage. All positions are local CSS pixels.
export function mountGlass(root: HTMLElement) {
  const q = (s: string) => root.querySelector<HTMLElement>(s)!;
  const pane = q(".scroll"),
    canvas = root.querySelector("canvas")!,
    ctx = canvas.getContext("2d")!;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  let active = 0,
    from = 0,
    shown = 0,
    stamp = performance.now(),
    frame = 0;
  function paint(now: number) {
    const w = pane.clientWidth,
      h = pane.clientHeight;
    if (!w || !h) return;
    const px = Math.min(devicePixelRatio || 1, 2),
      small = w <= 660;
    if (
      canvas.width !== Math.round(w * px) ||
      canvas.height !== Math.round(h * px)
    ) {
      canvas.width = Math.round(w * px);
      canvas.height = Math.round(h * px);
    }
    ctx.setTransform(px, 0, 0, px, 0, 0);
    ctx.clearRect(0, 0, w, h);
    // このサイトは :root がダークで、ライトのときだけ html.light が付く
    const dark = !document.documentElement.classList.contains("light");
    const t = reduce.matches ? 1 : lim((now - stamp) / (1000 * 1.65)),
      show = ease((t - 0.18) / 0.27),
      travel = ease((t - 0.32) / 0.4);
    const intro = ease(t / 0.24);
    q(".lead").style.opacity = String(intro);
    q(".lead").style.transform = "translateY(" + (1 - intro) * 7 + "px)";
    q(".detail").style.opacity = String(show);
    q(".detail").style.transform = "translateY(" + (1 - show) * 11 + "px)";
    const x = w * (small ? 0.5 : 0.745),
      y = h * (small ? 0.725 : 0.654),
      a = Math.min(small ? w * 0.295 : w * 0.163, small ? 104 : 148),
      b = a * 0.335;
    const gap = small ? 19 : Math.min(26, h * 0.044);
    const target = active === last ? 0 : active;
    shown = from + (target - from) * ease((t - 0.42) / 0.55);
    const top = y - gap * shown;
    const color = steps[active].color;
    const glow = ctx.createRadialGradient(x, top, 0, x, top, a * 1.5);
    glow.addColorStop(0, color + (dark ? "43" : "36"));
    glow.addColorStop(1, color + "00");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, w, h);
    const tone = dark ? "#f4f8ff" : "#153261";
    function ellipse(
      cx: number,
      cy: number,
      rx: number,
      ry: number,
      alpha: number,
    ) {
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.beginPath();
      ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
      ctx.strokeStyle = tone;
      ctx.lineWidth = 0.8;
      ctx.stroke();
      ctx.restore();
    }
    ellipse(x, y + 10, a * 1.33, b * 1.4, 0.13);
    ellipse(x, y + 10, a * 1.14, b * 1.18, 0.21);
    const bound = canvas.getBoundingClientRect(),
      tag = q(active === last ? ".lead" : ".name").getBoundingClientRect();
    const start = small
      ? [w * 0.09, h * 0.46]
      : [w * 0.477, tag.top - bound.top + tag.height / 2];
    const finish = small ? [x - a * 0.91, top + 3] : [x - a * 0.91, top + 1];
    function trace(u: number, n: number): [number, number] {
      const v = 1 - u,
        sway = n * Math.sin(Math.PI * u) * Math.sin(5 * u + t * 3) * 1.55;
      const c1 = small
          ? [w * 0.075, start[1] + 40]
          : [start[0] + w * 0.07, start[1]],
        c2 = small
          ? [finish[0] - 30, finish[1]]
          : [finish[0] - w * 0.06, finish[1]];
      return [
        v ** 3 * start[0] +
          3 * v * v * u * c1[0] +
          3 * v * u * u * c2[0] +
          u ** 3 * finish[0] +
          (small ? sway : 0),
        v ** 3 * start[1] +
          3 * v * v * u * c1[1] +
          3 * v * u * u * c2[1] +
          u ** 3 * finish[1] +
          (small ? 0 : sway),
      ];
    }
    ctx.save();
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    for (let n = -7; n <= 7; n++) {
      ctx.beginPath();
      for (let k = 0; k <= 56; k++) {
        const [cx, cy] = trace(k / 56, n);
        if (k === 0) ctx.moveTo(cx, cy);
        else ctx.lineTo(cx, cy);
      }
      ctx.globalAlpha = n === 0 ? 0.94 : 0.28;
      ctx.lineWidth = n === 0 ? 1.5 : 0.75;
      ctx.stroke();
    }
    ctx.shadowBlur = 11;
    ctx.shadowColor = color;
    for (let i = 0; i < 19; i++) {
      const u = travel - i * 0.014;
      if (u < 0) continue;
      ctx.globalAlpha = ((19 - i) / 19) * (t === 1 ? 0.45 : 1);
      ctx.beginPath();
      ctx.arc(...trace(u, 0), 3 - i * 0.13, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
    function plate(cy: number, col: string, opacity: number, label: string) {
      ctx.save();
      ctx.globalAlpha = opacity;
      ctx.translate(x, cy);
      ctx.transform(a / 120, b / 120, -a / 120, b / 120, 0, 0);
      const shape = () => {
        ctx.beginPath();
        ctx.roundRect(-60, -60, 120, 120, 14);
      };
      ctx.save();
      ctx.translate(6, 6);
      shape();
      ctx.fillStyle = col + "88";
      ctx.fill();
      ctx.restore();
      shape();
      const g = ctx.createLinearGradient(-55, -55, 64, 64);
      g.addColorStop(0, dark ? "#223c68" : "#fafcff");
      g.addColorStop(0.55, col + "d8");
      g.addColorStop(1, dark ? "#223565" : "#e6efff");
      ctx.fillStyle = g;
      ctx.fill();
      ctx.lineWidth = 1.5;
      ctx.strokeStyle = dark ? "#e1edffb5" : "#ffffff";
      ctx.stroke();
      ctx.save();
      ctx.clip();
      ctx.strokeStyle = dark ? "#f0f6ff38" : "#1d458525";
      ctx.lineWidth = 0.5;
      for (let k = -58; k <= 58; k += 12) {
        ctx.beginPath();
        ctx.moveTo(k, -60);
        ctx.lineTo(k, 60);
        ctx.moveTo(-60, k);
        ctx.lineTo(60, k);
        ctx.stroke();
      }
      ctx.restore();
      ctx.restore();
      if (label) {
        ctx.save();
        ctx.globalAlpha = opacity;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillStyle = "#102044";
        ctx.font = "600 12px ui-monospace, monospace";
        ctx.fillText(label, x, cy + 1);
        ctx.restore();
      }
    }
    if (active === last) {
      for (let j = 0; j < last; j++)
        plate(
          y - (j * gap * shown) / Math.max(1, from),
          steps[j].color,
          1 - j * 0.04,
          "",
        );
      plate(top - 4, color, 1, "");
      const light = ctx.createRadialGradient(
        x,
        top - 4,
        0,
        x,
        top - 4,
        a * 0.56,
      );
      light.addColorStop(0, "#ffffffcd");
      light.addColorStop(0.38, "#cae5ff77");
      light.addColorStop(1, "#abcfff00");
      ctx.save();
      ctx.translate(x, top - 4);
      ctx.scale(1, 0.35);
      ctx.beginPath();
      ctx.arc(0, 0, a * 0.56, 0, 2 * Math.PI);
      ctx.fillStyle = "rgba(200,230,255,.11)";
      ctx.fill();
      ctx.restore();
      ctx.save();
      ctx.beginPath();
      ctx.ellipse(x, top - 4, a * 0.58, b * 0.64, 0, 0, Math.PI * 2);
      ctx.fillStyle = light;
      ctx.fill();
      ctx.restore();
    } else {
      for (let j = 0; j < active; j++)
        plate(y - j * gap, steps[j].color, 0.78, "");
      const pop = ease((t - 0.47) / 0.46);
      plate(top + (1 - pop) * 18, color, 0.1 + 0.9 * pop, num(active));
    }
    if (t < 1) frame = requestAnimationFrame(paint);
  }

  function repaint() {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(paint);
  }
  const size = new ResizeObserver(repaint);
  size.observe(pane);
  const mode = new MutationObserver(repaint);
  mode.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class"],
  });
  reduce.addEventListener("change", repaint);
  return {
    select(i: number) {
      from = shown;
      active = i;
      stamp = performance.now();
      repaint();
    },
    destroy() {
      cancelAnimationFrame(frame);
      size.disconnect();
      mode.disconnect();
      reduce.removeEventListener("change", repaint);
    },
  };
}
