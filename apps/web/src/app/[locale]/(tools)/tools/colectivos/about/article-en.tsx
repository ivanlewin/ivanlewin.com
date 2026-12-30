// oxlint-disable max-lines -- one long article of prose
import { ExternalLink } from "@ivanlewin/ui/external-link";

/** What the map is, how to read it, where its data comes from and how far to trust it. */
export function ArticleEn() {
  return (
    <>
      <p>
        It started with a concrete question:{" "}
        <strong>
          where should you live if you want no buses at your door, but many of them around the
          corner?
        </strong>{" "}
        Not an avenue — a street one or two blocks from one.
      </p>
      <p>
        To answer it took three different measurements and several corrections along the way. All
        the code and data are on{" "}
        <ExternalLink href="https://github.com/ivanlewin/ivanlewin.com/tree/main/apps/colectivos">
          GitHub
        </ExternalLink>
        .
      </p>

      <h2>How to read the map</h2>

      <p>
        The panel has four controls. The first two decide <em>what</em> is measured; the other two,{" "}
        <em>how</em> you look at it.
      </p>

      <h3>Show</h3>
      <ul>
        <li>
          <strong>What passes the block</strong> — the noise: buses that drive along that exact
          block.
        </li>
        <li>
          <strong>What you can take on foot</strong> — the access: what you can reach with a 400 m
          walk, measured <em>along the streets</em>, not in a straight line.
        </li>
        <li>
          <strong>Ideal block index</strong> — the two together. See below.
        </li>
      </ul>

      <h3>Measured in</h3>
      <p>
        <strong>Number of lines</strong> or <strong>buses per hour</strong>. They are not the same,
        and they rank blocks differently: a line that comes every 4 minutes and one that comes every
        40 count the same in the first unit, and very differently in the second.
      </p>
      <p>
        By number of lines, the transfer hubs win — Bernardo de Irigoyen in Constitución, Retiro. By
        frequency, <strong>Av. Santa Fe in Palermo</strong> wins, with 892 buses per hour: fewer
        lines, much more service.
      </p>

      <h3>Time</h3>
      <p>
        It shows only when you measure in frequency, because the number of lines that pass a block
        does not change with the hour. What changes is how many buses are running, and it changes a
        lot:
      </p>
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Time</th>
              <th className="text-right tabular-nums">Buses per hour in the network</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Weekday, 8:00</td>
              <td className="text-right tabular-nums">4,903</td>
            </tr>
            <tr>
              <td>Weekday, 22:00</td>
              <td className="text-right tabular-nums">2,468</td>
            </tr>
            <tr>
              <td>Sunday, 12:00</td>
              <td className="text-right tabular-nums">2,393</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        <strong>The network halves</strong> off peak. And the detail matters: the number of blocks
        with some service almost does not change (13,050 to 12,708). The bus does not stop coming;
        it comes half as often.
      </p>

      <h3>Detail</h3>
      <p>
        <strong>Block by block</strong> to look up a specific address;{" "}
        <strong>neighborhood average</strong> for the big picture. The 48 polygons answer “which
        neighborhoods are best and worst connected”, which gets lost in the detail at block level.
      </p>
      <p>
        Each layer has its own scale, because the averages live in another range: 2.4 lines against
        29. With the blocks’ scale, the 48 neighborhoods would all fall into the lowest class.
      </p>

      <h3>The color scale</h3>
      <div aria-hidden className="flex h-3 max-w-sm overflow-hidden rounded-xs">
        <div className="flex-1" style={{ background: "var(--n0)" }} />
        <div className="flex-1" style={{ background: "var(--n1)" }} />
        <div className="flex-1" style={{ background: "var(--n2)" }} />
        <div className="flex-1" style={{ background: "var(--n3)" }} />
        <div className="flex-1" style={{ background: "var(--n4)" }} />
      </div>
      <div className="flex max-w-sm justify-between text-sm text-muted-foreground">
        <span>none</span>
        <span>more</span>
      </div>
      <p>
        The first step is off the ramp on purpose: “none” is a state, not the lowest value of a
        quantity, and in a neutral color it does not read as “a few lines”. The line’s width repeats
        the color’s scale — redundant encoding, because at city scale the 18,637 blocks with no bus
        cover everything, and the corridors must read without telling shades apart.
      </p>

      <h2>The ideal block index</h2>

      <p>It is the answer to the first question, in one number from 0 to 100:</p>

      <div className="rounded-xl bg-muted px-4 py-3">
        <p>
          <code>score = max(0, access − weight × noise) × 100</code>
        </p>
      </div>

      <p>
        The <strong>noise</strong> has two sources, and the map takes the worse one: the buses that
        pass the block, and general traffic. One of the two is enough — an avenue with no buses is
        still an avenue, and a passage with ten lines on it is still noisy.
      </p>
      <p>
        General traffic comes from the <strong>legal speed limit</strong> of each type of road, from
        the City’s Traffic Code (
        <ExternalLink href="https://juristeca.jusbaires.gob.ar/compilacion-normativa-juristeca/ley-2148/tit-6/">
          Law 2148, art. 6.2.2
        </ExternalLink>{" "}
        ). It is data from outside the analysis, and it ranks exactly what needs ranking:
      </p>
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Type of road</th>
              <th className="text-right tabular-nums">Limit</th>
              <th className="text-right tabular-nums">Noise</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Passages, pedestrian streets</td>
              <td className="text-right tabular-nums">20 km/h</td>
              <td className="text-right tabular-nums">0.00</td>
            </tr>
            <tr>
              <td>Streets and service roads</td>
              <td className="text-right tabular-nums">40 km/h</td>
              <td className="text-right tabular-nums">0.25</td>
            </tr>
            <tr>
              <td>Avenues</td>
              <td className="text-right tabular-nums">60 km/h</td>
              <td className="text-right tabular-nums">0.50</td>
            </tr>
            <tr>
              <td>Highways</td>
              <td className="text-right tabular-nums">100 km/h</td>
              <td className="text-right tabular-nums">1.00</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Ten roads have their own limit, which wins over the general rule — Av. Intendente Cantilo is
        a <code>CALLE</code> (street) in the street map, and it is a 100 km/h expressway.
      </p>

      <div className="rounded-xl bg-muted px-4 py-3">
        <p>
          <strong>Why the weight is a control and not a number.</strong> How much the noise bothers
          you is not data: it is a preference. To fix it would be to make up an answer. With weight
          0, 3,050 blocks score over 60; with weight 2, only 48.
        </p>
      </div>

      <p>
        With the weight at 1, <strong>passages</strong> top the ranking: Ciudadela in Constitución,
        Corina Kavanagh in Retiro — half a block from Plaza San Martín — Carabelas in San Nicolás.
        With the weight at 0.5, streets come back: Beruti and Godoy Cruz in Palermo.
      </p>

      <h2>Where the data comes from</h2>

      <p>All the sources are from the City government or the national government.</p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Source</th>
              <th>Date</th>
              <th>Used for</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <ExternalLink href="https://data.buenosaires.gob.ar/dataset/calles">
                  Street map
                </ExternalLink>
              </td>
              <td>Jul 2026</td>
              <td>The unit of analysis: 31,961 blocks, one per stretch between corners</td>
            </tr>
            <tr>
              <td>
                <ExternalLink href="https://data.buenosaires.gob.ar/dataset/colectivos-paradas">
                  Bus stops
                </ExternalLink>
              </td>
              <td>Jun 2026</td>
              <td>Which lines stop where. The most current source</td>
            </tr>
            <tr>
              <td>
                <ExternalLink href="https://data.buenosaires.gob.ar/dataset/colectivos-gtfs-frequency">
                  Bus GTFS
                </ExternalLink>
              </td>
              <td>2019</td>
              <td>Route shapes and frequencies</td>
            </tr>
            <tr>
              <td>
                <ExternalLink href="https://data.buenosaires.gob.ar/dataset/barrios">
                  Neighborhoods
                </ExternalLink>
              </td>
              <td>—</td>
              <td>The 48 polygons of the neighborhood view</td>
            </tr>
            <tr>
              <td>
                <ExternalLink href="https://epok.buenosaires.gob.ar/">EPOK</ExternalLink>
              </td>
              <td>current</td>
              <td>The list of lines, as a check</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="rounded-xl bg-muted px-4 py-3">
        <p>
          <strong>The GTFS is from 2019, and it is the project’s limit.</strong> It is the newest
          data with usable shapes: the portal lists its GTFS datasets as suspended, and the Public
          Transport API is down. Everything below is a way to make up for it with current sources.
        </p>
      </div>

      <h2>How it was built</h2>

      <h3>Step A — what passes each block</h3>
      <p>
        Asking “is there a route nearby?” is not enough: at each corner, that taints the cross
        street. The method samples the block every 10 m, drops the 15 m at each end — the corner
        area — and requires the route to be <strong>parallel</strong> to the block. A line counts
        for the block if all that is true for at least 60% of the samples.
      </p>
      <p>
        The first try used EPOK’s route dataset, and it did not work: its points are a median of 261
        m apart when a block is 110 m long, so the routes cut through the middle of blocks. The GTFS
        has 55 m, and it follows the streets.
      </p>

      <h3>Step B — what you can walk to</h3>
      <p>
        To measure access in a straight line is easy and wrong: a 400 m radius in Caballito crosses
        the Sarmiento railway, one in Barracas crosses the Riachuelo river. So the street map
        becomes a <strong>walking graph</strong> — each block an edge, each corner a node — and a
        Dijkstra search runs from the stops of each line and direction.
      </p>

      <h3>Step C — the index</h3>
      <p>It combines the two steps above with the traffic noise, as explained above.</p>

      <h2>How far to trust it</h2>

      <p>
        The current stops let us measure the method’s error: if line 145 has a stop at Jufré 210,
        the 145 passes that block; if the method does not have it there, we got it wrong.
      </p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Of 11,293 stop-line pairs</th>
              <th className="text-right tabular-nums">Share</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>The block already had that line</td>
              <td className="text-right tabular-nums">
                <strong>91.4%</strong>
              </td>
            </tr>
            <tr>
              <td>It did not</td>
              <td className="text-right tabular-nums">8.6%</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        Most of the remaining error is in three lines that the 2019 GTFS does not have at all — 119,
        145 and 164 — and in a few whose route changed, such as the 8. For those, the route is{" "}
        <strong>rebuilt</strong> by joining its stops along the shortest path on the street network.
        Measured against the lines the GTFS does describe well, the rebuilt routes are right{" "}
        <strong>89%</strong> of the time. As it is an inference and not data, only the 6 lines that
        need it use it, and the panel says so when you select one.
      </p>

      <h2>What the map does not know</h2>

      <ul>
        <li>
          <strong>It measures access, not how good a place is to live.</strong> It knows nothing
          about safety, prices, services or noise from other sources. A block can score 100 and be a
          bad place to live for reasons this cannot see.
        </li>
        <li>
          <strong>Blocks at the edge score too low.</strong> Those next to the General Paz or the
          Riachuelo have half their walking radius outside the City, where there is no data. I tried
          to fill it with the stops of Greater Buenos Aires, and it does not work: the street map
          ends at the border, so even where the stop exists, there is no street to walk to it.
        </li>
        <li>
          <strong>It does not find extra lines.</strong> If the GTFS says a line passes a street it
          no longer uses, neither the stops nor the rebuilt routes can say otherwise: both sources
          only add.
        </li>
        <li>
          <strong>The 400 m radius is a convention</strong>, not data. With 300 m, the ranking
          gathers more in the city center; with 800 m, it flattens.
        </li>
        <li>
          <strong>The speed limit is a proxy.</strong> A 40 km/h street can be a traffic bottleneck.
          To measure real traffic would need another source.
        </li>
      </ul>

      <p className="border-t border-border pt-6 text-sm text-muted-foreground">
        Code, data and long documentation on{" "}
        <ExternalLink href="https://github.com/ivanlewin/ivanlewin.com/tree/main/apps/colectivos">
          GitHub
        </ExternalLink>
        . Base map ©{" "}
        <ExternalLink href="https://www.openstreetmap.org/copyright">OpenStreetMap</ExternalLink>{" "}
        contributors, with no API key, drawn with MapLibre.
      </p>
    </>
  );
}
