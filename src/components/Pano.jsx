import { useState } from 'react'
import { DURUMLAR } from '../data/constants.js'
import BasvuruKarti from './BasvuruKarti.jsx'

// Kanban panosu: her durum bir sütun. Kartlar sürükle-bırak veya oklarla taşınır.
export default function Pano({ basvurular, bosMu, onDuzenle, onSil, onKaydir, onTasi, onYeni }) {
  const [uzerindeki, setUzerindeki] = useState(null) // sürüklenen kartın üzerinde olduğu sütun

  if (bosMu) {
    return (
      <div className="rounded-2xl border-2 border-dashed border-slate-300 bg-white px-6 py-16 text-center">
        <p className="text-4xl">🧭</p>
        <h2 className="mt-3 text-xl font-semibold">Henüz başvuru yok</h2>
        <p className="mt-1 text-slate-500">İlk başvurunu ekleyerek kariyer rotanı çizmeye başla.</p>
        <button onClick={onYeni} className="mt-5 rounded-xl bg-turuncu px-5 py-2.5 font-semibold text-white">
          + İlk başvurunu ekle
        </button>
      </div>
    )
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {DURUMLAR.map((durum, sira) => {
        const kartlar = basvurular
          .filter((b) => b.durum === durum.id)
          .sort((a, b) => (b.tarih || '').localeCompare(a.tarih || ''))

        return (
          <section
            key={durum.id}
            aria-label={durum.baslik}
            onDragOver={(e) => {
              e.preventDefault()
              setUzerindeki(durum.id)
            }}
            onDragLeave={() => setUzerindeki(null)}
            onDrop={(e) => {
              e.preventDefault()
              const id = e.dataTransfer.getData('text/plain')
              if (id) onTasi(id, durum.id)
              setUzerindeki(null)
            }}
            className={`flex min-h-64 flex-col rounded-2xl p-3 transition ${
              uzerindeki === durum.id ? 'bg-orange-50 ring-2 ring-turuncu' : 'bg-slate-100'
            }`}
          >
            <div className="mb-3 flex items-center justify-between px-1">
              <h2 className="flex items-center gap-2 font-semibold">
                <span className={`h-2.5 w-2.5 rounded-full ${durum.renk}`} aria-hidden="true" />
                {durum.ikon} {durum.baslik}
              </h2>
              <span className="rounded-full bg-white px-2.5 py-0.5 text-sm font-semibold text-slate-600">
                {kartlar.length}
              </span>
            </div>

            <div className="flex flex-1 flex-col gap-3">
              {kartlar.map((b) => (
                <BasvuruKarti
                  key={b.id}
                  basvuru={b}
                  ilkMi={sira === 0}
                  sonMu={sira === DURUMLAR.length - 1}
                  onDuzenle={() => onDuzenle(b)}
                  onSil={() => onSil(b.id)}
                  onGeri={() => onKaydir(b.id, -1)}
                  onIleri={() => onKaydir(b.id, 1)}
                />
              ))}
              {kartlar.length === 0 && (
                <p className="rounded-xl border border-dashed border-slate-300 px-3 py-6 text-center text-sm text-slate-400">
                  Kartı buraya sürükle
                </p>
              )}
            </div>
          </section>
        )
      })}
    </div>
  )
}
