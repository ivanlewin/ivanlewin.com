import { PROXY_ALLOWED_ORIGINS } from "@/config/server";
import type { NextRequest } from "next/server";
import { APIError, errorResponse } from "@/utils/api-error";

export async function GET(request: NextRequest): Promise<Response> {
  try {
    if (!PROXY_ALLOWED_ORIGINS) {
      console.error("The environment variable `PROXY_ALLOWED_ORIGINS` is not set.");
      throw new APIError({
        code: "MISSING_CONFIGURATIONS",
        message: "There are some environment variables missing.",
      });
    }

    const urlParam = request.nextUrl.searchParams.get("url");
    if (!urlParam || !URL.canParse(urlParam)) {
      throw new APIError({
        code: "INVALID_URL",
        message: "Invalid `url` search param.",
        status: 400,
      });
    }

    const url = new URL(urlParam);
    const allowedOrigins = PROXY_ALLOWED_ORIGINS.split(",");
    if (!allowedOrigins.includes(url.origin)) {
      throw new APIError({
        code: "UNSUPPORTED_ORIGIN",
        message: "The origin of the URL is not supported.",
        status: 400,
      });
    }

    try {
      const response = await fetch(urlParam);
      const contentType = response.headers.get("Content-Type");
      if (!contentType) {
        throw new APIError({
          code: "MISSING_CONTENT_TYPE",
          message: "The response does not have a `Content-Type` header.",
        });
      }

      if (contentType.toLowerCase().includes("application/json")) {
        const body = await response.json();
        return Response.json(body, { status: response.status });
      }
      const body = await response.text();
      // fetch has already decoded the body, so the upstream encoding and length no longer apply.
      const headers = new Headers(response.headers);
      headers.delete("Content-Encoding");
      headers.delete("Content-Length");
      return new Response(body, {
        headers,
        status: response.status,
        statusText: response.statusText,
      });
    } catch (error) {
      if (error instanceof APIError) throw error;
      console.error(error);
      throw new APIError({
        code: "FETCH_ERROR",
        message: "An error occurred while fetching the URL.",
      });
    }
  } catch (error) {
    console.error(error);
    return errorResponse(error);
  }
}
