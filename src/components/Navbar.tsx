import Link from "next/link";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link href="/" className="text-2xl font-bold tracking-tight text-[#142B4A]">
          Kreasika<span className="text-[#6686AC]">.</span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          <Link href="/" className="text-sm font-medium text-slate-700 hover:text-[#6686AC]">Beranda</Link>
          <Link href="/layanan" className="text-sm font-medium text-slate-700 hover:text-[#6686AC]">Layanan</Link>
          <Link href="/harga" className="text-sm font-medium text-slate-700 hover:text-[#6686AC]">Harga</Link>
          <Link href="/portofolio" className="text-sm font-medium text-slate-700 hover:text-[#6686AC]">Portofolio</Link>
        </nav>

        <div className="flex items-center gap-2">
          <Link href="/login" className="rounded-lg px-3 py-2 text-sm font-semibold text-[#142B4A] hover:bg-slate-100">
            Masuk
          </Link>
          <Link href="/daftar" className="rounded-lg bg-[#142B4A] px-4 py-2 text-sm font-semibold text-white hover:bg-[#24466e]">
            Daftar
          </Link>
          <Link href="/admin/dashboard" className="hidden rounded-lg border border-[#142B4A] px-3 py-2 text-sm font-semibold text-[#142B4A] hover:bg-slate-100 lg:block">
            Login Admin
          </Link>
        </div>
      </div>
    </header>
  );
}
