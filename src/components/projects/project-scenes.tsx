// Illustrations use a 480 × 270 canvas. Progress runs from 0 to 1 in either direction.
const clamp = (n: number) => Math.min(1, Math.max(0, n));

function Peek({ progress }: { progress: number }) {
  const words = ["Keep", "your", "eyes", "on", "the", "camera."];
  const active = Math.min(5, Math.floor(progress * 6));
  return (
    <g textAnchor="middle">
      <g fill="#ff6324">
        {Array.from({ length: 33 }, (_, i) => {
          const h =
            4 +
            24 *
              Math.sin((Math.PI * i) / 32) ** 2 *
              (0.5 + 0.5 * Math.sin(i * 1.6 - progress * 28));
          return (
            <rect
              key={i}
              x={i * 5 - 81.5}
              y={-66 - h / 2}
              width="3"
              height={h}
              rx="1.5"
            />
          );
        })}
      </g>
      <g fontSize="38" fontWeight="600" letterSpacing="-1.65">
        {[words.slice(0, 3), words.slice(3)].map((line, row) => (
          <text key={row} y={row * 44 - 2}>
            {line.map((word, i) => {
              const index = row * 3 + i;
              return (
                <tspan
                  key={word}
                  style={{ transition: "fill 100ms ease-out" }}
                  fill={
                    index === active
                      ? "#ff733e"
                      : index < active
                        ? "#fff"
                        : "#8c8c92"
                  }
                >
                  {i ? " " : ""}
                  {word}
                </tspan>
              );
            })}
          </text>
        ))}
      </g>
    </g>
  );
}

const ink = "#252037";
const violet = "#6152f5";
const shading =
  "M-28 -56 L12 -69 L-43 -36 L33 -61 L-45 -17 L42 -45 L-37 0 L44 -28 L-23 12 L38 -10 L-14 25 L22 8 L-10 34 L14 28";
const bulb =
  "M-19 43 C-20 12 -54 13 -52 -29 C-49 -98 57 -96 54 -26 C53 9 24 11 21 41 L-19 43";
function Chalk({ progress }: { progress: number }) {
  const outline = clamp(progress / 0.42);
  const shade = clamp((progress - 0.51) / 0.32);
  const pointer =
    progress < 0.42
      ? ([bulb, outline] as const)
      : progress < 0.51
        ? (["M-19 43 Q-65 -2 -28 -56", (progress - 0.42) / 0.09] as const)
        : progress < 0.83
          ? ([shading, shade] as const)
          : (["M14 28 Q53 17 78 26", (progress - 0.83) / 0.17] as const);
  return (
    <g
      transform="rotate(9)"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path
        d={bulb}
        fill="#fffdf5"
        stroke="#d4ceef"
        strokeWidth="2"
        strokeDasharray="4 6"
      />
      <path
        d={shading}
        stroke="#ffc842"
        strokeWidth="13"
        pathLength="1"
        strokeDasharray="1"
        strokeDashoffset={1 - shade}
      />
      <g stroke={ink} strokeWidth="4">
        <path
          d={bulb}
          pathLength="1"
          strokeDasharray="1"
          strokeDashoffset={1 - outline}
        />
        <path
          d="M-9 42 Q-14 -6 -23 -18 C-32 -34 -2 -22 -4 -14 C-6 -2 -17 -13 -7 -19 C4 -27 13 -16 8 -12 C1 -6 2 -24 20 -23 Q8 1 8 40"
          strokeWidth="3.2"
          pathLength="1"
          strokeDasharray="1"
          strokeDashoffset={1 - clamp((progress - 0.32) * 3)}
        />
        <path
          d="M-17 52 l36 -3 M-15 61 l32 -4 M-11 69 q11 14 24 -2"
          strokeWidth="6"
        />
      </g>
      <g stroke={violet} strokeWidth="5">
        {[-85, -48, -6, 39, 84].map((angle, i) => (
          <path
            key={angle}
            d="M1 -63 l-3 -19"
            transform={`translate(0 -23) rotate(${angle})`}
            pathLength="1"
            strokeDasharray="1"
            strokeDashoffset={1 - clamp((progress - 0.68 - i * 0.04) * 8)}
          />
        ))}
      </g>
      <g
        style={{
          offsetPath: `path("${pointer[0]}")`,
          offsetDistance: `${100 * pointer[1]}%`,
          offsetRotate: "-16deg",
          offsetAnchor: "0px 0px",
        }}
      >
        <path
          d="M0 0 L33 16 L19 20 L13 35Z"
          fill={violet}
          stroke="white"
          strokeWidth="2.5"
        />
      </g>
    </g>
  );
}

function Archie({ progress }: { progress: number }) {
  const spread = 12 + 32 * progress;
  const sheet = "M-105 0 L0 -52 L105 0 L0 52Z";
  return (
    <g strokeLinejoin="round">
      {["#658afa", "#a9c4ff", "#fff"].map((fill, i) => (
        <g key={fill} transform={`translate(0 ${(1 - i) * spread})`}>
          <path
            d={sheet}
            transform="translate(0 6)"
            fill="#1735ad"
            stroke="#c6d8ff"
            strokeWidth="1.5"
          />
          <path d={sheet} fill={fill} stroke="#fff" strokeWidth="1.5" />
          <g transform="matrix(1 .5 -1 .5 0 0)" fill="#234add">
            {i === 2 ? (
              <>
                <path
                  d="M0 -19 V0 H-28 V16 M0 0 V16 M0 0 H28 V16"
                  fill="none"
                  stroke="#3761ec"
                  strokeWidth="2.4"
                />
                <rect x="-13" y="-33" width="26" height="17" rx="4" />
                {[-28, 0, 28].map((x, index) => (
                  <rect
                    key={x}
                    x={x - 9}
                    y="15"
                    width="18"
                    height="15"
                    rx="3"
                    fill={
                      index === Math.min(2, Math.floor(progress * 3))
                        ? "#ff7848"
                        : "#789cff"
                    }
                  />
                ))}
              </>
            ) : (
              [-30, -13, 4, 21, 38].map((y, index) => (
                <rect
                  key={y}
                  x="-39"
                  y={y}
                  width={index % 2 ? 50 : 80}
                  height="4"
                  fill="#244bcf"
                />
              ))
            )}
          </g>
        </g>
      ))}
      {[-80, 80].map((x) => (
        <g key={x} transform={`translate(${x} 0)`}>
          <path
            d={`M0 ${-spread + 12} v${spread * 2}`}
            stroke="white"
            strokeDasharray="4 4"
          />
          <circle cy={spread * (1 - 2 * progress) + 12} r="4" fill="white" />
        </g>
      ))}
    </g>
  );
}

function Octo({ progress }: { progress: number }) {
  const command = "echo 'hello'";
  const count = Math.floor(progress * 16);
  return (
    <g fontFamily="Consolas, monospace" fontSize="14">
      {["local", "remote"].map((title, i) => {
        const length = Math.max(0, count - i);
        return (
          <g
            key={title}
            transform={`translate(${i ? 2 : -163} ${i ? -42 : -74})`}
          >
            <rect
              x="2"
              y="5"
              width="160"
              height="116"
              rx="10"
              fill="#9a321d"
              opacity=".24"
            />
            <rect
              width="160"
              height="116"
              rx="10"
              fill="#171719"
              stroke="#543f39"
            />
            <path d="M0 29 H160" stroke="#424144" />
            {[13, 22, 31].map((x, j) => (
              <circle
                key={x}
                cx={x}
                cy="15"
                r="2.7"
                fill={["#fd764e", "#ffcf73", "#92ce9d"][j]}
              />
            ))}
            <text x="147" y="19" fill="#d2d1d1" textAnchor="end" fontSize="12">
              {title}
            </text>
            <text x="12" y="55" fill="#fff">
              <tspan fill="#ff956e">$ </tspan>
              {command.slice(0, length)}
            </text>
            {length > command.length && (
              <text x="12" y="77" fill="#ffd4bc">
                hello
              </text>
            )}
            <rect
              x={length > command.length ? 12 : 29 + length * 8}
              y={length > command.length ? 87 : 43}
              width="7"
              height="14"
              fill="#ff895a"
            />
          </g>
        );
      })}
    </g>
  );
}

export const scenes = { peek: Peek, chalk: Chalk, archie: Archie, octo: Octo };
export type SceneName = keyof typeof scenes;
export const paper = {
  peek: "#0d0d10",
  chalk: "#f2f0ff",
  archie: "#244ddd",
  octo: "#ff845d",
};
