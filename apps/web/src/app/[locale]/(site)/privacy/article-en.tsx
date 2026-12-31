import { ExternalLink } from "@ivanlewin/ui/external-link";

/** The privacy policy, in English. */
export function PrivacyEn() {
  return (
    <>
      <p>
        This is Iván Lewin&apos;s personal site. Here is what it collects, why, and where it goes.
        In short: there are no ads, I don&apos;t sell any data, and I keep as little as I can.
      </p>

      <h2>When you visit</h2>
      <ul>
        <li>
          <strong>Visit counts.</strong> I use Vercel Web Analytics to count page views. It
          doesn&apos;t use cookies and doesn&apos;t identify you.
        </li>
        <li>
          <strong>Server logs.</strong> Vercel, which hosts the site, keeps request logs (such as
          your IP address, your browser and the page you asked for) for a short time, for security
          and debugging.
        </li>
        <li>
          <strong>Your browser.</strong> A few things are saved in your browser&apos;s local storage
          and never sent to the server: your theme and texture, the recipe steps you check off, your
          recent tracking numbers and the speedometer&apos;s speed unit. Clearing your
          browser&apos;s data deletes them.
        </li>
        <li>
          <strong>Location.</strong> The speedometer reads your device&apos;s GPS inside your
          browser, and only if you allow it. Your location never reaches the server.
        </li>
      </ul>

      <h2>When you use a tool</h2>
      <ul>
        <li>
          <strong>Package tracking.</strong> Your tracking number goes through the server to the
          courier&apos;s public tracking service. The server doesn&apos;t keep it.
        </li>
        <li>
          <strong>METAR.</strong> The airport code goes through the server to aviationweather.gov, a
          public service.
        </li>
      </ul>

      <h2>When you sign in</h2>
      <p>
        Some pages are invite-only. If you sign in, the site stores your email address and whatever
        you save on those pages in its database. Sign-in links are sent through Resend, and a single
        cookie keeps you signed in.
      </p>

      <h2>My own data from other services</h2>
      <p>
        The home page shows a bit of what I&apos;m up to: the song I&apos;m listening to on Spotify
        (or the last one I played), the last film I logged on Letterboxd, and my steps and distance
        over the last 24 hours, recorded by my Fitbit in Google Health. It&apos;s all my own data:
        the site never asks visitors to connect any account.
      </p>
      <p>About the Google Health data:</p>
      <ul>
        <li>
          The site has read-only access to my activity and fitness data, and it reads only two
          numbers: my total steps and distance for the last 24 hours.
        </li>
        <li>
          It doesn&apos;t store that data. It fetches it from Google again whenever the page is
          rebuilt, at most once a minute. The only thing it stores, in its database, is the OAuth
          token that lets it read the data.
        </li>
        <li>
          It never shares, sells or transfers the data, and never uses it for advertising or to
          train AI models.
        </li>
        <li>
          The site&apos;s use of information received from Google APIs adheres to the{" "}
          <ExternalLink href="https://developers.google.com/terms/api-services-user-data-policy">
            Google API Services User Data Policy
          </ExternalLink>
          , including the Limited Use requirements.
        </li>
        <li>
          Access can be revoked at any time on the{" "}
          <ExternalLink href="https://myaccount.google.com/connections">
            Google Account connections page
          </ExternalLink>
          .
        </li>
      </ul>

      <h2>Services the site uses</h2>
      <p>
        Vercel (hosting and analytics), Neon (database), Resend (sign-in emails), and the APIs of
        Spotify, Letterboxd, Google Health, aviationweather.gov and the couriers. Each has its own
        privacy policy.
      </p>

      <h2>Changes and contact</h2>
      <p>
        If this policy changes, the date at the top of the page changes too. If you have questions,
        or want me to delete your data, email me at{" "}
        <a href="mailto:hi@ivanlewin.com">hi@ivanlewin.com</a>.
      </p>
    </>
  );
}
