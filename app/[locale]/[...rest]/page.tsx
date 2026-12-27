import { notFound } from "next/navigation";

/**
 * どのページにも当たらない URL (/mn/xyz など) を、言語ごとの 404
 * (app/[locale]/not-found.tsx、ナビつき) に送る。
 * これが無いと、言語を持たない app/not-found.tsx が出る。
 */
export default function CatchAll() {
  notFound();
}

// 言語は 3 つだけ ([locale]/layout.tsx)。その下の知らない path は、ここで受けて 404 にする
export const dynamicParams = true;
