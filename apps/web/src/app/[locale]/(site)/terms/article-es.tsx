import { LocaleLink } from "@/i18n/link";
import { ExternalLink } from "@ivanlewin/ui/external-link";

/** Los términos de uso, en español. */
export function TermsEs() {
  return (
    <>
      <p>
        Este es el sitio personal de Iván Lewin. Al usarlo, aceptás estos términos. Si no estás de
        acuerdo, no lo uses.
      </p>

      <h2>Las herramientas</h2>
      <ul>
        <li>
          El sitio y sus herramientas son gratis y se ofrecen &quot;tal cual&quot;, sin ningún tipo
          de garantía. Pueden cambiar, dejar de funcionar o desaparecer en cualquier momento.
        </li>
        <li>
          Sus datos vienen de otros servicios y pueden estar atrasados, incompletos o ser
          incorrectos.{" "}
          <strong>
            No uses la herramienta de METAR para planificar vuelos ni para navegar: usá las fuentes
            oficiales.
          </strong>{" "}
          El mapa de colectivos y el seguimiento de envíos son solo informativos.
        </li>
        <li>
          En la medida en que la ley lo permita, no me hago responsable por pérdidas o daños que
          resulten del uso del sitio.
        </li>
      </ul>

      <h2>Uso razonable</h2>
      <p>
        No sobrecargues el sitio ni sus APIs con solicitudes automáticas, no intentes saltear su
        seguridad y no lo uses para violar la ley ni los términos de los servicios de los que
        depende.
      </p>

      <h2>Contenido y código</h2>
      <p>
        Los textos del sitio son míos, salvo que la página indique otra fuente. El código fuente es
        público y está en{" "}
        <ExternalLink href="https://github.com/ivanlewin/ivanlewin.com">GitHub</ExternalLink>.
      </p>

      <h2>Privacidad</h2>
      <p>
        La <LocaleLink href="/privacy">política de privacidad</LocaleLink> explica qué datos usa el
        sitio y cómo.
      </p>

      <h2>Ley y cambios</h2>
      <p>
        Estos términos se rigen por las leyes de la República Argentina. Si cambian, también cambia
        la fecha de arriba. Si tenés preguntas, escribime a{" "}
        <a href="mailto:hi@ivanlewin.com">hi@ivanlewin.com</a>.
      </p>
    </>
  );
}
