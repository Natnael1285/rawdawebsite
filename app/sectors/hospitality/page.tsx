import type { Metadata } from 'next';
import { companyData } from '@/lib/data';
import { SectorDetail } from '@/components/sector-detail';

export const metadata: Metadata = {
  title: 'Hospitality & Leisure - Rawda PLC',
  description: 'Explore Rawda PLC&apos;s hospitality and leisure services.',
};

export default function HospitalitySectorPage() {
  const sector = companyData.sectors[2]; // Hospitality is third
  const sectorIndex = 2;

  return (
    <SectorDetail
      name={sector.name}
      icon="🏨"
      bannerImage="/sector-hospitality.png"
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
