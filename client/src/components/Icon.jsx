import {
  Award, BrainCircuit, Boxes, Building2, CalendarCheck, Cloud, Code2, Factory, FileCheck2, Github,
  Globe2, GraduationCap, HeartPulse, Instagram, KeyRound, Layers, LifeBuoy, Linkedin, MessageCircle,
  Monitor, PenTool, Rocket, Scale, ShoppingCart, Smartphone, Sparkles, Target, Timer, TrendingUp,
  Twitter, Users,
} from 'lucide-react';

// Explicit map rather than a namespace import, which would bundle every lucide icon.
const ICONS = {
  Award, BrainCircuit, Boxes, Building2, CalendarCheck, Cloud, Code2, Factory, FileCheck2, Github,
  Globe2, GraduationCap, HeartPulse, Instagram, KeyRound, Layers, LifeBuoy, Linkedin, MessageCircle,
  Monitor, PenTool, Rocket, Scale, ShoppingCart, Smartphone, Sparkles, Target, Timer, TrendingUp,
  Twitter, Users,
};

/** Renders a lucide icon by name with a safe fallback. */
export default function Icon({ name, size = 20, className = '', ...rest }) {
  const Component = ICONS[name] || Sparkles;
  return <Component size={size} className={className} aria-hidden="true" {...rest} />;
}
