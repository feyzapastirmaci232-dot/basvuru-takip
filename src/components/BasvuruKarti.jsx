import { useState } from 'react'
import { CALISMA_SEKILLERI } from '../data/constants.js'

// Tarihi "18 Kas 2026" biçiminde gösterir
const tarihYaz = (tarih) => {
  if (!tarih) return ''
  const d = new Date(`${tarih}T00:00:00`)
  return Number.isNaN(d.getTime())
    ? tarih
    : d.toLocaleDateString('tr-TR', { day: 'numeric', month: 'short', year: 'numeric' })
}

// Başvurunun kaç gün önce yapıldığını hesaplar
const gunOnce = (tarih) => {
  if (!tarih) return null
  const fark = Math.floor((Date.now() - new Date(`${tarih}T00:00:00`).getTime()) / 86400000)
  if (Number.isNaN(fark) || fark < 0) return null
  return fark === 0 ? 'bugün' : `${fark} gün önce`
}

// Tek bir başvuru kartı
export default function BasvuruKarti({ basvuru, ilkMi, sonMu, onDuzenle, onSil, onGeri, onIleri }) {
  const [silOnay, setSilOnay] = useState(false)
  const { sirket, pozisyon, tarih, calismaSekli, konum, link, not } = basvuru
  const once = gunOnce(tarih)

  return (
    <article
      draggable
      onDragStart={(e) => e.dataTransfer.setData('text/plain', basvuru.id)}
      className="cursor-grab rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition hover:shadow-md active:cursor-grabbing"
    >
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <h3 className="truncate font-semibold">{pozisyon}</h3>
          <p className="truncate text-sm text-slate-600">{sirket}</p>
        </div>
        {calismaSekli && (
          <span className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-medium ${CALISMA_SEKILLERI[calismaSekli] || 'bg-slate-100 text-slate-700'}`}>
            {calismaSekli}
          </span>
        )}
      </div>

      <p className="mt-2 text-xs text-slate-500">
        {konum && <>📍 {konum} · </>}📅 {tarihYaz(tarih)}
        {once && <span className="text-slate-400"> ({once})</span>}
      </p>

      {not && <p className="mt-2 rounded-lg bg-krem px-2.5 py-1.5 text-sm text-slate-700">{not}</p>}

      {link && (
        <a href={link} target="_blank" rel="noreferrer" className="mt-2 inline-block text-sm font-medium text-sky-700 hover:underline">
          İlana git ↗
        </a>
      )}

      <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-2">
        <div className="flex gap-1">
          <button onClick={onGeri} disabled={ilkMi} aria-label="Önceki aşamaya taşı" title="Önceki aşama"
            className="rounded-lg px-2 py-1 text-slate-500 hover:bg-slate-100 disabled:opacity-30">◀</button>
          <button onClick={onIleri} disabled={sonMu} aria-label="Sonraki aşamaya taşı" title="Sonraki aşama"
            className="rounded-lg px-2 py-1 text-slate-500 hover:bg-slate-100 disabled:opacity-30">▶</button>
        </div>
        {silOnay ? (
          <div className="flex items-center gap-1 text-sm">
            <span className="text-slate-500">Silinsin mi?</span>
            <button onClick={onSil} className="rounded-lg bg-red-600 px-2 py-1 font-medium text-white">Sil</button>
            <button onClick={() => setSilOnay(false)} className="rounded-lg px-2 py-1 text-slate-500 hover:bg-slate-100">Vazgeç</button>
          </div>
        ) : (
          <div className="flex gap-1 text-sm">
            <button onClick={onDuzenle} className="rounded-lg px-2 py-1 font-medium text-lacivert hover:bg-slate-100">Düzenle</button>
            <button onClick={() => setSilOnay(true)} className="rounded-lg px-2 py-1 font-medium text-red-600 hover:bg-red-50">Sil</button>
          </div>
        )}
      </div>
    </article>
  )
}
