import type { ReactNode, SVGProps } from "react";

// Ikony techniky, které lucide nemá: vanový kontejner, abrollkontejner, nosič kontejnerů a minibagr.
// Kreslené ve stejné mřížce a tahu jako lucide (24 × 24, kulaté konce čar), aby se s nimi daly míchat.
type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & { strokeWidth?: number };

function Icon({ strokeWidth = 1.75, children, ...props }: IconProps & { children: ReactNode }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      {children}
    </svg>
  );
}

/** Vanový kontejner (zboku): vana se zkosenými čely, výztuha a čepy pro řetězy. */
export function SkipContainer(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M2.5 7h19L18 18H6z" />
      <path d="M4.1 12h15.8" />
      <path d="M3.4 9.5H1.5M20.6 9.5h1.9" />
    </Icon>
  );
}

/** Abrollkontejner (zboku): dlouhá skříň s žebry, rámem s okem vpředu a kladkami vzadu. */
export function RollOffContainer(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M2.5 7h15v9h-15z" />
      <path d="M17.5 9h2l2 2v5h-4" />
      <path d="M6 9.5v4M9.5 9.5v4M13 9.5v4" />
      <circle cx="5" cy="18" r="1.5" />
    </Icon>
  );
}

/** Nosič kontejnerů s vanou na korbě. */
export function ContainerTruck(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M15.5 16.5V9h3.6l2.9 3.8v3.7" />
      <path d="M2 16.5h20" />
      <path d="M2 8h12l-1.8 6.5H3.8z" />
      <path d="M2.8 11.2h10.4" />
      <circle cx="6" cy="18.5" r="1.8" />
      <circle cx="18" cy="18.5" r="1.8" />
    </Icon>
  );
}

/** Minibagr: pásy, kabina a rameno s lžící. */
export function Excavator(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="2" y="16" width="12" height="4" rx="2" />
      <path d="M3.5 16v-6h4l2.5 3v3" />
      <path d="M10 13h3.5v3" />
      <path d="M12 13 16 6l4.5 3.5" />
      <path d="m20.5 9.5 1.5 4h-4z" />
    </Icon>
  );
}
