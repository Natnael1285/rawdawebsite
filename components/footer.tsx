import { companyData } from '@/lib/data';
import Link from 'next/link';

export function Footer() {
  return (
    <footer className="bg-primary text-white/90 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <h3 className="text-xl font-bold text-white mb-4">{companyData.name}</h3>
            <p className="text-white/70 text-sm">{companyData.tagline}</p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {companyData.nav.slice(0, 4).map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-white/70 hover:text-white transition-colors text-sm"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-bold text-white mb-4">Contact</h4>
            <div className="space-y-2 text-sm text-white/70">
              <p>Email: {companyData.contact.email}</p>
              <p>Phone: {companyData.contact.phone}</p>
              <p>Location: {companyData.contact.address}</p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 text-center text-sm text-white/60">
          <p>&copy; {new Date().getFullYear()} {companyData.name}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
