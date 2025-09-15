import React, { useState } from "react";

// === Omar's Luxury Abu Dhabi Landing Page ===
// Single-file React component. TailwindCSS required for styling.
// Replace placeholder images/links with project assets.

export default function AbuDhabiLuxuryLanding() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    interest: "Villa",
  });
  const [submitted, setSubmitted] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    // TODO: Connect to your CRM / webhook (Zapier, Make, HubSpot, etc.)
    // Example: fetch("/api/leads", { method: "POST", body: JSON.stringify(form) })
    setSubmitted(true);
  }

  return (
    <div className="min-h-screen bg-neutral-950 text-white">
      {/* Sticky top nav */}
      <header className="sticky top-0 z-50 backdrop-blur bg-neutral-950/70 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-yellow-500 to-amber-700" />
            <div className="leading-tight">
              <h1 className="text-sm tracking-widest text-amber-400 font-semibold">METROPOLITAN CAPITAL</h1>
              <p className="text-xs text-white/70">Luxury Real Estate • Abu Dhabi</p>
            </div>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <a href="#highlights" className="hover:text-amber-400">Highlights</a>
            <a href="#gallery" className="hover:text-amber-400">Gallery</a>
            <a href="#invest" className="hover:text-amber-400">Investment</a>
            <a href="#contact" className="hover:text-amber-400">Get Details</a>
          </nav>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-xl bg-amber-500 px-4 py-2 text-sm font-semibold text-neutral-900 hover:bg-amber-400"
          >
            Book Private Viewing
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="relative">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1548438294-1ad5d5f4f063?q=80&w=2060&auto=format&fit=crop')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="absolute inset-0 bg-neutral-950/70" />
        <div className="relative max-w-7xl mx-auto px-4 py-24 md:py-32">
          <div className="max-w-2xl">
            <span className="inline-block px-3 py-1 rounded-full text-xs tracking-widest border border-white/20 text-white/80">EXCLUSIVE • BY INVITATION ONLY</span>
            <h2 className="mt-6 text-4xl md:text-6xl font-semibold leading-tight">
              Ultra‑Luxury Waterfront Residences in <span className="text-amber-400">Abu Dhabi</span>
            </h2>
            <p className="mt-4 text-white/80 text-lg">
              Branded residences facing Saadiyat’s Cultural District — Seamont • Saadiyat Lagoons • Four Seasons.
              Managed lifestyle, private previews, and limited release.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <a href="#contact" className="rounded-xl bg-amber-500 text-neutral-900 px-6 py-3 font-semibold hover:bg-amber-400">Get Exclusive Details</a>
              <a href="#gallery" className="rounded-xl border border-white/20 px-6 py-3 font-semibold hover:border-amber-400">View Residences</a>
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-6 text-white/70 text-sm">
              <div className="flex items-center gap-2"><span className="i-lucide-badge-check" />Trusted by global investors</div>
              <div className="flex items-center gap-2"><span className="i-lucide-shield" />Confidential previews</div>
              <div className="flex items-center gap-2"><span className="i-lucide-banknote" />Flexible payment plans</div>
            </div>
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section id="highlights" className="max-w-7xl mx-auto px-4 py-16">
        <h3 className="text-2xl md:text-3xl font-semibold">Key Highlights</h3>
        <div className="mt-8 grid md:grid-cols-4 gap-6">
          {[
            {
              title: "Waterfront Facing Saadiyat Museums",
              desc: "Unobstructed views across the Cultural District.",
            },
            { title: "JW Marriott / Four Seasons Branded", desc: "Serviced luxury. Global hospitality standards." },
            { title: "Limited Release", desc: "Rare inventory • by invitation only." },
            { title: "Payment Flexibility", desc: "E.g. 30/70 with 20% paid options." },
          ].map((c, i) => (
            <div key={i} className="rounded-2xl border border-white/10 p-6 bg-white/5">
              <h4 className="text-lg font-semibold text-amber-400">{c.title}</h4>
              <p className="mt-2 text-white/80 text-sm">{c.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Gallery */}
      <section id="gallery" className="max-w-7xl mx-auto px-4 py-16">
        <h3 className="text-2xl md:text-3xl font-semibold">Residences & Lifestyle</h3>
        <p className="mt-2 text-white/70">Swap these placeholders with real project renders/photography.</p>
        <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=1974&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1515263487990-61b07816b324?q=80&w=2070&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?q=80&w=2069&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=2070&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1523217582562-09d0def993a6?q=80&w=2070&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=2070&auto=format&fit=crop",
          ].map((src, i) => (
            <div key={i} className="group relative overflow-hidden rounded-2xl border border-white/10">
              <img src={src} alt="Gallery" className="h-60 w-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition" />
            </div>
          ))}
        </div>
      </section>

      {/* Investment Section */}
      <section id="invest" className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <h3 className="text-2xl md:text-3xl font-semibold">Why Invest in Abu Dhabi</h3>
            <ul className="mt-6 space-y-3 text-white/80">
              <li>• Tax‑free environment & long‑term stability</li>
              <li>• Golden Visa pathways via property ownership</li>
              <li>• Cultural & lifestyle capital: Louvre, Guggenheim (planned), Zayed National Museum</li>
              <li>• Premium waterfront supply remains limited versus demand</li>
              <li>• Strong rental yields in branded and waterfront segments</li>
            </ul>
          </div>
          <div className="rounded-2xl border border-white/10 p-6 bg-white/5">
            <h4 className="text-xl font-semibold text-amber-400">Fast Facts</h4>
            <div className="mt-4 grid sm:grid-cols-2 gap-4 text-sm">
              <div className="rounded-xl bg-black/30 p-4">
                <p className="text-white/60">Example Plan</p>
                <p className="text-white font-semibold">30/70 • 20% paid</p>
              </div>
              <div className="rounded-xl bg-black/30 p-4">
                <p className="text-white/60">Starting</p>
                <p className="text-white font-semibold">From AED 8.5M+</p>
              </div>
              <div className="rounded-xl bg-black/30 p-4">
                <p className="text-white/60">Residences</p>
                <p className="text-white font-semibold">Branded • Serviced</p>
              </div>
              <div className="rounded-xl bg-black/30 p-4">
                <p className="text-white/60">Views</p>
                <p className="text-white font-semibold">Saadiyat Cultural District</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust / Logos */}
      <section className="max-w-7xl mx-auto px-4 pb-8">
        <div className="rounded-2xl border border-white/10 p-6 bg-white/5">
          <p className="text-center text-white/60 text-sm">Trusted partnerships & experience with leading developers & hospitality brands</p>
          <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-6 place-items-center opacity-80">
            <div className="h-10 w-28 bg-white/10 rounded" title="Aldar" />
            <div className="h-10 w-28 bg-white/10 rounded" title="Modon" />
            <div className="h-10 w-28 bg-white/10 rounded" title="JW Marriott" />
            <div className="h-10 w-28 bg-white/10 rounded" title="Four Seasons" />
          </div>
        </div>
      </section>

      {/* Contact / Lead Form */}
      <section id="contact" className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-2 gap-10 items-start">
          <div>
            <h3 className="text-2xl md:text-3xl font-semibold">Request Confidential Details</h3>
            <p className="mt-2 text-white/70">Speak directly with <span className="text-white font-semibold">Omar Aboutaleb</span>, Sales Manager at Metropolitan Capital Real Estate.</p>
            <div className="mt-6 rounded-2xl border border-white/10 p-6 bg-white/5">
              {!submitted ? (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm text-white/70 mb-1">Full Name</label>
                    <input name="name" required value={form.name} onChange={handleChange} className="w-full rounded-xl bg-black/30 border border-white/10 px-4 py-3 outline-none focus:ring-2 focus:ring-amber-500" />
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm text-white/70 mb-1">Phone / WhatsApp</label>
                      <input name="phone" required value={form.phone} onChange={handleChange} className="w-full rounded-xl bg-black/30 border border-white/10 px-4 py-3 outline-none focus:ring-2 focus:ring-amber-500" />
                    </div>
                    <div>
                      <label className="block text-sm text-white/70 mb-1">Email</label>
                      <input type="email" name="email" required value={form.email} onChange={handleChange} className="w-full rounded-xl bg-black/30 border border-white/10 px-4 py-3 outline-none focus:ring-2 focus:ring-amber-500" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm text-white/70 mb-1">Interest</label>
                    <select name="interest" value={form.interest} onChange={handleChange} className="w-full rounded-xl bg-black/30 border border-white/10 px-4 py-3 outline-none focus:ring-2 focus:ring-amber-500">
                      <option>Villa</option>
                      <option>Apartment</option>
                      <option>Investment</option>
                    </select>
                  </div>
                  <button type="submit" className="w-full rounded-xl bg-amber-500 text-neutral-900 px-6 py-3 font-semibold hover:bg-amber-400">Get Exclusive Details</button>
                  <p className="text-xs text-white/50">By submitting, you agree to be contacted by Metropolitan Capital Real Estate.</p>
                </form>
              ) : (
                <div className="text-center">
                  <h4 className="text-xl font-semibold text-amber-400">Thank you!</h4>
                  <p className="mt-2 text-white/80">We received your request. Omar will contact you shortly via WhatsApp or email.</p>
                </div>
              )}
            </div>
          </div>

          {/* Contact Card */}
          <div className="rounded-2xl border border-white/10 p-6 bg-gradient-to-br from-neutral-900 to-black">
            <h4 className="text-xl font-semibold">Direct Contact</h4>
            <div className="mt-4 space-y-2 text-white/80">
              <p><span className="text-white">Omar Aboutaleb</span> — Sales Manager</p>
              <p>Metropolitan Capital Real Estate</p>
              <p>📞 <a href="tel:+971522722645" className="hover:text-amber-400">+971 52 272 2645</a></p>
              <p>✉️ <a href="mailto:omar@metropolitanrealestate.ae" className="hover:text-amber-400">omar@metropolitanrealestate.ae</a></p>
            </div>
            <div className="mt-6 grid sm:grid-cols-2 gap-3">
              <a href="https://wa.me/971522722645" target="_blank" rel="noreferrer" className="rounded-xl bg-emerald-500 text-neutral-900 px-4 py-3 font-semibold text-center hover:bg-emerald-400">WhatsApp Omar</a>
              <a href="#gallery" className="rounded-xl border border-white/20 px-4 py-3 font-semibold text-center hover:border-amber-400">View Gallery</a>
            </div>
            <p className="mt-6 text-xs text-white/60">*All visuals are for illustration; availability & pricing subject to change.*</p>
          </div>
        </div>
      </section>

      {/* Sticky WhatsApp Floating Button */}
      <a
        href="https://wa.me/971522722645"
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-5 right-5 z-50 rounded-full bg-emerald-500 shadow-2xl px-5 py-4 font-semibold text-neutral-900 hover:bg-emerald-400"
        aria-label="WhatsApp Omar"
      >
        Chat on WhatsApp
      </a>

      {/* Footer */}
      <footer className="border-t border-white/10 py-10 text-center text-white/50 text-sm">
        <div className="max-w-7xl mx-auto px-4">
          <p>© {new Date().getFullYear()} Metropolitan Capital Real Estate • Abu Dhabi</p>
          <p className="mt-2">Built for: <span className="text-white">Omar Aboutaleb</span> — Luxury Lead Generation</p>
        </div>
      </footer>
    </div>
  );
}
