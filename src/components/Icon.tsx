import {
  Award,
  BadgeCheck,
  Briefcase,
  Building2,
  CalendarCheck,
  Car,
  CircleCheck,
  Columns3,
  CookingPot,
  Fence,
  Hammer,
  HeartHandshake,
  House,
  MapPin,
  Paintbrush,
  PaintRoller,
  Palette,
  PhoneCall,
  Ruler,
  ShieldCheck,
  Warehouse,
  type LucideIcon,
} from "lucide-react";

const ICONS: Record<string, LucideIcon> = {
  "paint-roller": PaintRoller,
  house: House,
  building: Building2,
  briefcase: Briefcase,
  fence: Fence,
  warehouse: Warehouse,
  "cooking-pot": CookingPot,
  car: Car,
  columns: Columns3,
  shield: ShieldCheck,
  award: Award,
  badge: BadgeCheck,
  calendar: CalendarCheck,
  hammer: Hammer,
  heart: HeartHandshake,
  phone: PhoneCall,
  ruler: Ruler,
  palette: Palette,
  brush: Paintbrush,
  check: CircleCheck,
  map: MapPin,
};

export default function Icon({
  name,
  className,
  strokeWidth,
}: {
  name: string;
  className?: string;
  strokeWidth?: number;
}) {
  const Component = ICONS[name] ?? PaintRoller;
  return <Component className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
}
