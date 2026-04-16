import { companyData } from '@/lib/data';
import { SectorCard } from '@/components/sector-card';

const sectorIcons: Record<string, string> = {
  mining: '⛏️',
  trade: '📦',
  hospitality: '🏨',
  'import-export': '🚢',
  'repair-maintenance': '🔧',
};

export default function Home() {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section
        className="text-white py-20 md:py-32 overflow-hidden bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "linear-gradient(rgba(7, 27, 42, 0.7), rgba(7, 27, 42, 0.7)), url('/hero-banner.png')",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 animate-fade-in">{companyData.name}</h1>
            <p className="text-xl md:text-2xl text-white/90 mb-8 animate-slide-up animate-delay-100">{companyData.tagline}</p>
            <p className="text-lg text-white/80 max-w-2xl mx-auto animate-slide-up animate-delay-200">
              A leading diversified enterprise with operations in mining, trade, hospitality, import-export, and repair services across Ethiopia.
            </p>
          </div>
        </div>
      </section>

      {/* Sectors Overview */}
      <section className="py-16 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 animate-slide-up">Our Business Sectors</h2>
          <p className="text-foreground/70 max-w-2xl mx-auto text-lg animate-slide-up animate-delay-100">
            Diversified operations delivering excellence across multiple strategic business areas
          </p>
        </div>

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

      {/* About Preview */}
      <section className="bg-muted/30 py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="animate-slide-in">
              <h2 className="text-3xl font-bold text-foreground mb-6">About Rawda PLC</h2>
              <p className="text-foreground/70 text-lg leading-relaxed mb-4">
                Rawda PLC is a diversified Ethiopian enterprise with a strong commitment to operational excellence, innovation, and sustainable business practices.
              </p>
              <p className="text-foreground/70 text-lg leading-relaxed mb-6">
                With operations spanning mining, trade, hospitality, import-export, and repair services, we contribute significantly to Ethiopia's economic development while maintaining the highest standards of corporate governance and social responsibility.
              </p>
              <a
                href="/about"
                className="inline-block bg-accent text-white px-6 py-3 rounded-lg hover:bg-accent/90 transition-colors font-medium"
              >
                Learn More About Us
              </a>
            </div>
            <div className="bg-white rounded-lg p-8 border border-border shadow-sm">
              <div className="space-y-4">
                <div>
                  <h3 className="text-accent font-bold text-sm uppercase tracking-wide">Vision</h3>
                  <p className="text-foreground mt-2">{companyData.vision}</p>
                </div>
                <div className="pt-4 border-t border-border">
                  <h3 className="text-accent font-bold text-sm uppercase tracking-wide">Mission</h3>
                  <p className="text-foreground mt-2">{companyData.mission}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-foreground text-center mb-12 animate-slide-up">Our Core Values</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          {companyData.values.map((value, index) => (
            <div key={value.title} style={{ animationDelay: `${index * 100}ms` }} className="text-center animate-scale-in">
              <h3 className="font-bold text-foreground text-lg mb-2">{value.title}</h3>
              <p className="text-foreground/70 text-sm leading-relaxed">{value.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary text-white py-16 md:py-20">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 animate-slide-up">Ready to Partner With Us?</h2>
          <p className="text-xl text-white/90 mb-8 animate-slide-up animate-delay-100">
            Get in touch to learn how Rawda PLC can support your business needs.
          </p>
          <a
            href="/contact"
            className="inline-block bg-accent text-white px-8 py-3 rounded-lg hover:bg-accent/90 transition-colors font-medium"
          >
            Contact Us Today
          </a>
        </div>
      </section>
    </div>
  );
}
