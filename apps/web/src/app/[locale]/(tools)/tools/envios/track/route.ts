import { trackAndreani } from "../andreani";
import { trackCorreo } from "../correo";
import { trackOca } from "../oca";
import { parseLookup, type Lookup, type Shipment } from "../shipments";

// The couriers' services have no CORS headers, and Andreani's needs its key, so the browser asks
// this server.

function track({ courier, code, kind }: Lookup): Promise<Shipment | null> {
  switch (courier) {
    case "andreani":
      return trackAndreani(code);
    case "correo":
      return trackCorreo(code, kind);
    case "oca":
      return trackOca(code);
  }
}

/** GET ivanlewin.com/tools/envios/track?courier=andreani&code=…: the shipment as JSON. */
export async function GET(request: Request) {
  const lookup = parseLookup(new URL(request.url).searchParams);
  if (!lookup) return Response.json({ error: "Bad courier or code" }, { status: 400 });
  // A shipment's state changes during the day, and its page belongs to whoever has the number.
  const headers = { "Cache-Control": "private, max-age=60" };
  try {
    const shipment = await track(lookup);
    if (!shipment) return Response.json({ error: "Not found" }, { status: 404, headers });
    return Response.json(shipment, { headers });
  } catch (error) {
    console.error(error);
    return Response.json({ error: "The courier did not answer" }, { status: 502 });
  }
}
