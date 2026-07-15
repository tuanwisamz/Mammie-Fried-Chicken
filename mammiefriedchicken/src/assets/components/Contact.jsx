import { useState } from 'react'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    inquiry: 'Order Ayam',
    message: ''
  })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    // Create WhatsApp message string
    const text = `Hi MAMMIE Fried Chicken! Nama saya ${formData.name}. Saya ingin membuat pertanyaan mengenai: ${formData.inquiry}. Mesej: ${formData.message}. Hubungi saya di talian: ${formData.phone}`
    const encodedText = encodeURIComponent(text)
    // WhatsApp API URL redirect
    window.open(`https://wa.me/601112345678?text=${encodedText}`, '_blank')
    setSubmitted(true)
  }

  const benefits = [
    { id: 1, text: "Jenama Tempatan Yang Sedang Berkembang Pesat (Rapidly Growing)" },
    { id: 2, text: "Permintaan Pelanggan Tinggi & Peminat Setia Kelantan" },
    { id: 3, text: "Sistem Operasi Komprehensif & Latihan Disediakan" },
    { id: 4, text: "Bahan Mentah Premium Dari Pengedar Sah & Halal" }
  ]

  return (
    <section id="hubungi-kami" className="py-20 bg-white scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Franchise Info & Benefits */}
          <div className="lg:col-span-6 space-y-6 text-left">
            <span className="text-secondary font-extrabold text-sm uppercase tracking-widest">PELUANG PERNIAGAAN</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-neutral-dark leading-tight">
              Sertai Kami Sebagai Rakan Niaga MFC 🚀
            </h2>
            <div className="h-1.5 w-16 bg-primary rounded-full"></div>
            <p className="text-neutral-dark/80 font-medium">
              MAMMIE Fried Chicken membuka peluang keemasan untuk usahawan tempatan memulakan perniagaan makanan dengan sokongan sistem yang terbukti berjaya.
            </p>

            {/* Benefits list */}
            <div className="space-y-4 pt-4">
              <h3 className="font-extrabold text-lg text-neutral-dark">Kelebihan Bersama MAMMIE:</h3>
              <ul className="space-y-3.5">
                {benefits.map((benefit) => (
                  <li key={branchId(benefit.id)} className="flex items-start gap-3 text-neutral-dark/90 font-semibold">
                    <span className="text-green-600 bg-green-50 p-0.5 rounded-full flex-shrink-0 text-xl leading-none">✅</span>
                    <span className="leading-snug">{benefit.text}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            {/* Quick Order Badge */}
            <div className="bg-primary/10 border border-primary/30 p-6 rounded-3xl mt-6 hover-scale">
              <h4 className="font-extrabold text-lg text-secondary">Nak Order Cepat? 🍗</h4>
              <p className="text-sm text-neutral-dark/80 font-medium mt-1">
                Anda juga boleh membuat tempahan katering untuk sebarang majlis, hari lahir, kenduri, atau jamuan pejabat!
              </p>
            </div>
          </div>

          {/* Right Column: Inquiry Form / Lead Capture */}
          <div className="lg:col-span-6">
            <div className="bg-gradient-to-tr from-primary/5 to-white p-8 rounded-3xl border border-primary/20 shadow-xl space-y-6">
              <div className="text-center md:text-left space-y-2">
                <h3 className="font-black text-2xl text-neutral-dark">Hubungi Kami Terus</h3>
                <p className="text-sm text-neutral-dark/70 font-medium">
                  Isi borang di bawah untuk menghantar pertanyaan terus ke WhatsApp Rasmi MAMMIE Fried Chicken.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4 text-left">
                <div>
                  <label htmlFor="name" className="block text-sm font-bold text-neutral-dark mb-1.5">Nama Penuh</label>
                  <input
                    type="text"
                    id="name"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    placeholder="Masukkan nama anda"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-sm font-semibold"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-bold text-neutral-dark mb-1.5">No. Telefon (WhatsApp)</label>
                  <input
                    type="tel"
                    id="phone"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    placeholder="Contoh: 01112345678"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-sm font-semibold"
                  />
                </div>

                <div>
                  <label htmlFor="inquiry" className="block text-sm font-bold text-neutral-dark mb-1.5">Jenis Pertanyaan</label>
                  <select
                    id="inquiry"
                    value={formData.inquiry}
                    onChange={(e) => setFormData({...formData, inquiry: e.target.value})}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-sm font-semibold bg-white"
                  >
                    <option value="Order Ayam">🍗 Tempahan Ayam Goreng (Katering/Makan)</option>
                    <option value="Franchise">💼 Peluang Franchise & Rakan Niaga</option>
                    <option value="Kerjaya">👥 Jawatan Kosong & Kerjaya</option>
                    <option value="Aduan">💬 Cadangan / Maklum Balas</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-bold text-neutral-dark mb-1.5">Mesej Anda</label>
                  <textarea
                    id="message"
                    rows="4"
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    placeholder="Tuliskan butiran lanjut di sini..."
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-sm font-semibold"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-secondary hover:bg-secondary-dark text-white font-black text-base py-4 rounded-xl shadow-lg shadow-secondary/20 transition-all duration-300 transform hover:-translate-y-0.5"
                >
                  HANTAR KE WHATSAPP 📲
                </button>
              </form>

              {submitted && (
                <div className="p-4 bg-green-50 border border-green-200 text-green-700 text-sm font-bold rounded-2xl text-center">
                  Sila sambung mesej anda di aplikasi WhatsApp! Terima kasih.
                </div>
              )}
            </div>
          </div>

        </div>

      </div>
    </section>
  )

  function branchId(id) {
    return `benefit-${id}`;
  }
}
