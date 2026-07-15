export default function Branch() {
  const branches = [
    {
      id: 1,
      name: "HQ - Tumpat (Cawangan Pertama)",
      address: "Lot 2481-A, Kg. Telaga Bata, 16200 Tumpat, Kelantan.",
      hours: "11:00 AM - 10:00 PM (Setiap Hari)",
      phone: "+60 11-1234 5678",
      mapUrl: "https://maps.google.com/?q=Lot+2481-A,+Kg.+Telaga+Bata,+16200+Tumpat,+Kelantan"
    },
    {
      id: 2,
      name: "Cawangan Kedua - Wakaf Bharu",
      address: "Wakaf Bharu, 16250 Tumpat, Kelantan.",
      hours: "11:00 AM - 10:00 PM (Setiap Hari)",
      phone: "+60 11-1234 5679",
      mapUrl: "https://maps.google.com/?q=Wakaf+Bharu,+Tumpat,+Kelantan"
    },
    {
      id: 3,
      name: "Cawangan Ketiga - Bandar Baru Tunjong",
      address: "Bandar Baru Tunjong, 15150 Kota Bharu, Kelantan.",
      hours: "12:00 PM - 11:00 PM (Setiap Hari)",
      phone: "+60 11-1234 5680",
      mapUrl: "https://maps.google.com/?q=Bandar+Baru+Tunjong,+Kota+Bharu,+Kelantan"
    }
  ]

  return (
    <section id="cawangan-kami" className="py-20 bg-gradient-to-b from-white to-primary/5 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <span className="text-secondary font-extrabold text-sm uppercase tracking-widest">LOKASI KAMI</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-neutral-dark">
            📍 Cawangan MAMMIE Fried Chicken
          </h2>
          <div className="h-1.5 w-24 bg-secondary mx-auto rounded-full"></div>
          <p className="text-neutral-dark/70 font-medium">
            Kunjungi mana-mana cawangan kami yang berdekatan dengan anda untuk menikmati hidangan segar yang digoreng panas.
          </p>
        </div>

        {/* Branches Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
          {branches.map((branch) => (
            <div 
              key={branch.id} 
              className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-100 shadow-lg hover:shadow-xl transition-shadow duration-300 flex flex-col justify-between space-y-6 hover-scale group"
            >
              <div className="space-y-4 text-left">
                {/* Icon & Title */}
                <div className="flex items-center gap-3">
                  <span className="text-3xl p-2.5 bg-primary/20 rounded-2xl text-secondary group-hover:bg-primary transition-colors">
                    🏪
                  </span>
                  <h3 className="font-extrabold text-lg text-neutral-dark leading-snug">
                    {branch.name}
                  </h3>
                </div>
                
                {/* Details */}
                <div className="space-y-3 pt-2 text-sm text-neutral-dark/80 font-medium">
                  <p className="flex items-start gap-2">
                    <span className="text-secondary">📍</span>
                    <span>{branch.address}</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <span className="text-secondary">🕒</span>
                    <span>{branch.hours}</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <span className="text-secondary">📞</span>
                    <span>{branch.phone}</span>
                  </p>
                </div>
              </div>

              {/* Actions */}
              <div className="pt-4 border-t border-gray-100">
                <a 
                  href={branch.mapUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-full text-center block bg-neutral-dark text-white font-bold text-sm py-3 rounded-2xl hover:bg-secondary transition-colors shadow-sm"
                >
                  Buka Google Maps 🗺️
                </a>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
