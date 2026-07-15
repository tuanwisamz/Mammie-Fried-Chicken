export default function Footer() {
  return (
    <footer className="bg-neutral-dark text-white pt-12 pb-8 border-t-4 border-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Top footer row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center text-center md:text-left">
          
          {/* Logo & Brand statement */}
          <div className="space-y-3">
            <span className="font-extrabold text-2xl tracking-wider text-primary">MAMMIE <span className="text-white">FRIED CHICKEN</span></span>
            <p className="text-gray-400 text-xs sm:text-sm font-semibold">
              Kelezatan ayam goreng tempatan Kelantan kegemaran ramai. Rangup di luar, juicy di dalam.
            </p>
          </div>

          {/* Business Reg & Details */}
          <div className="space-y-2">
            <h4 className="text-primary font-bold text-sm tracking-widest uppercase">Pendaftaran Perniagaan</h4>
            <p className="text-gray-300 text-xs font-semibold">
              MAMMIE Fried Chicken Enterprise <br />
              No. Pendaftaran: KT0539047M / 202303025737
            </p>
          </div>

          {/* Socials & Contact */}
          <div className="space-y-3 flex flex-col items-center md:items-start">
            <h4 className="text-primary font-bold text-sm tracking-widest uppercase">Ikuti Kami</h4>
            <div className="flex gap-4">
              <a 
                href="https://facebook.com" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary hover:text-neutral-dark text-white transition-all duration-200"
                aria-label="Facebook"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M9 8H7v3h2v9h3v-9h3l.5-3H12V6c0-.88.39-1 1-1h2V2h-3c-2.9 0-5 1.55-5 4.5V8z"/>
                </svg>
              </a>
              <a 
                href="https://instagram.com" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary hover:text-neutral-dark text-white transition-all duration-200"
                aria-label="Instagram"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/>
                </svg>
              </a>
              <a 
                href="https://tiktok.com" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary hover:text-neutral-dark text-white transition-all duration-200"
                aria-label="TikTok"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.02 1.59 4.19 1.11 1.2 2.62 1.94 4.17 2.14v3.86c-1.39-.02-2.77-.37-3.99-1.09-.59-.34-1.12-.79-1.57-1.31v7.64c.02 3.93-2.52 7.42-6.23 8.41-3.69.95-7.65-.92-9.21-4.54-1.59-3.62-.25-7.97 3.12-9.98 1.57-.93 3.44-1.25 5.23-.88v3.91c-1.2-.42-2.52-.2-3.55.57-1.07.78-1.63 2.11-1.42 3.44.22 1.45 1.34 2.67 2.76 2.99 1.55.33 3.19-.51 3.73-1.99.19-.52.26-1.08.25-1.63V0h.44z"/>
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom divider and copyright */}
        <div className="pt-8 border-t border-white/10 text-center text-gray-500 text-xs font-semibold flex flex-col sm:flex-row justify-between items-center gap-4">
          <p>
            Copyright 2026 © MAMMIE Fried Chicken. Hak Cipta Terpelihara.
          </p>
          <p>
            Developed by <a href="https://imacss.com" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors underline">imacss.com</a>
          </p>
        </div>

      </div>

      {/* Floating WhatsApp Widget */}
      <a 
        href="https://wa.me/601112345678?text=Hi%20MAMI%20Fried%20Chicken!%20Saya%20nak%20tanya%20mengenai%20menu%20hari%20ini." 
        target="_blank" 
        rel="noopener noreferrer" 
        className="fixed bottom-6 right-6 z-40 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 hover:rotate-6 transition-all duration-300 flex items-center justify-center border-2 border-white group"
        title="Hubungi kami melalui WhatsApp"
      >
        <span className="text-2xl">💬</span>
        <span className="max-w-0 overflow-hidden group-hover:max-w-[100px] group-hover:ml-2 transition-all duration-300 text-sm font-black whitespace-nowrap">
          Order Whatsapp
        </span>
      </a>
    </footer>
  )
}
