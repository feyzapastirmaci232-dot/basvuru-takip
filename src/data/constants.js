// Başvuru durumları: kanban sütunları bu sırayla gösterilir
export const DURUMLAR = [
  { id: 'basvuruldu', baslik: 'Başvuruldu', ikon: '📨', renk: 'bg-sky-500', rozet: 'bg-sky-100 text-sky-800' },
  { id: 'mulakat', baslik: 'Mülakat', ikon: '💬', renk: 'bg-amber-500', rozet: 'bg-amber-100 text-amber-800' },
  { id: 'teklif', baslik: 'Teklif', ikon: '🎉', renk: 'bg-emerald-500', rozet: 'bg-emerald-100 text-emerald-800' },
  { id: 'red', baslik: 'Olumsuz', ikon: '📁', renk: 'bg-slate-400', rozet: 'bg-slate-200 text-slate-700' },
]

// Çalışma şekilleri ve rozet renkleri
export const CALISMA_SEKILLERI = {
  Uzaktan: 'bg-violet-100 text-violet-800',
  Hibrit: 'bg-teal-100 text-teal-800',
  Ofis: 'bg-orange-100 text-orange-800',
}

export const DEPOLAMA_ANAHTARI = 'kariyer-rotasi-basvurular'
