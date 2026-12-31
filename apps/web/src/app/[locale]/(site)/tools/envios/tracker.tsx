"use client";

import {
  useEffect,
  useEffectEvent,
  useId,
  useRef,
  useState,
  type ClipboardEvent,
  type FormEvent,
} from "react";

import { useMessages } from "@/i18n/client";
import { Button } from "@ivanlewin/ui/button";
import { Field, fieldControlProps } from "@ivanlewin/ui/field";
import { Input } from "@ivanlewin/ui/input";
import { SegmentedControl } from "@ivanlewin/ui/segmented-control";

import { rememberShipment } from "./recent";
import { RecentList } from "./recent-list";
import { ResultPanel, type Result } from "./result-panel";
import {
  CORREO_KINDS,
  COURIERS,
  COURIER_NAMES,
  guessCourier,
  isValidCode,
  lookupQuery,
  normalizeCode,
  parseLookup,
  type CorreoKind,
  type Courier,
  type Lookup,
  type Shipment,
} from "./shipments";

/**
 * The form, the shipment it finds, and the recent numbers. The lookup stays in the URL
 * (?courier=&code=), so a link opens the same shipment.
 */
export function Tracker() {
  const text = useMessages().envios;
  const id = useId();
  const [draft, setDraft] = useState("");
  const [courier, setCourier] = useState<Courier | null>(null);
  const [kind, setKind] = useState<CorreoKind>("package");
  const [problem, setProblem] = useState<"invalid" | "noCourier" | null>(null);
  const [result, setResult] = useState<Result>({ state: "idle" });
  // Only the latest request may show its answer.
  const latest = useRef(0);

  async function load(lookup: Lookup) {
    const request = ++latest.current;
    setResult((previous) => ({
      state: "loading",
      lookup,
      // A refresh keeps the shipment on screen while it loads.
      shipment:
        previous.state !== "idle" &&
        "shipment" in previous &&
        previous.shipment?.code === lookup.code
          ? previous.shipment
          : null,
    }));
    try {
      const response = await fetch(`/tools/envios/track?${lookupQuery(lookup)}`);
      if (request !== latest.current) return;
      if (response.status === 404) {
        setResult({ state: "not-found", lookup });
        return;
      }
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const shipment = (await response.json()) as Shipment;
      if (request !== latest.current) return;
      setResult({ state: "ready", lookup, shipment });
      rememberShipment({ ...lookup, status: shipment.status, delivered: shipment.delivered });
    } catch {
      if (request === latest.current) setResult({ state: "error", lookup });
    }
  }

  function show(lookup: Lookup) {
    setDraft(lookup.code);
    setCourier(lookup.courier);
    setKind(lookup.kind);
    setProblem(null);
    history.replaceState(null, "", `?${lookupQuery(lookup)}`);
    void load(lookup);
  }

  // A link with ?courier=&code= opens that shipment. The URL is known only in the browser.
  const start = useEffectEvent(() => {
    const lookup = parseLookup(new URLSearchParams(location.search));
    if (lookup) show(lookup);
  });
  // oxlint-disable-next-line react/set-state-in-effect -- the URL is read once, after hydration
  useEffect(() => start(), []);

  function changeCode(value: string) {
    setDraft(value);
    setProblem(null);
    const guess = guessCourier(normalizeCode(value));
    if (guess) setCourier(guess);
  }

  // A pasted number whose shape names its courier (36 and 13 more digits: Andreani) is looked up
  // at once. It takes the place of what the field had.
  function paste(event: ClipboardEvent<HTMLInputElement>) {
    const code = normalizeCode(event.clipboardData.getData("text"));
    const guess = guessCourier(code);
    if (!guess) return;
    event.preventDefault();
    show({ courier: guess, code, kind: "package" });
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const code = normalizeCode(draft);
    if (!isValidCode(code)) return setProblem("invalid");
    if (!courier) return setProblem("noCourier");
    show({ courier, code, kind: courier === "correo" ? kind : "package" });
  }

  const loading = result.state === "loading";

  return (
    <div className="flex flex-col gap-8">
      <form onSubmit={submit} className="flex flex-col gap-4">
        <Field
          label={text.code}
          htmlFor={`${id}-code`}
          error={problem === "invalid" ? text.invalid : null}
        >
          <Input
            id={`${id}-code`}
            variant="mono"
            value={draft}
            onChange={(event) => changeCode(event.target.value)}
            onPaste={paste}
            placeholder={text.codePlaceholder}
            autoCapitalize="characters"
            autoComplete="off"
            spellCheck={false}
            {...fieldControlProps(`${id}-code`, {
              error: problem === "invalid" ? text.invalid : null,
            })}
          />
        </Field>
        <Field label={text.courier} error={problem === "noCourier" ? text.noCourier : null}>
          <SegmentedControl
            value={courier}
            onValueChange={(value) => {
              setCourier(value);
              setProblem(null);
            }}
            options={COURIERS.map((value) => ({ value, label: COURIER_NAMES[value] }))}
            aria-label={text.courier}
          />
        </Field>
        {courier === "correo" ? (
          <Field label={text.kind}>
            <SegmentedControl
              value={kind}
              onValueChange={setKind}
              options={CORREO_KINDS.map((value) => ({ value, label: text.kinds[value] }))}
              aria-label={text.kind}
            />
          </Field>
        ) : null}
        <Button type="submit" className="self-start" disabled={loading}>
          {text.track}
        </Button>
      </form>

      <ResultPanel result={result} onRefresh={(lookup) => void load(lookup)} />

      <RecentList onOpen={show} />
    </div>
  );
}
