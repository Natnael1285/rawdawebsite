import type { Metadata } from 'next';
import { companyData } from '@/lib/data';
import { SectorDetail } from '@/components/sector-detail';

export const metadata: Metadata = {
  title: 'Import & Export Operations - Rawda PLC',
  description: 'Explore Rawda PLC&apos;s import and export operations.',
};

export default function ImportExportSectorPage() {
  const sector = companyData.sectors[3]; // Import-Export is fourth
  const sectorIndex = 3;

  return (
    <SectorDetail
      name={sector.name}
      icon="🚢"
      bannerImage="/sector-import-export.png"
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
