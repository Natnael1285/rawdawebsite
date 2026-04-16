import type { Metadata } from 'next';
import Image from 'next/image';
import { companyData } from '@/lib/data';

export const metadata: Metadata = {
  title: 'About Rawda PLC - Our Story',
  description: 'Learn about Rawda PLC, our mission, vision, and commitment to excellence in business.',
};

export default function AboutPage() {
  return (
    <div className="w-full">
      {/* Page Header */}
      <section className="bg-gradient-to-r from-primary to-secondary text-white py-12 md:py-16 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold animate-slide-up">About Us</h1>
          <p className="text-white/80 text-lg mt-2 animate-slide-up animate-delay-100">Our Journey and Commitment to Excellence</p>
        </div>
      </section>

      {/* CEO Message */}
      <section className="py-16 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          <div className="md:col-span-1 text-center animate-scale-in">
            <div className="w-48 h-60 rounded-lg mx-auto mb-4 overflow-hidden border border-border shadow-sm hover-scale">
              <Image
                src="/ceo-portrait.png"
                alt={`${companyData.ceo.name} portrait`}
                width={480}
                height={600}
                className="w-full h-full object-cover"
                priority
              />
            </div>
            <h3 className="text-xl font-bold text-foreground animate-fade-in animate-delay-200">{companyData.ceo.name}</h3>
            <p className="text-accent font-semibold text-sm mt-1 animate-fade-in animate-delay-300">{companyData.ceo.title}</p>
          </div>
          <div className="md:col-span-2 animate-slide-in">
            <h2 className="text-3xl font-bold text-foreground mb-6">A Message from Our CEO</h2>
            <div className="space-y-4 text-foreground/70 leading-relaxed text-lg">
              {companyData.ceo.message.split('\n\n').map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Company Overview */}
      <section className="bg-muted/30 py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-foreground mb-12 text-center animate-slide-up">Why Choose Rawda PLC</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-lg p-8 border border-border animate-scale-in hover-scale" style={{ animationDelay: '0ms' }}>
              <div className="text-4xl mb-4">🎯</div>
              <h3 className="text-xl font-bold text-foreground mb-3">Diversified Expertise</h3>
              <p className="text-foreground/70">
                With operations across five strategic sectors, we bring comprehensive expertise and resources to every project and partnership.
              </p>
            </div>
            <div className="bg-white rounded-lg p-8 border border-border">
              <div className="text-4xl mb-4">✓</div>
              <h3 className="text-xl font-bold text-foreground mb-3">Proven Track Record</h3>
              <p className="text-foreground/70">
                Years of successful operations and satisfied clients demonstrate our commitment to quality and reliability.
              </p>
            </div>
            <div className="bg-white rounded-lg p-8 border border-border">
              <div className="text-4xl mb-4">🤝</div>
              <h3 className="text-xl font-bold text-foreground mb-3">Strong Partnerships</h3>
              <p className="text-foreground/70">
                We build lasting relationships with clients, suppliers, and partners based on mutual trust and shared values.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* History & Growth */}
      <section className="py-16 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-foreground mb-12 text-center">Our Growth Journey</h2>
        <div className="space-y-8 max-w-3xl mx-auto">
          <div className="flex gap-6">
            <div className="flex-shrink-0">
              <div className="flex items-center justify-center h-12 w-12 rounded-md bg-accent text-white font-bold">
                1
              </div>
            </div>
            <div>
              <h3 className="text-lg font-bold text-foreground">Established Foundation</h3>
              <p className="text-foreground/70 mt-1">
                Beginning with core operations, we established a strong foundation built on ethical practices and operational excellence.
              </p>
            </div>
          </div>

          <div className="flex gap-6">
            <div className="flex-shrink-0">
              <div className="flex items-center justify-center h-12 w-12 rounded-md bg-accent text-white font-bold">
                2
              </div>
            </div>
            <div>
              <h3 className="text-lg font-bold text-foreground">Strategic Expansion</h3>
              <p className="text-foreground/70 mt-1">
                Expanding our footprint across multiple sectors to better serve our clients and contribute to economic growth.
              </p>
            </div>
          </div>

          <div className="flex gap-6">
            <div className="flex-shrink-0">
              <div className="flex items-center justify-center h-12 w-12 rounded-md bg-accent text-white font-bold">
                3
              </div>
            </div>
            <div>
              <h3 className="text-lg font-bold text-foreground">Continuous Innovation</h3>
              <p className="text-foreground/70 mt-1">
                Embracing modern technologies and practices to enhance our operations and deliver superior value to stakeholders.
              </p>
            </div>
          </div>

          <div className="flex gap-6">
            <div className="flex-shrink-0">
              <div className="flex items-center justify-center h-12 w-12 rounded-md bg-accent text-white font-bold">
                4
              </div>
            </div>
            <div>
              <h3 className="text-lg font-bold text-foreground">Market Leadership</h3>
              <p className="text-foreground/70 mt-1">
                Today, we are recognized as a leading diversified enterprise committed to sustainable growth and social responsibility.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
