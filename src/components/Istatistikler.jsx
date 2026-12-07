// Özet kartları: toplam, aktif süreç, mülakat oranı ve teklif sayısı
export default function Istatistikler({ basvurular }) {
  const say = (durum) => basvurular.filter((b) => b.durum === durum).length
  const toplam = basvurular.length
  const mulakat = say('mulakat')
  const teklif = say('teklif')
  const aktif = say('basvuruldu') + mulakat
  // Mülakata kadar ilerleyen başvuruların oranı (mülakat + teklif)
  const donusOrani = toplam ? Math.round(((mulakat + teklif) / toplam) * 100) : 0

  const kartlar = [
    { etiket: 'Toplam başvuru', deger: toplam, aciklama: 'kayıtlı başvuru' },
    { etiket: 'Aktif süreç', deger: aktif, aciklama: 'yanıt veya mülakat bekliyor' },
    { etiket: 'Mülakata dönüş', deger: `%${donusOrani}`, aciklama: 'mülakat veya teklif aşamasında' },
    { etiket: 'Teklif', deger: teklif, aciklama: 'alınan iş teklifi', vurgu: true },
  ]

  return (
    <section aria-label="Özet" className="-mt-0 grid grid-cols-2 gap-3 py-6 lg:grid-cols-4">
      {kartlar.map((k) => (
        <div
          key={k.etiket}
          className={`rounded-2xl border p-4 shadow-sm ${
            k.vurgu ? 'border-emerald-200 bg-emerald-50' : 'border-slate-200 bg-white'
          }`}
        >
          <p className="text-sm font-medium text-slate-500">{k.etiket}</p>
          <p className="mt-1 text-3xl font-bold">{k.deger}</p>
          <p className="mt-1 text-xs text-slate-500">{k.aciklama}</p>
        </div>
      ))}
    </section>
  )
}
