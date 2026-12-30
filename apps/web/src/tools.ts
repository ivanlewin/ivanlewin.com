// The tools. Their pages are at ivanlewin.com/tools/<tool> (app/[locale]/(tools)/tools/<tool>),
// so every link between the site and a tool is a client-side navigation. Each tool also has a
// short address, such as otp.ivanlewin.com, that redirects to its page (next.config.ts).

export const TOOLS = ["colectivos", "envios", "metar", "otp", "speedometer"] as const;
export type Tool = (typeof TOOLS)[number];
