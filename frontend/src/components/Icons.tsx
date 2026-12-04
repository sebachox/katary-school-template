// Iconos SVG propios: mismo trazo (1.6) y tamaño base (20px) en todos.
type IconProps = { size?: number };

const base = (size: number) => ({
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
});

export const ClockIcon = ({ size = 16 }: IconProps) => (
  <svg {...base(size)}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M12 7.5V12l3 2" />
  </svg>
);

export const TrashIcon = ({ size = 18 }: IconProps) => (
  <svg {...base(size)}>
    <path d="M4.5 7h15M9.5 7V4.5h5V7M6.5 7l1 12.5h9l1-12.5M10 11v5M14 11v5" />
  </svg>
);

export const PlusIcon = ({ size = 18 }: IconProps) => (
  <svg {...base(size)}>
    <path d="M12 5v14M5 12h14" />
  </svg>
);

export const SendIcon = ({ size = 18 }: IconProps) => (
  <svg {...base(size)}>
    <path d="M4.5 12h13M12.5 6.5 18 12l-5.5 5.5" />
  </svg>
);

export const ChatIcon = ({ size = 18 }: IconProps) => (
  <svg {...base(size)}>
    <path d="M5 5.5h14v10H10l-4 3.5v-3.5H5z" />
    <path d="M9 10.5h6" />
  </svg>
);

/** Navaja de barbero: el símbolo de la marca. */
export const RazorIcon = ({ size = 22 }: IconProps) => (
  <svg {...base(size)}>
    <path d="M3 15.5 14.5 4c1.2 1.6 1.4 4-.2 5.6L7 17z" />
    <path d="M7 17l3.5 3.5M10.5 20.5l1.8-1.8" />
  </svg>
);
