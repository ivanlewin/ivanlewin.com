import { LocaleLink } from "@/i18n/link";
import { ExternalLink } from "@ivanlewin/ui/external-link";

/** The terms of service, in English. */
export function TermsEn() {
  return (
    <>
      <p>
        This is Iván Lewin&apos;s personal site. By using it, you agree to these terms. If you
        don&apos;t agree, please don&apos;t use it.
      </p>

      <h2>The tools</h2>
      <ul>
        <li>
          The site and its tools are free and provided &quot;as is&quot;, with no warranty of any
          kind. They may change, break or disappear at any time.
        </li>
        <li>
          Their data comes from other services and may be late, incomplete or wrong.{" "}
          <strong>
            Don&apos;t use the METAR tool for flight planning or navigation; use official sources.
          </strong>{" "}
          The bus map and package tracking are for information only.
        </li>
        <li>
          As far as the law allows, I&apos;m not liable for any loss or damage that comes from using
          the site.
        </li>
      </ul>

      <h2>Fair use</h2>
      <p>
        Please don&apos;t overload the site or its APIs with automated requests, try to get around
        its security, or use it to break the law or the terms of the services it relies on.
      </p>

      <h2>Content and code</h2>
      <p>
        The texts on the site are mine unless a page names another source. The source code is public
        on <ExternalLink href="https://github.com/ivanlewin/ivanlewin.com">GitHub</ExternalLink>.
      </p>

      <h2>Privacy</h2>
      <p>
        The <LocaleLink href="/privacy">privacy policy</LocaleLink> explains what data the site uses
        and how.
      </p>

      <h2>Law and changes</h2>
      <p>
        These terms are governed by the laws of Argentina. If they change, the date at the top of
        the page changes too. If you have questions, email me at{" "}
        <a href="mailto:hi@ivanlewin.com">hi@ivanlewin.com</a>.
      </p>
    </>
  );
}
