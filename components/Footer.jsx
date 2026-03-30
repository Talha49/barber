export default function Footer() {
  return (
    <footer id="contact" className="bg-black text-zinc-300 relative border-t border-zinc-900 overflow-hidden">
      {/* Absolute Image Background for Atmosphere */}
      <div className="absolute inset-0 z-0 opacity-[0.03]">
        <img
          src="/images/shop_interior_1774869150620.png"
          alt="Barber Shop Interior"
          className="w-full h-full object-cover grayscale"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Info Side */}
          <div className="flex flex-col space-y-16">
            {/* Brand */}
            <div>
              <a href="#home" className="text-4xl font-black tracking-tighter text-white mb-6 block uppercase">
                THE <span className="text-amber-600">PLAYERS</span>
              </a>
              <p className="text-zinc-400 font-medium leading-relaxed max-w-md text-lg">
                Premium grooming for the modern gentleman. Precision cuts, tailored beards, and an atmosphere built for relaxation.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-12">
              {/* Opening Hours */}
              <div>
                <h4 className="text-lg font-bold text-white uppercase tracking-widest mb-6">Hours</h4>
                <ul className="space-y-3 w-full">
                  <li className="flex justify-between border-b border-zinc-800 pb-2">
                    <span className="text-zinc-400">Monday</span>
                    <span className="text-amber-500 font-bold">9am - 6pm</span>
                  </li>
                  <li className="flex justify-between border-b border-zinc-800 pb-2">
                    <span className="text-zinc-400">Tue - Thu</span>
                    <span className="text-amber-500 font-bold">9am - 8pm</span>
                  </li>
                  <li className="flex justify-between border-b border-zinc-800 pb-2">
                    <span className="text-zinc-400">Friday</span>
                    <span className="text-amber-500 font-bold">8am - 7pm</span>
                  </li>
                  <li className="flex justify-between border-b border-zinc-800 pb-2">
                    <span className="text-zinc-400">Saturday</span>
                    <span className="text-amber-500 font-bold">8am - 5pm</span>
                  </li>
                  <li className="flex justify-between">
                    <span className="text-zinc-600">Sunday</span>
                    <span className="text-zinc-600 font-bold">Closed</span>
                  </li>
                </ul>
              </div>

              {/* Location & Contact */}
              <div>
                <h4 className="text-lg font-bold text-white uppercase tracking-widest mb-6">Location</h4>
                <p className="text-zinc-300 font-medium mb-1">12 High Street</p>
                <p className="text-zinc-400 mb-6">
                  Edinburgh, EH1 1AA<br />
                  Scotland, UK
                </p>
                
                <h4 className="text-lg font-bold text-white uppercase tracking-widest mb-6 mt-8">Contact</h4>
                <p className="text-amber-500 font-bold text-xl mb-1">0131 555 1234</p>
                <p className="text-zinc-400">info@theplayersbarber.co.uk</p>
              </div>
            </div>
          </div>

          {/* Map Side */}
          <div className="h-full min-h-[400px] w-full bg-zinc-900 rounded-2xl overflow-hidden shadow-2xl border border-zinc-800 group relative">
            <div className="absolute inset-0 pointer-events-none border-4 border-transparent group-hover:border-amber-600/30 rounded-2xl transition-all duration-500 z-10"></div>
            {/* Embedded Google Maps View (Sample Location: Royal Mile/High Street Edinburgh) */}
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2233.9782559598855!2d-3.190698223694086!3d55.94975767295842!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4887c78ff0314bd7%3A0xe934788c2b53bd7c!2sHigh%20St%2C%20Edinburgh!5e0!3m2!1sen!2suk!4v1700000000000!5m2!1sen!2suk"
              width="100%"
              height="100%"
              style={{ border: 0, filter: "invert(90%) hue-rotate(180deg) brightness(80%) contrast(110%)" }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="relative z-0"
            ></iframe>
            {/* The filter makes the map dark mode to match the footer theme */}
          </div>
        </div>

        <div className="border-t border-zinc-900 mt-20 pt-8 flex flex-col md:flex-row justify-between items-center text-zinc-500 text-sm font-medium">
          <p>
            &copy; {new Date().getFullYear()} The Players Barber Shop. All rights reserved. Built as a Masterpiece.
          </p>
          <div className="flex space-x-8 mt-4 md:mt-0">
            <a href="#" className="hover:text-amber-500 flex items-center gap-2 transition">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
              Instagram
            </a>
            <a href="#" className="hover:text-amber-500 flex items-center gap-2 transition">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M24 4.557a9.83 9.83 0 01-2.828.775 4.932 4.932 0 002.165-2.724 9.864 9.864 0 01-3.127 1.195 4.916 4.916 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.557v-.002z"/></svg>
              Twitter
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
