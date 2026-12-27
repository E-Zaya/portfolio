"use client";

import { useState } from "react";
import { track } from "@vercel/analytics";
import MarkerHighlight from "@/components/ui/MarkerHighlight";
import { ProjectCard } from "./ProjectCard";
import { ProjectModal } from "./ProjectModal";
import type { ProjectItem, ProjectKind } from "@/data/projects";
import type { Locale } from "@/lib/i18n";
import type { ProjectMessageItem, ProjectsContent } from "@/lib/messages/types";

type ProjectEntry = {
  item: ProjectItem;
  text: ProjectMessageItem;
};

type Props = {
  locale: Locale;
  projects: ProjectEntry[];
  t: ProjectsContent;
  /** 見出しのすぐ下に置くもの (自分のアプリの一覧) */
  children?: React.ReactNode;
};

// 実案件だけ。自分のアプリは ProjectsSection がこの上に並べる。制作例 (sample) は出さない
const groups: readonly ProjectKind[] = ["client"];

export function ProjectsClient({ locale, projects, t, children }: Props) {
  const [activeSlug, setActiveSlug] = useState<string | null>(null);

  const activeProject = projects.find((p) => p.item.slug === activeSlug) ?? null;

  return (
    <>
      {/* Section header */}
      <div className="mb-12 text-center">
        <h1 className="heading-display text-3xl text-foreground sm:text-4xl">
          {t.titleA ? (
            <>
              <span>{t.titleA} </span>
              <MarkerHighlight>{t.titleB}</MarkerHighlight>
            </>
          ) : (
            <MarkerHighlight>{t.titleB}</MarkerHighlight>
          )}
        </h1>
        {t.description && (
          <p className="mx-auto mt-4 max-w-xl text-base leading-8 text-soft">
            {t.description}
          </p>
        )}
      </div>

      {children}

      {groups.map((kind) => {
        const groupProjects = projects.filter(({ item }) => item.kind === kind);
        if (groupProjects.length === 0) return null;

        return (
          <section key={kind} className="project-group">
            <h2 className="heading-display text-xl text-foreground sm:text-2xl">
              {t.kindLabels[kind]}
            </h2>
            <div className="mt-6 grid gap-12 lg:grid-cols-2 lg:gap-x-8">
              {groupProjects.map(({ item, text }) => (
                <ProjectCard
                  key={item.slug}
                  project={item}
                  itemText={text}
                  t={t}
                  onClick={() => {
                    setActiveSlug(item.slug);
                    track("Project Detail Open", {
                      locale,
                      project: item.slug,
                      kind: item.kind,
                    });
                  }}
                />
              ))}
            </div>
          </section>
        );
      })}

      {/* Modal */}
      {activeProject && (
        <ProjectModal
          locale={locale}
          project={activeProject.item}
          itemText={activeProject.text}
          t={t}
          onClose={() => setActiveSlug(null)}
        />
      )}
    </>
  );
}
