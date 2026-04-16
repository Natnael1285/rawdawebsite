import type { Metadata } from 'next';
import { companyData } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Vision & Mission - Rawda PLC',
  description: 'Our vision, mission statement, and core values that guide our business.',
};

export default function VisionMissionPage() {
  return (
    <div className="w-full">
      {/* Page Header */}
      <section className="bg-gradient-to-r from-primary to-secondary text-white py-12 md:py-16 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold animate-slide-up">Vision & Mission</h1>
          <p className="text-white/80 text-lg mt-2 animate-slide-up animate-delay-100">Our Strategic Direction and Purpose</p>
        </div>
      </section>

      {/* Vision Section */}
      <section className="py-16 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="animate-slide-in">
            <h2 className="text-4xl font-bold text-foreground mb-6">Our Vision</h2>
            <p className="text-foreground/70 text-xl leading-relaxed">
              {companyData.vision}
            </p>
            <div className="mt-8 pt-8 border-t border-border">
              <h3 className="text-lg font-bold text-foreground mb-4">What This Means</h3>
              <ul className="space-y-3 text-foreground/70">
                <li className="flex gap-3">
                  <span className="text-accent font-bold flex-shrink-0">•</span>
                  <span>We aim to be recognized regionally and beyond for our excellence</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-accent font-bold flex-shrink-0">•</span>
                  <span>We prioritize integrity in all business dealings and relationships</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-accent font-bold flex-shrink-0">•</span>
                  <span>We contribute positively to Ethiopia&apos;s economic and social development</span>
                </li>
              </ul>
            </div>
          </div>
          <div className="bg-accent/10 rounded-lg p-12 border-2 border-accent/20">
            <div className="text-6xl mb-6">🎯</div>
            <p className="text-foreground text-lg italic leading-relaxed">
              &quot;{companyData.vision}&quot;
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="bg-muted/30 py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="bg-white rounded-lg p-12 border-2 border-primary/20 order-last md:order-first animate-scale-in hover-scale">
              <div className="text-6xl mb-6 hover:scale-110 transition-transform">💼</div>
              <p className="text-foreground text-lg italic leading-relaxed">
                &quot;{companyData.mission}&quot;
              </p>
            </div>
            <div className="animate-slide-in">
              <h2 className="text-4xl font-bold text-foreground mb-6">Our Mission</h2>
              <p className="text-foreground/70 text-xl leading-relaxed">
                {companyData.mission}
              </p>
              <div className="mt-8 pt-8 border-t border-border">
                <h3 className="text-lg font-bold text-foreground mb-4">How We Accomplish This</h3>
                <ul className="space-y-3 text-foreground/70">
                  <li className="flex gap-3">
                    <span className="text-accent font-bold flex-shrink-0">•</span>
                    <span>Maintaining operational excellence across all business sectors</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-accent font-bold flex-shrink-0">•</span>
                    <span>Fostering strategic partnerships with clients and suppliers</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-accent font-bold flex-shrink-0">•</span>
                    <span>Investing in innovation and modern business practices</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-accent font-bold flex-shrink-0">•</span>
                    <span>Committing to sustainable and ethical business practices</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-foreground text-center mb-6">Our Core Values</h2>
        <p className="text-foreground/70 text-center max-w-2xl mx-auto mb-12 text-lg">
          These fundamental principles guide every decision we make and every action we take
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          {companyData.values.map((value, idx) => (
            <div
              key={value.title}
              className="bg-card border border-border rounded-lg p-6 hover:shadow-lg transition-shadow"
            >
              <div className="text-4xl mb-4 flex items-center justify-center h-12 w-12 rounded-md bg-accent/10">
                {idx === 0 && '🤝'}
                {idx === 1 && '⭐'}
                {idx === 2 && '💡'}
                {idx === 3 && '🌱'}
                {idx === 4 && '🔗'}
              </div>
              <h3 className="font-bold text-foreground text-lg mb-2">{value.title}</h3>
              <p className="text-foreground/70 text-sm leading-relaxed">{value.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Commitment Section */}
      <section className="bg-primary text-white py-16 md:py-20">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Our Commitment to You</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            <div>
              <div className="text-4xl mb-4">✓</div>
              <h3 className="font-bold text-lg mb-2">Quality First</h3>
              <p className="text-white/80">
                We never compromise on quality in our products and services.
              </p>
            </div>
            <div>
              <div className="text-4xl mb-4">🛡️</div>
              <h3 className="font-bold text-lg mb-2">Reliability</h3>
              <p className="text-white/80">
                You can count on us to deliver on our promises consistently.
              </p>
            </div>
            <div>
              <div className="text-4xl mb-4">🌟</div>
              <h3 className="font-bold text-lg mb-2">Innovation</h3>
              <p className="text-white/80">
                We continuously improve and adapt to serve you better.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
