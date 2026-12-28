import type { User } from "@/auth/session";
import { SignedInAs } from "@/components/account";
import type { Locale } from "@/i18n/config";
import { LocaleLink } from "@/i18n/link";
import type { Messages } from "@/i18n/messages";
import { textLinkClass } from "@ivanlewin/ui/text-link";

/** What the page is, the link to the compare page and, when signed in, who you are. */
export function OscarsDescription({
  text,
  user,
  locale,
}: {
  text: Messages["oscars"];
  user: User | null;
  locale: Locale;
}) {
  return (
    <>
      <p>{text.description}</p>
      <p>
        <LocaleLink href="/oscars/compare" className={textLinkClass}>
          {text.compareLink}
        </LocaleLink>
      </p>
      {user ? <SignedInAs user={user} locale={locale} path="/oscars" /> : null}
    </>
  );
}
