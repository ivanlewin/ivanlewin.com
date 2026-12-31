import { LocaleLink } from "@/i18n/link";
import { ExternalLink } from "@ivanlewin/ui/external-link";

/** The terms of service, in English. */
export function TermsEn() {
  return (
    <>
      <p>
        This is the personal site of Iván Lewin. When you use it, you agree to these terms. If you
        do not agree, do not use the site.
      </p>

      <h2>The tools</h2>
      <ul>
        <li>
          The site and its tools are free, and they come &quot;as is&quot;, without a warranty of
          any kind. They can change, stop working or disappear at any time.
        </li>
        <li>
          The data comes from other services and can be late, incomplete or wrong.{" "}
          <strong>
            Do not use the METAR tool for flight planning or navigation: use the official sources.
          </strong>{" "}
          The bus map and the package tracking are for information only.
        </li>
        <li>
          I am not responsible for any loss or damage that comes from the use of the site, as far as
          the law allows.
        </li>
      </ul>

      <h2>Fair use</h2>
      <p>
        Do not overload the site or its APIs with automated requests, do not try to get around its
        security, and do not use it to break the law or the terms of the services it uses.
      </p>

      <h2>Content and code</h2>
      <p>
        The texts on the site are mine, unless the page names another source. The code is on{" "}
        <ExternalLink href="https://github.com/ivanlewin/ivanlewin.com">GitHub</ExternalLink>, where
        you can read it.
      </p>

      <h2>Privacy</h2>
      <p>
        The <LocaleLink href="/privacy">privacy policy</LocaleLink> tells what data the site uses
        and how.
      </p>

      <h2>Law and changes</h2>
      <p>
        The laws of Argentina apply to these terms. If the terms change, this page shows the new
        date at the top. For questions, open an issue in the{" "}
        <ExternalLink href="https://github.com/ivanlewin/ivanlewin.com/issues">
          site&apos;s repository
        </ExternalLink>
        .
      </p>
    </>
  );
}
