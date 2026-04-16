import type { Metadata } from 'next';
import { companyData } from '@/lib/data';
import { SectorDetail } from '@/components/sector-detail';

export const metadata: Metadata = {
  title: 'Repair & Maintenance Services - Rawda PLC',
  description: 'Explore Rawda PLC&apos;s repair and maintenance services.',
};

export default function RepairMaintenanceSectorPage() {
  const sector = companyData.sectors[4]; // Repair is fifth
  const sectorIndex = 4;

  return (
    <SectorDetail
      name={sector.name}
      icon="🔧"
      bannerImage="/sector-repair-maintenance.png"
      description={sector.fullDescription}
      highlights={sector.highlights}
      products={sector.products}
      previousSlug={companyData.sectors[sectorIndex - 1]?.slug}
      nextSlug={undefined}
      previousName={companyData.sectors[sectorIndex - 1]?.name}
      nextName={undefined}
    />
  );
}
