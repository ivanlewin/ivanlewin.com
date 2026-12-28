import type { NextRequest } from "next/server";

/**
 * The headers of a resume file. With `?download` in the URL the file is an attachment, so the
 * browser saves it; without it, the file opens in the browser (the menu's view action). iOS
 * Safari ignores a link's `download` attribute for a PDF, so only this header saves it there.
 */
export function fileHeaders(request: NextRequest, contentType: string, fileName: string) {
  // nextUrl, not request.url: on Vercel, request.url loses the query after the proxy's rewrite.
  const disposition = request.nextUrl.searchParams.has("download") ? "attachment" : "inline";
  return {
    "Content-Type": contentType,
    "Content-Disposition": `${disposition}; filename="${fileName}"`,
  };
}
