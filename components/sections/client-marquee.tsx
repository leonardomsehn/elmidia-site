/**
 * Infinite marquee of real client logos — full bleed, two opposing lanes.
 *
 * - CSS keyframes live in globals.css (`.marquee-x`) so the animation runs
 *   even though the class isn't referenced statically in the Tailwind scan.
 * - Track is duplicated inline so `translateX(0 → -50%)` loops seamlessly.
 * - Each card has a white surface — gives every brand its real colors back.
 */

const logos = [
  "cliente-01.png",
  "cliente-02.png",
  "cliente-03.png",
  "cliente-04.png",
  "cliente-05.png",
  "cliente-06.png",
  "cliente-07.png",
  "cliente-08.png",
  "cliente-09.png",
  "cliente-10.png",
  "cliente-11.png",
  "cliente-12.png",
  "cliente-13.png",
  "cliente-14.png",
  "cliente-15.png",
  "cliente-16.png",
  "cliente-17.png",
  "cliente-18.png",
  "oi.png",
  "vasco.png",
];

const top = logos.filter((_, i) => i % 2 === 0);
const bottom = logos.filter((_, i) => i % 2 === 1);

export function ClientMarquee() {
  return (
    <div className="relative -mx-[max(0px,calc((100vw-100%)/2))] mt-12 w-screen overflow-hidden">
      <MarqueeRow items={top} durationSec={55} />
      <MarqueeRow items={bottom} durationSec={70} reverse className="mt-4" />
    </div>
  );
}

function MarqueeRow({
  items,
  reverse,
  durationSec,
  className = "",
}: {
  items: string[];
  reverse?: boolean;
  durationSec: number;
  className?: string;
}) {
  return (
    <div className={`mask-fade-x overflow-hidden ${className}`}>
      <div
        className={`marquee-x ${reverse ? "is-reverse" : ""} flex w-max items-center gap-8 px-6 py-4 sm:gap-10`}
        style={{ ["--marquee-duration" as string]: `${durationSec}s` }}
      >
        {[...items, ...items].map((file, i) => (
          <LogoTile key={`${file}-${i}`} file={file} />
        ))}
      </div>
    </div>
  );
}

function LogoTile({ file }: { file: string }) {
  // Plain <img> — each file is already a 2-9 KB pre-optimized PNG; no need to
  // go through /_next/image (which was tangling with content-visibility on the
  // section and leaving cards blank).
  return (
    <div className="group flex h-20 w-[170px] shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white px-4 shadow-[0_8px_30px_-12px_rgba(0,0,0,0.5)] transition-transform duration-300 hover:scale-[1.03] sm:h-24 sm:w-[210px]">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`/clientes/${file}`}
        alt=""
        width={200}
        height={120}
        decoding="async"
        className="max-h-14 w-auto select-none object-contain sm:max-h-16"
      />
    </div>
  );
}
