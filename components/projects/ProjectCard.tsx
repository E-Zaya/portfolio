"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { track } from "@vercel/analytics";
import type { ProjectItem } from "@/data/projects";
import type { ProjectMessageItem, ProjectsContent } from "@/lib/messages/types";

type Props = {
  project: ProjectItem;
  itemText: ProjectMessageItem;
  t: Pick<
    ProjectsContent,
    "kindLabels" | "liveLabel" | "openLive" | "detailHint"
  >;
  onClick: () => void;
};

export function ProjectCard({ project, itemText, t, onClick }: Props) {
  const primaryHref = project.demo ?? project.links?.[0]?.href;
  const isLive =
    Boolean(primaryHref) && project.status === "Completed" && !project.proposal;
  // ブラウザ枠に出す実URLのホスト名(デモが無い作品は省略)
  const demoHost = project.demo ? new URL(project.demo).hostname : null;

  // 案: スマホの画面は切り取らず、3 枚を並べる (元の画像が小さいので拡大しない)
  const isPhone = project.category === "app" && (project.gallery?.length ?? 0) >= 3;
  const g = project.gallery ?? [];
  const phoneShots = isPhone ? [g[0], g[2], g[3]] : [];

  return (
    <article
      className={`project-card group ${
        isPhone ? "lg:col-span-2 lg:grid lg:grid-cols-2 lg:items-center lg:gap-x-8" : ""
      }`}
    >
      <button
        type="button"
        className="block w-full cursor-pointer rounded-md text-left"
        onClick={onClick}
        aria-label={`${itemText.title} - ${t.detailHint}`}
      >
        <div className="relative aspect-[16/10] overflow-hidden rounded-md bg-card">
          {isPhone ? (
            <div className="absolute inset-0 flex items-center justify-center gap-[4%] px-[6%] py-[5%]">
              {phoneShots.map((src) => (
                <div key={src} className="relative h-full flex-1">
                  <Image
                    src={src}
                    alt=""
                    fill
                    sizes="(max-width: 1023px) 30vw, 14vw"
                    className="object-contain"
                  />
                </div>
              ))}
            </div>
          ) : (
            <>
          <Image
            src={project.image}
            alt={itemText.title}
            fill
            sizes="(max-width: 1023px) 100vw, 42vw"
            className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.025]"
          />
          <div className="project-image-overlay" />
            </>
          )}

          {isLive && !isPhone && (
            <span className="project-live-badge absolute left-3 top-3 z-10 inline-flex items-center gap-1.5 rounded-sm border px-2.5 py-1 text-xs font-bold">
              <span className="project-live-dot h-1.5 w-1.5 rounded-full" />
              {t.liveLabel}
            </span>
          )}
        </div>
      </button>

      <div>
      <div className={isPhone ? "pt-5 lg:pt-0" : "pt-5"}>
        {/* 依頼主と期間、右に公開先のホスト名 (種類は段の見出しが言っている) */}
        <p className="flex flex-wrap items-baseline gap-x-3 text-xs">
          <span className="project-accent-text font-bold">
            {itemText.client ?? t.kindLabels[project.kind]}
          </span>
          {isLive && isPhone && (
            <span className="project-live-badge inline-flex items-center gap-1.5 rounded-sm border px-2 py-0.5 text-xs font-bold">
              <span className="project-live-dot h-1.5 w-1.5 rounded-full" />
              {t.liveLabel}
            </span>
          )}
          {itemText.duration && (
            <span className="text-muted">{itemText.duration}</span>
          )}
          {demoHost && <span className="ml-auto text-muted">{demoHost}</span>}
        </p>
        <h3 className="mt-1 text-xl font-bold text-foreground">
          {itemText.title}
        </h3>

        <p className="jp-body mt-3 line-clamp-2 max-w-xl text-sm leading-7 text-soft">
          {itemText.description}
        </p>

        {itemText.tags && itemText.tags.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1">
            {itemText.tags.slice(0, 2).map((tag) => (
              <span
                key={tag}
                className="text-xs text-muted"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="mt-2 flex items-center gap-6">
        <button
          type="button"
          onClick={onClick}
          className="project-detail-link inline-flex min-h-11 cursor-pointer items-center text-sm font-semibold text-foreground underline-offset-4 hover:underline"
        >
          {t.detailHint}
        </button>

        {primaryHref && (
          <a
            href={primaryHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              track("Project Live Click", {
                project: project.slug,
                kind: project.kind,
              })
            }
            className="project-accent-text inline-flex min-h-11 items-center gap-1.5 text-sm font-bold underline-offset-4 hover:underline"
          >
            {t.openLive}
            <ArrowUpRight aria-hidden size={14} strokeWidth={1.8} />
          </a>
        )}
      </div>
      </div>
    </article>
  );
}
