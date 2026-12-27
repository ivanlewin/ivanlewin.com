/** Server and tooling configuration. Never import this module into client code. */
if (typeof window !== "undefined") {
  throw new Error("Server environment variables cannot be accessed in the browser.");
}

function getEnvVar(variable: string, required?: true): string;
function getEnvVar(variable: string, required: false): string | undefined;
function getEnvVar(variable: string, required = true) {
  const value = process.env[variable];
  if (!value && required) {
    throw new Error(`The required environment variable "${variable}" is missing.`);
  }
  return value || undefined;
}

export const envs = {
  // Validate each value when it is first needed by the server or tooling.
  get DATABASE_URL() {
    return getEnvVar("DATABASE_URL");
  },
  get DATABASE_URL_UNPOOLED() {
    return getEnvVar("DATABASE_URL_UNPOOLED", false);
  },
};
