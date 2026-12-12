/*
 * Hand-drawn style line ornaments (original SVG, no third-party artwork).
 * Ribbon colour follows the --ribbon CSS variable so the whole theme can be
 * recoloured (pink / butter / sage / sky) from App.scss.
 */

const INK = "var(--ink-line)"

/** Ribbon painted as an outlined band: dark outline first, colour on top. */
const Band = ({ d, w = 7 }: { d: string; w?: number }) => (
  <>
    <path
      d={d}
      fill="none"
      stroke={INK}
      strokeWidth={w + 1.6}
      strokeLinecap="round"
    />
    <path
      d={d}
      fill="none"
      stroke="var(--ribbon)"
      strokeWidth={w}
      strokeLinecap="round"
    />
  </>
)

const Dove = ({ flip = false }: { flip?: boolean }) => (
  <g transform={flip ? "scale(-1,1)" : undefined}>
    {/* body */}
    <path
      d="M-22,4 C-14,-4 -2,-6 8,-2 C14,0 18,-2 22,-6 C22,0 19,5 14,7 C6,11 -6,12 -16,9 C-19,8 -21,6 -22,4 Z"
      fill="var(--paper)"
      stroke={INK}
      strokeWidth="1.1"
      strokeLinejoin="round"
    />
    {/* raised wing */}
    <path
      d="M-4,-2 C-6,-12 -2,-22 8,-28 C8,-22 10,-16 9,-10 C12,-16 16,-20 21,-22 C19,-14 15,-6 6,-1"
      fill="var(--paper)"
      stroke={INK}
      strokeWidth="1.1"
      strokeLinejoin="round"
    />
    {/* tail feathers */}
    <path
      d="M22,-6 L30,-10 M22,-4 L31,-5 M21,-1 L29,1"
      stroke={INK}
      strokeWidth="1"
    />
    {/* eye + beak */}
    <circle cx="-15" cy="3" r="0.9" fill={INK} />
    <path d="M-22,4 L-26,4.5 L-22,6" fill="none" stroke={INK} strokeWidth="1" />
  </g>
)

const Rose = ({ r = 6 }: { r?: number }) => (
  <g>
    <circle r={r} fill="var(--ribbon-deep)" stroke={INK} strokeWidth="1" />
    <path
      d={`M${-r * 0.5},0 C${-r * 0.5},${-r * 0.6} ${r * 0.5},${-r * 0.6} ${r * 0.45},0 C${r * 0.4},${r * 0.45} ${-r * 0.2},${r * 0.45} ${-r * 0.2},0 C${-r * 0.2},${-r * 0.25} ${r * 0.15},${-r * 0.25} ${r * 0.12},0`}
      fill="none"
      stroke={INK}
      strokeWidth="0.9"
    />
  </g>
)

const Leaf = ({ rotate = 0 }: { rotate?: number }) => (
  <path
    transform={`rotate(${rotate})`}
    d="M0,0 C4,-5 11,-5 14,0 C11,5 4,5 0,0 Z M0,0 L12,0"
    fill="var(--paper)"
    stroke={INK}
    strokeWidth="0.9"
  />
)

/** Top arch: bow + key in the middle, ribbon tails framing the title, doves at the corners. */
const LEFT_TAIL =
  "M178,50 C150,56 118,40 92,40 C62,40 44,58 50,84 C56,110 70,124 56,150 C46,170 30,176 34,204"

export const RibbonArch = () => (
  <svg className="ribbon-arch" viewBox="0 0 360 232" aria-hidden="true">
    {/* tails draped down both sides */}
    <Band d={LEFT_TAIL} w={5.5} />
    <g transform="translate(360,0) scale(-1,1)">
      <Band d={LEFT_TAIL} w={5.5} />
    </g>
    {/* fluttering V-cut ends */}
    <path
      d="M29,200 C28,210 26,218 24,226 L33,219 L38,228 C39,218 40,210 39,201 Z"
      fill="var(--ribbon)"
      stroke={INK}
      strokeWidth="1"
      strokeLinejoin="round"
    />
    <path
      d="M331,200 C332,210 334,218 336,226 L327,219 L322,228 C321,218 320,210 321,201 Z"
      fill="var(--ribbon)"
      stroke={INK}
      strokeWidth="1"
      strokeLinejoin="round"
    />

    {/* short bow tails under the knot */}
    <path
      d="M176,52 C170,62 164,70 160,80 L166,77 L168,84 C172,74 177,64 180,54 Z"
      fill="var(--ribbon)"
      stroke={INK}
      strokeWidth="1"
      strokeLinejoin="round"
    />
    <path
      d="M184,52 C190,62 196,70 200,80 L194,77 L192,84 C188,74 183,64 180,54 Z"
      fill="var(--ribbon)"
      stroke={INK}
      strokeWidth="1"
      strokeLinejoin="round"
    />

    {/* bow loops with inner folds */}
    <path
      d="M180,46 C170,30 150,16 134,18 C120,20 118,36 128,46 C140,57 162,54 180,46 Z"
      fill="var(--ribbon)"
      stroke={INK}
      strokeWidth="1.2"
      strokeLinejoin="round"
    />
    <path
      d="M180,46 C190,30 210,16 226,18 C240,20 242,36 232,46 C220,57 198,54 180,46 Z"
      fill="var(--ribbon)"
      stroke={INK}
      strokeWidth="1.2"
      strokeLinejoin="round"
    />
    <path
      d="M176,44 C164,34 146,28 136,30 C142,38 158,44 176,46"
      fill="var(--ribbon-deep)"
      stroke={INK}
      strokeWidth="0.8"
      opacity="0.85"
    />
    <path
      d="M184,44 C196,34 214,28 224,30 C218,38 202,44 184,46"
      fill="var(--ribbon-deep)"
      stroke={INK}
      strokeWidth="0.8"
      opacity="0.85"
    />

    {/* knot rose */}
    <g transform="translate(180,47)">
      <Rose r={7.5} />
    </g>

    {/* hanging key */}
    <g fill="none" stroke={INK} strokeWidth="1.1" strokeLinecap="round">
      <path d="M180,55 L180,70" />
      <path
        d="M180,83 C171,76 172,68 177,69 C179,69 180,71 180,72 C180,71 181,69 183,69 C188,68 189,76 180,83 Z"
        fill="var(--paper)"
      />
      <path d="M180,83 L180,104 M180,96 L185,96 M180,101 L186,101" />
    </g>

    {/* doves with a rose sprig each */}
    <g transform="translate(46,30) scale(1.15)">
      <Dove />
      <g transform="translate(20,-18)">
        <Rose r={5} />
        <g transform="translate(4,4)">
          <Leaf rotate={30} />
        </g>
      </g>
    </g>
    <g transform="translate(314,30) scale(1.15)">
      <Dove flip />
      <g transform="translate(-20,-18)">
        <Rose r={5} />
        <g transform="translate(-4,4)">
          <Leaf rotate={150} />
        </g>
      </g>
    </g>
  </svg>
)

/** Row of tapered candles on a little tray with greenery. */
export const Candles = ({ className }: { className?: string }) => {
  const candles = [
    { x: 22, h: 34 },
    { x: 34, h: 46 },
    { x: 46, h: 56 },
    { x: 58, h: 46 },
    { x: 70, h: 34 },
  ]
  const base = 70
  return (
    <svg
      className={"candles " + (className ?? "")}
      viewBox="0 0 92 86"
      aria-hidden="true"
    >
      {candles.map(({ x, h }) => (
        <g key={x} fill="var(--paper)" stroke={INK} strokeWidth="0.9">
          <rect x={x - 3.2} y={base - h} width="6.4" height={h} rx="1.4" />
          <path d={`M${x},${base - h} L${x},${base - h - 3}`} fill="none" />
          <path
            d={`M${x},${base - h - 13} C${x + 3.5},${base - h - 8} ${x + 3},${base - h - 4} ${x},${base - h - 3.5} C${x - 3},${base - h - 4} ${x - 3.5},${base - h - 8} ${x},${base - h - 13} Z`}
            fill="var(--flame)"
          />
        </g>
      ))}
      <path d={`M10,${base} L82,${base}`} stroke={INK} strokeWidth="1" />
      <path
        d={`M14,${base} C18,${base + 7} 74,${base + 7} 78,${base}`}
        fill="var(--paper)"
        stroke={INK}
        strokeWidth="0.9"
      />
      <g transform={`translate(12,${base - 2})`}>
        <Leaf rotate={-150} />
      </g>
      <g transform={`translate(80,${base - 2})`}>
        <Leaf rotate={-30} />
      </g>
      <g transform={`translate(46,${base + 9})`}>
        <Rose r={4} />
      </g>
    </svg>
  )
}

/** Small dove used as a section accent. */
export const DoveMark = () => (
  <svg className="dove-mark" viewBox="-34 -34 68 50" aria-hidden="true">
    <Dove />
  </svg>
)

/** Heart with SVG clip for photos + a dotted outline drawn around it. */
export const HEART_PATH =
  "M0.5,0.2 C0.44,0.08 0.34,0.02 0.24,0.02 C0.1,0.02 0,0.14 0,0.3 C0,0.56 0.26,0.74 0.5,0.98 C0.74,0.74 1,0.56 1,0.3 C1,0.14 0.9,0.02 0.76,0.02 C0.66,0.02 0.56,0.08 0.5,0.2 Z"

export const HeartPhoto = ({ src, alt }: { src: string; alt: string }) => (
  <div className="heart-photo">
    <svg
      width="0"
      height="0"
      style={{ position: "absolute" }}
      aria-hidden="true"
    >
      <defs>
        <clipPath id="heart-clip" clipPathUnits="objectBoundingBox">
          <path d={HEART_PATH} />
        </clipPath>
      </defs>
    </svg>
    <svg
      className="heart-outline"
      viewBox="-0.05 -0.05 1.1 1.1"
      aria-hidden="true"
    >
      <path
        d={HEART_PATH}
        transform="translate(-0.035,-0.03) scale(1.07)"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="0.009"
        strokeDasharray="0.001 0.022"
        strokeLinecap="round"
      />
    </svg>
    <img src={src} alt={alt} style={{ clipPath: "url(#heart-clip)" }} />
  </div>
)
