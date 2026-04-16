import type { Metadata } from 'next';
import { companyData } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Products & Services - Rawda PLC',
  description: 'Comprehensive products and services offered by Rawda PLC across all business sectors.',
};

const sectorIcons: Record<string, string> = {
  mining: '⛏️',
  trade: '📦',
  hospitality: '🏨',
  'import-export': '🚢',
  'repair-maintenance': '🔧',
};

export default function ProductsPage() {
  return (
    <div className="w-full">
      {/* Page Header */}
      <section className="bg-gradient-to-r from-primary to-secondary text-white py-12 md:py-16 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold animate-slide-up">Products & Services</h1>
          <p className="text-white/80 text-lg mt-2 animate-slide-up animate-delay-100">Comprehensive Offerings Across Our Sectors</p>
        </div>
      </section>

      {/* Products by Sector */}
      <section className="py-16 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-12">
          {companyData.sectors.map((sector, index) => (
            <div key={sector.id} style={{ animationDelay: `${index * 100}ms` }} className="border-b border-border pb-12 last:border-0 animate-slide-up">
              <div className="flex items-center gap-4 mb-8 hover-scale">
                <span className="text-4xl">{sectorIcons[sector.slug] || '🏢'}</span>
                <div>
                  <h2 className="text-3xl font-bold text-foreground">{sector.name}</h2>
                  <a
                    href={`/sectors/${sector.slug}`}
                    className="text-accent hover:text-accent/80 transition-colors text-sm font-medium mt-1 inline-block"
                  >
                    View Full Sector Details →
                  </a>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {sector.products.map((product) => (
                  <div
                    key={product}
                    className="bg-card border border-border rounded-lg p-6 hover:shadow-md hover:border-accent transition-all"
                  >
                    <div className="flex items-start gap-3">
                      <span className="text-accent text-xl flex-shrink-0">✓</span>
                      <span className="text-foreground font-medium">{product}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Why Choose Our Products */}
      <section className="bg-muted/30 py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-foreground text-center mb-12">Why Choose Rawda PLC Products & Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: 'Quality Assurance',
                description: 'All products and services meet rigorous quality standards and international benchmarks.',
              },
              {
                title: 'Expert Team',
                description: 'Experienced professionals dedicated to delivering exceptional service and support.',
              },
              {
                title: 'Competitive Pricing',
                description: 'Value-driven pricing without compromising on quality or service excellence.',
              },
              {
                title: 'Reliable Delivery',
                description: 'Timely and dependable delivery of products and services across all sectors.',
              },
            ].map((benefit, idx) => (
              <div key={idx} className="bg-white rounded-lg p-6 border border-border">
                <h3 className="font-bold text-foreground mb-3">{benefit.title}</h3>
                <p className="text-foreground/70 text-sm leading-relaxed">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Process */}
      <section className="py-16 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-foreground text-center mb-12">Our Service Process</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {[
            { step: '1', title: 'Consultation', desc: 'Understand your needs and requirements' },
            { step: '2', title: 'Proposal', desc: 'Develop tailored solutions and proposals' },
            { step: '3', title: 'Implementation', desc: 'Execute with precision and professionalism' },
            { step: '4', title: 'Support', desc: 'Ongoing support and satisfaction guarantee' },
          ].map((item) => (
            <div key={item.step} className="text-center">
              <div className="flex items-center justify-center h-16 w-16 rounded-full bg-accent text-white font-bold text-xl mx-auto mb-4">
                {item.step}
              </div>
              <h3 className="font-bold text-foreground mb-2">{item.title}</h3>
              <p className="text-foreground/70 text-sm">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary text-white py-16 md:py-20">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Get Started?</h2>
          <p className="text-xl text-white/90 mb-8">
            Contact our team to discuss your specific product and service needs.
          </p>
          <a
            href="/contact"
            className="inline-block bg-accent text-white px-8 py-3 rounded-lg hover:bg-accent/90 transition-colors font-medium"
          >
            Request a Quote Today
          </a>
        </div>
      </section>
    </div>
  );
}
