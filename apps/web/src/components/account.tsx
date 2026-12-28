import { signOut } from "@/auth/actions";
import type { User } from "@/auth/session";
import { localizedPath, type Locale } from "@/i18n/config";
import { format } from "@/i18n/format";
import { getMessages } from "@/i18n/messages";
import { textLinkClass } from "@ivanlewin/ui/text-link";

// The two states of a page that needs a sign-in. `path` is the page, without a locale prefix.

/** "Signed in as …" and a sign-out button that comes back to the page. */
export async function SignedInAs({
  user,
  locale,
  path,
}: {
  user: User;
  locale: Locale;
  path: string;
}) {
  const { auth } = await getMessages(locale);
  return (
    <form action={signOut} className="text-sm">
      <input type="hidden" name="next" value={localizedPath(path, locale)} />
      {format(auth.signedInAs, { name: user.name })}{" "}
      <button type="submit" className={textLinkClass}>
        {auth.signOut}
      </button>
    </form>
  );
}

/** A message and a link to the sign-in page, which comes back here. */
export async function SignInPrompt({
  locale,
  path,
  message,
}: {
  locale: Locale;
  path: string;
  message: string;
}) {
  const { auth } = await getMessages(locale);
  const href = localizedPath(
    `/signin?next=${encodeURIComponent(localizedPath(path, locale))}`,
    locale,
  );
  return (
    <p className="text-pretty">
      {message}{" "}
      <a href={href} className={textLinkClass}>
        {auth.title}
      </a>
    </p>
  );
}
