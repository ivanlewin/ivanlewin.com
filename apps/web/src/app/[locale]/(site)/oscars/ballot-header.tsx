import { useMessages } from "@/i18n/client";
import { format } from "@/i18n/format";

/** Whose ballot this is. */
export function BallotHeader({ name }: { name: string }) {
  const text = useMessages().oscars;
  return <h2 className="text-lg font-semibold">{format(text.ballotOf, { name })}</h2>;
}
