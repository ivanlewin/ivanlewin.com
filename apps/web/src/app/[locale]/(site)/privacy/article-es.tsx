import { ExternalLink } from "@ivanlewin/ui/external-link";

/** La política de privacidad, en español. */
export function PrivacyEs() {
  return (
    <>
      <p>
        Este es el sitio personal de Iván Lewin. Acá te cuento qué datos junta, para qué y adónde
        van. En resumen: no hay publicidad, no vendo datos y guardo lo menos posible.
      </p>

      <h2>Cuando lo visitás</h2>
      <ul>
        <li>
          <strong>Visitas.</strong> Uso Vercel Web Analytics para contar las páginas vistas. No usa
          cookies y no te identifica.
        </li>
        <li>
          <strong>Registros del servidor.</strong> Vercel, donde está alojado el sitio, guarda por
          poco tiempo los registros de las solicitudes (como tu dirección IP, tu navegador y la
          página que pediste), por seguridad y para corregir errores.
        </li>
        <li>
          <strong>Tu navegador.</strong> Algunas cosas se guardan en el almacenamiento local de tu
          navegador y nunca llegan al servidor: el tema y la textura que elegiste, los pasos que
          marcás como hechos en una receta, tus últimos números de seguimiento y la unidad del
          velocímetro. Si borrás los datos del navegador, se borran.
        </li>
        <li>
          <strong>Ubicación.</strong> El velocímetro usa el GPS de tu dispositivo dentro del
          navegador, y solo si le das permiso. Tu ubicación nunca llega al servidor.
        </li>
      </ul>

      <h2>Cuando usás una herramienta</h2>
      <ul>
        <li>
          <strong>Seguimiento de envíos.</strong> El número de seguimiento pasa por el servidor
          hacia el servicio público de seguimiento del correo. El servidor no lo guarda.
        </li>
        <li>
          <strong>METAR.</strong> El código del aeropuerto pasa por el servidor hacia
          aviationweather.gov, un servicio público.
        </li>
      </ul>

      <h2>Cuando iniciás sesión</h2>
      <p>
        Algunas páginas son solo para gente que invito. Si iniciás sesión, el sitio guarda en su
        base de datos tu email y lo que cargues en esas páginas. Los enlaces para entrar se mandan
        por Resend, y una sola cookie mantiene tu sesión abierta.
      </p>

      <h2>Mis propios datos de otros servicios</h2>
      <p>
        La página principal muestra un poco de lo que ando haciendo: la canción que estoy escuchando
        en Spotify (o la última que escuché), la última película que registré en Letterboxd, y los
        pasos que di y la distancia que recorrí en las últimas 24 horas, según mi Fitbit en Google
        Health. Son todos datos míos: el sitio nunca les pide a los visitantes que conecten ninguna
        cuenta.
      </p>
      <p>Sobre los datos de Google Health:</p>
      <ul>
        <li>
          El sitio tiene acceso de solo lectura a mis datos de actividad y ejercicio, y lee solo dos
          números: el total de pasos y la distancia de las últimas 24 horas.
        </li>
        <li>
          No guarda esos datos: se los vuelve a pedir a Google cada vez que se regenera la página,
          como mucho una vez por minuto. Lo único que guarda en su base de datos es el token de
          OAuth que le permite leerlos.
        </li>
        <li>
          Nunca comparte, vende ni transfiere los datos, y nunca los usa para publicidad ni para
          entrenar modelos de IA.
        </li>
        <li>
          El uso que hace el sitio de la información recibida de las APIs de Google cumple con la{" "}
          <ExternalLink href="https://developers.google.com/terms/api-services-user-data-policy">
            Política de datos del usuario de los servicios de las APIs de Google
          </ExternalLink>
          , incluidos los requisitos de Uso Limitado.
        </li>
        <li>
          El acceso se puede revocar en cualquier momento desde la{" "}
          <ExternalLink href="https://myaccount.google.com/connections">
            página de conexiones de la cuenta de Google
          </ExternalLink>
          .
        </li>
      </ul>

      <h2>Servicios que usa el sitio</h2>
      <p>
        Vercel (hosting y estadísticas), Neon (base de datos), Resend (emails para iniciar sesión) y
        las APIs de Spotify, Letterboxd, Google Health, aviationweather.gov y los correos. Cada uno
        tiene su propia política de privacidad.
      </p>

      <h2>Cambios y contacto</h2>
      <p>
        Si esta política cambia, también cambia la fecha de arriba. Si tenés preguntas, o querés que
        borre tus datos, escribime a <a href="mailto:hi@ivanlewin.com">hi@ivanlewin.com</a>.
      </p>
    </>
  );
}
