import { LocaleLink } from "@/i18n/link";
import { ExternalLink } from "@ivanlewin/ui/external-link";

/** Los términos de uso, en español. */
export function TermsEs() {
  return (
    <>
      <p>
        Este es el sitio personal de Iván Lewin. Al usarlo, aceptás estos términos. Si no los
        aceptás, no uses el sitio.
      </p>

      <h2>Las herramientas</h2>
      <ul>
        <li>
          El sitio y sus herramientas son gratis y se ofrecen &quot;tal cual&quot;, sin garantías de
          ningún tipo. Pueden cambiar, dejar de funcionar o desaparecer en cualquier momento.
        </li>
        <li>
          Los datos vienen de otros servicios y pueden estar atrasados, incompletos o mal.{" "}
          <strong>
            No uses la herramienta de METAR para planificar vuelos ni para navegar: usá las fuentes
            oficiales.
          </strong>{" "}
          El mapa de colectivos y el seguimiento de envíos son solo informativos.
        </li>
        <li>
          No soy responsable por pérdidas o daños que vengan del uso del sitio, en la medida en que
          la ley lo permita.
        </li>
      </ul>

      <h2>Uso razonable</h2>
      <p>
        No sobrecargues el sitio ni sus APIs con solicitudes automáticas, no intentes saltear su
        seguridad y no lo uses para violar la ley ni los términos de los servicios que usa.
      </p>

      <h2>Contenido y código</h2>
      <p>
        Los textos del sitio son míos, salvo que la página nombre otra fuente. El código está en{" "}
        <ExternalLink href="https://github.com/ivanlewin/ivanlewin.com">GitHub</ExternalLink>, donde
        lo podés leer.
      </p>

      <h2>Privacidad</h2>
      <p>
        La <LocaleLink href="/privacy">política de privacidad</LocaleLink> dice qué datos usa el
        sitio y cómo.
      </p>

      <h2>Ley y cambios</h2>
      <p>
        Estos términos se rigen por las leyes de la Argentina. Si cambian, esta página muestra la
        nueva fecha arriba. Para consultas, abrí un issue en el{" "}
        <ExternalLink href="https://github.com/ivanlewin/ivanlewin.com/issues">
          repositorio del sitio
        </ExternalLink>
        .
      </p>
    </>
  );
}
