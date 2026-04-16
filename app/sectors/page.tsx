import type { Metadata } from 'next';
import { companyData } from '@/lib/data';
import { SectorCard } from '@/components/sector-card';

const sectorIcons: Record<string, string> = {
  mining: '⛏️',
  trade: '📦',
  hospitality: '🏨',
  'import-export': '🚢',
  'repair-maintenance': '🔧',
};

export const metadata: Metadata = {
  title: 'Our Sectors - Rawda PLC',
  description: 'Explore Rawda PLC&apos;s five core business sectors and capabilities.',
};

export default function SectorsPage() {
  return (
    <div className="w-full">
      {/* Page Header */}
      <section className="bg-gradient-to-r from-primary to-secondary text-white py-12 md:py-16 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold animate-slide-up">Our Business Sectors</h1>
          <p className="text-white/80 text-lg mt-2 animate-slide-up animate-delay-100">Diversified Excellence Across Strategic Markets</p>
        </div>
      </section>

      {/* Sectors Grid */}
      <section className="py-16 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {companyData.sectors.map((sector, index) => (
            <div key={sector.id} style={{ animationDelay: `${index * 100}ms` }} className="animate-scale-in">
              <SectorCard
                name={sector.name}
                slug={sector.slug}
                description={sector.shortDescription}
                icon={sectorIcons[sector.slug] || '🏢'}
              />
            </div>
          ))}
        </div>
      </section>

      {/* Integrated Approach */}
      <section className="bg-muted/30 py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-foreground mb-12 text-center">Our Integrated Approach</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white rounded-lg p-8 border border-border">
              <h3 className="text-xl font-bold text-foreground mb-4">Synergistic Operations</h3>
              <p className="text-foreground/70">
                Our diverse sectors work together to create synergies that benefit all stakeholders. Resources, expertise, and opportunities flow seamlessly across divisions.
              </p>
            </div>
            <div className="bg-white rounded-lg p-8 border border-border">
              <h3 className="text-xl font-bold text-foreground mb-4">Risk Distribution</h3>
              <p className="text-foreground/70">
                Diversification across sectors provides financial stability and reduces dependency on any single market or industry.
              </p>
            </div>
            <div className="bg-white rounded-lg p-8 border border-border">
              <h3 className="text-xl font-bold text-foreground mb-4">Comprehensive Services</h3>
              <p className="text-foreground/70">
                We can offer comprehensive solutions that span multiple business areas, providing one-stop service for complex client needs.
              </p>
            </div>
            <div className="bg-white rounded-lg p-8 border border-border">
              <h3 className="text-xl font-bold text-foreground mb-4">Economies of Scale</h3>
              <p className="text-foreground/70">
                Our size and scope allow us to optimize costs and invest in advanced technologies that benefit all operations.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Sector Stats */}
      <section className="py-16 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-foreground mb-12 text-center">Our Footprint</h2>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-6 text-center">
          {[
            { label: 'Active Sectors', value: '5' },
            { label: 'Years of Service', value: '25+' },
            { label: 'Employees', value: '500+' },
            { label: 'Operational Sites', value: '15+' },
            { label: 'Client Partnerships', value: '100+' },
          ].map((stat) => (
            <div key={stat.label} className="bg-muted/30 rounded-lg p-6">
              <div className="text-3xl md:text-4xl font-bold text-accent mb-2">{stat.value}</div>
              <div className="text-sm text-foreground/70">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary text-white py-16 md:py-20">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Work With Our Sectors?</h2>
          <p className="text-xl text-white/90 mb-8">
            Explore detailed information about any sector or get in touch to discuss partnership opportunities.
          </p>
          <a
            href="/contact"
            className="inline-block bg-accent text-white px-8 py-3 rounded-lg hover:bg-accent/90 transition-colors font-medium"
          >
            Contact Our Sector Teams
          </a>
        </div>
      </section>
    </div>
  );
}
