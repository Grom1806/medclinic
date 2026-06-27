import {
  HeartPulse, Brain, Stethoscope, Activity, Baby, Sparkles,
  Award, Cpu, LayoutGrid, CalendarClock, Video, HeartHandshake,
  type LucideIcon,
} from 'lucide-react'

const map: Record<string, LucideIcon> = {
  HeartPulse, Brain, Stethoscope, Activity, Baby, Sparkles,
  Award, Cpu, LayoutGrid, CalendarClock, Video, HeartHandshake,
}

export default function Icon({ name, size = 24 }: { name: string; size?: number }) {
  const Cmp = map[name] ?? Activity
  return <Cmp size={size} />
}
