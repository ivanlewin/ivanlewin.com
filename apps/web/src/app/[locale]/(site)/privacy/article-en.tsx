import { LocaleLink } from "@/i18n/link";
import { ExternalLink } from "@ivanlewin/ui/external-link";

/** The privacy policy, in English. */
export function PrivacyEn() {
  return (
    <>
      <p>
        This is the personal site of Iván Lewin. This page tells what the site collects, why, and
        where it goes. The short version: the site has no ads, does not sell data, and keeps as
        little as it can.
      </p>

      <h2>When you visit</h2>
      <ul>
        <li>
          <strong>Visit counts.</strong> The site uses Vercel Web Analytics to count page views. It
          sets no cookies and does not identify you.
        </li>
        <li>
          <strong>Server logs.</strong> The host, Vercel, keeps request logs (such as the IP
          address, the browser and the page) for a short time, for security and to fix errors.
        </li>
        <li>
          <strong>Your browser.</strong> Some pages keep data in your browser&apos;s local storage
          and send nothing to the server: your theme and texture preferences, the steps you check in
          a recipe, your recent package tracking numbers and the speed unit. You can delete them
          when you clear your browser&apos;s data.
        </li>
        <li>
          <strong>Location.</strong> The speedometer uses your device&apos;s GPS only in your
          browser, and only when you allow it. The location does not go to the server.
        </li>
      </ul>

      <h2>When you use a tool</h2>
      <ul>
        <li>
          <strong>Package tracking.</strong> The tracking number goes through the server to the
          courier&apos;s public tracking service. The server does not keep it.
        </li>
        <li>
          <strong>METAR.</strong> The airport code goes through the server to the public service of
          aviationweather.gov.
        </li>
      </ul>

      <h2>When you sign in</h2>
      <p>
        Some pages are only for people I invite. If you sign in, the site keeps your email address
        and what you save on those pages, in its database. It sends the sign-in link through Resend,
        and it sets one cookie to keep you signed in.
      </p>

      <h2>My own data from other services</h2>
      <p>
        The home page shows some of my own activity: the song I listen to on Spotify, the last film
        in my Letterboxd diary, and my steps and distance in the last 24 hours from Google Health.
        The site never asks visitors to connect their accounts to these services.
      </p>
      <p>About the Google Health data:</p>
      <ul>
        <li>
          The site asks only for read access to my activity and fitness data, and it reads only the
          total steps and distance of the last 24 hours.
        </li>
        <li>
          It does not keep the health data. It asks Google again when the page is rebuilt, at most
          once a minute. The only thing it keeps is the sign-in token, in its database.
        </li>
        <li>
          It does not share, sell or transfer the data, it does not use the data for ads, and it
          does not use the data to train AI models.
        </li>
        <li>
          The site&apos;s use of information received from Google APIs follows the{" "}
          <ExternalLink href="https://developers.google.com/terms/api-services-user-data-policy">
            Google API Services User Data Policy
          </ExternalLink>
          , including the Limited Use requirements.
        </li>
        <li>
          Access can be removed at any time on the{" "}
          <ExternalLink href="https://myaccount.google.com/connections">
            Google Account connections page
          </ExternalLink>
          .
        </li>
      </ul>

      <h2>Services the site uses</h2>
      <p>
        Vercel (hosting and analytics), Neon (the database), Resend (sign-in emails), and the APIs
        of Spotify, Letterboxd, Google Health, aviationweather.gov and the couriers. Each one has
        its own privacy policy.
      </p>

      <h2>Changes and contact</h2>
      <p>
        If this policy changes, this page shows the new date at the top. For questions, or to ask me
        to delete your data, open an issue in the{" "}
        <ExternalLink href="https://github.com/ivanlewin/ivanlewin.com/issues">
          site&apos;s repository
        </ExternalLink>{" "}
        or write to me through the links on the <LocaleLink href="/about">About</LocaleLink> page.
      </p>
    </>
  );
}
