import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

interface SectorCardProps {
  name: string;
  slug: string;
  description: string;
  icon: React.ReactNode;
}

export function SectorCard({ name, slug, description, icon }: SectorCardProps) {
  return (
    <Link href={`/sectors/${slug}`}>
      <div className="group bg-card border border-border rounded-lg p-8 hover:shadow-lg transition-all hover:border-accent cursor-pointer hover-scale">
        <div className="flex items-start justify-between mb-4">
          <div className="text-4xl text-accent group-hover:scale-110 transition-transform duration-300">{icon}</div>
          <ArrowRight className="w-5 h-5 text-accent opacity-0 group-hover:opacity-100 transition-opacity group-hover:translate-x-2" />
        </div>
        <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-accent transition-colors">{name}</h3>
        <p className="text-foreground/70 text-sm leading-relaxed">{description}</p>
      </div>
    </Link>
  );
}
