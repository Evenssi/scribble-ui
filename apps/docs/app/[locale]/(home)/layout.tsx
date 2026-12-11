/**
 * Marketing home shell — full-viewport, no sidebar.
 *
 * The locale-level shell already mounts <html>/<body>/<HandDrawnFilters/>
 * /<DocsTopbar/>, so this layout just opens a semantic <main> wrapper
 * that lets the home page span 100% width all the way to the footer.
 *
 * Route groups (`(home)` / `(docs)`) do not appear in the URL, so this
 * file is what makes `/zh-CN` and `/en-US` resolve to the home route
 * while `/zh-CN/components/*` still uses the sidebar shell.
 */
export default function HomeGroupLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <main className="home-main">{children}</main>;
}
