import { useEffect, useState } from 'react'
import { DURUMLAR, CALISMA_SEKILLERI } from '../data/constants.js'

const bugun = () => new Date().toISOString().slice(0, 10)

const BOS_FORM = {
  sirket: '',
  pozisyon: '',
  durum: 'basvuruldu',
  tarih: '',
  calismaSekli: 'Hibrit',
  konum: '',
  link: '',
  not: '',
}

// Yeni başvuru ekleme ve düzenleme penceresi
export default function BasvuruFormu({ baslangic, onKaydet, onKapat }) {
  const duzenlemeMi = Boolean(baslangic.id)
  const [form, setForm] = useState({ ...BOS_FORM, tarih: bugun(), ...baslangic })
  const [hatalar, setHatalar] = useState({})

  // Esc tuşu pencereyi kapatır
  useEffect(() => {
    const tus = (e) => e.key === 'Escape' && onKapat()
    window.addEventListener('keydown', tus)
    return () => window.removeEventListener('keydown', tus)
  }, [onKapat])

  const degistir = (alan) => (e) => setForm({ ...form, [alan]: e.target.value })

  const gonder = (e) => {
    e.preventDefault()
    // Basit doğrulama: şirket ve pozisyon zorunlu
    const yeniHatalar = {}
    if (!form.sirket.trim()) yeniHatalar.sirket = 'Şirket adı zorunlu.'
    if (!form.pozisyon.trim()) yeniHatalar.pozisyon = 'Pozisyon zorunlu.'
    if (form.link && !/^https?:\/\//i.test(form.link.trim())) yeniHatalar.link = 'Link http:// veya https:// ile başlamalı.'
    setHatalar(yeniHatalar)
    if (Object.keys(yeniHatalar).length) return
    onKaydet({ ...form, sirket: form.sirket.trim(), pozisyon: form.pozisyon.trim(), link: form.link.trim() })
  }

  const girdi =
    'mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 outline-none focus:border-lacivert focus:ring-2 focus:ring-lacivert/20'

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-lacivert/50 p-0 sm:items-center sm:p-4" onClick={onKapat}>
      <form
        onSubmit={gonder}
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="form-baslik"
        className="max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-t-2xl bg-white p-6 shadow-xl sm:rounded-2xl"
        noValidate
      >
        <div className="mb-4 flex items-center justify-between">
          <h2 id="form-baslik" className="text-xl font-bold">
            {duzenlemeMi ? 'Başvuruyu düzenle' : 'Yeni başvuru'}
          </h2>
          <button type="button" onClick={onKapat} aria-label="Kapat" className="rounded-lg px-2 py-1 text-xl text-slate-400 hover:bg-slate-100">
            ×
          </button>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="text-sm font-medium sm:col-span-2">
            Şirket *
            <input autoFocus value={form.sirket} onChange={degistir('sirket')} className={girdi} placeholder="Örn. Nova Teknoloji" />
            {hatalar.sirket && <span className="mt-1 block text-xs text-red-600">{hatalar.sirket}</span>}
          </label>

          <label className="text-sm font-medium sm:col-span-2">
            Pozisyon *
            <input value={form.pozisyon} onChange={degistir('pozisyon')} className={girdi} placeholder="Örn. Junior Veri Analisti" />
            {hatalar.pozisyon && <span className="mt-1 block text-xs text-red-600">{hatalar.pozisyon}</span>}
          </label>

          <label className="text-sm font-medium">
            Durum
            <select value={form.durum} onChange={degistir('durum')} className={girdi}>
              {DURUMLAR.map((d) => (
                <option key={d.id} value={d.id}>{d.baslik}</option>
              ))}
            </select>
          </label>

          <label className="text-sm font-medium">
            Başvuru tarihi
            <input type="date" value={form.tarih} onChange={degistir('tarih')} className={girdi} />
          </label>

          <label className="text-sm font-medium">
            Çalışma şekli
            <select value={form.calismaSekli} onChange={degistir('calismaSekli')} className={girdi}>
              {Object.keys(CALISMA_SEKILLERI).map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </label>

          <label className="text-sm font-medium">
            Şehir
            <input value={form.konum} onChange={degistir('konum')} className={girdi} placeholder="Örn. İstanbul" />
          </label>

          <label className="text-sm font-medium sm:col-span-2">
            İlan linki
            <input type="url" value={form.link} onChange={degistir('link')} className={girdi} placeholder="https://…" />
            {hatalar.link && <span className="mt-1 block text-xs text-red-600">{hatalar.link}</span>}
          </label>

          <label className="text-sm font-medium sm:col-span-2">
            Not
            <textarea value={form.not} onChange={degistir('not')} rows={3} className={girdi} placeholder="Mülakat tarihi, hazırlık notları…" />
          </label>
        </div>

        <div className="mt-6 flex justify-end gap-2">
          <button type="button" onClick={onKapat} className="rounded-xl px-4 py-2.5 font-medium text-slate-600 hover:bg-slate-100">
            Vazgeç
          </button>
          <button type="submit" className="rounded-xl bg-turuncu px-5 py-2.5 font-semibold text-white hover:brightness-110">
            {duzenlemeMi ? 'Değişiklikleri kaydet' : 'Başvuruyu ekle'}
          </button>
        </div>
      </form>
    </div>
  )
}
