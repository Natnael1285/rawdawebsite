'use client';

import type { Metadata } from 'next';
import { useState } from 'react';
import { companyData } from '@/lib/data';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // In a real application, this would send the form data to a server
    console.log('Form submitted:', formData);
    setSubmitted(true);
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: '',
    });
    // Reset submitted message after 5 seconds
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="w-full">
      {/* Page Header */}
      <section className="bg-gradient-to-r from-primary to-secondary text-white py-12 md:py-16 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold animate-slide-up">Contact Us</h1>
          <p className="text-white/80 text-lg mt-2 animate-slide-up animate-delay-100">Get in Touch With Rawda PLC</p>
        </div>
      </section>

      {/* Contact Information & Form */}
      <section className="py-16 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="animate-slide-in">
            <h2 className="text-3xl font-bold text-foreground mb-8">Get in Touch</h2>
            <div className="space-y-8">
              {/* Email */}
              <div>
                <h3 className="font-bold text-foreground mb-2">Email</h3>
                <a
                  href={`mailto:${companyData.contact.email}`}
                  className="text-accent hover:text-accent/80 transition-colors text-lg"
                >
                  {companyData.contact.email}
                </a>
              </div>

              {/* Phone */}
              <div>
                <h3 className="font-bold text-foreground mb-2">Phone</h3>
                <a
                  href={`tel:${companyData.contact.phone}`}
                  className="text-accent hover:text-accent/80 transition-colors text-lg"
                >
                  {companyData.contact.phone}
                </a>
              </div>

              {/* Address */}
              <div>
                <h3 className="font-bold text-foreground mb-2">Location</h3>
                <p className="text-foreground/70 text-lg">{companyData.contact.address}</p>
              </div>

              {/* Hours */}
              <div>
                <h3 className="font-bold text-foreground mb-2">Business Hours</h3>
                <p className="text-foreground/70 text-lg">{companyData.contact.hours}</p>
              </div>

              {/* Sectors Quick Links */}
              <div>
                <h3 className="font-bold text-foreground mb-4">Sector Contacts</h3>
                <ul className="space-y-2">
                  {companyData.sectors.map((sector) => (
                    <li key={sector.id}>
                      <a
                        href={`/sectors/${sector.slug}`}
                        className="text-accent hover:text-accent/80 transition-colors text-sm font-medium"
                      >
                        {sector.name} →
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="animate-slide-in">
            <h2 className="text-3xl font-bold text-foreground mb-8 animate-fade-in">Send us a Message</h2>
            {submitted && (
              <div className="mb-6 p-4 bg-accent/10 border border-accent text-accent rounded-lg">
                <p className="font-medium">Thank you! We&apos;ll get back to you soon.</p>
              </div>
            )}
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name */}
              <div>
                <label htmlFor="name" className="block text-foreground font-medium mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                  placeholder="Your name"
                />
              </div>

              {/* Email */}
              <div>
                <label htmlFor="email" className="block text-foreground font-medium mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                  placeholder="your@email.com"
                />
              </div>

              {/* Phone */}
              <div>
                <label htmlFor="phone" className="block text-foreground font-medium mb-2">
                  Phone Number
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                  placeholder="+251 (0)11 123 4567"
                />
              </div>

              {/* Subject */}
              <div>
                <label htmlFor="subject" className="block text-foreground font-medium mb-2">
                  Subject
                </label>
                <select
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                >
                  <option value="">Select a subject</option>
                  <option value="general">General Inquiry</option>
                  <option value="mining">Mining Operations</option>
                  <option value="trade">Trade & Commercial</option>
                  <option value="hospitality">Hospitality & Leisure</option>
                  <option value="import-export">Import & Export</option>
                  <option value="repair">Repair & Maintenance</option>
                  <option value="partnership">Partnership Opportunity</option>
                </select>
              </div>

              {/* Message */}
              <div>
                <label htmlFor="message" className="block text-foreground font-medium mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent resize-none"
                  placeholder="Tell us about your inquiry..."
                ></textarea>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full bg-accent text-white px-6 py-3 rounded-lg hover:bg-accent/90 transition-colors font-medium"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Additional Information */}
      <section className="bg-muted/30 py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-foreground text-center mb-12">Why Contact Us?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Expert Response',
                description: 'Get answers from industry experts who understand your needs.',
              },
              {
                title: 'Personalized Solutions',
                description: 'Receive tailored recommendations for your specific requirements.',
              },
              {
                title: 'Quick Turnaround',
                description: 'Fast response times and efficient follow-up on all inquiries.',
              },
            ].map((item, idx) => (
              <div key={idx} className="bg-white rounded-lg p-8 border border-border text-center">
                <div className="text-4xl mb-4">
                  {idx === 0 && '🎯'}
                  {idx === 1 && '✨'}
                  {idx === 2 && '⚡'}
                </div>
                <h3 className="font-bold text-foreground text-lg mb-2">{item.title}</h3>
                <p className="text-foreground/70">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
