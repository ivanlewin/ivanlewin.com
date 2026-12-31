import { LocaleLink } from "@/i18n/link";
import { ExternalLink } from "@ivanlewin/ui/external-link";

/** La política de privacidad, en español. */
export function PrivacyEs() {
  return (
    <>
      <p>
        Este es el sitio personal de Iván Lewin. Esta página dice qué datos junta el sitio, para qué
        y adónde van. En resumen: el sitio no tiene publicidad, no vende datos y guarda lo menos
        posible.
      </p>

      <h2>Cuando lo visitás</h2>
      <ul>
        <li>
          <strong>Cantidad de visitas.</strong> El sitio usa Vercel Web Analytics para contar las
          páginas vistas. No usa cookies y no te identifica.
        </li>
        <li>
          <strong>Registros del servidor.</strong> El hosting, Vercel, guarda por poco tiempo los
          registros de las solicitudes (como la dirección IP, el navegador y la página), por
          seguridad y para corregir errores.
        </li>
        <li>
          <strong>Tu navegador.</strong> Algunas páginas guardan datos en el almacenamiento local de
          tu navegador y no mandan nada al servidor: el tema y la textura que elegiste, los pasos
          que marcás en una receta, tus últimos números de seguimiento y la unidad de velocidad. Se
          borran cuando borrás los datos del navegador.
        </li>
        <li>
          <strong>Ubicación.</strong> El velocímetro usa el GPS del dispositivo solo en tu
          navegador, y solo si lo permitís. La ubicación no va al servidor.
        </li>
      </ul>

      <h2>Cuando usás una herramienta</h2>
      <ul>
        <li>
          <strong>Seguimiento de envíos.</strong> El número de seguimiento pasa por el servidor al
          servicio público de seguimiento del correo. El servidor no lo guarda.
        </li>
        <li>
          <strong>METAR.</strong> El código del aeropuerto pasa por el servidor al servicio público
          de aviationweather.gov.
        </li>
      </ul>

      <h2>Cuando iniciás sesión</h2>
      <p>
        Algunas páginas son solo para gente que invito. Si iniciás sesión, el sitio guarda tu email
        y lo que guardes en esas páginas, en su base de datos. Manda el enlace para entrar por medio
        de Resend y usa una cookie para mantener la sesión.
      </p>

      <h2>Mis propios datos de otros servicios</h2>
      <p>
        La página principal muestra parte de mi propia actividad: la canción que escucho en Spotify,
        la última película de mi diario de Letterboxd, y mis pasos y la distancia de las últimas 24
        horas según Google Health. El sitio nunca pide a los visitantes que conecten sus cuentas de
        estos servicios.
      </p>
      <p>Sobre los datos de Google Health:</p>
      <ul>
        <li>
          El sitio pide solo acceso de lectura a mis datos de actividad y ejercicio, y lee solo el
          total de pasos y la distancia de las últimas 24 horas.
        </li>
        <li>
          No guarda los datos de salud. Se los vuelve a pedir a Google cuando se regenera la página,
          como mucho una vez por minuto. Lo único que guarda es el token de acceso, en su base de
          datos.
        </li>
        <li>
          No comparte, no vende ni transfiere los datos, no los usa para publicidad y no los usa
          para entrenar modelos de IA.
        </li>
        <li>
          El uso que hace el sitio de la información recibida de las APIs de Google cumple con la{" "}
          <ExternalLink href="https://developers.google.com/terms/api-services-user-data-policy">
            Política de datos del usuario de los servicios de las APIs de Google
          </ExternalLink>
          , incluidos los requisitos de uso limitado.
        </li>
        <li>
          El acceso se puede quitar en cualquier momento en la{" "}
          <ExternalLink href="https://myaccount.google.com/connections">
            página de conexiones de la cuenta de Google
          </ExternalLink>
          .
        </li>
      </ul>

      <h2>Servicios que usa el sitio</h2>
      <p>
        Vercel (hosting y estadísticas), Neon (la base de datos), Resend (los emails para entrar), y
        las APIs de Spotify, Letterboxd, Google Health, aviationweather.gov y los correos. Cada uno
        tiene su propia política de privacidad.
      </p>

      <h2>Cambios y contacto</h2>
      <p>
        Si esta política cambia, esta página muestra la nueva fecha arriba. Para consultas, o para
        pedirme que borre tus datos, abrí un issue en el{" "}
        <ExternalLink href="https://github.com/ivanlewin/ivanlewin.com/issues">
          repositorio del sitio
        </ExternalLink>{" "}
        o escribime por los enlaces de la página <LocaleLink href="/about">Sobre mí</LocaleLink>.
      </p>
    </>
  );
}
