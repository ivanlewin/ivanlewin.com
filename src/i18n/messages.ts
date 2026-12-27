import "server-only";

import type { Locale } from "./config";
import type { Messages } from "./messages/en";

const loaders: Record<Locale, () => Promise<{ default: Messages }>> = {
  en: () => import("./messages/en"),
  es: () => import("./messages/es"),
};

/** The messages of `locale`, for a server component. A client component uses `useMessages`. */
export async function getMessages(locale: Locale): Promise<Messages> {
  return (await loaders[locale]()).default;
}

export type { Messages };
