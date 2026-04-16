import Link from 'next/link';

interface SectorDetailProps {
  name: string;
  icon: string;
  bannerImage?: string;
  description: string;
  highlights: string[];
  products: string[];
  previousSlug?: string;
  nextSlug?: string;
  previousName?: string;
  nextName?: string;
}

export function SectorDetail({
  name,
  icon,
  bannerImage,
  description,
  highlights,
  products,
  previousSlug,
  nextSlug,
  previousName,
  nextName,
}: SectorDetailProps) {
  return (
    <div className="w-full">
      {/* Page Header */}
      <section
        className="text-white py-12 md:py-16 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: bannerImage
            ? `linear-gradient(rgba(7, 27, 42, 0.7), rgba(7, 27, 42, 0.7)), url('${bannerImage}')`
            : 'linear-gradient(to right, hsl(var(--primary)), hsl(var(--secondary)))',
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 mb-4">
            <span className="text-5xl">{icon}</span>
            <h1 className="text-4xl md:text-5xl font-bold">{name}</h1>
          </div>
          <p className="text-white/80 text-lg">Excellence in {name}</p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="prose prose-lg max-w-none">
          <h2 className="text-3xl font-bold text-foreground mb-6">About This Division</h2>
          <div className="space-y-4 text-foreground/70 leading-relaxed text-lg">
            {description.split('\n\n').map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      {/* Highlights Section */}
      <section className="bg-muted/30 py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-foreground mb-12">Key Highlights</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {highlights.map((highlight) => (
              <div key={highlight} className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-accent/10 text-accent">
                    ✓
                  </div>
                </div>
                <div>
                  <h3 className="font-bold text-foreground text-lg">{highlight}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products & Services */}
      <section className="py-16 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-foreground mb-12">Products & Services</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {products.map((product) => (
            <div key={product} className="bg-card border border-border rounded-lg p-6 hover:shadow-md transition-shadow">
              <p className="text-foreground font-medium">{product}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-accent/10 border-2 border-accent/20 rounded-lg py-12 md:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">Interested in Working With Us?</h2>
          <p className="text-foreground/70 mb-6">
            Learn more about how our {name.toLowerCase()} division can support your business needs.
          </p>
          <a
            href="/contact"
            className="inline-block bg-accent text-white px-8 py-3 rounded-lg hover:bg-accent/90 transition-colors font-medium"
          >
            Get in Touch
          </a>
        </div>
      </section>

      {/* Navigation */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {previousSlug && previousName ? (
            <Link href={`/sectors/${previousSlug}`}>
              <div className="bg-card border border-border rounded-lg p-6 hover:shadow-md transition-all hover:border-accent cursor-pointer">
                <p className="text-accent text-sm font-semibold mb-2">← Previous Sector</p>
                <h3 className="text-lg font-bold text-foreground">{previousName}</h3>
              </div>
            </Link>
          ) : (
            <div></div>
          )}

          {nextSlug && nextName ? (
            <Link href={`/sectors/${nextSlug}`}>
              <div className="bg-card border border-border rounded-lg p-6 hover:shadow-md transition-all hover:border-accent cursor-pointer text-right">
                <p className="text-accent text-sm font-semibold mb-2">Next Sector →</p>
                <h3 className="text-lg font-bold text-foreground">{nextName}</h3>
              </div>
            </Link>
          ) : (
            <div></div>
          )}
        </div>
      </section>
    </div>
  );
}
