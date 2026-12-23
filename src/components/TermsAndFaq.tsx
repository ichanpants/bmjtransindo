const items = [
  ['Apa itu Lepas Kunci?', 'Anda mengemudi sendiri. Verifikasi identitas dan dokumen dilakukan admin via WhatsApp setelah unit dikonfirmasi. Tidak ada upload KTP/SIM di website.'],
  ['Berapa harga sewanya?', 'Harga bisa berubah saat peak season atau musim tertentu. Tekan "Tanya Harga" atau kirim Daftar Booking, admin akan menginformasikan harga terbaru via WhatsApp.'],
  ['Apa yang belum termasuk?', 'BBM, tol, dan parkir tidak termasuk kecuali disebutkan admin. Biaya sopir, overtime, dan drop-off luar kota dikonfirmasi admin.'],
  ['Bagaimana kebijakan DP?', 'Nominal DP diinformasikan admin, dibayar via Transfer Bank atau QRIS. TODO: konfirmasi aturan pengembalian/reschedule dari owner.'],
  ['Hiace bisa lepas kunci?', 'Tidak. Toyota Hiace wajib dengan sopir.'],
]

export default function TermsAndFaq() {
  return (
    <section id="faq" className="mx-auto max-w-3xl px-4 py-12">
      <h2 className="font-display text-3xl font-bold">Syarat & <span className="text-gold">FAQ</span></h2>
      <div className="mt-5 space-y-2">
        {items.map(([q, a]) => (
          <details key={q} className="card group p-4">
            <summary className="cursor-pointer list-none font-semibold marker:hidden">{q}</summary>
            <p className="mt-2 text-sm text-mute">{a}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
