import heroImg from '../hero.png'
import menuImg from '../menu.jpg'

export default function Hero() {
  return (
    <section className="relative bg-gradient-to-b from-primary/10 via-primary/5 to-white pt-24 pb-16 md:pt-32 md:pb-24 overflow-hidden">
      {/* Decorative background shapes */}
      <div className="absolute top-0 right-0 -z-10 w-96 h-96 bg-primary/20 rounded-full blur-3xl transform translate-x-20 -translate-y-20"></div>
      <div className="absolute bottom-0 left-0 -z-10 w-80 h-80 bg-secondary/10 rounded-full blur-3xl transform -translate-x-20 translate-y-20"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Hero Content (left side) */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold bg-secondary/10 text-secondary border border-secondary/20">
              🔥 Menu Viral Kelantan
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-neutral-dark tracking-tight leading-tight">
              Ayam Goreng <span className="text-secondary">Rangup</span> & <span className="text-secondary">Juicy</span>
            </h1>
            <p className="text-lg text-neutral-dark/80 max-w-2xl mx-auto lg:mx-0 font-medium">
              Sajian kegemaran ramai rakyat Kelantan. Kami sajikan ayam segar goreng panas-panas dengan rempah rahsia yang memikat selera.
            </p>

            {/* Badges/Highlights */}
            <div className="grid grid-cols-3 gap-4 pt-4 max-w-md mx-auto lg:mx-0">
              <div className="bg-white p-3 rounded-2xl shadow-sm border border-primary/20 text-center hover-scale">
                <span className="block text-2xl md:text-3xl font-black text-secondary">100%</span>
                <span className="text-xs text-neutral-dark/70 font-semibold uppercase tracking-wider">Bumiputera</span>
              </div>
              <div className="bg-white p-3 rounded-2xl shadow-sm border border-primary/20 text-center hover-scale">
                <span className="block text-2xl md:text-3xl font-black text-secondary">3</span>
                <span className="text-xs text-neutral-dark/70 font-semibold uppercase tracking-wider">Cawangan Utama</span>
              </div>
              <div className="bg-white p-3 rounded-2xl shadow-sm border border-primary/20 text-center hover-scale">
                <span className="block text-2xl md:text-3xl font-black text-secondary">Fresh</span>
                <span className="text-xs text-neutral-dark/70 font-semibold uppercase tracking-wider">Setiap Hari</span>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-6">
              <a
                href="#hubungi-kami"
                className="bg-secondary text-white text-base md:text-lg font-black px-8 py-4 rounded-full shadow-lg shadow-secondary/30 hover:bg-secondary-dark transition-all duration-300 transform hover:-translate-y-1 text-center animate-pulse hover:animate-none"
              >
                NAK ORDER MAMMIE FRIED CHICKEN 🍗
              </a>
              <a
                href="#menu-popular"
                className="bg-primary text-neutral-dark text-base md:text-lg font-bold px-8 py-4 rounded-full shadow-md hover:bg-primary-dark transition-all duration-300 transform hover:-translate-y-1 text-center"
              >
                Lihat Menu Popular
              </a>
            </div>
          </div>

          {/* Hero Images (right side) */}
          <div className="lg:col-span-5 relative flex justify-center items-center">
            {/* Main Hero Circle Wrapper */}
            <div className="relative w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-primary flex items-center justify-center p-4 shadow-2xl">
              <img
                src={heroImg}
                alt="Signature MFC Chicken Bowl"
                className="w-full h-full object-contain transform hover:rotate-6 transition-transform duration-500"
              />
              
              {/* Floating Menu Preview Card */}
              <div className="absolute -bottom-6 -left-6 bg-white p-2 rounded-2xl shadow-xl border border-gray-100 max-w-[160px] hover-scale hidden sm:block">
                <img
                  src={menuImg}
                  alt="Menu Combinations"
                  className="rounded-lg object-cover w-full h-24"
                />
                <div className="p-1.5 text-left">
                  <span className="text-[10px] font-bold text-secondary uppercase tracking-widest">Samyang Combo</span>
                  <p className="text-xs font-extrabold text-neutral-dark leading-tight mt-0.5">Cheese & Spicy Ramen</p>
                </div>
              </div>

              {/* Floating badge */}
              <div className="absolute top-4 -right-4 bg-secondary text-white font-extrabold text-sm px-4 py-2.5 rounded-2xl shadow-lg transform rotate-12 animate-bounce">
                Hot Deal! 🔥
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
