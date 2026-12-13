/**
 * ナビの項目が「今いる所」かどうか。
 * 「アプリ」はホームの #apps に飛ぶ項目なので、アプリごとのページ (/apps/…) にいる間だけ当てる。
 */
export function isNavActive(currentPath: string, href: string): boolean {
  if (href.startsWith("/#")) {
    return currentPath.startsWith(`/${href.slice(2)}/`);
  }
  return currentPath === href || currentPath.startsWith(`${href}/`);
}
