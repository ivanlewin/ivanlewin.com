// The tools. Their pages are at ivanlewin.com/tools/<tool> (app/[locale]/(tools)/tools/<tool>),
// on the same host as every other page, so every link between them is a client-side navigation.

export const TOOLS = ["colectivos", "envios", "metar", "otp", "speedometer"] as const;
export type Tool = (typeof TOOLS)[number];
