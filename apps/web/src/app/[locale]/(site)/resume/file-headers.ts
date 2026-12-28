/**
 * The headers of a resume file. With `?download` in the URL the file is an attachment, so the
 * browser saves it; without it, the file opens in the browser (the menu's view action). iOS
 * Safari ignores a link's `download` attribute for a PDF, so only this header saves it there.
 */
export function fileHeaders(request: Request, contentType: string, fileName: string) {
  const disposition = new URL(request.url).searchParams.has("download") ? "attachment" : "inline";
  return {
    "Content-Type": contentType,
    "Content-Disposition": `${disposition}; filename="${fileName}"`,
  };
}
