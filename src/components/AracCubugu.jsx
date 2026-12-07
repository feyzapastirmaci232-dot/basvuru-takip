import { useState } from 'react'
import { CALISMA_SEKILLERI } from '../data/constants.js'

// Arama kutusu, çalışma şekli filtresi ve veri yönetimi butonları
export default function AracCubugu({ arama, setArama, sekilFiltresi, setSekilFiltresi, toplam, onOrnekler, onTemizle }) {
  const [temizleOnay, setTemizleOnay] = useState(false)
  const secenekler = ['Tümü', ...Object.keys(CALISMA_SEKILLERI)]

  return (
    <div className="mb-5 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
      <div className="flex flex-1 flex-col gap-3 sm:flex-row sm:items-center">
        <label className="relative flex-1 sm:max-w-sm">
          <span className="sr-only">Ara</span>
          <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-slate-400">🔍</span>
          <input
            type="search"
            value={arama}
            onChange={(e) => setArama(e.target.value)}
            placeholder="Şirket, pozisyon veya şehir ara…"
            className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pl-10 pr-3 outline-none focus:border-lacivert focus:ring-2 focus:ring-lacivert/20"
          />
        </label>

        <div className="flex flex-wrap gap-2" role="group" aria-label="Çalışma şekli filtresi">
          {secenekler.map((s) => (
            <button
              key={s}
              onClick={() => setSekilFiltresi(s)}
              aria-pressed={sekilFiltresi === s}
              className={`rounded-full px-3.5 py-1.5 text-sm font-medium transition ${
                sekilFiltresi === s
                  ? 'bg-lacivert text-white'
                  : 'border border-slate-300 bg-white text-slate-600 hover:border-lacivert'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <div className="flex items-center gap-2 text-sm">
        <button onClick={onOrnekler} className="rounded-lg px-3 py-2 text-slate-600 hover:bg-white">
          Örnek verileri yükle
        </button>
        {temizleOnay ? (
          <span className="flex items-center gap-2">
            <span className="text-slate-600">{toplam} başvuru silinsin mi?</span>
            <button
              onClick={() => {
                onTemizle()
                setTemizleOnay(false)
              }}
              className="rounded-lg bg-red-600 px-3 py-2 font-medium text-white"
            >
              Evet, sil
            </button>
            <button onClick={() => setTemizleOnay(false)} className="rounded-lg px-3 py-2 text-slate-600 hover:bg-white">
              Vazgeç
            </button>
          </span>
        ) : (
          <button
            onClick={() => setTemizleOnay(true)}
            disabled={toplam === 0}
            className="rounded-lg px-3 py-2 text-red-600 hover:bg-white disabled:opacity-40"
          >
            Tümünü temizle
          </button>
        )}
      </div>
    </div>
  )
}
