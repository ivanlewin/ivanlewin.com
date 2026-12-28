/** An error that an API route answers with: `{ code, message }` and the HTTP status. */
export class APIError extends Error {
  code: string;
  status: number;

  constructor({ code, message, status = 500 }: { code: string; message: string; status?: number }) {
    super(message);
    this.code = code;
    this.name = "APIError";
    this.status = status;
  }
}

/** The JSON response of an error. An error that is not an `APIError` is a generic 500. */
export function errorResponse(error: unknown) {
  const { code, message, status } =
    error instanceof APIError
      ? error
      : { code: "INTERNAL_SERVER_ERROR", message: "An error occurred", status: 500 };
  return Response.json({ code, message }, { status });
}
