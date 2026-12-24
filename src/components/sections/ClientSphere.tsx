import { clients } from "@/data/content";
import { ClientCard3D } from "./ClientCard3D";

// A rotating globe of client tiles built from CSS 3D (no WebGL). Tiles sit
// on latitude rings; only real clients are used, repeated to fill the sphere.
const R = 235;
const TILE_W = 128;
const TILE_H = 80;
const RINGS: { lat: number; count: number; offset: number }[] = [
  { lat: -58, count: 5, offset: 18 },
  { lat: -29, count: 8, offset: 0 },
  { lat: 0, count: 10, offset: 18 },
  { lat: 29, count: 8, offset: 0 },
  { lat: 58, count: 5, offset: 36 },
];

export function ClientSphere({ spinning }: { spinning: boolean }) {
  let n = 0;
  return (
    <div className="absolute left-1/2 top-1/2 h-0 w-0 [transform-style:preserve-3d]" style={{ transform: "rotateX(-14deg)" }}>
      <div
        className="[transform-style:preserve-3d]"
        style={{ animation: spinning ? "sphereSpin 70s linear infinite" : undefined }}
      >
        {RINGS.flatMap((ring) =>
          Array.from({ length: ring.count }, (_, i) => {
            const lon = ring.offset + (360 / ring.count) * i;
            const client = clients[n++ % clients.length];
            return (
              <div
                key={`${ring.lat}-${i}`}
                className="absolute [backface-visibility:hidden]"
                style={{
                  width: TILE_W,
                  height: TILE_H,
                  left: -TILE_W / 2,
                  top: -TILE_H / 2,
                  transform: `rotateY(${lon}deg) rotateX(${-ring.lat}deg) translateZ(${R}px)`,
                }}
              >
                <ClientCard3D client={client} width={TILE_W} height={TILE_H} />
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
