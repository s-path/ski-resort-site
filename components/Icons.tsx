import {
  Baby,
  Backpack,
  BadgePercent,
  Bath,
  BedDouble,
  Bus,
  CableCar,
  CalendarDays,
  Car,
  Check,
  ChevronLeft,
  ChevronRight,
  CircleCheck,
  Clapperboard,
  Clock,
  Copy,
  Database,
  Gift,
  House,
  Layers,
  Link2,
  List,
  type LucideIcon,
  Map as MapIcon,
  MapPin,
  Moon,
  Mountain,
  Pause,
  Play,
  Search,
  Share2,
  Shirt,
  SlidersHorizontal,
  Snowflake,
  Sparkles,
  Star,
  Store,
  Sun,
  Ticket,
  TrainFront,
  Video,
  X,
} from "lucide-react";

// サイト全体で使うアイコン。サーバーからクライアントへは名前（文字列）で渡す
export const ICONS = {
  search: Search,
  calendar: CalendarDays,
  map: MapIcon,
  pin: MapPin,
  snow: Snowflake,
  star: Star,
  ticket: Ticket,
  deal: BadgePercent,
  moon: Moon,
  kids: Baby,
  gift: Gift,
  mountain: Mountain,
  sun: Sun,
  train: TrainFront,
  open: CircleCheck,
  clock: Clock,
  layers: Layers,
  hotel: BedDouble,
  filter: SlidersHorizontal,
  sparkle: Sparkles,
  data: Database,
  play: Clapperboard,
  playCircle: Play,
  pause: Pause,
  chevronLeft: ChevronLeft,
  chevronRight: ChevronRight,
  camera: Video,
  close: X,
  home: House,
  rental: Shirt,
  gear: Backpack,
  bus: Bus,
  gondola: CableCar,
  car: Car,
  shop: Store,
  list: List,
  copy: Copy,
  link: Link2,
  share: Share2,
  check: Check,
  onsen: Bath,
} satisfies Record<string, LucideIcon>;

export type IconName = keyof typeof ICONS;

export function Icon({
  name,
  size = 16,
  className,
  strokeWidth = 2,
}: {
  name: IconName;
  size?: number;
  className?: string;
  strokeWidth?: number;
}) {
  const C = ICONS[name];
  return (
    <C
      size={size}
      strokeWidth={strokeWidth}
      className={className}
      aria-hidden="true"
      focusable="false"
    />
  );
}

/** 見出しの左に置く、淡い色の角丸タイル付きアイコン */
export function IconTile({
  name,
  size = "md",
}: {
  name: IconName;
  size?: "sm" | "md" | "lg";
}) {
  const box = { sm: "h-7 w-7", md: "h-9 w-9", lg: "h-11 w-11" }[size];
  const icon = { sm: 15, md: 18, lg: 22 }[size];
  return (
    <span
      className={`inline-flex ${box} shrink-0 items-center justify-center rounded-lg bg-[#E6F2FF] text-navy-700`}
      aria-hidden="true"
    >
      <Icon name={name} size={icon} />
    </span>
  );
}
