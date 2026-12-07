import { useMemo, useState } from 'react'
import Header from './components/Header.jsx'
import Istatistikler from './components/Istatistikler.jsx'
import AracCubugu from './components/AracCubugu.jsx'
import Pano from './components/Pano.jsx'
import BasvuruFormu from './components/BasvuruFormu.jsx'
import { useLocalStorage } from './hooks/useLocalStorage.js'
import { DURUMLAR, DEPOLAMA_ANAHTARI } from './data/constants.js'
import { ORNEK_BASVURULAR } from './data/ornekVeriler.js'

// Benzersiz kimlik üretir (eski tarayıcılar için yedekli)
const yeniId = () =>
  typeof crypto !== 'undefined' && crypto.randomUUID
    ? crypto.randomUUID()
    : `id-${Date.now()}-${Math.random().toString(16).slice(2)}`

export default function App() {
  // Tüm başvurular LocalStorage'da saklanır
  const [basvurular, setBasvurular] = useLocalStorage(DEPOLAMA_ANAHTARI, ORNEK_BASVURULAR)
  const [arama, setArama] = useState('')
  const [sekilFiltresi, setSekilFiltresi] = useState('Tümü')
  // Form penceresi: null = kapalı, {} = yeni başvuru, {...} = düzenleme
  const [formVerisi, setFormVerisi] = useState(null)

  // Arama ve çalışma şekli filtresine göre listelenecek başvurular
  const gorunenler = useMemo(() => {
    const aranan = arama.trim().toLocaleLowerCase('tr')
    return basvurular.filter((b) => {
      const metin = `${b.sirket} ${b.pozisyon} ${b.konum}`.toLocaleLowerCase('tr')
      const aramaUyar = !aranan || metin.includes(aranan)
      const sekilUyar = sekilFiltresi === 'Tümü' || b.calismaSekli === sekilFiltresi
      return aramaUyar && sekilUyar
    })
  }, [basvurular, arama, sekilFiltresi])

  // Yeni başvuru ekler ya da var olanı günceller
  const kaydet = (veri) => {
    if (veri.id) {
      setBasvurular((liste) => liste.map((b) => (b.id === veri.id ? veri : b)))
    } else {
      setBasvurular((liste) => [{ ...veri, id: yeniId() }, ...liste])
    }
    setFormVerisi(null)
  }

  const sil = (id) => setBasvurular((liste) => liste.filter((b) => b.id !== id))

  // Kartı başka bir sütuna (duruma) taşır
  const durumDegistir = (id, yeniDurum) =>
    setBasvurular((liste) => liste.map((b) => (b.id === id ? { ...b, durum: yeniDurum } : b)))

  // Bir sonraki / önceki duruma geçiş (oklu butonlar için)
  const kaydir = (id, yon) => {
    const basvuru = basvurular.find((b) => b.id === id)
    if (!basvuru) return
    const sira = DURUMLAR.findIndex((d) => d.id === basvuru.durum)
    const hedef = DURUMLAR[sira + yon]
    if (hedef) durumDegistir(id, hedef.id)
  }

  const ornekleriYukle = () => setBasvurular(ORNEK_BASVURULAR)
  const tumunuTemizle = () => setBasvurular([])

  return (
    <div className="min-h-screen">
      <Header onYeni={() => setFormVerisi({})} />

      <main className="mx-auto max-w-7xl px-4 pb-16 sm:px-6">
        <Istatistikler basvurular={basvurular} />

        <AracCubugu
          arama={arama}
          setArama={setArama}
          sekilFiltresi={sekilFiltresi}
          setSekilFiltresi={setSekilFiltresi}
          toplam={basvurular.length}
          onOrnekler={ornekleriYukle}
          onTemizle={tumunuTemizle}
        />

        <Pano
          basvurular={gorunenler}
          bosMu={basvurular.length === 0}
          onDuzenle={(b) => setFormVerisi(b)}
          onSil={sil}
          onKaydir={kaydir}
          onTasi={durumDegistir}
          onYeni={() => setFormVerisi({})}
        />
      </main>

      {formVerisi && (
        <BasvuruFormu baslangic={formVerisi} onKaydet={kaydet} onKapat={() => setFormVerisi(null)} />
      )}

      <footer className="pb-8 text-center text-sm text-slate-500">
        Veriler yalnızca bu tarayıcıda (LocalStorage) saklanır · React + Vite + Tailwind CSS
      </footer>
    </div>
  )
}
