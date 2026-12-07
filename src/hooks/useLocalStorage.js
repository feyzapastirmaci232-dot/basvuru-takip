import { useEffect, useState } from 'react'

// Bir değeri hem React state'inde hem de tarayıcının LocalStorage'ında tutan hook.
// Sayfa yenilense bile veriler kaybolmaz.
export function useLocalStorage(anahtar, baslangicDegeri) {
  const [deger, setDeger] = useState(() => {
    try {
      const kayitli = window.localStorage.getItem(anahtar)
      return kayitli !== null ? JSON.parse(kayitli) : baslangicDegeri
    } catch {
      // LocalStorage okunamazsa (gizli mod vb.) başlangıç değeriyle devam et
      return baslangicDegeri
    }
  })

  // Değer her değiştiğinde LocalStorage'a yaz
  useEffect(() => {
    try {
      window.localStorage.setItem(anahtar, JSON.stringify(deger))
    } catch {
      // Yazılamazsa uygulama yine de çalışmaya devam eder
    }
  }, [anahtar, deger])

  return [deger, setDeger]
}
