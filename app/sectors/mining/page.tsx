import type { Metadata } from 'next';
import { companyData } from '@/lib/data';
import { SectorDetail } from '@/components/sector-detail';

export const metadata: Metadata = {
  title: 'Mining Operations - Rawda PLC',
  description: 'Explore Rawda PLC&apos;s mining operations and services.',
};

export default function MiningSectorPage() {
  const sector = companyData.sectors[0]; // Mining is first
  const sectorIndex = 0;

  return (
    <SectorDetail
      name={sector.name}
      icon="⛏️"
      bannerImage="/sector-mining.png"
      description={sector.fullDescription}
      highlights={sector.highlights}
      products={sector.products}
      previousSlug={undefined}
      nextSlug={companyData.sectors[sectorIndex + 1]?.slug}
      previousName={undefined}
      nextName={companyData.sectors[sectorIndex + 1]?.name}
    />
  );
}
