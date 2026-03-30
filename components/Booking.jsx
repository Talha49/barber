"use client";

import { useState } from "react";

export default function Booking() {
  const [formData, setFormData] = useState({
    service: "",
    barber: "",
    date: "",
    time: "",
    name: "",
    phone: "",
    notes: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Appointment requested! (This is a sample template)");
  };

  return (
    <section id="booking" className="py-24 bg-zinc-950 relative border-t border-zinc-900 border-b">
      {/* Decorative Texture */}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5 pointer-events-none"></div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <span className="text-amber-500 font-bold tracking-[0.2em] uppercase text-sm mb-4 block">
            Reserve Your Time
          </span>
          <h2 className="text-4xl sm:text-5xl font-black text-white tracking-tighter uppercase">
            Book Appointment
          </h2>
          <div className="w-24 h-1 bg-amber-600 mx-auto mt-6 rounded-full"></div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-zinc-900 p-8 sm:p-12 rounded-2xl shadow-2xl border border-zinc-800"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            {/* Service & Barber Selection */}
            <div>
              <label className="block text-zinc-400 font-bold text-sm tracking-widest uppercase mb-3">
                Select Service
              </label>
              <select
                name="service"
                required
                value={formData.service}
                onChange={handleChange}
                className="w-full bg-zinc-950 border border-zinc-800 rounded p-4 text-white focus:outline-none focus:border-amber-500 transition-colors appearance-none font-medium"
              >
                <option value="" disabled>Choose a service...</option>
                <option value="classic">The Classic Cut (£25)</option>
                <option value="skinfade">Skin Fade (£28)</option>
                <option value="beard">Beard Sculpting (£15)</option>
                <option value="fullworks">The Full Works (£40)</option>
              </select>
            </div>

            <div>
              <label className="block text-zinc-400 font-bold text-sm tracking-widest uppercase mb-3">
                Select Barber
              </label>
              <select
                name="barber"
                required
                value={formData.barber}
                onChange={handleChange}
                className="w-full bg-zinc-950 border border-zinc-800 rounded p-4 text-white focus:outline-none focus:border-amber-500 transition-colors appearance-none font-medium"
              >
                <option value="" disabled>Choose your barber...</option>
                <option value="marcus">Marcus Reid</option>
                <option value="danny">Danny Evans</option>
                <option value="any">First Available</option>
              </select>
            </div>

            {/* Date & Time */}
            <div>
              <label className="block text-zinc-400 font-bold text-sm tracking-widest uppercase mb-3">
                Preferred Date
              </label>
              <input
                type="date"
                name="date"
                required
                value={formData.date}
                onChange={handleChange}
                className="w-full bg-zinc-950 border border-zinc-800 rounded p-4 text-white focus:outline-none focus:border-amber-500 transition-colors font-medium color-scheme-dark"
                style={{ colorScheme: "dark" }}
              />
            </div>

            <div>
              <label className="block text-zinc-400 font-bold text-sm tracking-widest uppercase mb-3">
                Preferred Time
              </label>
              <input
                type="time"
                name="time"
                required
                value={formData.time}
                onChange={handleChange}
                className="w-full bg-zinc-950 border border-zinc-800 rounded p-4 text-white focus:outline-none focus:border-amber-500 transition-colors font-medium color-scheme-dark"
                style={{ colorScheme: "dark" }}
              />
            </div>

            {/* Client Details */}
            <div>
              <label className="block text-zinc-400 font-bold text-sm tracking-widest uppercase mb-3">
                Your Name
              </label>
              <input
                type="text"
                name="name"
                required
                placeholder="John Doe"
                value={formData.name}
                onChange={handleChange}
                className="w-full bg-zinc-950 border border-zinc-800 rounded p-4 text-white placeholder-zinc-600 focus:outline-none focus:border-amber-500 transition-colors font-medium"
              />
            </div>

            <div>
              <label className="block text-zinc-400 font-bold text-sm tracking-widest uppercase mb-3">
                Phone Number
              </label>
              <input
                type="tel"
                name="phone"
                required
                placeholder="07123 456789"
                value={formData.phone}
                onChange={handleChange}
                className="w-full bg-zinc-950 border border-zinc-800 rounded p-4 text-white placeholder-zinc-600 focus:outline-none focus:border-amber-500 transition-colors font-medium"
              />
            </div>
          </div>

          <div className="mb-8">
            <label className="block text-zinc-400 font-bold text-sm tracking-widest uppercase mb-3">
              Additional Notes (Optional)
            </label>
            <textarea
              name="notes"
              rows="3"
              placeholder="Any specific instructions or preferences?"
              value={formData.notes}
              onChange={handleChange}
              className="w-full bg-zinc-950 border border-zinc-800 rounded p-4 text-white placeholder-zinc-600 focus:outline-none focus:border-amber-500 transition-colors font-medium resize-none"
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full py-5 bg-amber-600 hover:bg-amber-500 text-white font-black tracking-widest uppercase text-lg rounded transition-all duration-300 shadow-xl shadow-amber-600/20 hover:shadow-amber-500/40 transform hover:-translate-y-1"
          >
            Confirm Appointment
          </button>
        </form>
      </div>
    </section>
  );
}
