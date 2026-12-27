const en = {
  meta: {
    title: "Iván Lewin",
    description: "Web developer",
  },
  home: {
    role: "Developer at Endless",
  },
  nav: {
    home: "Home",
    tools: "Tools",
  },
  footer: {
    connect: "Connect with me",
  },
  language: {
    label: "Language",
    names: { en: "English", es: "Español" },
  },
  theme: {
    label: "Theme",
    light: "Light",
    dark: "Dark",
    system: "System",
  },
  notFound: {
    title: "This page doesn't exist",
    home: "Go to the home page",
  },
  tools: {
    title: "Tools",
    description:
      "Small tools I made to solve one task each. Doing the task by hand would have been faster, of course.",
  },
  otp: {
    title: "OTP QR code generator",
    summary: "Make QR codes for your one-time password secrets.",
    intro: [
      "Most authenticator apps add a code in one of two ways: you type its details, or you scan a QR code. I moved to an authenticator app that couldn't import codes, so I had to set up every code again. Instead of typing each one, I made QR codes from my secrets. I couldn't find a tool that did only that, so I built this one.",
      "Each QR code holds a URI in the {link} that most authenticator apps can scan. Fill in the form for one code, or paste JSON to make many at once. Nothing leaves your browser.",
    ],
    keyUriFormat: "Google Authenticator key URI format",
    tabs: { form: "Form", json: "JSON" },
    fields: {
      secret: "Secret",
      secretHint: "The Base32 key the service gave you.",
      label: "Account",
      labelHint: "Usually your email or user name.",
      issuer: "Issuer",
      issuerHint: "The service, such as GitHub.",
      type: "Type",
      algorithm: "Algorithm",
      digits: "Digits",
      period: "Period (seconds)",
      counter: "Counter",
    },
    generate: "Generate",
    json: {
      label: "Codes as JSON",
      hint: "One object, or an array of objects, shaped like the example.",
      example: "Example",
      invalid: "This isn't valid JSON.",
      entryError: "Entry {index}: {message}",
    },
    errors: {
      secretRequired: "Enter the secret.",
      secretBase32: "The secret can only have the letters A–Z and the digits 2–7.",
      labelRequired: "Enter the account.",
      digits: "Digits must be 6, 7 or 8.",
      period: "The period must be a whole number of seconds, 1 or more.",
      counter: "The counter must be a whole number, 0 or more.",
      type: 'The type must be "totp" or "hotp".',
      algorithm: 'The algorithm must be "SHA1", "SHA256" or "SHA512".',
      notObject: "Each code must be an object.",
    },
    result: { one: "Your code", many: "Your codes", empty: "Your QR codes appear here." },
  },
};

export default en;
export type Messages = typeof en;
