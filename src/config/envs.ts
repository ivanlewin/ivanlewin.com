/** Server and tooling configuration. Never import this module into client code. */
if (typeof window !== "undefined") {
  throw new Error(
    "Server environment variables cannot be accessed in the browser.",
  );
}

function getEnvVar(variable: string, required?: true): string;
function getEnvVar(variable: string, required: false): string | undefined;
function getEnvVar(variable: string, required = true) {
  const value = process.env[variable];
  if (!value && required) {
    throw new Error(
      `The required environment variable "${variable}" is missing.`,
    );
  }
  return value || undefined;
}

export const envs = {
  // Lazy validation lets browser tests run against a deployed app without a DB credential.
  get DATABASE_URL() {
    return getEnvVar("DATABASE_URL");
  },
  get DATABASE_URL_UNPOOLED() {
    return getEnvVar("DATABASE_URL_UNPOOLED", false);
  },
  get TEST_BASE_URL() {
    return getEnvVar("TEST_BASE_URL", false) || "http://localhost:3000";
  },
};
