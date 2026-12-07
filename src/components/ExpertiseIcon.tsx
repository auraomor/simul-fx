import {
  Brain,
  Compass,
  Globe,
  Layers,
  Scale,
  ShieldCheck,
} from 'lucide-react';
import type { ExpertiseItem } from '../data/siteContent';

export function ExpertiseIcon({
  name,
  className = 'w-5 h-5 text-[#52C8F5]',
}: {
  name: ExpertiseItem['iconName'];
  className?: string;
}) {
  switch (name) {
    case 'globe':
      return <Globe className={className} aria-hidden="true" />;
    case 'compass':
      return <Compass className={className} aria-hidden="true" />;
    case 'layers':
      return <Layers className={className} aria-hidden="true" />;
    case 'shield':
      return <ShieldCheck className={className} aria-hidden="true" />;
    case 'brain':
      return <Brain className={className} aria-hidden="true" />;
    case 'scale':
      return <Scale className={className} aria-hidden="true" />;
  }
}
