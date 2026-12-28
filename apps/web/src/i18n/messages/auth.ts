// The text of the sign-in (src/auth), in its own file to keep en.ts and es.ts short.

export const authEn = {
  title: "Sign in",
  description:
    "Type your email address and you get a link to sign in. There is no password. Only people that I added can sign in.",
  emailLabel: "Email address",
  send: "Send the link",
  sending: "Sending",
  invalid: "Type an email address.",
  failed: "The email was not sent. Try again.",
  sent: "If {email} can sign in, a link is on its way to it. The link works one time, for 15 minutes. You can close this page.",
  confirmHint: "Click the button to sign in on this device.",
  confirm: "Sign in",
  expired: "This link does not work: it was used, or it is more than 15 minutes old.",
  newLink: "Get a new link",
  signedInAs: "Signed in as {name}.",
  signOut: "Sign out",
  email: {
    subject: "Your link to sign in to ivanlewin.com",
    body: "Open this link to sign in to ivanlewin.com. It works one time, for 15 minutes.",
    button: "Sign in",
    ignore: "If you did not ask for this link, you can ignore this email.",
  },
};

export const authEs: typeof authEn = {
  title: "Iniciar sesión",
  description:
    "Escribí tu email y te llega un link para iniciar sesión. No hay contraseña. Solo pueden entrar las personas que agregué.",
  emailLabel: "Email",
  send: "Enviar el link",
  sending: "Enviando",
  invalid: "Escribí un email.",
  failed: "El email no se envió. Probá de nuevo.",
  sent: "Si {email} puede iniciar sesión, le llega un link. El link funciona una sola vez, durante 15 minutos. Podés cerrar esta página.",
  confirmHint: "Hacé clic en el botón para iniciar sesión en este dispositivo.",
  confirm: "Iniciar sesión",
  expired: "Este link no funciona: ya se usó, o tiene más de 15 minutos.",
  newLink: "Pedir un link nuevo",
  signedInAs: "Sesión iniciada como {name}.",
  signOut: "Cerrar sesión",
  email: {
    subject: "Tu link para iniciar sesión en ivanlewin.com",
    body: "Abrí este link para iniciar sesión en ivanlewin.com. Funciona una sola vez, durante 15 minutos.",
    button: "Iniciar sesión",
    ignore: "Si no pediste este link, podés ignorar este email.",
  },
};
