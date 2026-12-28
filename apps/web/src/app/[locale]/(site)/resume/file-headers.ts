/**
 * The headers of a resume file, or null for an unknown path. `/resume/pdf` opens the file in the
 * browser (the menu's view action); `/resume/pdf/download` is an attachment, so the browser saves
 * it. The choice is in the path, not the query: on Vercel the query does not reach the route after
 * the proxy rewrites an English path. iOS Safari ignores a link's `download` attribute for a PDF,
 * so only this header saves it there.
 */
export function fileHeaders(action: string[] | undefined, contentType: string, fileName: string) {
  const disposition =
    action === undefined ? "inline" : action.join("/") === "download" ? "attachment" : null;
  if (disposition === null) return null;
  return {
    "Content-Type": contentType,
    "Content-Disposition": `${disposition}; filename="${fileName}"`,
  };
}
