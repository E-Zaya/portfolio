"use client";
import { useEffect, useRef, useState } from "react";
import { after, films, steps, type Film } from "./content";
import { mountGlass } from "./glass";

const paths = {
  play: "M6 4L20 12L6 20Z",
  pause: "M8 5v14M16 5v14",
  down: "M5 9l7 7 7-7",
  up: "M5 15l7-7 7 7",
  film: "M3 8h18v12H3zM3 8L2 4l18-3 1 4-18 3M7 4l3 3m3-4 3 3M10 12l4 2-4 2z",
  shield: "M12 2l9 4v6q0 6-9 10Q3 18 3 12V6z M8 12l3 3 5-6",
  chat: "M4 4h16v13H9l-5 4V4zM8 9h8m-8 4h5",
};
function Icon({ name }: { name: keyof typeof paths }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={paths[name]} />
    </svg>
  );
}

const last = steps.length - 1;
const number = (i: number) => String(i + 1).padStart(2, "0");

function Stages({ onSkip }: { onSkip: () => void }) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const shell = useRef<HTMLDivElement>(null),
    pane = useRef<HTMLDivElement>(null);
  const drawing = useRef<ReturnType<typeof mountGlass> | null>(null);
  const current = useRef(0);
  const row = steps[index];

  function move(n: number) {
    const i = Math.max(0, Math.min(last, n));
    current.current = i;
    const el = pane.current;
    if (el) el.scrollTop = i * el.clientHeight;
    setIndex(i);
  }
  function stop() {
    setPlaying(false);
  }
  useEffect(() => {
    const el = pane.current!;
    const glass = mountGlass(shell.current!);
    drawing.current = glass;
    const resize = new ResizeObserver(() => {
      el.scrollTop = current.current * el.clientHeight;
    });
    resize.observe(el);
    const visibility = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) stop();
    });
    visibility.observe(el);
    const onHide = () => {
      if (document.hidden) stop();
    };
    document.addEventListener("visibilitychange", onHide);
    return () => {
      glass.destroy();
      drawing.current = null;
      resize.disconnect();
      visibility.disconnect();
      document.removeEventListener("visibilitychange", onHide);
    };
  }, []);
  useEffect(() => {
    drawing.current?.select(index);
  }, [index]);
  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      move(current.current + 1);
      if (current.current === last) stop();
    }, 4000);
    return () => window.clearInterval(timer);
  }, [playing]);
  function play() {
    if (playing) {
      stop();
      return;
    }
    move(0);
    setPlaying(true);
  }
  return (
    <div className="shell" ref={shell}>
      <div
        ref={pane}
        className="scroll"
        role="region"
        tabIndex={0}
        aria-label="開発工程。上下キーで移動できます"
        onWheel={stop}
        onPointerDown={stop}
        onTouchStart={stop}
        onKeyDown={(e) => {
          stop();
          const key = e.key;
          if (!["ArrowUp", "ArrowDown", "Home", "End"].includes(key)) return;
          e.preventDefault();
          move(
            key === "Home"
              ? 0
              : key === "End"
                ? last
                : index + (key === "ArrowUp" ? -1 : 1),
          );
        }}
        onScroll={(e) => {
          const el = e.currentTarget;
          if (!el.clientHeight) return;
          const i = Math.max(
            0,
            Math.min(last, Math.round(el.scrollTop / el.clientHeight)),
          );
          if (i !== current.current) {
            current.current = i;
            setIndex(i);
          }
        }}
      >
        <div className="scene">
          <canvas aria-hidden="true" />
          <div className="top">
            <h2 className="title">アプリができるまで。</h2>
          </div>
          <div
            className="copy"
            aria-live={playing ? "off" : "polite"}
            aria-atomic="true"
          >
            <div className="label" hidden={!row.tool}>
              <span
                className="dot"
                style={{
                  background: row.color,
                  boxShadow: "0 0 14px " + row.color,
                }}
              />
              <span className="name">{row.tool}</span>
            </div>
            <h3 className="lead">{row.headline}</h3>
            <p className="detail">{row.detail}</p>
          </div>
          <div className="base" aria-hidden="true">
            {row.caption && number(index) + "　/　" + row.caption}
          </div>
        </div>
        <div className="sheets" aria-hidden="true">
          {steps.map((s) => (
            <div key={s.headline} className="sheet" />
          ))}
        </div>
      </div>
      <div className="control">
        <span className="counter">
          {number(index)} / {number(last)}
        </span>
        <div className="bar" aria-hidden="true">
          {steps.map((s, i) => (
            <i
              key={s.headline}
              style={{ background: i <= index ? s.color : undefined }}
            />
          ))}
        </div>
        <button
          type="button"
          className="skip"
          onClick={() => {
            stop();
            onSkip();
          }}
        >
          公開後<span>の仕事</span> ↓
        </button>
        <button
          type="button"
          className="replay"
          onClick={play}
          aria-label={playing ? "自動再生を停止" : "最初から自動再生"}
        >
          <Icon name={playing ? "pause" : "play"} />
          {playing ? "停止" : "再生"}
        </button>
        <div className="arrows">
          <button
            aria-label="前の工程"
            type="button"
            disabled={index === 0}
            onClick={() => {
              stop();
              move(index - 1);
            }}
          >
            <Icon name="up" />
          </button>
          <button
            aria-label="次の工程"
            type="button"
            disabled={index === last}
            onClick={() => {
              stop();
              move(index + 1);
            }}
          >
            <Icon name="down" />
          </button>
        </div>
      </div>
    </div>
  );
}

// No media files or third-party services are needed for this placeholder.
function TypeMonSample() {
  const [status, setStatus] = useState<"idle" | "playing" | "done">("idle");
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (status !== "playing") return;
    const el = box.current!;
    const word = el.querySelector<HTMLElement>(".word")!;
    const caption = el.querySelector<HTMLElement>(".caption")!;
    const progress = el.querySelector<HTMLElement>(".line div")!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const begin = performance.now();
    let frame = 0;
    function tick(now: number) {
      const seconds = reduced.matches
        ? 6
        : Math.min(6, Math.max(0, (now - begin) / 1000));
      const latin = "sain baina uu";
      word.textContent =
        seconds < 2.4
          ? latin.slice(
              0,
              1 + Math.floor((latin.length - 1) * Math.min(1, seconds / 1.55)),
            )
          : "Сайн байна уу";
      word.style.opacity = String(Math.min(1, Math.abs(seconds - 2.4) * 5));
      caption.textContent =
        seconds < 2.4
          ? "いつものラテン文字で打つ。"
          : seconds < 4.4
            ? "そのまま、キリル文字に。"
            : "TypeMon　モンゴル語キーボード";
      progress.style.transform = "scaleX(" + seconds / 6 + ")";
      if (seconds < 6) frame = requestAnimationFrame(tick);
      else setStatus("done");
    }
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [status]);
  return (
    <>
      <p>たとえばTypeMonなら、いつもの打ち方で母語の文字が現れる瞬間です。</p>
      <div className="sample">
        <small>TypeMon　／　6秒の紹介動画案</small>
        <button
          type="button"
          onClick={() => setStatus(status === "playing" ? "idle" : "playing")}
          aria-expanded={status !== "idle"}
        >
          <Icon name={status === "playing" ? "pause" : "play"} />
          {status === "playing"
            ? "停止"
            : status === "idle"
              ? "動きを見る"
              : "もう一度見る"}
        </button>
      </div>
      <div
        className="movie"
        hidden={status === "idle"}
        ref={box}
        role="img"
        aria-label="ラテン文字の sain baina uu がキリル文字の Сайн байна уу に変わる"
      >
        <div className="mark">TYPEMON　/　iPhone</div>
        <div className="word" lang="mn" />
        <div className="caption" />
        <div className="line">
          <div />
        </div>
      </div>
    </>
  );
}
function Video({ film }: { film: Film }) {
  const [failed, setFailed] = useState(false);
  return (
    <figure>
      {failed ? (
        <p role="status">この動画を読み込めませんでした。</p>
      ) : (
        <video
          aria-label={film.title}
          controls
          playsInline
          preload="none"
          poster={film.poster}
          src={film.src}
          onError={() => setFailed(true)}
        >
          {film.captions && (
            <track
              kind="captions"
              label="日本語"
              srcLang="ja"
              src={film.captions}
              default
            />
          )}
        </video>
      )}
      <figcaption>
        {film.title}
        {film.description && "　／　" + film.description}
      </figcaption>
    </figure>
  );
}
const topics = ["film", "shield", "chat"] as const;
export default function AppProcess({ videos = films }: { videos?: Film[] }) {
  const section = useRef<HTMLElement>(null);
  function skip() {
    section.current?.focus({ preventScroll: true });
    section.current?.scrollIntoView({
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
      block: "start",
    });
  }
  return (
    <div className="ez-process" lang="ja">
      <div className="journey">
        <Stages onSkip={skip} />
        <section
          className="after"
          ref={section}
          tabIndex={-1}
          aria-label="公開後の仕事"
        >
          <h2>
            {after.heading.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </h2>
          <p className="intro">{after.intro}</p>
          {after.items.map((item, i) => (
            <details
              key={item.title}
              open={i === 0}
              onToggle={(e) => {
                if (!e.currentTarget.open)
                  e.currentTarget
                    .querySelectorAll("video")
                    .forEach((v) => v.pause());
              }}
            >
              <summary>
                <Icon name={topics[i]} />
                <span>{item.title}</span>
                <Icon name="down" />
              </summary>
              <div className="inside">
                <p>{item.body}</p>
                {i === 0 &&
                  (videos.length ? (
                    <div className="films">
                      {videos.map((v) => (
                        <Video film={v} key={v.src} />
                      ))}
                    </div>
                  ) : (
                    <TypeMonSample />
                  ))}
                {item.example && <p className="mini">{item.example}</p>}
              </div>
            </details>
          ))}
        </section>
      </div>
    </div>
  );
}
