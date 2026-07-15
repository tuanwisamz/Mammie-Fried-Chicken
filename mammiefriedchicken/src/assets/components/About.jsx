import menuImg from '../menu.jpg'

export default function About() {
  const menuItems = [
    {
      id: 1,
      name: "Ayam Goreng MAMMIE Crispy",
      description: "Ayam segar disalut tepung berempah rahsia khas MAMIME, digoreng garing di luar, berjus di dalam.",
      price: "RM 4.50 / ketul",
      tag: "Signature 🍗"
    },
    {
      id: 2,
      name: "MAMMIE Cheese Chicken Combo",
      description: "2 ketul ayam crispy disiram sos keju premium yang melimpah ruah bersama kentang goreng.",
      price: "RM 13.90",
      tag: "Best Seller 🧀"
    },
    {
      id: 3,
      name: "Samyang Ramen MAMMIE Combo",
      description: "Kombinasi ayam goreng crispy dan ramen Samyang pedas korea, dihiasi sos keju meleleh.",
      price: "RM 16.90",
      tag: "Viral 🔥"
    }
  ]

  return (
    <div className="space-y-24 py-16 bg-white">
      {/* Menu Popular Section */}
      <section id="menu-popular" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-20">
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <span className="text-secondary font-extrabold text-sm uppercase tracking-widest">PILIHAN RAMAI</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-neutral-dark">
            🔥 Menu Popular MAMMIE
          </h2>
          <div className="h-1.5 w-24 bg-primary mx-auto rounded-full"></div>
          <p className="text-neutral-dark/70 font-medium">
            Nikmati kombinasi hidangan ayam goreng terbaik kami yang direka khas untuk memenuhi selera anda.
          </p>
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
          {menuItems.map((item) => (
            <div 
              key={item.id} 
              className="bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-lg hover:shadow-xl transition-shadow duration-300 flex flex-col group hover-scale"
            >
              {/* Image Placeholder with food-themed gradients */}
              <div className="h-48 bg-gradient-to-tr from-primary/40 to-secondary/30 relative flex items-center justify-center p-6">
                <span className="absolute top-4 left-4 bg-secondary text-white font-extrabold text-xs px-3 py-1.5 rounded-full shadow-md z-10">
                  {item.tag}
                </span>
                
                {/* Menu Image overlay showing our menu image if it's item 3, otherwise high quality generic food patterns */}
                <div className="absolute inset-0 bg-neutral-dark/10 group-hover:bg-neutral-dark/0 transition-colors duration-300"></div>
                <img 
                  src={menuImg} 
                  alt={item.name} 
                  className="w-full h-full object-cover" 
                />
              </div>

              {/* Card Body */}
              <div className="p-6 flex-grow flex flex-col justify-between space-y-4">
                <div className="space-y-2 text-left">
                  <h3 className="font-extrabold text-lg text-neutral-dark group-hover:text-secondary transition-colors">
                    {item.name}
                  </h3>
                  <p className="text-sm text-neutral-dark/70 leading-relaxed font-medium">
                    {item.description}
                  </p>
                </div>
                
                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <span className="text-xl font-black text-secondary">{item.price}</span>
                  <a 
                    href="#hubungi-kami" 
                    className="bg-primary hover:bg-primary-dark text-neutral-dark font-bold text-xs px-4 py-2.5 rounded-full shadow transition-all duration-200"
                  >
                    Beli Sekarang
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Tentang Kami Section */}
      <section id="tentang-kami" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-20">
        <div className="bg-gradient-to-r from-primary/10 to-primary/5 rounded-3xl p-8 md:p-12 lg:p-16 border border-primary/20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            {/* About Text */}
            <div className="space-y-6 text-left">
              <span className="text-secondary font-extrabold text-sm uppercase tracking-widest">Mengenai MFC</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-neutral-dark">
                100% Syarikat Milik Bumiputera Kelantan
              </h2>
              <div className="h-1.5 w-16 bg-secondary rounded-full"></div>
              <p className="text-neutral-dark/80 leading-relaxed font-medium">
                MAMMIE Fried Chicken bermula di Kelantan dengan satu impian mudah: membawakan rasa ayam goreng garing yang berjus, bersih, halal, dan amat berpatutan untuk seluruh keluarga.
              </p>
              <p className="text-neutral-dark/85 leading-relaxed font-medium">
                Kami komited menggunakan ayam segar dari ladang tempatan setiap hari. Setiap ketul ayam disalut rapi dengan bancuhan rempah istimewa kami sebelum digoreng mengikut piawaian kebersihan tertinggi.
              </p>
              
              {/* Features checklist */}
              <ul className="space-y-3 pt-2">
                <li className="flex items-center gap-2.5 font-bold text-neutral-dark">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-secondary/15 flex items-center justify-center text-secondary">✓</span>
                  Bahan Mentah Segar & Dijamin Halal
                </li>
                <li className="flex items-center gap-2.5 font-bold text-neutral-dark">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-secondary/15 flex items-center justify-center text-secondary">✓</span>
                  Resipi Warisan Tempatan Kelantan
                </li>
                <li className="flex items-center gap-2.5 font-bold text-neutral-dark">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-secondary/15 flex items-center justify-center text-secondary">✓</span>
                  Harga Mampu Milik Untuk Semua Golongan
                </li>
              </ul>
            </div>

            {/* About Stats / Brand Callout */}
            <div className="flex justify-center">
              <div className="relative w-full max-w-md bg-white rounded-3xl p-8 border border-primary/30 shadow-xl space-y-6 hover-scale text-center">
                <div className="w-16 h-16 bg-primary text-secondary rounded-2xl flex items-center justify-center mx-auto text-3xl font-extrabold shadow-md transform -rotate-6">
                  🍗
                </div>
                <h3 className="font-extrabold text-xl text-neutral-dark">MFC Quality Guarantee</h3>
                <p className="text-sm text-neutral-dark/70 font-medium">
                  "Kami komited memastikan setiap pelanggan berpuas hati dengan kerangupan, rasa jus daging, dan kualiti layanan kami. Jika kurang memuaskan, hubungi pengurusan kami!"
                </p>
                <div className="pt-2 border-t border-gray-100 flex justify-around">
                  <div>
                    <span className="block text-2xl font-black text-secondary">3+</span>
                    <span className="text-[10px] uppercase font-bold text-neutral-dark/60">Cawangan</span>
                  </div>
                  <div className="border-r border-gray-200"></div>
                  <div>
                    <span className="block text-2xl font-black text-secondary">10K+</span>
                    <span className="text-[10px] uppercase font-bold text-neutral-dark/60">Pelanggan</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  )
}
