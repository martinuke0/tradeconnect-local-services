'use client';
import { useState } from 'react';

const providers = [
  { id: 1, name: 'Mike\'s HVAC', service: 'HVAC', city: 'Atlanta, GA', rating: 4.9, price: 'From $89', available: true },
  { id: 2, name: 'QuickDoor Pros', service: 'Garage Door', city: 'Dallas, TX', rating: 4.8, price: 'From $120', available: true },
  { id: 3, name: 'FlowRight Plumbing', service: 'Plumbing', city: 'Tampa, FL', rating: 4.7, price: 'From $95', available: true },
  { id: 4, name: 'Summit Roofing', service: 'Roofing', city: 'Charleston, SC', rating: 4.9, price: 'Quote', available: false },
];

export default function Home() {
  const [filter, setFilter] = useState('All');
  const [booked, setBooked] = useState(null);

  const filtered = filter === 'All' ? providers : providers.filter(p => p.service === filter);

  return (
    <div className="min-h-screen">
      <header className="bg-white shadow-sm">
        <div className="max-w-5xl mx-auto px-4 py-6 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-blue-700">TradeConnect</h1>
          <span className="text-sm text-gray-500">High-demand local services</span>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-10">
        <div className="text-center mb-10">
          <h2 className="text-4xl font-bold mb-3">Book trusted local trades fast</h2>
          <p className="text-lg text-gray-600">HVAC, garage doors, plumbing & more in regions where demand beats supply.</p>
        </div>

        <div className="flex gap-2 justify-center mb-8 flex-wrap">
          {['All', 'HVAC', 'Garage Door', 'Plumbing', 'Roofing'].map(s => (
            <button
              key={s}
              onClick={() => setFilter(s)}
              className={`px-4 py-2 rounded-full text-sm font-medium ${
                filter === s ? 'bg-blue-600 text-white' : 'bg-white border text-gray-700'
              }`}
            >
              {s}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {filtered.map(p => (
            <div key={p.id} className="bg-white rounded-xl shadow p-6 border">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-xl font-semibold">{p.name}</h3>
                  <p className="text-blue-600">{p.service}</p>
                  <p className="text-gray-500 text-sm">{p.city}</p>
                </div>
                <div className="text-right">
                  <div className="text-yellow-500 font-bold">{p.rating} ★</div>
                  <div className="text-sm text-gray-600">{p.price}</div>
                </div>
              </div>
              <button
                disabled={!p.available}
                onClick={() => setBooked(p)}
                className={`mt-4 w-full py-2 rounded-lg font-medium ${
                  p.available
                    ? 'bg-blue-600 text-white hover:bg-blue-700'
                    : 'bg-gray-200 text-gray-500 cursor-not-allowed'
                }`}
              >
                {p.available ? 'Request Booking' : 'Fully Booked'}
              </button>
            </div>
          ))}
        </div>

        {booked && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4">
            <div className="bg-white rounded-xl p-8 max-w-md w-full">
              <h3 className="text-2xl font-bold mb-2">Book {booked.name}</h3>
              <p className="text-gray-600 mb-4">We\'ll connect you with the provider. No payment until confirmed.</p>
              <form onSubmit={(e) => { e.preventDefault(); alert('Request sent! Provider will contact you shortly.'); setBooked(null); }}>
                <input required placeholder="Your name" className="w-full border rounded px-3 py-2 mb-3" />
                <input required type="tel" placeholder="Phone" className="w-full border rounded px-3 py-2 mb-3" />
                <input type="email" placeholder="Email (optional)" className="w-full border rounded px-3 py-2 mb-3" />
                <textarea placeholder="Describe the job" className="w-full border rounded px-3 py-2 mb-4" rows={3} />
                <div className="flex gap-3">
                  <button type="submit" className="flex-1 bg-blue-600 text-white py-2 rounded-lg">Send Request</button>
                  <button type="button" onClick={() => setBooked(null)} className="flex-1 border py-2 rounded-lg">Cancel</button>
                </div>
              </form>
            </div>
          </div>
        )}
      </main>

      <footer className="border-t mt-16 py-6 text-center text-sm text-gray-500">
        Built for real problems in high-demand US markets. Start local, scale smart.
      </footer>
    </div>
  );
}
