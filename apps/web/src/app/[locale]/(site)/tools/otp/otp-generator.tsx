"use client";

import { useId, useState, type FormEvent } from "react";

import { useMessages } from "@/i18n/client";
import { Button } from "@ivanlewin/ui/button";
import { Field, fieldControlProps } from "@ivanlewin/ui/field";
import { Input } from "@ivanlewin/ui/input";
import { RadioGroup, RadioOption } from "@ivanlewin/ui/radio-group";

import { ALGORITHMS, otpUri, validateOtp, type OtpEntry, type OtpErrors } from "./otp";
import { OtpResult } from "./otp-result";

/** The form, then the key it makes. */
export function OtpGenerator() {
  const [entry, setEntry] = useState<OtpEntry | null>(null);
  return (
    <div className="flex flex-col gap-8">
      <OtpForm onGenerate={setEntry} />
      {entry ? (
        <OtpResult
          uri={otpUri(entry)}
          name={entry.issuer ? `${entry.issuer} (${entry.label})` : entry.label}
        />
      ) : null}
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
