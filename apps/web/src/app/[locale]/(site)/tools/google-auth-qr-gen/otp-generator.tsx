"use client";

import { useDeferredValue, useId, useState, type FormEvent } from "react";

import { useMessages } from "@/i18n/client";
import { format } from "@/i18n/format";
import { Button } from "@ivanlewin/ui/button";
import { Field, FieldError, fieldControlProps } from "@ivanlewin/ui/field";
import { Input, Textarea } from "@ivanlewin/ui/input";
import { RadioGroup, RadioOption } from "@ivanlewin/ui/radio-group";
import { Tabs, TabsList, TabsPanel, TabsTab } from "@ivanlewin/ui/tabs";

import {
  ALGORITHMS,
  otpUri,
  parseOtpJson,
  validateOtp,
  type OtpEntry,
  type OtpErrors,
} from "./otp";
import { QrCode } from "./qr-code";

const JSON_EXAMPLE = `[
  {
    "secret": "JBSWY3DPEHPK3PXP",
    "label": "me@example.com",
    "issuer": "GitHub"
  },
  {
    "type": "hotp",
    "secret": "KRSXG5CTMVRXEZLU",
    "label": "me",
    "counter": 0,
    "digits": 8,
    "algorithm": "SHA256"
  }
]`;

export function OtpGenerator() {
  const messages = useMessages();
  const [tab, setTab] = useState<"form" | "json">("form");
  const [formEntries, setFormEntries] = useState<OtpEntry[]>([]);
  const [json, setJson] = useState("");
  const deferredJson = useDeferredValue(json);
  const parsed = parseOtpJson(deferredJson);

  const entries = tab === "form" ? formEntries : parsed.entries;

  return (
    <div className="flex flex-col gap-8">
      <Tabs value={tab} onValueChange={(value) => setTab(value as "form" | "json")}>
        <TabsList>
          <TabsTab value="form">{messages.otp.tabs.form}</TabsTab>
          <TabsTab value="json">{messages.otp.tabs.json}</TabsTab>
        </TabsList>
        <TabsPanel value="form">
          <OtpForm onGenerate={(entry) => setFormEntries([entry])} />
        </TabsPanel>
        <TabsPanel value="json">
          <JsonInput value={json} onChange={setJson} parsed={parsed} />
        </TabsPanel>
      </Tabs>
      <QrCodes entries={entries} />
    </div>
  );
}

function OtpForm({ onGenerate }: { onGenerate: (entry: OtpEntry) => void }) {
  const messages = useMessages();
  const f = messages.otp.fields;
  const id = useId();
  const [type, setType] = useState<OtpEntry["type"]>("totp");
  const [algorithm, setAlgorithm] = useState<OtpEntry["algorithm"]>("SHA1");
  const [errors, setErrors] = useState<OtpErrors>({});

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget));
    const result = validateOtp({ ...data, type, algorithm });
    setErrors(result.errors);
    if (result.entry) onGenerate(result.entry);
  }

  const error = (field: keyof OtpErrors) => {
    const key = errors[field];
    return key ? messages.otp.errors[key] : null;
  };

  const control = (name: keyof OtpErrors, hint?: string) => ({
    id: `${id}-${name}`,
    name,
    ...fieldControlProps(`${id}-${name}`, { hint, error: error(name) }),
  });

  return (
    <form onSubmit={submit} noValidate className="flex flex-col gap-6">
      <div className="grid gap-x-4 gap-y-5 sm:grid-cols-2">
        <Field
          label={f.secret}
          htmlFor={`${id}-secret`}
          hint={f.secretHint}
          error={error("secret")}
        >
          <Input
            {...control("secret", f.secretHint)}
            variant="mono"
            autoComplete="off"
            spellCheck={false}
            autoCapitalize="characters"
          />
        </Field>
        <Field label={f.label} htmlFor={`${id}-label`} hint={f.labelHint} error={error("label")}>
          <Input {...control("label", f.labelHint)} autoComplete="off" />
        </Field>
        <Field label={f.issuer} htmlFor={`${id}-issuer`} hint={f.issuerHint}>
          <Input id={`${id}-issuer`} name="issuer" autoComplete="off" />
        </Field>
        <Field label={f.digits} htmlFor={`${id}-digits`} error={error("digits")}>
          <Input
            {...control("digits")}
            type="number"
            inputMode="numeric"
            min={6}
            max={8}
            defaultValue={6}
          />
        </Field>
        <Field label={f.type}>
          <RadioGroup value={type} onValueChange={(value) => setType(value as OtpEntry["type"])}>
            <RadioOption value="totp">TOTP</RadioOption>
            <RadioOption value="hotp">HOTP</RadioOption>
          </RadioGroup>
        </Field>
        <Field label={f.algorithm}>
          <RadioGroup
            value={algorithm}
            onValueChange={(value) => setAlgorithm(value as OtpEntry["algorithm"])}
          >
            {ALGORITHMS.map((value) => (
              <RadioOption key={value} value={value}>
                {value}
              </RadioOption>
            ))}
          </RadioGroup>
        </Field>
        {type === "totp" ? (
          <Field label={f.period} htmlFor={`${id}-period`} error={error("period")}>
            <Input
              {...control("period")}
              type="number"
              inputMode="numeric"
              min={1}
              defaultValue={30}
            />
          </Field>
        ) : (
          <Field label={f.counter} htmlFor={`${id}-counter`} error={error("counter")}>
            <Input
              {...control("counter")}
              type="number"
              inputMode="numeric"
              min={0}
              defaultValue={0}
            />
          </Field>
        )}
      </div>
      <Button type="submit" className="self-start">
        {messages.otp.generate}
      </Button>
    </form>
  );
}

function JsonInput({
  value,
  onChange,
  parsed,
}: {
  value: string;
  onChange: (value: string) => void;
  parsed: ReturnType<typeof parseOtpJson>;
}) {
  const messages = useMessages();
  const id = useId();
  const m = messages.otp.json;
  const problems = parsed.invalidJson
    ? [m.invalid]
    : parsed.problems.map(({ index, error }) =>
        format(m.entryError, { index, message: messages.otp.errors[error] }),
      );

  return (
    <div className="flex flex-col gap-4">
      <Field label={m.label} htmlFor={id} hint={m.hint}>
        <Textarea
          id={id}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          variant="mono"
          spellCheck={false}
          autoComplete="off"
          className="min-h-40 max-h-96"
          {...fieldControlProps(id, { hint: m.hint, error: problems[0] })}
        />
        {problems.length > 0 ? (
          <div id={`${id}-error`} className="flex flex-col gap-1">
            {problems.map((problem) => (
              <FieldError key={problem}>{problem}</FieldError>
            ))}
          </div>
        ) : null}
      </Field>
      <details className="group text-sm">
        <summary className="w-fit cursor-pointer rounded-xs font-medium text-muted-foreground transition-colors duration-hover select-none hover:text-foreground focus-ring">
          {m.example}
        </summary>
        <pre className="mt-2 overflow-x-auto rounded-lg bg-muted px-4 py-3 font-mono text-xs leading-5">
          {JSON_EXAMPLE}
        </pre>
      </details>
    </div>
  );
}

function QrCodes({ entries }: { entries: OtpEntry[] }) {
  const messages = useMessages();
  const r = messages.otp.result;

  if (entries.length === 0) {
    return <p className="text-sm text-muted-foreground">{r.empty}</p>;
  }

  return (
    <section className="flex flex-col gap-4" aria-live="polite">
      <h2 className="text-sm font-medium">{entries.length === 1 ? r.one : r.many}</h2>
      <ul className="grid grid-cols-[repeat(auto-fill,minmax(12rem,1fr))] gap-4">
        {entries.map((entry) => {
          const name = entry.issuer ? `${entry.issuer} (${entry.label})` : entry.label;
          const uri = otpUri(entry);
          return (
            <li key={uri} className="flex animate-enter flex-col gap-3 rounded-xl p-3 surface-tile">
              <QrCode value={uri} title={name} className="w-full rounded-md" />
              <p className="truncate text-center text-sm" title={name}>
                {name}
              </p>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
