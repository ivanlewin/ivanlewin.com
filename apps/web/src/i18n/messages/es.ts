import type { Messages } from "./en";

const es: Messages = {
  meta: {
    title: "Iván Lewin",
    description: "Desarrollador web",
  },
  home: {
    role: "Desarrollador en Endless",
  },
  nav: {
    home: "Inicio",
    tools: "Herramientas",
    recetas: "Recetas",
    colectivos: "Colectivos",
    resume: "Currículum",
    experiments: "Experimentos",
  },
  footer: {
    connect: "Conectá conmigo",
  },
  language: {
    label: "Idioma",
    names: { en: "English", es: "Español" },
  },
  theme: {
    label: "Tema",
    light: "Claro",
    dark: "Oscuro",
    system: "Sistema",
  },
  notFound: {
    title: "Esta página no existe",
    home: "Ir al inicio",
  },
  tools: {
    title: "Herramientas",
    description:
      "Herramientas chicas que hice para resolver una tarea cada una. Hacer la tarea a mano habría sido más rápido, claro.",
  },
  experiments: {
    title: "Experimentos",
    description: "Cosas chicas que pruebo, para ver cómo funcionan.",
    speedometer: {
      title: "Velocímetro",
      summary: "Tu velocidad según el GPS del teléfono, en km/h.",
      unit: "km/h",
      waiting: "Esperando tu ubicación",
      unsupported: "Este navegador no puede compartir tu ubicación.",
      denied: "El acceso a la ubicación está desactivado. Activalo para ver tu velocidad.",
      unavailable: "Tu ubicación no está disponible ahora.",
    },
  },
  recetas: {
    title: "Recetas",
    description:
      "Recetas en forma de tabla: los ingredientes en filas y los pasos de izquierda a derecha. Menos scroll, más cocina.",
    categories: { all: "Todas", Sweet: "Dulces", Savory: "Saladas" },
    filter: "Filtrar recetas",
    search: "Buscá una receta o un ingrediente",
    clearSearch: "Borrar la búsqueda",
    count: { one: "{count} receta", other: "{count} recetas" },
    size: "{ingredients} ingredientes · {steps} pasos",
    empty: {
      title: "No hay recetas",
      body: "Probá con otro ingrediente, o mostrá todas las recetas.",
      reset: "Mostrar todas",
    },
    by: "De {author}",
    batch: "Cantidad",
    customBatch: "Multiplicador de la receta",
    units: "Unidades",
    metric: "Gramos",
    cups: "Tazas",
    copy: "Copiar la receta",
    copied: "Receta copiada",
    copyFailed: "El portapapeles no está disponible. Imprimí la receta.",
    print: "Imprimir la receta",
    cook: "Cocinar",
    stopCooking: "Dejar de cocinar",
    cooking:
      "Modo cocina: el texto es más grande y la pantalla muestra solo la tabla. Tocá Esc para salir.",
    prep: "Antes",
    tableLabel: "Tabla de la receta. Deslizá hacia el costado para ver todos los pasos.",
    tableCaption:
      "{title}: los ingredientes en filas, los pasos de izquierda a derecha. Tocá un ingrediente o un paso para marcarlo.",
    readHint:
      "Se lee de izquierda a derecha: cada columna junta lo anterior. Tocá una celda para marcarla.",
    done: "listo",
    checkOff: "marcar",
    progress: {
      label: "Avance de la receta",
      count: "{done} de {total} marcados",
      saved: "Tu avance queda guardado en este dispositivo.",
      reset: "Reiniciar",
      finished: "Listo. ¡A disfrutar!",
    },
    source: "Receta de {author}",
    error: {
      title: "No se pudieron cargar las recetas",
      body: "Probá de nuevo en un momento.",
      retry: "Probar de nuevo",
    },
  },
  colectivos: {
    title: "Colectivos",
    summary: "Un mapa de la cobertura de colectivos en Buenos Aires, cuadra por cuadra.",
  },
  otp: {
    title: "Generador de códigos QR para OTP",
    summary: "Generá códigos QR para tus secretos de contraseñas de un solo uso.",
    intro: [
      "La mayoría de las apps de autenticación agregan un código de dos formas: escribís sus datos o escaneás un código QR. Me cambié a una app que no podía importar códigos, así que tuve que configurarlos todos de nuevo. En vez de escribir cada uno, generé códigos QR a partir de mis secretos. No encontré una herramienta que hiciera solo eso, así que hice esta.",
      "Cada código QR tiene una URI en el {link}, que la mayoría de las apps de autenticación pueden escanear. Completá el formulario para un código, o pegá JSON para generar muchos a la vez. Nada sale de tu navegador.",
    ],
    keyUriFormat: "formato de URI de claves de Google Authenticator",
    tabs: { form: "Formulario", json: "JSON" },
    fields: {
      secret: "Secreto",
      secretHint: "La clave en Base32 que te dio el servicio.",
      label: "Cuenta",
      labelHint: "Normalmente tu email o nombre de usuario.",
      issuer: "Emisor",
      issuerHint: "El servicio, por ejemplo GitHub.",
      type: "Tipo",
      algorithm: "Algoritmo",
      digits: "Dígitos",
      period: "Período (segundos)",
      counter: "Contador",
    },
    generate: "Generar",
    json: {
      label: "Códigos en JSON",
      hint: "Un objeto, o un array de objetos, con la forma del ejemplo.",
      example: "Ejemplo",
      invalid: "Esto no es JSON válido.",
      entryError: "Código {index}: {message}",
    },
    errors: {
      secretRequired: "Ingresá el secreto.",
      secretBase32: "El secreto solo puede tener las letras A–Z y los dígitos 2–7.",
      labelRequired: "Ingresá la cuenta.",
      digits: "Los dígitos tienen que ser 6, 7 u 8.",
      period: "El período tiene que ser un número entero de segundos, 1 o más.",
      counter: "El contador tiene que ser un número entero, 0 o más.",
      type: 'El tipo tiene que ser "totp" o "hotp".',
      algorithm: 'El algoritmo tiene que ser "SHA1", "SHA256" o "SHA512".',
      notObject: "Cada código tiene que ser un objeto.",
    },
    result: { one: "Tu código", many: "Tus códigos", empty: "Tus códigos QR aparecen acá." },
  },
};

export default es;
