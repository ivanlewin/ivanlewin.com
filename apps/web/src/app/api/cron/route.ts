import { CRON_SECRET, ENVIRONMENT, SUPABASE_PROJECT_IDS } from "@/config/server";
import type { NextRequest } from "next/server";
import { constantTimeCompare } from "@/utils/crypto";
import { APIError } from "@/utils/errors/api-error";
import { buildErrorResponse } from "@/utils/response";
import { isNonEmptyString } from "@/utils/types";

export async function GET(request: NextRequest): Promise<Response> {
  try {
    if (ENVIRONMENT !== "production") {
      throw new APIError({
        code: "INVALID_ENVIRONMENT",
        message: "Cron jobs are only available in production.",
        status: 400,
      });
    }

    if (!isNonEmptyString(CRON_SECRET)) {
      throw new APIError({
        code: "MISSING_CRON_SECRET",
        message: "Missing or invalid 'CRON_SECRET' environment variable.",
      });
    }

    const token = request.headers.get("Authorization");
    if (!token) {
      throw new APIError({
        code: "UNAUTHORIZED",
        message: "Unauthorized.",
        status: 401,
      });
    }

    const rawToken = token.startsWith("Bearer ") ? token.slice(7) : token;
    if (!constantTimeCompare(rawToken, CRON_SECRET)) {
      throw new APIError({
        code: "UNAUTHORIZED",
        status: 401,
        message: "Unauthorized.",
        description: "The Bearer token is invalid.",
      });
    }

    if (!SUPABASE_PROJECT_IDS) {
      console.error("The environment variable `SUPABASE_PROJECT_IDS` is not set.");
      throw new APIError({
        code: "MISSING_CONFIGURATIONS",
        message: "There are some environment variables missing.",
      });
    }

    // Pings each Supabase project so that the free plan does not pause it for inactivity.
    const projectIds = SUPABASE_PROJECT_IDS.split(",");
    const results = await Promise.allSettled(
      projectIds.map((projectId) => fetch(`https://${projectId}.supabase.co/rest/v1`)),
    );
    results.forEach((result, index) => {
      if (result.status === "rejected") {
        console.error(
          `An error occurred while fetching the Supabase project \`${projectIds[index]}\`.`,
          result.reason,
        );
      }
    });

    return new Response();
  } catch (error) {
    console.error(error);
    return buildErrorResponse(error);
  }
}
