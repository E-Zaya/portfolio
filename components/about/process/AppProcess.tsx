"use client";
import { useEffect, useRef, useState } from "react";
import { appItems, appVideo } from "@/data/apps";
import { getMessages, type Locale } from "@/lib/i18n";
import { processText, steps, type ProcessText } from "./content";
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

function Stages({ text, onSkip }: { text: ProcessText; onSkip: () => void }) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const shell = useRef<HTMLDivElement>(null),
    pane = useRef<HTMLDivElement>(null);
  const drawing = useRef<ReturnType<typeof mountGlass> | null>(null);
  const current = useRef(0);
  const row = steps[index];
  const { headline, detail } = text.steps[index];
  const { ui } = text;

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
        aria-label={ui.region}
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
            <h2 className="title">{text.title}</h2>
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
            <h3 className="lead">{headline}</h3>
            <p className="detail">{detail}</p>
          </div>
        </div>
        <div className="sheets" aria-hidden="true">
          {steps.map((s) => (
            <div key={s.tool} className="sheet" />
          ))}
        </div>
      </div>
      <div className="control">
        <span className="counter">
          {index + 1} / {steps.length}
        </span>
        <div className="bar" aria-hidden="true">
          {steps.map((s, i) => (
            <i
              key={s.tool}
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
          {ui.skip}
          <span>{ui.skipRest}</span> ↓
        </button>
        <button
          type="button"
          className="replay"
          onClick={play}
          aria-label={playing ? ui.stopLabel : ui.playLabel}
        >
          <Icon name={playing ? "pause" : "play"} />
          {playing ? ui.stop : ui.play}
        </button>
        <div className="arrows">
          <button
            aria-label={ui.previous}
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
            aria-label={ui.next}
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

type Film = { title: string; src: string; poster: string; description: string };

function Video({ film, error }: { film: Film; error: string }) {
  const [failed, setFailed] = useState(false);
  return (
    <figure>
      {failed ? (
        <p role="status">{error}</p>
      ) : (
        <video
          aria-label={film.title}
          controls
          playsInline
          preload="none"
          poster={film.poster}
          src={film.src}
          onError={() => setFailed(true)}
        />
      )}
      <figcaption>
        {film.title}　／　{film.description}
      </figcaption>
    </figure>
  );
}
const topics = ["film", "shield", "chat"] as const;
export default function AppProcess({ locale }: { locale: Locale }) {
  const text = processText[locale];
  const { after } = text;
  const names = getMessages(locale).apps.items;
  // 5 アプリの縦の紹介動画 (アプリのページの 1 枚目と同じ)。声は無く、説明は画面の文字
  const films = appItems.map((app) => ({
    title: names[app.slug].name,
    description: text.films[app.slug],
    ...appVideo(app, locale),
  }));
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
    <div className="ez-process" lang={locale}>
      <div className="journey">
        <Stages text={text} onSkip={skip} />
        <section
          className="after"
          ref={section}
          tabIndex={-1}
          aria-label={after.heading}
        >
          <h2>{after.heading}</h2>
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
                {i === 0 && (
                  <div className="films">
                    {films.map((film) => (
                      <Video film={film} error={text.ui.videoError} key={film.src} />
                    ))}
                  </div>
                )}
                {item.example && <p className="mini">{item.example}</p>}
              </div>
            </details>
          ))}
        </section>
      </div>
    </div>
  );
}
