import type { Metadata } from 'next';
import { companyData } from '@/lib/data';
import { SectorDetail } from '@/components/sector-detail';

export const metadata: Metadata = {
  title: 'Trade & Commercial - Rawda PLC',
  description: 'Explore Rawda PLC&apos;s trade and commercial operations.',
};

export default function TradeSectorPage() {
  const sector = companyData.sectors[1]; // Trade is second
  const sectorIndex = 1;

  return (
    <SectorDetail
      name={sector.name}
      icon="📦"
      description={sector.fullDescription}
      highlights={sector.highlights}
      products={sector.products}
      previousSlug={companyData.sectors[sectorIndex - 1]?.slug}
      nextSlug={companyData.sectors[sectorIndex + 1]?.slug}
      previousName={companyData.sectors[sectorIndex - 1]?.name}
      nextName={companyData.sectors[sectorIndex + 1]?.name}
    />
  );
}
