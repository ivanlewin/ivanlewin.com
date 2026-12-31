// The tools. Their pages are at ivanlewin.com/tools/<tool> (app/[locale]/(site)/tools/<tool>, the bus map in (map)),
// on the same host as every other page, so every link between them is a client-side navigation.

export const TOOLS = ["colectivos", "envios", "metar", "otp", "speedometer"] as const;
export type Tool = (typeof TOOLS)[number];

// Tools that are not web pages, such as desktop apps. Their cards link to the GitHub repository.
export const GITHUB_TOOLS = {
  tether: "https://github.com/ivanlewin/tether",
  scroll: "https://github.com/ivanlewin/scroll",
  tab: "https://github.com/ivanlewin/tab",
} as const;
export type GitHubTool = keyof typeof GITHUB_TOOLS;
