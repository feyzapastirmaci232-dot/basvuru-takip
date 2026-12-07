// Üst bant: uygulama adı ve "Yeni Başvuru" butonu
export default function Header({ onYeni }) {
  return (
    <header className="bg-lacivert text-krem">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-6 sm:px-6">
        <div className="flex items-center gap-3">
          <img src="/favicon.svg" alt="" className="h-11 w-11" />
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Kariyer Rotası</h1>
            <p className="text-sm text-slate-300">İş başvurularını tek ekranda takip et</p>
          </div>
        </div>
        <button
          onClick={onYeni}
          className="rounded-xl bg-turuncu px-5 py-2.5 font-semibold text-white shadow-sm transition hover:brightness-110 focus:outline-none focus-visible:ring-4 focus-visible:ring-orange-300"
        >
          + Yeni Başvuru
        </button>
      </div>
    </header>
  )
}
