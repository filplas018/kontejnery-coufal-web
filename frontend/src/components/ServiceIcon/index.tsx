import {
  CalendarCheck,
  Construction,
  Container,
  Forklift,
  HardHat,
  House,
  type LucideIcon,
  Mountain,
  Package,
  Recycle,
  ShieldCheck,
  Shovel,
  Sofa,
  Trash2,
  Truck,
  Warehouse,
  Wrench,
} from "lucide-react";

import type { ServiceIconName } from "@/lib/directus/services";

// Volby pole Ikona u služby v Directusu (cms/directus-config) → komponenta lucide-react.
// Record přes všechny hodnoty: nová volba v CMS bez ikony tady skončí chybou TypeScriptu.
const ICONS: Record<ServiceIconName, LucideIcon> = {
  container: Container,
  truck: Truck,
  recycle: Recycle,
  "trash-2": Trash2,
  shovel: Shovel,
  construction: Construction,
  "hard-hat": HardHat,
  mountain: Mountain,
  sofa: Sofa,
  package: Package,
  forklift: Forklift,
  warehouse: Warehouse,
  house: House,
  wrench: Wrench,
  "calendar-check": CalendarCheck,
  "shield-check": ShieldCheck,
};

type Props = {
  name: ServiceIconName | null | undefined;
  className?: string;
};

export function ServiceIcon({ name, className }: Props) {
  const Icon = (name && ICONS[name]) || Container;
  return <Icon aria-hidden="true" strokeWidth={1.75} className={className} />;
}
