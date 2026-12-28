"use client";

import QRCode from "qrcode";
import { useEffect, useState } from "react";

import { useMessages } from "@/i18n/client";
import { Button } from "@ivanlewin/ui/button";
import { Check, Copy } from "@ivanlewin/ui/icons";

const COPIED_FOR_MS = 2000;

/**
 * The key URI with a copy button, and its QR code on request. The QR code is a PNG <img>, so a
 * long press on a phone can save or share it. It is always dark on white with a quiet zone,
 * whatever the theme: scanners need that contrast.
 */
export function OtpResult({ uri, name }: { uri: string; name: string }) {
  const t = useMessages().otp.result;
  const [copied, setCopied] = useState(false);
  const [qr, setQr] = useState<{ uri: string; src: string } | null>(null);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), COPIED_FOR_MS);
    return () => clearTimeout(timer);
  }, [copied]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(uri);
      setCopied(true);
    } catch {
      // The browser can refuse the clipboard; the key stays on the page to select.
    }
  }

  async function showQr() {
    const src = await QRCode.toDataURL(uri, { errorCorrectionLevel: "M", margin: 2, scale: 10 });
    setQr({ uri, src });
  }

  return (
    <section
      aria-labelledby="otp-result"
      className="flex flex-col gap-3 rounded-xl p-5 surface-tile"
    >
      <h2 id="otp-result" className="text-sm font-medium">
        {t.title}
      </h2>
      <code className="rounded-lg bg-muted px-3 py-2.5 font-mono text-sm wrap-anywhere select-all">
        {uri}
      </code>
      <div className="flex flex-wrap gap-2">
        <Button variant="secondary" onClick={() => void copy()}>
          {copied ? <Check /> : <Copy />}
          {copied ? t.copied : t.copy}
        </Button>
        {qr?.uri === uri ? null : (
          <Button variant="secondary" onClick={() => void showQr()}>
            {t.showQr}
          </Button>
        )}
      </div>
      {qr?.uri === uri ? (
        // Above the text grain (z-40, globals.css), which would make the code harder to scan.
        // oxlint-disable-next-line nextjs/no-img-element -- a data URL made here; next/image would only wrap it
        <img
          src={qr.src}
          alt={name}
          className="relative z-41 w-full max-w-64 animate-enter self-center rounded-md"
        />
      ) : null}
    </section>
  );
}
